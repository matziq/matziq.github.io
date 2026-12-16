(function () {
    "use strict";

    const byId = id => document.getElementById(id);
    const drills = window.AB1_DATA?.drills;
    if (!drills?.length) {
        byId("campaign").innerHTML = '<p role="alert">Mission data could not load. Reload the page or check that assets/data/drills.js is available.</p>';
        return;
    }

    const labels = {
        "d1-requirements": "Data quality", "d1-adoption": "AI adoption",
        "d1-multiagent": "Multi-agent", "d1-knowledge": "Knowledge",
        "d1-prompts": "Prompts", "d1-roi": "Costs & ROI", "d1-build-buy": "Build or buy",
        "d2-dynamics-cx": "Dynamics 365", "d2-agent-types": "Agent types",
        "d2-apps-data": "Apps & data", "d2-studio-ext": "Extensions",
        "d2-m365-foundry": "Models", "d2-prebuilt": "Prebuilt agents",
        "d3-monitor": "Monitoring", "d3-testing": "Testing", "d3-alm": "Lifecycle",
        "d3-security": "Security", "d3-governance": "Governance"
    };
    const key = "quest:v1";
    const load = () => AB1.store.get(key, { missions: {}, best: 0 });
    let game = load();
    const record = d => game.missions[d.id];
    const number = d => String(drills.indexOf(d) + 1).padStart(2, "0");
    const count = d => record(d)?.won.length || 0;
    const cleared = d => count(d) === d.questions.length;
    const active = d => record(d) && record(d).at < record(d).items.length;
    const group = id => drills.filter(d => d.domain === id);
    const totalXP = () => drills.reduce((sum, d) => sum + count(d) * 10, 0);
    const level = xp => 1 + Math.floor(xp / 120);
    const milestones = [4, 6, 8];
    const stars = d => milestones.filter(n => count(d) >= n).length;
    const icon = name => `<svg class="glyph ${name}" aria-hidden="true"><use href="#${name}"/></svg>`;
    const starRow = d => `<span class="stars" aria-hidden="true">${[1, 2, 3].map(n =>
        `<span class="${stars(d) >= n ? "earned" : ""}">${icon("star")}</span>`).join("")}</span>`;

    function save(d) {
        game.last = d.id;
        byId("saveError").hidden = AB1.store.set(key, game);
    }

    function nextMission() {
        const last = drills.find(d => d.id === game.last);
        if (last && (active(last) || !cleared(last))) return last;
        return drills.find(active) || drills.find(d => !cleared(d));
    }

    function action(d) {
        if (active(d)) return "Resume";
        if (cleared(d)) return "Replay";
        return record(d) ? "Retry" : "Start";
    }

    function showMap() {
        byId("campaign").hidden = false;
        byId("mission").hidden = true;
        const next = nextMission();
        const xp = totalXP();
        const finished = drills.filter(cleared).length;
        const complete = finished === drills.length;
        const play = byId("play");
        byId("goal").textContent = complete
            ? "All three beacons are lit! Put your skills to the test in a timed practice exam."
            : "Master 18 missions to light the beacons of Plan, Design, and Deploy.";
        play.textContent = next ? `${action(next)} mission ${number(next)}` : "Practice exams";
        play.onclick = () => next ? openMission(next) : location.assign("exams.html");
        byId("inventory").innerHTML = `
            <div class="rank">${icon("gem")}<div><b>Level ${level(xp)}</b> <span>${xp.toLocaleString("en-US")} XP</span>
                <progress aria-label="Level progress" title="${complete ? "Max level" : `${120 - xp % 120} XP to the next level`}" max="120" value="${complete ? 120 : xp % 120}"></progress>
            </div></div>
            <div>${icon("star")}<div><b>${drills.reduce((sum, d) => sum + stars(d), 0)} / ${drills.length * 3}</b> Stars</div></div>
            <div>${icon("flame")}<div><b>${game.best}</b> Best combo</div></div>
            <div>${icon("flag")}<div><b>${finished} / ${drills.length}</b> Cleared</div></div>`;
        byId("map").innerHTML = AB1.DOMAINS.map(domain => {
            const sets = group(domain.id);
            const lit = sets.every(cleared);
            return `<section class="region ${domain.id} ${lit ? "lit" : ""}">
                <div class="region-name">${icon("beacon")}<div><h3>${domain.short}</h3>
                    <span>${lit ? "Beacon lit!" : `${sets.filter(cleared).length} / ${sets.length} cleared`}</span>
                </div></div>
                <div class="trail">${sets.map(d => `
                    <button type="button" class="node ${d === next ? "current" : ""} ${cleared(d) ? "cleared" : ""}"
                        data-id="${d.id}" title="${AB1.escapeHtml(d.title)}"
                        aria-label="${action(d)} mission ${number(d)}: ${AB1.escapeHtml(d.title)}, ${count(d)} of ${d.questions.length} mastered, ${stars(d)} stars">
                        <span class="stone">${number(d)}</span>${starRow(d)}
                        <span>${AB1.escapeHtml(labels[d.id] || d.title)}</span>
                        ${active(d) ? '<strong>Resume</strong>' : ""}
                    </button>`).join("")}</div>
            </section>`;
        }).join("");
    }

    function newRound(d) {
        const won = record(d)?.won || [];
        const remaining = d.questions.filter(q => !won.includes(q.n));
        const items = (remaining.length ? remaining : d.questions).map(q => q.n);
        for (let i = items.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [items[i], items[j]] = [items[j], items[i]];
        }
        game.missions[d.id] = { won, items, at: 0, earned: 0, right: 0, combo: 0 };
        save(d);
    }

    function openMission(d) {
        if (!active(d)) newRound(d);
        if (location.hash !== "#" + d.id) location.hash = d.id;
        else showMission(d);
    }

    function focusTop(target) {
        target.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: "instant" });
    }

    function showMission(d) {
        byId("campaign").hidden = true;
        const host = byId("mission");
        host.hidden = false;
        const run = record(d);
        const domain = AB1.domainById(d.domain);
        const xp = totalXP();
        host.innerHTML = `
            <div class="mission-nav"><a href="#map">&larr; Mission map</a>
                <span>${icon("gem")} Level ${level(xp)} &middot; ${xp} XP</span>
                <span>${icon("flame")} ${run.combo} combo</span>
            </div>
            <div class="stage ${domain.id}">
                <div class="stage-title">
                    <div class="eyeline">${domain.short} &nbsp; / &nbsp; Mission ${number(d)}</div>
                    <h1>${AB1.escapeHtml(d.title)}</h1>
                    <div class="mastery">${starRow(d)} ${count(d)} of ${d.questions.length} mastered</div>
                </div>
                <div id="round"></div>
            </div>`;
        if (active(d)) question(d, run);
        else results(d, run, domain);
        const feedback = byId("feedback");
        if (feedback) {
            feedback.focus({ preventScroll: true });
            feedback.scrollIntoView({ block: "nearest" });
        } else {
            focusTop(byId("round").querySelector("h2"));
        }
    }

    function question(d, run) {
        const q = d.questions.find(item => item.n === run.items[run.at]);
        const answered = run.pick !== undefined;
        const correct = run.pick === q.answer;
        const guide = AB1.TOPICS.find(t => t.obj.includes(q.objective));
        const last = run.at + 1 === run.items.length;
        byId("round").innerHTML = `
            <progress aria-label="Round progress" value="${run.at + Number(answered)}" max="${run.items.length}"></progress>
            <h2 tabindex="-1">Question ${run.at + 1} of ${run.items.length} &middot; Objective ${q.objective}</h2>
            <div class="prompt">${q.prompt}</div>
            <div class="answers">${q.choices.map((text, i) => {
                const right = answered && i === q.answer;
                const picked = run.pick === i;
                return `<button type="button" class="answer ${right ? "right" : picked ? "wrong" : ""}" ${answered ? "disabled" : ""}>
                    <b>${"ABCD"[i]}</b><span>${AB1.escapeHtml(text)}</span>
                    ${right || picked ? `<strong>${right ? "Correct" : "Your pick"}</strong>` : ""}</button>`;
            }).join("")}</div>
            ${answered ? `<div tabindex="-1" id="feedback" class="${correct ? "right" : "wrong"}">
                <h3>${correct ? (run.gained ? "Correct! +10 XP" : "Correct! Already mastered") :
                    `Not quite. ${"ABCD"[q.answer]} is correct.`}</h3>
                ${run.gained && milestones.includes(count(d)) ? `<strong class="reward">${icon("star")} Star ${stars(d)} of 3 earned!</strong>` : ""}
                ${run.gained && totalXP() % 120 === 0 ? `<strong class="reward">Level up! You reached level ${level(totalXP())}.</strong>` : ""}
                ${run.combo >= 3 ? `<strong class="reward">${icon("flame")} ${run.combo} in a row!</strong>` : ""}
                ${q.explanation}
                <div class="btn-row"><button type="button" class="play" id="next">${last ? "See results" : "Next question"}</button>
                <a href="${guide.page}">Study objective ${q.objective}</a></div>
            </div>` : ""}`;
        if (answered) {
            byId("next").onclick = () => {
                run.at++;
                delete run.pick;
                save(d);
                showMission(d);
            };
            return;
        }
        document.querySelectorAll(".answer").forEach((button, i) => {
            button.onclick = () => {
                if (run.pick !== undefined) return;
                run.pick = i;
                run.gained = i === q.answer && !run.won.includes(q.n);
                if (run.gained) {
                    run.won.push(q.n);
                    run.earned += 10;
                }
                if (i === q.answer) {
                    run.right++;
                    run.combo++;
                    game.best = Math.max(game.best, run.combo);
                } else run.combo = 0;
                save(d);
                showMission(d);
            };
        });
    }

    function results(d, run, domain) {
        const missing = d.questions.length - count(d);
        const next = missing ? d : nextMission();
        const lit = group(domain.id).every(cleared);
        const title = missing ? "Round complete" : drills.every(cleared) ? "All three beacons lit!" :
            lit ? `${domain.short} beacon lit!` : "Mission cleared!";
        byId("round").innerHTML = `<div class="summary">
            ${starRow(d)}<h2 tabindex="-1">${title}</h2>
            <p>${run.right} of ${run.items.length} correct this round (${AB1.pctOf(run.right, run.items.length)}%) &middot; <b>+${run.earned} XP</b></p>
            <p>${missing ? `You have ${missing} question${missing === 1 ? "" : "s"} left to master. Your correct answers are banked.` :
                "All questions mastered. Replays count toward your best combo."}</p>
            <div class="btn-row">${next ? `<button class="play" id="continue" type="button">${missing ? "Retry missed questions" :
                `${action(next)} mission ${number(next)}`}</button>` : '<a class="play" href="exams.html">Try a practice exam</a>'}
                <a href="${domain.page}">${domain.short} study guide</a>
                <a href="#map">Mission map</a>
            </div></div>`;
        if (next) byId("continue").onclick = () => openMission(next);
    }

    function route() {
        const d = drills.find(item => "#" + item.id === location.hash);
        if (d) {
            if (!record(d)) newRound(d);
            showMission(d);
        } else {
            showMap();
            if (location.hash === "#map") {
                const node = Array.from(byId("map").querySelectorAll(".node")).find(n => n.dataset.id === game.last);
                if (node) node.focus();
            }
        }
    }

    byId("rules").onclick = () => byId("instructions").showModal();
    byId("map").onclick = event => {
        const node = event.target.closest(".node");
        if (node) openMission(drills.find(d => d.id === node.dataset.id));
    };
    window.addEventListener("hashchange", route);
    // A study guide can send the player back to the game in another tab or history entry.
    function refresh() {
        if (!byId("saveError").hidden) return;
        game = load();
        route();
    }
    window.addEventListener("pageshow", event => { if (event.persisted) refresh(); });
    window.addEventListener("storage", event => { if (event.key === "ab100:" + key) refresh(); });
    route();
})();
