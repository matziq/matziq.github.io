"""Exercise the static radar in real Edge, with deterministic provider responses."""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import re
from threading import Thread

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
PROVIDERS = re.compile(r"https://(?:opendata\.adsb\.fi|api\.adsb\.lol)/")


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def main():
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=str(ROOT)))
    thread = Thread(target=server.serve_forever, daemon=True)
    thread.start()
    url = f"http://127.0.0.1:{server.server_port}/NM-CYD-C5/"
    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(channel="msedge", headless=True)
            try:
                context = browser.new_context(viewport={"width": 1440, "height": 1100}, reduced_motion="reduce")
                context.route(PROVIDERS, lambda route: route.abort())
                context.route("**/api.airplanes.live/**", lambda route: route.abort())
                page = context.new_page()
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                response = page.goto(url)
                assert response.status == 200
                assert 'name="robots" content="noindex' in response.text()
                page.wait_for_function("document.querySelector('#status').textContent.includes('SAMPLE FALLBACK')")
                assert page.locator("#traffic tr").count() > 0
                page.select_option("#data-mode", "sample")
                assert page.locator("#pause").inner_text() == "Resume sample"
                for layout in range(3):
                    page.locator(f"button[data-layout='{layout}']").click()
                    assert page.locator("#radar").get_attribute("data-layout") == str(layout)
                page.locator("button[data-layout='2']").click()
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
                assert all("EST LOCAL" in row.inner_text() for row in page.locator("#traffic tr").all())
                page.locator("#next-make").click()
                assert page.locator("#empty").is_visible()
                assert page.locator("#flight-details").is_disabled()
                page.locator("#all-makes").click()
                page.locator("[data-trip='XC']").click()
                assert all("EST XC" in row.inner_text() for row in page.locator("#traffic tr").all())
                page.locator("[data-trip='All']").click()
                for flight, heading in [("NDEMO3", "True heading (fallback)"), ("NDEMO4", "Magnetic heading (fallback, not true north)"), ("NDEMO5", "Not reported")]:
                    page.get_by_role("button", name=f"Select flight {flight}", exact=True).click()
                    page.locator("#flight-details").click()
                    assert page.locator("#detail-title").inner_text() == flight
                    assert heading in page.locator("#detail-fields").inner_text()
                    page.locator("[data-detail='identity']").click()
                    assert "FICTIONAL SAMPLE" in page.locator("#detail-fields").inner_text()
                    page.keyboard.press("Escape")
                page.locator("#metric").check()
                assert "km" in page.locator("#traffic tr").first.inner_text()
                page.locator("#metric").uncheck()
                canvas = page.locator("#radar")
                box = canvas.bounding_box()
                canvas.click(position={"x": 290 / 320 * box["width"], "y": 12 / 240 * box["height"]})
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
                assert page.locator("#traffic tr").count() == 0
                assert page.locator("#source-badge").inner_text() == "NO LIVE DATA"
                page.select_option("#data-mode", "sample")
                assert page.locator("#traffic tr").count() > 0
                page.set_viewport_size({"width": 390, "height": 844})
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
                page.locator("#flight-details").click()
                assert page.locator("#details").is_visible()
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
                assert page.locator("#traffic tr").count() == 1
                assert "<b>TEST1" in page.locator("#traffic").inner_text()
                assert page.locator("#traffic b").count() == 0
                assert page.locator("#pause").is_disabled()
                page.locator("#flight-details").click()
                assert "True heading (fallback)" in page.locator("#detail-fields").inner_text()
                page.keyboard.press("Escape")
                page.select_option("#data-mode", "sample")
                assert page.locator("#traffic tr").count() > 1
                assert "<b>TEST1" not in page.locator("#traffic").inner_text()
                context.close()
                print("Edge passed: 3 layouts; 5-100 NM bounds; all make/airline cycles; local/XC; empty states; flight/identity details; heading fallbacks; units; canvas controls; sample/live isolation; CORS fallback; mobile fit; no script injection or page errors.")
            finally:
                browser.close()
    finally:
        server.shutdown()
        server.server_close()
        thread.join()


if __name__ == "__main__":
    main()
