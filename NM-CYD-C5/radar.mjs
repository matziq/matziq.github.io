import {
  MAKES, AIRLINES, LAYOUTS, TRIPS, TRIP_LABELS, nextSpecific, parseFeed,
  filteredTraffic, selectedFlight, screenPosition, sampleTraffic, withTrails
} from "./radar-core.mjs";

const $ = id => document.getElementById(id);
const canvas = $("radar"), ctx = canvas.getContext("2d");
const colors = { Local: "#62e6c6", XC: "#6db9f5", Unknown: "#cfb5f7" };
const layoutNames = ["Radar", "Panel", "Controls"];
const aircraftGlyph = new Path2D(
  "M0 -7.5 Q1.1 -7.5 1.2 -5.3 L1.2 -2 L7 1 L7 2.8 L1.2 0.7 " +
  "L0.9 4.1 L3.2 5.3 L3.2 6.5 L0.7 5.9 L0 7 L-0.7 5.9 " +
  "L-3.2 6.5 L-3.2 5.3 L-0.9 4.1 L-1.2 0.7 L-7 2.8 L-7 1 " +
  "L-1.2 -2 L-1.2 -5.3 Q-1.1 -7.5 0 -7.5 Z"
);
const state = { layout: 2, range: 50, trip: "All", make: 0, airline: 0, selected: "", radarCard: false, metric: false, mode: "auto", paused: matchMedia("(prefers-reduced-motion: reduce)").matches };
const providers = [
  { name: "adsb.fi", url: "https://opendata.adsb.fi/api/v3/lat/33.4484/lon/-112.0740/dist/100", interval: 30000 },
  { name: "adsb.lol", url: "https://api.adsb.lol/v2/lat/33.4484/lon/-112.0740/dist/100", interval: 180000 },
  { name: "airplanes.live", url: "https://api.airplanes.live/v2/point/33.4484/-112.0740/100", interval: 30000 }
];
let source = "sample", providerName = "", aircraft = sampleTraffic(0), visible = [], focused = null;
let sampleSeconds = 0, lastTick = performance.now(), receivedAt = 0, nextCheck = 0;
let loading = false, requestEpoch = 0, controller = null, detailTab = "flight";
let statusMessage = "Fictional sample traffic. Checking direct live data access...";
const providerReady = new Map(), rows = new Map();
const number = (value, digits = 0) => value === null ? "Unknown" : value.toLocaleString("en-US", { maximumFractionDigits: digits, minimumFractionDigits: digits });
const altitude = ac => ac.altitude === null ? "Unknown" : `${number(ac.altitude * (state.metric ? .3048 : 1))} ${state.metric ? "m" : "ft"}`;
const speed = ac => ac.speed === null ? "Unknown" : `${number(ac.speed * (state.metric ? 1.852 : 1))} ${state.metric ? "km/h" : "kt"}`;
const distance = ac => `${number(ac.nm * (state.metric ? 1.852 : 1), 1)} ${state.metric ? "km" : "NM"}`;
const setText = (element, value) => { if (element.textContent !== value) element.textContent = value; };

function update() {
  const age = source === "live" ? Math.max(0, (Date.now() - receivedAt) / 1000) : 0;
  visible = filteredTraffic(aircraft, state, age);
  if (state.layout === 0) {
    focused = state.radarCard ? visible.find(ac => ac.hex === state.selected) || null : null;
    if (!focused) state.radarCard = false;
  } else focused = selectedFlight(visible, state.selected);
  state.selected = focused?.hex || "";
  canvas.dataset.layout = String(state.layout);
  canvas.dataset.source = source;
  setText($("cycle-layout"), layoutNames[state.layout]);
  $("cycle-layout").setAttribute("aria-label", `${layoutNames[state.layout]} layout. Switch to ${layoutNames[(state.layout + 1) % 3]}.`);
  $("cycle-layout").title = `Current layout: ${layoutNames[state.layout]}. Switch to ${layoutNames[(state.layout + 1) % 3]}.`;
  setText($("range-value"), `${state.range} NM`);
  $("range").value = String(state.range);
  $("range-down").disabled = state.range <= 5;
  $("range-up").disabled = state.range >= 100;
  document.querySelectorAll("button[data-layout]").forEach(button => button.setAttribute("aria-pressed", String(Number(button.dataset.layout) === state.layout)));
  document.querySelectorAll("[data-trip]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.trip === state.trip)));
  setText($("make-value"), MAKES[state.make]);
  setText($("airline-value"), AIRLINES[state.airline]);
  $("all-makes").setAttribute("aria-pressed", String(state.make === 0));
  $("all-airlines").setAttribute("aria-pressed", String(state.airline === 0));
  $("next-make").setAttribute("aria-label", `Next make: ${MAKES[nextSpecific(state.make, MAKES.length)]}`);
  $("next-airline").setAttribute("aria-label", `Next airline: ${AIRLINES[nextSpecific(state.airline, AIRLINES.length)]}`);
  setText($("trip-description"), {
    All: "Includes unknown trips. Estimates only; no route or flight-plan data.",
    Local: "Rotorcraft/glider/UAV category, or non-airline below 10,000 ft and 160 kt.",
    XC: "Airline-style callsign, large/heavy category, or at least 18,000 ft and 250 kt."
  }[state.trip]);
  $("source-badge").dataset.source = source;
  setText($("source-badge"), source === "live" ? (age > 90 ? "STALE LIVE" : "LIVE") : source === "sample" ? "SAMPLE / FICTIONAL" : "NO LIVE DATA");
  setText($("status"), statusMessage);
  setText($("data-detail"), source === "live"
    ? `Phoenix, AZ / ${providerName} / received ${new Date(receivedAt).toLocaleTimeString("en-US", { timeZone: "America/Phoenix", hour: "numeric", minute: "2-digit", second: "2-digit" })} MST / ${Math.floor(age)}s ago`
    : `Fixed center: Phoenix, AZ / 33.4484, -112.0740 / ${source === "sample" ? (state.paused ? "sample motion paused" : "synthetic motion") : "waiting for a readable feed"}`);
  $("pause").disabled = source !== "sample";
  $("pause").setAttribute("aria-pressed", String(state.paused));
  setText($("pause"), state.paused ? "Resume sample" : "Pause sample");
  const wait = Math.max(0, Math.ceil((nextCheck - Date.now()) / 1000));
  $("refresh").disabled = state.mode === "sample" || loading || wait > 0;
  setText($("refresh"), loading ? "Checking..." : wait && state.mode !== "sample" ? `Check in ${wait}s` : "Check live data");
  setText($("traffic-count"), `${visible.length} / ${aircraft.length}`);
  $("flight-details").disabled = !focused;
  $("empty").hidden = visible.length > 0;
  renderRadarCard();
  renderTable();
  draw();
  if ($("details").open) renderDetails();
}

function renderRadarCard() {
  const card = $("radar-card");
  card.hidden = state.layout !== 0 || !state.radarCard || !focused;
  if (card.hidden) return;
  const ac = focused;
  card.dataset.side = screenPosition(ac, state.range, LAYOUTS[0]).x >= 160 ? "left" : "right";
  setText($("radar-card-call"), ac.call);
  const operator = ac.airline > 0 && ac.airline < 11 ? AIRLINES[ac.airline]
    : ac.owner || (ac.airline === 11 ? "OTHER AIRLINE" : "Operator not reported");
  setText($("radar-card-operator"), operator);
  $("radar-card-operator").title = operator;
  setText($("radar-card-registration"), ac.registration || "Unknown");
  setText($("radar-card-aircraft"), `${ac.type || "--"} / ${MAKES[ac.make]}`);
  setText($("radar-card-altitude"), altitude(ac));
  setText($("radar-card-speed"), speed(ac));
  setText($("radar-card-position"), `${distance(ac)} / ${number(ac.bearing)} deg`);
  setText($("radar-card-trip"), TRIP_LABELS[ac.kind]);
  $("radar-card-trip").style.color = colors[ac.kind];
  $("radar-card-details").setAttribute("aria-label", `Details for ${ac.call}`);
}

function renderTable() {
  const keep = new Set(visible.map(ac => ac.hex));
  for (const [hex, row] of rows) {
    if (!keep.has(hex)) { row.remove(); rows.delete(hex); }
  }
  const activeHex = document.activeElement?.dataset.hex;
  visible.forEach((ac, index) => {
    let row = rows.get(ac.hex);
    if (!row) {
      row = document.createElement("tr");
      for (let i = 0; i < 6; i++) row.append(document.createElement("td"));
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.hex = ac.hex;
      button.addEventListener("click", () => selectFlight(ac.hex));
      row.cells[0].append(button);
      rows.set(ac.hex, row);
    }
    const button = row.cells[0].firstChild;
    setText(button, ac.call);
    button.setAttribute("aria-label", `Select flight ${ac.call}`);
    button.setAttribute("aria-pressed", String(ac.hex === state.selected));
    row.classList.toggle("selected-row", ac.hex === state.selected);
    [ac.type, TRIP_LABELS[ac.kind], altitude(ac), speed(ac), distance(ac)].forEach((value, i) => setText(row.cells[i + 1], value));
    if ($("traffic").children[index] !== row) $("traffic").insertBefore(row, $("traffic").children[index] || null);
  });
  if (activeHex && document.activeElement?.dataset.hex !== activeHex) rows.get(activeHex)?.querySelector("button").focus({ preventScroll: true });
}

function text(value, x, y, color = "#e5efee", size = 6, maxWidth = 320 - x) {
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y - 1, maxWidth, size + 3); ctx.clip();
  ctx.fillStyle = color; ctx.font = `${size}px Consolas, monospace`; ctx.textBaseline = "top";
  ctx.fillText(String(value), x, y); ctx.restore();
}
function button(x, y, width, height, top, bottom = "", active = false) {
  ctx.fillStyle = active ? "#62e6c6" : "#112a33";
  ctx.fillRect(x, y, width, height);
  ctx.strokeStyle = active ? "#62e6c6" : "#527f8c"; ctx.lineWidth = .5;
  ctx.strokeRect(x, y, width, height);
  text(top, x + 3, y + (bottom ? 3 : 7), active ? "#08212a" : "#b9f4eb", 6, width - 5);
  if (bottom) text(bottom, x + 3, y + 13, active ? "#08212a" : "#f3ce75", 6, width - 5);
}
function draw() {
  ctx.setTransform(3, 0, 0, 3, 0, 0);
  ctx.fillStyle = "#06131b"; ctx.fillRect(0, 0, 320, 240);
  const layout = LAYOUTS[state.layout], controls = state.layout === 2;
  if (state.layout !== 0) {
    ctx.fillStyle = "#0c2029"; ctx.fillRect(201, controls ? 65 : 0, 119, controls ? 141 : 240);
  }
  if (controls) {
    ctx.fillStyle = "#10232b"; ctx.fillRect(0, 0, 320, 24);
    text("OPEN PLANE RADAR", 7, 4, "#62e6c6", 7);
    text(`${state.range} NM / NORTH UP / PHOENIX`, 7, 15, "#9cb4bf", 6);
    text(source.toUpperCase(), 216, 8, source === "live" ? "#62e6c6" : "#f3ce75");
    button(2, 27, 78, 24, TRIP_LABELS[state.trip], `${visible.length} IN VIEW`);
    button(82, 27, 44, 24, "ALL", "MAKES", !state.make);
    button(128, 27, 66, 24, "MAKE >", state.make ? MAKES[state.make] : "SELECT");
    button(196, 27, 54, 24, "ALL", "AIRLINES", !state.airline);
    button(252, 27, 66, 24, "AIRLINE >", state.airline === 10 ? "SUN CNTRY" : state.airline ? AIRLINES[state.airline] : "SELECT");
    text("TRIP ESTIMATES / NO ROUTE DATA", 4, 55, "#9cb4bf");
  } else {
    text(`${state.range} NM / ${TRIP_LABELS[state.trip]} / ${visible.length}`, 3, 3, "#9cb4bf");
    text(source === "sample" ? "FICTIONAL SAMPLE" : source.toUpperCase(), 3, 13, "#f3ce75");
    if (state.make || state.airline) text(`${MAKES[state.make]}/${AIRLINES[state.airline]}`, 3, 23, "#f3ce75", 5, 192);
  }
  ctx.lineWidth = .6; ctx.strokeStyle = "#284653";
  for (let ring = 1; ring <= 3; ring++) {
    ctx.beginPath(); ctx.arc(layout.x, layout.y, layout.radius * ring / 3, 0, 2 * Math.PI); ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(layout.x - layout.radius, layout.y); ctx.lineTo(layout.x + layout.radius, layout.y);
  ctx.moveTo(layout.x, layout.y - layout.radius); ctx.lineTo(layout.x, layout.y + layout.radius); ctx.stroke();
  text("N", layout.x - 2, layout.y - layout.radius - 8, "#9cb4bf");
  text("S", layout.x - 2, layout.y + layout.radius + 2, "#9cb4bf");
  text("W", layout.x - layout.radius - 7, layout.y - 3, "#9cb4bf");
  text("E", layout.x + layout.radius + 3, layout.y - 3, "#9cb4bf");
  ctx.fillStyle = "#62e6c6"; ctx.beginPath(); ctx.arc(layout.x, layout.y, 1.6, 0, 2 * Math.PI); ctx.fill();
  for (const ac of visible) {
    const point = screenPosition(ac, state.range, layout);
    ctx.beginPath(); ctx.moveTo(point.x, point.y); ctx.strokeStyle = "#365363";
    for (const previous of ac.trail) {
      if (previous.nm > state.range) break;
      const tail = screenPosition(previous, state.range, layout);
      ctx.lineTo(tail.x, tail.y);
    }
    ctx.stroke();
    ctx.save(); ctx.translate(point.x, point.y);
    ctx.fillStyle = colors[ac.kind];
    if (ac.heading === null) {
      ctx.font = "bold 9px Consolas, monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("?", 0, 0);
    } else {
      ctx.rotate(ac.heading * Math.PI / 180);
      ctx.fill(aircraftGlyph);
    }
    ctx.restore();
    if (ac.hex === state.selected) {
      ctx.strokeStyle = "#f3ce75"; ctx.lineWidth = .8; ctx.beginPath(); ctx.arc(point.x, point.y, 9, 0, 2 * Math.PI); ctx.stroke();
    }
  }
  if (state.layout !== 0) {
    const top = controls ? 68 : 34;
    if (focused) {
      text(TRIP_LABELS[focused.kind], 205, top, colors[focused.kind], 6);
      text(focused.call, 205, top + 16, "#f3ce75", 8);
      text(focused.registration, 205, top + 31);
      text(`${focused.type} / ${MAKES[focused.make]}`, 205, top + 44, "#e5efee", 6);
      text(focused.model, 205, top + 57, "#9cb4bf", 5.5);
      text(altitude(focused), 205, top + 69, "#e5efee", 7);
      text(speed(focused), 205, top + 82, "#e5efee", 7);
      text(`${distance(focused)} / ${number(focused.bearing)} deg`, 205, top + 95, "#9cb4bf", 6);
      if (controls) button(203, 179, 114, 22, "FLIGHT DETAILS");
      else {
        text(focused.heading === null ? "Heading unknown" : `${number(focused.heading)} deg / ${focused.headingSource.replace("_heading", "")}`, 205, top + 111, "#9cb4bf", 5.5);
        text("TAP PANEL FOR DETAILS", 205, top + 130, "#62e6c6", 5.5);
      }
    } else {
      text("No matching", 205, top + 15); text("aircraft.", 205, top + 28);
      text("Clear filters or", 205, top + 50, "#9cb4bf");
      text("increase range.", 205, top + 61, "#9cb4bf");
    }
    if (!controls) {
      text(`${state.range} NM / PHOENIX`, 205, 198, "#9cb4bf");
      text(source === "sample" ? "FICTIONAL SAMPLE" : providerName || "NO LIVE DATA", 205, 214, "#f3ce75");
    }
  }
  if (controls) {
    text(source === "sample" ? `FICTIONAL SAMPLE / ${state.paused ? "PAUSED" : "SYNTHETIC MOTION"}` : `${source.toUpperCase()} / ${providerName || "NO FEED"}`, 3, 208, "#f3ce75", 6);
    button(0, 218, 64, 22, "DATA");
    button(65, 218, 69, 22, "    -");
    button(135, 218, 64, 22, "    +");
    text(`${visible.length} AIRCRAFT`, 207, 225, "#62e6c6");
  }
  button(266, 1, 53, 21, layoutNames[state.layout]);
}

function openDetails() {
  if (!focused) return;
  detailTab = "flight";
  renderDetails();
  $("details").showModal();
}
function renderDetails() {
  document.querySelectorAll("[data-detail]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.detail === detailTab)));
  setText($("detail-title"), focused?.call || "Flight no longer in view");
  setText($("detail-source"), source === "sample" ? "FICTIONAL SAMPLE / FLIGHT DETAILS" : `${source.toUpperCase()} / ${providerName}`);
  const ac = focused;
  const fields = !ac ? [["Status", "No matching aircraft; close this card and adjust the filters."]] : detailTab === "flight" ? [
    ["Trip estimate", TRIP_LABELS[ac.kind]], ["Estimate basis", ac.basis],
    ["Altitude (barometric)", altitude(ac)], ["Ground speed", speed(ac)],
    ["Distance from Phoenix", distance(ac)], ["Bearing from Phoenix", `${number(ac.bearing)} deg`],
    ["Heading / track", ac.heading === null ? "Unknown" : `${number(ac.heading)} deg`],
    ["Heading source", { track: "Ground track", true_heading: "True heading (fallback)", mag_heading: "Magnetic heading (fallback, not true north)", unknown: "Not reported" }[ac.headingSource]],
    ["Vertical rate", ac.verticalRate === null ? "Unknown" : `${number(ac.verticalRate * (state.metric ? .3048 : 1))} ${state.metric ? "m/min" : "ft/min"}`],
    ["Position", `${number(ac.lat, 5)}, ${number(ac.lon, 5)}`],
    ["Position age", `${number(ac.seen + (source === "live" ? (Date.now() - receivedAt) / 1000 : 0))} seconds`]]
    : [["ICAO / hex", ac.hex], ["Registration", ac.registration], ["Type / model", `${ac.type} / ${ac.model}`],
      ["Make filter", MAKES[ac.make]], ["Airline brand estimate", ac.airline === 12 ? "Not an airline callsign" : `${AIRLINES[ac.airline]}${ac.regional ? " (regional affiliate)" : ""}`],
      ["Reported operator", ac.owner || "Not reported"], ["Reported description", ac.description || "Not reported"],
      ["Category", ac.category || "Not reported"], ["Year", ac.year || "Not reported"],
      ["Squawk", ac.squawk || "Not reported"], ["Emergency", ac.emergency || "Not reported"]];
  const fragment = document.createDocumentFragment();
  for (const [name, value] of fields) {
    const dt = document.createElement("dt"), dd = document.createElement("dd");
    dt.textContent = name; dd.textContent = value; fragment.append(dt, dd);
  }
  $("detail-fields").replaceChildren(fragment);
}

function changeRange(value) { state.range = Math.min(100, Math.max(5, value)); update(); }
function cycleMake() { state.make = nextSpecific(state.make, MAKES.length); update(); }
function cycleAirline() { state.airline = nextSpecific(state.airline, AIRLINES.length); update(); }
function setLayout(layout) {
  if (state.layout !== layout) state.radarCard = false;
  state.layout = layout;
  update();
}
function cycleLayout() { setLayout((state.layout + 1) % 3); }
function selectFlight(hex) {
  state.selected = hex;
  state.radarCard = state.layout === 0;
  update();
}
function clearRadarSelection() {
  state.selected = "";
  state.radarCard = false;
  update();
}
$("cycle-layout").addEventListener("click", cycleLayout);
document.querySelectorAll("button[data-layout]").forEach(button => button.addEventListener("click", () => setLayout(Number(button.dataset.layout))));
document.querySelectorAll("[data-trip]").forEach(button => button.addEventListener("click", () => { state.trip = button.dataset.trip; update(); }));
$("range-down").addEventListener("click", () => changeRange(state.range - 5));
$("range-up").addEventListener("click", () => changeRange(state.range + 5));
$("range").addEventListener("input", event => changeRange(Number(event.target.value)));
$("all-makes").addEventListener("click", () => { state.make = 0; update(); });
$("all-airlines").addEventListener("click", () => { state.airline = 0; update(); });
$("next-make").addEventListener("click", cycleMake);
$("next-airline").addEventListener("click", cycleAirline);
$("metric").addEventListener("change", event => { state.metric = event.target.checked; update(); });
$("pause").addEventListener("click", () => { state.paused = !state.paused; update(); });
$("flight-details").addEventListener("click", openDetails);
$("radar-card-details").addEventListener("click", openDetails);
$("close-details").addEventListener("click", () => $("details").close());
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && state.layout === 0 && !$("details").open) {
    event.preventDefault();
    clearRadarSelection();
  }
});
document.querySelectorAll("[data-detail]").forEach(button => button.addEventListener("click", () => { detailTab = button.dataset.detail; renderDetails(); }));
canvas.addEventListener("click", event => {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width * 320, y = (event.clientY - rect.top) / rect.height * 240;
  if (x >= 266 && y <= 22) { cycleLayout(); return; }
  if (state.layout === 2) {
    if (y >= 27 && y < 51) {
      if (x < 80) state.trip = TRIPS[(TRIPS.indexOf(state.trip) + 1) % 3];
      else if (x < 126) state.make = 0;
      else if (x < 194) state.make = nextSpecific(state.make, MAKES.length);
      else if (x < 250) state.airline = 0;
      else state.airline = nextSpecific(state.airline, AIRLINES.length);
      update(); return;
    }
    if (y >= 218) {
      if (x < 65) { $("data-mode").scrollIntoView({ block: "center" }); $("data-mode").focus(); }
      else if (x < 135) changeRange(state.range - 5);
      else if (x < 200) changeRange(state.range + 5);
      return;
    }
    if (x >= 203 && y >= 179 && y < 201) { openDetails(); return; }
  } else if (state.layout === 1 && x >= 202 && y >= 24) { openDetails(); return; }
  const targets = visible.map(ac => ({ ac, point: screenPosition(ac, state.range, LAYOUTS[state.layout]) }))
    .map(item => ({ ...item, distance: Math.hypot(x - item.point.x, y - item.point.y) })).sort((a, b) => a.distance - b.distance);
  if (targets[0]?.distance <= (state.layout === 0 ? 18 : 14)) selectFlight(targets[0].ac.hex);
  else if (state.layout === 0) clearRadarSelection();
});

function useSample(message) {
  if (source !== "sample") aircraft = sampleTraffic(sampleSeconds);
  source = "sample"; providerName = ""; statusMessage = message;
}
async function checkLive() {
  if (loading || state.mode === "sample") return;
  const eligible = providers.filter(provider => (providerReady.get(provider.name) || 0) <= Date.now());
  if (!eligible.length) {
    nextCheck = Math.min(...providerReady.values());
    statusMessage = source === "sample" ? "Fictional sample traffic. Live providers are cooling down; the next check is automatic." : "Live providers are cooling down; the next check is automatic.";
    update(); return;
  }
  loading = true;
  const epoch = ++requestEpoch;
  statusMessage = source === "sample" ? "Fictional sample traffic. Checking direct browser access to live providers..." : "Checking direct browser access to live providers...";
  update();
  const errors = [];
  for (const provider of eligible) {
    controller = new AbortController();
    const activeController = controller;
    const timeout = setTimeout(() => activeController.abort(), 10000);
    providerReady.set(provider.name, Date.now() + 180000);
    try {
      const response = await fetch(provider.url, { mode: "cors", credentials: "omit", referrerPolicy: "no-referrer", signal: activeController.signal });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const feed = parseFeed(await response.json());
      if (epoch !== requestEpoch) return;
      aircraft = withTrails(feed, source === "live" && providerName === provider.name ? aircraft : []);
      source = "live"; providerName = provider.name; receivedAt = Date.now();
      nextCheck = receivedAt + provider.interval;
      providerReady.set(provider.name, nextCheck);
      statusMessage = `Live Phoenix ADS-B from ${provider.name}. ${feed.length} fresh aircraft within 100 NM; filters apply locally.`;
      loading = false; controller = null; update(); return;
    } catch (error) {
      if (epoch !== requestEpoch) return;
      const reason = error.name === "AbortError" ? "request timed out" : error instanceof TypeError ? "browser/network/CORS blocked access" : error.message;
      errors.push(`${provider.name}: ${reason}`);
    } finally { clearTimeout(timeout); }
  }
  if (epoch !== requestEpoch) return;
  nextCheck = Math.min(...providers.map(provider => providerReady.get(provider.name) || Date.now() + 180000));
  const failure = `Live unavailable (${errors.join("; ")}).`;
  if (state.mode === "auto") useSample(`FICTIONAL SAMPLE FALLBACK. ${failure} No proxy or key is used. Retrying automatically.`);
  else { source = "none"; aircraft = []; providerName = ""; statusMessage = `${failure} Live-only mode: no sample traffic is shown.`; }
  loading = false; controller = null; update();
}
$("refresh").addEventListener("click", checkLive);
$("data-mode").addEventListener("change", event => {
  state.mode = event.target.value;
  requestEpoch++; controller?.abort(); controller = null; loading = false; nextCheck = 0;
  if (state.mode === "sample") useSample("FICTIONAL SAMPLE. All flights, identifiers, and motion are synthetic; no live requests in this mode.");
  else if (state.mode === "live" && source !== "live") { source = "none"; aircraft = []; statusMessage = "Live-only mode: checking providers. No sample traffic is shown."; }
  update();
  if (state.mode !== "sample") checkLive();
});
update();
checkLive();
setInterval(() => {
  const now = performance.now(), elapsed = (now - lastTick) / 1000;
  lastTick = now;
  if (source === "sample" && !state.paused && !document.hidden) {
    sampleSeconds += Math.min(elapsed, 2);
    aircraft = withTrails(sampleTraffic(sampleSeconds), aircraft);
  }
  if (!document.hidden) {
    if (state.mode !== "sample" && !loading && Date.now() >= nextCheck) checkLive();
    update();
  }
}, 1000);
