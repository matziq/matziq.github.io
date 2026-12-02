// Adapted from Open Plane Radar 0.6 (MIT). See LICENSE.txt.
export const CENTER = { lat: 33.4484, lon: -112.0740 };
export const MAKES = ["ALL", "AIRBUS", "BOEING", "EMBRAER", "BOMBARDIER", "OTHER"];
export const AIRLINES = ["ALL", "AMERICAN", "DELTA", "UNITED", "SOUTHWEST", "ALASKA", "JETBLUE", "FRONTIER", "HAWAIIAN", "ALLEGIANT", "SUN COUNTRY", "OTHER"];
export const LAYOUTS = [{ x: 160, y: 120, radius: 108 }, { x: 98, y: 120, radius: 90 }, { x: 96, y: 136, radius: 63 }];
export const TRIPS = ["All", "Local", "XC"];
export const TRIP_LABELS = { All: "ALL", Local: "EST LOCAL", XC: "EST XC", Unknown: "TRIP ?" };
const BRANDS = {
  AAL: [1, false], ENY: [1, true], PDT: [1, true], JIA: [1, true],
  DAL: [2, false], EDV: [2, true], UAL: [3, false], SWA: [4, false],
  ASA: [5, false], QXE: [5, true], JBU: [6, false], FFT: [7, false],
  HAL: [8, false], AAY: [9, false], SCX: [10, false]
};
const MODELS = Object.fromEntries([
  ["B737", "Boeing 737-700"], ["B738", "Boeing 737-800"], ["B739", "Boeing 737-900"],
  ["B38M", "Boeing 737 MAX 8"], ["B39M", "Boeing 737 MAX 9"], ["B752", "Boeing 757-200"],
  ["B763", "Boeing 767-300"], ["B772", "Boeing 777-200"], ["B77W", "Boeing 777-300ER"],
  ["B788", "Boeing 787-8"], ["B789", "Boeing 787-9"], ["B78X", "Boeing 787-10"],
  ["B744", "Boeing 747-400"], ["B748", "Boeing 747-8"], ["A319", "Airbus A319"],
  ["A320", "Airbus A320"], ["A321", "Airbus A321"], ["A20N", "Airbus A320neo"],
  ["A21N", "Airbus A321neo"], ["A332", "Airbus A330-200"], ["A333", "Airbus A330-300"],
  ["A359", "Airbus A350-900"], ["A35K", "Airbus A350-1000"], ["A388", "Airbus A380-800"],
  ["BCS1", "Airbus A220-100"], ["BCS3", "Airbus A220-300"], ["E170", "Embraer E170"],
  ["E75L", "Embraer E175"], ["E75S", "Embraer E175"], ["E190", "Embraer E190"],
  ["E195", "Embraer E195"], ["E295", "Embraer E195-E2"], ["CRJ7", "Bombardier CRJ700"],
  ["CRJ9", "Bombardier CRJ900"], ["DH8D", "De Havilland Dash 8-400"],
  ["C172", "Cessna 172 Skyhawk"], ["C182", "Cessna 182 Skylane"],
  ["C208", "Cessna 208 Caravan"], ["C25B", "Cessna Citation CJ3"], ["C56X", "Cessna Citation Excel"],
  ["C680", "Cessna Citation Sovereign"], ["C750", "Cessna Citation X"], ["PC12", "Pilatus PC-12"],
  ["PC24", "Pilatus PC-24"], ["BE20", "Beechcraft King Air 200"], ["BE36", "Beechcraft Bonanza"],
  ["SR20", "Cirrus SR20"], ["SR22", "Cirrus SR22"], ["PA28", "Piper PA-28 Cherokee"],
  ["PA44", "Piper Seminole"], ["PA46", "Piper Malibu"], ["C152", "Cessna 152"],
  ["BE58", "Beechcraft Baron"], ["B350", "Beechcraft King Air 350"], ["DA40", "Diamond DA40"],
  ["DA42", "Diamond DA42"], ["R44", "Robinson R44"], ["R22", "Robinson R22"],
  ["AS50", "Airbus H125"], ["C700", "Cessna Citation Longitude"], ["GLF5", "Gulfstream V"],
  ["GLF6", "Gulfstream G650"], ["CL60", "Bombardier Challenger 600"], ["LJ45", "Learjet 45"],
  ["H60", "Sikorsky H-60"], ["EC35", "Airbus H135"]
]);
export const nextSpecific = (current, count) => current + 1 >= count ? 1 : current + 1;
const radians = degrees => degrees * Math.PI / 180;
const finite = value => typeof value === "number" && Number.isFinite(value);
const numeric = value => finite(value) ? value : null;
const label = (value, fallback = "") => typeof value === "string" ? value.replace(/[^\x20-\x7e]/g, "").trim().slice(0, 100) : fallback;
export const isAirlineCallsign = call => /^[A-Z]{3}\d/.test(call);
export function makeFor(type) {
  if (/^A[23]\d/.test(type) || /^(BCS1|BCS3)$/.test(type)) return 1;
  if (/^B7\d/.test(type) || /^B3[\dX]M$/.test(type)) return 2;
  if (/^(E110|E120|E121|E135|E145|E170|E190|E195|E290|E295|E35L|E45X|E50P|E55P|E545|E550|E75L|E75S|E314)$/.test(type)) return 3;
  if (/^(CRJ|CL3|CL6|GL5T|GL6T|GL7T|GLEX|LJ)/.test(type)) return 4;
  return 5;
}
export function airlineFor(call) {
  if (!isAirlineCallsign(call)) return { airline: 12, regional: false };
  const [airline, regional] = BRANDS[call.slice(0, 3)] || [11, false];
  return { airline, regional };
}
export function estimate(call, category, altitude, speed) {
  if (["A7", "B1", "B2", "B3", "B4", "B6"].includes(category)) return { kind: "Local", basis: "Rotorcraft / glider / balloon / ultralight / UAV category" };
  if (isAirlineCallsign(call)) return { kind: "XC", basis: "Airline-style callsign (3 letters + digit)" };
  if (["A3", "A4", "A5"].includes(category)) return { kind: "XC", basis: "Large / heavy ADS-B emitter category" };
  if (finite(altitude) && finite(speed) && altitude < 10000 && speed >= 0 && speed < 160) return { kind: "Local", basis: "Non-airline, below 10,000 ft and below 160 kt" };
  if (finite(altitude) && finite(speed) && altitude >= 18000 && speed >= 250) return { kind: "XC", basis: "At least 18,000 ft and 250 kt" };
  return { kind: "Unknown", basis: "Not enough reported data for an estimate" };
}
export function distanceBearing(lat, lon) {
  const dLat = radians(lat - CENTER.lat), dLon = radians(lon - CENTER.lon);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(radians(CENTER.lat)) * Math.cos(radians(lat)) * Math.sin(dLon / 2) ** 2;
  const nm = 3440.065 * 2 * Math.asin(Math.sqrt(Math.min(1, a)));
  const y = Math.sin(dLon) * Math.cos(radians(lat));
  const x = Math.cos(radians(CENTER.lat)) * Math.sin(radians(lat)) - Math.sin(radians(CENTER.lat)) * Math.cos(radians(lat)) * Math.cos(dLon);
  return { nm, bearing: (Math.atan2(y, x) * 180 / Math.PI + 360) % 360 };
}
export function normalize(item) {
  if (!item || !finite(item.lat) || !finite(item.lon) || Math.abs(item.lat) > 90 || Math.abs(item.lon) > 180 ||
      !finite(item.seen_pos) || item.seen_pos < 0 || item.seen_pos > 60 || typeof item.hex !== "string" || !/^[~\da-f]{6,8}$/i.test(item.hex)) return null;
  const position = distanceBearing(item.lat, item.lon);
  if (position.nm > 100) return null;
  const call = label(item.flight) || item.hex;
  const type = label(item.t, "--");
  const altitude = item.alt_baro === "ground" ? 0 : numeric(item.alt_baro);
  const speed = numeric(item.gs);
  const headingKey = ["track", "true_heading", "mag_heading"].find(key => finite(item[key]));
  return {
    hex: item.hex, call, registration: label(item.r, "--"), type, model: MODELS[type] || "Model not in type table",
    lat: item.lat, lon: item.lon, ...position, altitude, speed, seen: item.seen_pos,
    heading: headingKey ? ((item[headingKey] % 360) + 360) % 360 : null, headingSource: headingKey || "unknown",
    verticalRate: numeric(item.baro_rate) ?? numeric(item.geom_rate), category: label(item.category),
    description: label(item.desc), owner: label(item.ownOp), squawk: label(item.squawk),
    emergency: label(item.emergency), year: finite(item.year) ? String(item.year) : label(item.year),
    ...estimate(call, label(item.category), altitude, speed), make: makeFor(type), ...airlineFor(call),
    trail: []
  };
}
export function parseFeed(body, now = Date.now()) {
  const records = body?.ac ?? body?.aircraft;
  if (!Array.isArray(records)) throw new Error("Unrecognized provider response (no aircraft array)");
  if (finite(body.now)) {
    const timestamp = body.now < 1e12 ? body.now * 1000 : body.now;
    if (now - timestamp > 90000) throw new Error("Provider snapshot is more than 90 seconds old");
  }
  const seen = new Set();
  return records.map(normalize).filter(ac => {
    if (!ac || seen.has(ac.hex)) return false;
    seen.add(ac.hex);
    return true;
  });
}
export function filteredTraffic(aircraft, state, age = 0) {
  return aircraft.filter(ac => ac.nm <= state.range && ac.seen + age <= 60 &&
    (state.trip === "All" || state.trip === ac.kind) &&
    (!state.make || state.make === ac.make) && (!state.airline || state.airline === ac.airline))
    .sort((a, b) => a.nm - b.nm);
}
export const selectedFlight = (aircraft, hex) => aircraft.find(ac => ac.hex === hex) || aircraft[0] || null;
export function screenPosition(ac, range, layout) {
  const radius = ac.nm / range * layout.radius;
  return { x: layout.x + Math.round(Math.sin(radians(ac.bearing)) * radius), y: layout.y - Math.round(Math.cos(radians(ac.bearing)) * radius) };
}
export function withTrails(current, previous) {
  const old = new Map(previous.map(ac => [ac.hex, ac]));
  return current.map(ac => {
    const prior = old.get(ac.hex);
    return { ...ac, trail: prior ? [{ nm: prior.nm, bearing: prior.bearing }, ...prior.trail].slice(0, 4) : [] };
  });
}
// Synthetic identifiers, coordinates, and motion; never a recording of real flights.
const FLEET = [
  ["AAL9001", "A321", "A3", 7200, 245, 255, 4, 8],
  ["DAL9002", "A20N", "A3", 36000, 460, 60, -27, -16],
  ["UAL9003", "B739", "A3", 39000, 480, 120, 30, 25],
  ["SWA9004", "B738", "A3", 4800, 220, 80, 6, -6],
  ["ASA9005", "B39M", "A3", 33000, 445, 330, 13, -17],
  ["JBU9006", "BCS3", "A3", 34000, 450, 290, 40, 4],
  ["FFT9007", "A21N", "A3", 24000, 400, 140, -23, 8],
  ["HAL9008", "A332", "A5", 38000, 470, 240, -65, 40],
  ["AAY9009", "A320", "A3", 18000, 350, 190, 15, -12],
  ["SCX9010", "B738", "A3", 31000, 440, 45, -19, 20],
  ["SKW9011", "E75L", "A3", 9800, 260, 140, -5, 15],
  ["ENY9012", "CRJ9", "A3", 14500, 300, 20, 14, 14],
  ["FDX9013", "B77W", "A5", 41000, 495, 75, -35, 25],
  ["NDEMO1", "C172", "A1", 3500, 105, 200, 3, 1],
  ["NDEMO2", "PC12", "A1", 12500, 260, 330, -12, 4],
  ["NDEMO3", "EC35", "A7", 1500, 90, 45, 2, -2],
  ["NDEMO4", "C172", "A1", 0, 0, null, 1, 0],
  ["NDEMO5", "", "", null, null, null, -8, 2]
];
export function sampleTraffic(seconds) {
  return FLEET.map(([flight, type, category, alt, speed, heading, side, start], index) => {
    const angle = radians(heading ?? 0);
    const along = ((start + seconds * (speed || 0) / 3600 + 100) % 200) - 100;
    const north = along * Math.cos(angle) - side * Math.sin(angle);
    const east = along * Math.sin(angle) + side * Math.cos(angle);
    const item = {
      hex: (0xf00000 + index).toString(16), flight, r: `DEMO-${index + 1}`, t: type,
      lat: CENTER.lat + north / 60, lon: CENTER.lon + east / (60 * Math.cos(radians(CENTER.lat))),
      category, alt_baro: alt, gs: speed, seen_pos: 0, track: heading,
      baro_rate: alt === null ? null : alt < 18000 && speed ? (index % 2 ? -896 : 1280) : 0,
      ownOp: "FICTIONAL SAMPLE", squawk: "1200", emergency: "none", year: "Demo"
    };
    if (index === 15) { delete item.track; item.true_heading = 45; }
    if (index === 16) item.mag_heading = 95;
    return normalize(item);
  }).filter(Boolean);
}
