import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  MAKES, AIRLINES, CENTER, LAYOUTS, nextSpecific, makeFor, airlineFor, estimate,
  normalize, parseFeed, filteredTraffic, selectedFlight, screenPosition, sampleTraffic
} from "../NM-CYD-C5/radar-core.mjs";

const record = (overrides = {}) => ({
  hex: "a12345", lat: CENTER.lat, lon: CENTER.lon, flight: "AAL123",
  seen_pos: 0, t: "A321", alt_baro: 5000, gs: 200, ...overrides
});
const all = { range: 50, trip: "All", make: 0, airline: 0 };

test("separate next controls cycle specific firmware entries and never clear to All", () => {
  for (const [options, expected] of [
    [MAKES, ["AIRBUS", "BOEING", "EMBRAER", "BOMBARDIER", "OTHER", "AIRBUS"]],
    [AIRLINES, ["AMERICAN", "DELTA", "UNITED", "SOUTHWEST", "ALASKA", "JETBLUE", "FRONTIER", "HAWAIIAN", "ALLEGIANT", "SUN COUNTRY", "OTHER", "AMERICAN"]]
  ]) {
    let value = 0;
    assert.deepEqual(expected.map(() => options[value = nextSpecific(value, options.length)]), expected);
  }
});
test("make and airline mappings preserve regionals, Other, and non-airline distinctions", () => {
  for (const [type, make] of [["BCS3", 1], ["B38M", 2], ["B3XM", 2], ["E75L", 3], ["E550", 3], ["CRJ9", 4], ["LJ45", 4], ["C172", 5], ["H60", 5], ["", 5]]) assert.equal(makeFor(type), make);
  for (const prefix of ["ENY", "PDT", "JIA"]) assert.deepEqual(airlineFor(`${prefix}10`), { airline: 1, regional: true });
  assert.deepEqual(airlineFor("EDV1"), { airline: 2, regional: true });
  assert.deepEqual(airlineFor("QXE1"), { airline: 5, regional: true });
  for (const call of ["SKW123", "RPA4", "NKS8", "FDX9", "BAW1"]) assert.equal(airlineFor(call).airline, 11);
  for (const call of ["N123AB", "RCH", ""]) assert.equal(airlineFor(call).airline, 12);
});
test("trip classification uses category/callsign precedence and multi-signal thresholds", () => {
  assert.equal(estimate("ABC1", "A7", 39000, 450).kind, "Local");
  assert.equal(estimate("SWA1", "", 0, 0).kind, "XC");
  assert.equal(estimate("N123", "A5", null, null).kind, "XC");
  assert.equal(estimate("N123", "", 9999, 159).kind, "Local");
  assert.equal(estimate("N123", "", 10000, 159).kind, "Unknown");
  assert.equal(estimate("N123", "", 9999, 160).kind, "Unknown");
  assert.equal(estimate("N123", "", 18000, 250).kind, "XC");
  assert.equal(estimate("N123", "", 40000, null).kind, "Unknown");
  assert.equal(estimate("N123", "", null, 100).kind, "Unknown");
});
test("heading fallback preserves zero and never fabricates unknown bearings", () => {
  for (const [fields, heading, key] of [
    [{ track: 0, true_heading: 90 }, 0, "track"],
    [{ track: null, true_heading: 123, mag_heading: 200 }, 123, "true_heading"],
    [{ track: "180", true_heading: null, mag_heading: 95 }, 95, "mag_heading"],
    [{ track: -10 }, 350, "track"], [{}, null, "unknown"]
  ]) {
    const ac = normalize(record(fields));
    assert.equal(ac.heading, heading); assert.equal(ac.headingSource, key);
  }
});
test("feed validation rejects stale, missing, nonnumeric, distant, and malformed positions", () => {
  for (const fields of [{ lat: null }, { lon: 181 }, { seen_pos: null }, { seen_pos: -1 }, { seen_pos: 61 }, { hex: "invalid" }, { lat: 40 }]) assert.equal(normalize(record(fields)), null);
  assert.equal(normalize(record({ seen_pos: 60, alt_baro: "ground" })).altitude, 0);
  assert.equal(normalize(record({ flight: "   " })).call, "a12345");
  assert.throws(() => parseFeed({ error: "quota" }), /aircraft array/);
  assert.throws(() => parseFeed({ ac: [], now: 1 }, 100000), /90 seconds/);
  assert.deepEqual(parseFeed({ ac: [], now: Date.now() }), []);
  assert.equal(parseFeed({ aircraft: [record(), record()] }).length, 1);
});
test("filters intersect, non-airline aircraft do not match Other, and focus follows nearest", () => {
  const flights = sampleTraffic(0);
  assert.ok(flights.length >= 16);
  const other = filteredTraffic(flights, { ...all, airline: 11 });
  assert.ok(other.some(ac => ac.call.startsWith("SKW")));
  assert.ok(other.every(ac => !ac.call.startsWith("NDEMO")));
  const americanBombardier = filteredTraffic(flights, { ...all, make: 4, airline: 1 });
  assert.deepEqual(americanBombardier.map(ac => ac.call), ["ENY9012"]);
  assert.equal(filteredTraffic(flights, { ...all, make: 1, trip: "Local" }).length, 0);
  const narrow = filteredTraffic(flights, { ...all, range: 5 });
  assert.ok(narrow.length > 0 && narrow.length < flights.length);
  assert.equal(selectedFlight(narrow, "missing"), narrow[0]);
  assert.equal(selectedFlight(narrow, narrow.at(-1).hex), narrow.at(-1));
  assert.equal(selectedFlight([], "missing"), null);
  assert.equal(filteredTraffic(flights, all, 61).length, 0);
});
test("all three north-up layouts project range boundaries and samples move", () => {
  for (const layout of LAYOUTS) {
    assert.deepEqual(screenPosition({ nm: 50, bearing: 0 }, 50, layout), { x: layout.x, y: layout.y - layout.radius });
    assert.deepEqual(screenPosition({ nm: 50, bearing: 90 }, 50, layout), { x: layout.x + layout.radius, y: layout.y });
  }
  assert.notEqual(sampleTraffic(0)[0].lat, sampleTraffic(10)[0].lat);
  assert.equal(sampleTraffic(0).find(ac => ac.call === "NDEMO3").headingSource, "true_heading");
  assert.equal(sampleTraffic(0).find(ac => ac.call === "NDEMO4").headingSource, "mag_heading");
  assert.equal(sampleTraffic(0).find(ac => ac.call === "NDEMO5").heading, null);
});
test("unlisted page has initial noindex and is absent from public navigation", () => {
  const html = readFileSync(new URL("../NM-CYD-C5/index.html", import.meta.url), "utf8");
  assert.match(html, /<meta name="robots" content="noindex, nofollow, noarchive">/);
  assert.match(html, /<link rel="icon" href="\.\/favicon.svg"/);
  for (const path of ["../index.html", "../iomenu.html", "../apps/index.html"]) {
    assert.doesNotMatch(readFileSync(new URL(path, import.meta.url), "utf8"), /NM-CYD-C5/i);
  }
});
