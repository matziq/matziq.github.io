"""Exercise the static radar in real Edge, with deterministic provider responses."""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import argparse
import json
import math
from pathlib import Path
import re
from threading import Thread

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
PROVIDERS = re.compile(r"https://(?:opendata\.adsb\.fi|api\.adsb\.lol)/")


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def check_aircraft_silhouettes(page, records):
    results = page.evaluate("""async records => {
      const { normalize, screenPosition, LAYOUTS } = await import('./radar-core.mjs');
      const context = document.querySelector('#radar').getContext('2d');
      const colors = { Local: [98, 230, 198], XC: [109, 185, 245], Unknown: [207, 181, 247] };
      return records.filter(item => item.track !== undefined).map(item => {
        const ac = normalize(item);
        const point = screenPosition(ac, 50, LAYOUTS[0]);
        const angle = item.track * Math.PI / 180;
        const colored = (x, y) => {
          const pixel = context.getImageData(
            Math.round((point.x + x * Math.cos(angle) - y * Math.sin(angle)) * 3),
            Math.round((point.y + x * Math.sin(angle) + y * Math.cos(angle)) * 3), 1, 1).data;
          return colors[ac.kind].every((value, i) => Math.abs(pixel[i] - value) < 15);
        };
        return {
          heading: item.track,
          nose: colored(0, -6),
          fuselage: colored(0, 3),
          wings: colored(-5.5, 1.5) && colored(5.5, 1.5),
          tailplane: colored(-2.4, 5.8) && colored(2.4, 5.8),
          wingTailGaps: !colored(-3.7, 4) && !colored(3.7, 4)
        };
      });
    }""", records)
    for result in results:
        assert all(value for key, value in result.items() if key != "heading"), result


def click_radar(page, x, y):
    canvas = page.locator("#radar")
    canvas.scroll_into_view_if_needed()
    box = canvas.bounding_box()
    page.mouse.click(box["x"] + x / 320 * box["width"], box["y"] + y / 240 * box["height"])


def visible_count(page):
    label = page.locator("#radar").get_attribute("aria-label")
    return int(re.search(r"(\d+) aircraft in view", label).group(1))


def selected_call(page):
    label = page.locator("#selected-flight").inner_text()
    return label.removeprefix("Selected ").split(". ", 1)[0] if label.startswith("Selected ") else ""


def select_flight(page, call):
    canvas = page.locator("#radar")
    canvas.focus()
    for _ in range(visible_count(page) + 1):
        if selected_call(page) == call:
            return
        canvas.press("ArrowRight")
    raise AssertionError(f"Aircraft not selectable using the display: {call}")


def open_flight_details(page):
    page.locator("#radar").press("Enter")
    assert page.locator("#details").is_visible()


def check_filtered_selection(page, trip):
    count = visible_count(page)
    assert count > 0
    selected = set()
    for _ in range(count):
        selected.add(selected_call(page))
        assert trip in page.locator("#selected-flight").inner_text()
        page.locator("#radar").press("ArrowRight")
    assert len(selected) == count


def check_device_page(page, screenshots):
    assert page.locator(".intro, .traffic-card, #traffic, table").count() == 0
    for text in ["A little radar.", "A whole sky to explore.", "PHOENIX AIRSPACE / NORTH UP"]:
        assert text not in page.locator("body").inner_text()
    for width, height, name in [(1440, 1100, "desktop"), (390, 844, "mobile")]:
        page.set_viewport_size({"width": width, "height": height})
        page.evaluate("document.activeElement?.blur(); window.scrollTo(0, 0)")
        assert page.locator("#radar").bounding_box()["y"] < 250
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        if screenshots:
            page.screenshot(path=str(screenshots / f"device-focused-{name}.png"), full_page=True)
    page.set_viewport_size({"width": 1440, "height": 1100})
    canvas = page.locator("#radar")
    first = selected_call(page)
    for forward, backward in [("ArrowRight", "ArrowLeft"), ("ArrowUp", "ArrowDown")]:
        canvas.press(forward)
        assert selected_call(page) != first
        canvas.press(backward)
        assert selected_call(page) == first


def check_radar_cards(page, screenshots):
    page.locator("button[data-layout='0']").click()
    card = page.locator("#radar-card")
    assert card.is_hidden()
    assert not selected_call(page)
    points = page.evaluate("""async () => {
      const { sampleTraffic, screenPosition, LAYOUTS } = await import('./radar-core.mjs');
      return Object.fromEntries(sampleTraffic(0).map(ac => [ac.call, screenPosition(ac, 50, LAYOUTS[0])]));
    }""")
    for flight in ["AAL9001", "UAL9003"]:
        point = points[flight]
        click_radar(page, point["x"], point["y"])
        assert card.is_visible()
        assert page.locator("#radar-card-call").inner_text() == flight
        assert selected_call(page) == flight
        plane_box = page.locator("#radar").bounding_box()
        card_box = card.bounding_box()
        plane_x = plane_box["x"] + point["x"] / 320 * plane_box["width"]
        radius = 9 / 320 * plane_box["width"]
        assert card_box["x"] + card_box["width"] < plane_x - radius or card_box["x"] > plane_x + radius
        layout_box = page.locator("#cycle-layout").bounding_box()
        assert card_box["y"] > layout_box["y"] + layout_box["height"]
    assert "UNITED" in card.inner_text()
    assert "DEMO-3" in card.inner_text()
    assert "B739 / BOEING" in card.inner_text()
    assert "39,000 ft" in card.inner_text()
    assert "480 kt" in card.inner_text()
    assert "NM /" in card.inner_text() and "EST XC" in card.inner_text()
    page.locator("#radar-card-call").click()
    assert card.is_visible()
    page.locator("#radar-card-details").click()
    assert page.locator("#details").is_visible()
    assert page.locator("#detail-title").inner_text() == "UAL9003"
    page.keyboard.press("Escape")
    assert page.locator("#details").is_hidden()
    assert card.is_visible()
    if screenshots:
        page.locator("#radar-card-call").click()
        page.locator(".device").screenshot(path=str(screenshots / "radar-flight-card.png"))
    click_radar(page, 10, 235)
    assert card.is_hidden()
    assert not selected_call(page)
    click_radar(page, points["AAL9001"]["x"], points["AAL9001"]["y"])
    assert card.is_visible()
    page.keyboard.press("Escape")
    assert card.is_hidden()
    assert not selected_call(page)
    click_radar(page, points["UAL9003"]["x"], points["UAL9003"]["y"])
    page.locator("#pause").click()
    before = page.locator("#radar").evaluate("(element) => element.toDataURL()")
    page.wait_for_timeout(2200)
    assert page.locator("#radar").evaluate("(element) => element.toDataURL()") != before
    assert page.locator("#radar-card-call").inner_text() == "UAL9003"
    page.locator("#pause").click()
    page.locator("#next-make").click()
    assert card.is_hidden()
    assert not selected_call(page)
    page.locator("#all-makes").click()
    select_flight(page, "UAL9003")
    for _ in range(3):
        page.locator("#range-down").click()
    assert card.is_hidden()
    for _ in range(3):
        page.locator("#range-up").click()
    assert card.is_hidden()
    select_flight(page, "AAL9001")
    page.locator("#cycle-layout").click()
    assert card.is_hidden()
    assert page.locator("#radar").get_attribute("data-layout") == "1"
    assert selected_call(page) == "AAL9001"
    page.locator("button[data-layout='0']").click()
    assert card.is_hidden()
    page.set_viewport_size({"width": 390, "height": 844})
    select_flight(page, "AAL9001")
    assert card.is_visible()
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    if screenshots:
        page.locator(".device").screenshot(path=str(screenshots / "radar-flight-card-mobile.png"))
    page.locator("#radar-card-details").click()
    assert page.locator("#detail-title").inner_text() == "AAL9001"
    page.keyboard.press("Escape")
    page.keyboard.press("Escape")
    assert card.is_hidden()
    page.set_viewport_size({"width": 1440, "height": 1100})
    page.locator("button[data-layout='2']").click()


def main(url=None, screenshots=None):
    server = None
    if url is None:
        server = ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=str(ROOT)))
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        url = f"http://127.0.0.1:{server.server_port}/NM-CYD-C5/"
    if screenshots:
        screenshots.mkdir(parents=True, exist_ok=True)
    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(channel="msedge", headless=True)
            try:
                context = browser.new_context(viewport={"width": 1440, "height": 1100}, reduced_motion="reduce")
                context.route(PROVIDERS, lambda route: route.abort())
                context.route("**/api.airplanes.live/**", lambda route: route.abort())
                page = context.new_page()
                page.add_init_script("""{
                  const fillText = CanvasRenderingContext2D.prototype.fillText;
                  CanvasRenderingContext2D.prototype.fillText = function(value, ...args) {
                    if (this.canvas.id === 'radar') window.lastRadarText = String(value);
                    return fillText.call(this, value, ...args);
                  };
                }""")
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                response = page.goto(url)
                assert response.status == 200
                assert 'name="robots" content="noindex' in response.text()
                page.wait_for_function("document.querySelector('#status').textContent.includes('SAMPLE FALLBACK')")
                assert visible_count(page) > 0
                page.select_option("#data-mode", "sample")
                assert page.locator("#pause").inner_text() == "Resume sample"
                check_device_page(page, screenshots)
                for layout, name in enumerate(["Radar", "Panel", "Controls"]):
                    page.locator(f"button[data-layout='{layout}']").click()
                    assert page.locator("#radar").get_attribute("data-layout") == str(layout)
                    assert page.locator("#cycle-layout").inner_text() == name
                    assert page.evaluate("window.lastRadarText") == name
                    if screenshots:
                        page.locator(".device").screenshot(path=str(screenshots / f"radar-{name.lower()}.png"))
                page.locator("button[data-layout='2']").click()
                for name, next_name in [("Controls", "Radar"), ("Radar", "Panel"), ("Panel", "Controls")]:
                    cycle = page.get_by_role("button", name=f"{name} layout. Switch to {next_name}.", exact=True)
                    cycle.focus()
                    page.keyboard.press("Enter")
                    assert page.locator("#cycle-layout").inner_text() == next_name
                    assert page.evaluate("window.lastRadarText") == next_name
                check_radar_cards(page, screenshots)
                for button, output, expected in [
                    ("#next-make", "#make-value", ["AIRBUS", "BOEING", "EMBRAER", "BOMBARDIER", "OTHER", "AIRBUS"]),
                    ("#next-airline", "#airline-value", ["AMERICAN", "DELTA", "UNITED", "SOUTHWEST", "ALASKA", "JETBLUE", "FRONTIER", "HAWAIIAN", "ALLEGIANT", "SUN COUNTRY", "OTHER", "AMERICAN"])
                ]:
                    for value in expected:
                        page.locator(button).click()
                        assert page.locator(output).inner_text() == value
                page.locator("#all-makes").click()
                assert page.locator("#airline-value").inner_text() == "AMERICAN"
                page.locator("#all-airlines").click()
                for _ in range(9):
                    page.locator("#range-down").click()
                assert page.locator("#range-value").inner_text() == "5 NM"
                assert page.locator("#range-down").is_disabled()
                for _ in range(19):
                    page.locator("#range-up").click()
                assert page.locator("#range-value").inner_text() == "100 NM"
                assert page.locator("#range-up").is_disabled()
                page.locator("[data-trip='Local']").click()
                check_filtered_selection(page, "EST LOCAL")
                page.locator("#next-make").click()
                assert visible_count(page) == 0
                assert not selected_call(page)
                page.locator("#radar").press("ArrowRight")
                page.locator("#radar").press("Enter")
                assert page.locator("#details").is_hidden()
                page.locator("#all-makes").click()
                page.locator("[data-trip='XC']").click()
                check_filtered_selection(page, "EST XC")
                page.locator("[data-trip='All']").click()
                for flight, heading in [("NDEMO3", "True heading (fallback)"), ("NDEMO4", "Magnetic heading (fallback, not true north)"), ("NDEMO5", "Not reported")]:
                    select_flight(page, flight)
                    open_flight_details(page)
                    assert page.locator("#detail-title").inner_text() == flight
                    assert heading in page.locator("#detail-fields").inner_text()
                    page.locator("[data-detail='identity']").click()
                    assert "FICTIONAL SAMPLE" in page.locator("#detail-fields").inner_text()
                    page.keyboard.press("Escape")
                page.locator("#metric").check()
                open_flight_details(page)
                assert "km" in page.locator("#detail-fields").inner_text()
                page.keyboard.press("Escape")
                page.locator("#metric").uncheck()
                canvas = page.locator("#radar")
                canvas.scroll_into_view_if_needed()
                box = canvas.bounding_box()
                page.mouse.click(box["x"] + 290 / 320 * box["width"], box["y"] + 12 / 240 * box["height"])
                assert canvas.get_attribute("data-layout") == "0"
                page.locator("button[data-layout='2']").click()
                canvas.click(position={"x": 150 / 320 * box["width"], "y": 37 / 240 * box["height"]})
                assert page.locator("#make-value").inner_text() == "AIRBUS"
                page.locator("#all-makes").click()
                page.locator("#pause").click()
                before = canvas.evaluate("(element) => element.toDataURL()")
                page.wait_for_timeout(2200)
                assert canvas.evaluate("(element) => element.toDataURL()") != before
                assert page.locator("#pause").inner_text() == "Pause sample"
                page.locator("#pause").click()
                before = canvas.evaluate("(element) => element.toDataURL()")
                page.wait_for_timeout(1200)
                assert canvas.evaluate("(element) => element.toDataURL()") == before
                page.select_option("#data-mode", "live")
                assert visible_count(page) == 0
                assert page.locator("#source-badge").inner_text() == "NO LIVE DATA"
                page.select_option("#data-mode", "sample")
                assert visible_count(page) > 0
                page.set_viewport_size({"width": 390, "height": 844})
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
                open_flight_details(page)
                page.keyboard.press("Escape")
                assert not errors, errors
                context.close()

                context = browser.new_context()
                # Exercise success without relying on third-party uptime or actual flights.
                body = {"ac": [{"hex": "a12345", "flight": "<b>TEST1", "lat": 33.45, "lon": -112.07,
                                "seen_pos": 0, "alt_baro": 5000, "gs": 125, "true_heading": 42, "t": "C172"}]}
                context.route(PROVIDERS, lambda route: route.fulfill(status=200, content_type="application/json", body=json.dumps(body)))
                page = context.new_page()
                page.goto(url)
                page.wait_for_function("document.querySelector('#source-badge').textContent === 'LIVE'")
                assert visible_count(page) == 1
                assert selected_call(page) == "<b>TEST1"
                assert page.locator("#selected-flight b").count() == 0
                assert page.locator("#pause").is_disabled()
                open_flight_details(page)
                assert "True heading (fallback)" in page.locator("#detail-fields").inner_text()
                page.keyboard.press("Escape")
                page.locator("button[data-layout='0']").click()
                select_flight(page, "<b>TEST1")
                assert page.locator("#radar-card-call").inner_text() == "<b>TEST1"
                assert page.locator("#radar-card b").count() == 0
                page.select_option("#data-mode", "sample")
                assert page.locator("#radar-card").is_hidden()
                assert visible_count(page) > 1
                assert not selected_call(page)
                context.close()

                context = browser.new_context()
                records = []
                for index, (north, east, heading) in enumerate([(24, -15, 0), (24, 15, 90), (-10, -22, 180), (-10, 22, 270), (0, 0, 45), (-28, 0, None)]):
                    record = {
                        "hex": f"f0010{index}", "flight": f"TST{index}" if index < 2 else f"NTEST{index}",
                        "lat": 33.4484 + north / 60, "lon": -112.074 + east / (60 * math.cos(math.radians(33.4484))),
                        "seen_pos": 0, "t": "C172"
                    }
                    if index < 4:
                        record.update(alt_baro=5000, gs=125)
                    if heading is not None:
                        record["track"] = heading
                    records.append(record)
                context.route(PROVIDERS, lambda route: route.fulfill(status=200, content_type="application/json", body=json.dumps({"ac": records})))
                page = context.new_page()
                page.goto(url)
                page.wait_for_function("document.querySelector('#source-badge').textContent === 'LIVE'")
                page.locator("button[data-layout='0']").click()
                check_aircraft_silhouettes(page, records)
                point = page.evaluate("""async item => {
                  const { normalize, screenPosition, LAYOUTS } = await import('./radar-core.mjs');
                  return screenPosition(normalize(item), 50, LAYOUTS[0]);
                }""", records[0])
                click_radar(page, point["x"] + 17, point["y"])
                assert page.locator("#radar-card-call").inner_text() == "TST0"
                assert page.locator("#radar-card").is_visible()
                for index in range(6):
                    select_flight(page, records[index]["flight"])
                    open_flight_details(page)
                    assert page.locator("#detail-title").inner_text() == records[index]["flight"]
                    if index == 5:
                        assert "Not reported" in page.locator("#detail-fields").inner_text()
                    page.keyboard.press("Escape")
                context.close()
                print("Edge passed: hero and traffic table removed; device appears near the top at desktop/mobile widths; aircraft selection and Details work directly on the display by pointer and keyboard; Radar cards, filters, ranges, layouts, heading glyphs, data fallback, and noindex preserved.")
            finally:
                browser.close()
    finally:
        if server:
            server.shutdown()
            server.server_close()
            thread.join()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--url", help="Test a deployed radar instead of starting a local server")
    parser.add_argument("--screenshots", type=Path, help="Save sample-mode screenshots of each layout")
    args = parser.parse_args()
    main(args.url, args.screenshots)
