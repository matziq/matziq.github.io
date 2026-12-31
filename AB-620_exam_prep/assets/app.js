/* ============================================================
   AB-620 Exam Prep  |  shared app script
   Everything on the site is calculated from one number: the
   exam date the user picks. Change it and the countdown, the
   study plan length, every day's date, and the practice-exam
   schedule all recompute.
   ============================================================ */
(function (global) {
    "use strict";

    var AB6 = global.AB6 = global.AB6 || {};

    AB6.EXAM_CODE = "AB-620";
    AB6.EXAM_NAME = "Designing and Building Integrated AI Solutions in Copilot Studio";
    AB6.VENDOR = "Microsoft";
    AB6.DELIVERED_BY = "Pearson VUE";
    AB6.PASS_SCORE = 700;
    AB6.SCALE_MIN = 1;
    AB6.SCALE_MAX = 1000;
    AB6.EXAM_MINUTES = 120;
    AB6.PRACTICE_QUESTIONS = 60;
    AB6.PRACTICE_MINUTES = 120;
    AB6.SKILLS_DATE = "December 18, 2026";
    AB6.DOMAINS = [
  {
    "id": "plan",
    "num": "1",
    "short": "Plan & configure",
    "name": "Plan and configure agent solutions",
    "full": "Plan and configure agent solutions",
    "weight": "50\u201355%",
    "q": 31,
    "pct": 51.7,
    "page": "plan-configure.html",
    "cls": "teal"
  },
  {
    "id": "integrate",
    "num": "2",
    "short": "Integrate & extend",
    "name": "Integrate and extend agents in Copilot Studio",
    "full": "Integrate and extend agents in Copilot Studio",
    "weight": "20\u201325%",
    "q": 13,
    "pct": 21.7,
    "page": "integrate-extend.html",
    "cls": "amber"
  },
  {
    "id": "manage",
    "num": "3",
    "short": "Test & manage",
    "name": "Test and manage agents",
    "full": "Test and manage agents",
    "weight": "25\u201330%",
    "q": 16,
    "pct": 26.7,
    "page": "test-manage.html",
    "cls": "good"
  }
];
    AB6.TOPICS = [
  {
    "id": "identity",
    "name": "Identity and delegated access",
    "domain": "plan",
    "obj": [
      "1.1"
    ],
    "q": 4,
    "weight": "50\u201355%",
    "page": "plan-configure.html#identity",
    "cls": "teal"
  },
  {
    "id": "deployment",
    "name": "Channels and audiences",
    "domain": "plan",
    "obj": [
      "1.2"
    ],
    "q": 4,
    "weight": "50\u201355%",
    "page": "plan-configure.html#deployment",
    "cls": "teal"
  },
  {
    "id": "governance",
    "name": "Governance and responsible AI",
    "domain": "plan",
    "obj": [
      "1.3"
    ],
    "q": 3,
    "weight": "50\u201355%",
    "page": "plan-configure.html#governance",
    "cls": "teal"
  },
  {
    "id": "workflows",
    "name": "Workflow contracts and connector actions",
    "domain": "plan",
    "obj": [
      "1.4"
    ],
    "q": 3,
    "weight": "50\u201355%",
    "page": "plan-configure.html#workflows",
    "cls": "teal"
  },
  {
    "id": "human-review",
    "name": "Human approvals and error paths",
    "domain": "plan",
    "obj": [
      "1.5"
    ],
    "q": 3,
    "weight": "50\u201355%",
    "page": "plan-configure.html#human-review",
    "cls": "teal"
  },
  {
    "id": "skills",
    "name": "Create and upload reusable skills",
    "domain": "plan",
    "obj": [
      "1.6"
    ],
    "q": 4,
    "weight": "50\u201355%",
    "page": "plan-configure.html#skills",
    "cls": "teal"
  },
  {
    "id": "instructions",
    "name": "Instructions, safety, and access",
    "domain": "plan",
    "obj": [
      "1.7"
    ],
    "q": 3,
    "weight": "50\u201355%",
    "page": "plan-configure.html#instructions",
    "cls": "teal"
  },
  {
    "id": "memory",
    "name": "Memory and model selection",
    "domain": "plan",
    "obj": [
      "1.8"
    ],
    "q": 3,
    "weight": "50\u201355%",
    "page": "plan-configure.html#memory",
    "cls": "teal"
  },
  {
    "id": "planning",
    "name": "Enterprise integration and reusable design",
    "domain": "plan",
    "obj": [
      "1.9"
    ],
    "q": 4,
    "weight": "50\u201355%",
    "page": "plan-configure.html#planning",
    "cls": "teal"
  },
  {
    "id": "connectors",
    "name": "Copilot connectors and action connectors",
    "domain": "integrate",
    "obj": [
      "2.1"
    ],
    "q": 3,
    "weight": "20\u201325%",
    "page": "integrate-extend.html#connectors",
    "cls": "amber"
  },
  {
    "id": "mcp",
    "name": "Model Context Protocol tools",
    "domain": "integrate",
    "obj": [
      "2.2"
    ],
    "q": 3,
    "weight": "20\u201325%",
    "page": "integrate-extend.html#mcp",
    "cls": "amber"
  },
  {
    "id": "enterprise-data",
    "name": "Foundry IQ and Fabric IQ",
    "domain": "integrate",
    "obj": [
      "2.3"
    ],
    "q": 4,
    "weight": "20\u201325%",
    "page": "integrate-extend.html#enterprise-data",
    "cls": "amber"
  },
  {
    "id": "multi-agent",
    "name": "Connected agents and collaboration",
    "domain": "integrate",
    "obj": [
      "2.4"
    ],
    "q": 3,
    "weight": "20\u201325%",
    "page": "integrate-extend.html#multi-agent",
    "cls": "amber"
  },
  {
    "id": "test-sets",
    "name": "Build representative evaluation test sets",
    "domain": "manage",
    "obj": [
      "3.1"
    ],
    "q": 4,
    "weight": "25\u201330%",
    "page": "test-manage.html#test-sets",
    "cls": "good"
  },
  {
    "id": "methods",
    "name": "Choose suitable evaluation methods",
    "domain": "manage",
    "obj": [
      "3.2"
    ],
    "q": 3,
    "weight": "25\u201330%",
    "page": "test-manage.html#methods",
    "cls": "good"
  },
  {
    "id": "results",
    "name": "Interpret results and compare models",
    "domain": "manage",
    "obj": [
      "3.3"
    ],
    "q": 3,
    "weight": "25\u201330%",
    "page": "test-manage.html#results",
    "cls": "good"
  },
  {
    "id": "solutions",
    "name": "Solutions and environment-specific configuration",
    "domain": "manage",
    "obj": [
      "3.4"
    ],
    "q": 3,
    "weight": "25\u201330%",
    "page": "test-manage.html#solutions",
    "cls": "good"
  },
  {
    "id": "pipelines",
    "name": "Deployment pipelines and release gates",
    "domain": "manage",
    "obj": [
      "3.5"
    ],
    "q": 3,
    "weight": "25\u201330%",
    "page": "test-manage.html#pipelines",
    "cls": "good"
  }
];

    AB6.topicByName = function (name) {
        for (var i = 0; i < AB6.TOPICS.length; i++) {
            if (AB6.TOPICS[i].name === name) return AB6.TOPICS[i];
        }
        return null;
    };

    AB6.domainById = function (id) {
        for (var i = 0; i < AB6.DOMAINS.length; i++) {
            if (AB6.DOMAINS[i].id === id) return AB6.DOMAINS[i];
        }
        return null;
    };

    AB6.OBJECTIVES = {
  "1.1": "Identity and delegated access",
  "1.2": "Channels and audiences",
  "1.3": "Governance and responsible AI",
  "1.4": "Workflow contracts and connector actions",
  "1.5": "Human approvals and error paths",
  "1.6": "Create and upload reusable skills",
  "1.7": "Instructions, safety, and access",
  "1.8": "Memory and model selection",
  "1.9": "Enterprise integration and reusable design",
  "2.1": "Copilot connectors and action connectors",
  "2.2": "Model Context Protocol tools",
  "2.3": "Foundry IQ and Fabric IQ",
  "2.4": "Connected agents and collaboration",
  "3.1": "Build representative evaluation test sets",
  "3.2": "Choose suitable evaluation methods",
  "3.3": "Interpret results and compare models",
  "3.4": "Solutions and environment-specific configuration",
  "3.5": "Deployment pipelines and release gates"
};

    // Microsoft does not publish a raw-to-scaled conversion.
    AB6.rawPercent = function (right, total) {
        return total > 0 ? right / total * 100 : 0;
    };
    AB6.passMark = function () { return AB6.PASS_SCORE; };

    /* ---------- storage ---------- */
    var PREFIX = "ab620:";
    AB6.store = {
        get: function (key, fallback) {
            try {
                var v = global.localStorage.getItem(PREFIX + key);
                return v === null ? fallback : JSON.parse(v);
            } catch (e) { return fallback; }
        },
        set: function (key, value) {
            try { global.localStorage.setItem(PREFIX + key, JSON.stringify(value)); return true; }
            catch (e) { return false; }
        },
        remove: function (key) {
            try { global.localStorage.removeItem(PREFIX + key); } catch (e) { /* ignore */ }
        },
        keys: function () {
            var out = [];
            try {
                for (var i = 0; i < global.localStorage.length; i++) {
                    var k = global.localStorage.key(i);
                    if (k && k.indexOf(PREFIX) === 0) out.push(k.slice(PREFIX.length));
                }
            } catch (e) { /* ignore */ }
            return out;
        }
    };

    /* ============================================================
       DATES  --  the single source of truth for the whole site
       ============================================================ */
    var DAY_MS = 86400000;
    var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var MONS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var MONS_LONG = ["January", "February", "March", "April", "May", "June", "July",
        "August", "September", "October", "November", "December"];

    function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }

    AB6.DEFAULT_LEAD_DAYS = 21;   // used when nothing has been chosen yet
    AB6.MAX_PLAN_DAYS = 45;       // longest plan the generator will build
    AB6.today = function () { return startOfDay(new Date()); };

    AB6.parseISO = function (s) {
        if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(String(s))) return null;
        var p = String(s).split("-");
        var d = new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
        return isNaN(d.getTime()) || AB6.toISO(d) !== s ? null : d;
    };

    AB6.toISO = function (d) {
        function pad(n) { return (n < 10 ? "0" : "") + n; }
        return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
    };

    /* The stored value, or null if the user has not chosen one yet. */
    AB6.storedExamISO = function () {
        var v = AB6.store.get("examDate", null);
        return AB6.parseISO(v) ? v : null;
    };

    AB6.hasExamDate = function () { return !!AB6.storedExamISO(); };

    /* Always returns a usable date. Falls back to a default so that every
       page renders sensibly before the user has picked anything. */
    AB6.examDate = function () {
        var iso = AB6.storedExamISO();
        if (iso) return AB6.parseISO(iso);
        var d = AB6.today();
        d.setDate(d.getDate() + AB6.DEFAULT_LEAD_DAYS);
        return d;
    };

    AB6.examISO = function () { return AB6.toISO(AB6.examDate()); };

    AB6.setExamDate = function (iso) {
        var d = AB6.parseISO(iso);
        if (!d) return false;
        AB6.store.set("examDate", AB6.toISO(d));
        planCache = null;
        return true;
    };

    AB6.clearExamDate = function () {
        AB6.store.remove("examDate");
        planCache = null;
    };

    /* Whole days between today and exam day. 0 means the exam is today. */
    AB6.daysLeft = function () {
        return Math.max(0, Math.round((startOfDay(AB6.examDate()) - AB6.today()) / DAY_MS));
    };

    AB6.isPast = function () {
        return (startOfDay(AB6.examDate()) - AB6.today()) < 0;
    };

    /* Study days available: today through the day before the exam. */
    AB6.studyDaysAvailable = function () { return AB6.daysLeft(); };

    /* Plan length, capped so a very distant exam does not produce a
       200-day wall of tasks. */
    AB6.planLength = function () {
        return Math.min(AB6.MAX_PLAN_DAYS, AB6.studyDaysAvailable());
    };

    /* The plan always ends the day before the exam. */
    AB6.planStart = function () {
        var d = startOfDay(AB6.examDate());
        d.setDate(d.getDate() - AB6.planLength());
        return d;
    };

    /* Days of runway before the plan begins, when the exam is far out. */
    AB6.runwayDays = function () {
        return Math.max(0, AB6.studyDaysAvailable() - AB6.planLength());
    };

    AB6.currentPlanDay = function () {
        return Math.round((AB6.today() - AB6.planStart()) / DAY_MS) + 1;
    };

    AB6.dateForDay = function (n) {
        var d = new Date(AB6.planStart().getTime());
        d.setDate(d.getDate() + (n - 1));
        return d;
    };

    AB6.fmtDate = function (d) { return DAYS[d.getDay()] + ", " + MONS[d.getMonth()] + " " + d.getDate(); };
    AB6.fmtShort = function (d) { return MONS[d.getMonth()] + " " + d.getDate(); };
    AB6.fmtLong = function (d) {
        return DAYS[d.getDay()] + ", " + MONS_LONG[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear();
    };
    AB6.dayName = function (d) { return DAYS[d.getDay()]; };

    AB6.fmtClock = function (totalSeconds) {
        var s = Math.max(0, Math.round(totalSeconds));
        var m = Math.floor(s / 60);
        var r = s % 60;
        return m + ":" + (r < 10 ? "0" : "") + r;
    };

    /* ============================================================
       THE STUDY PLAN GENERATOR
       A fixed library of study blocks is stretched or compressed to
       fit however many days the chosen exam date leaves.
       ============================================================ */

    /* tag: exam | review | study | drill | cards | lab | logistics */
    var HEAD = [
  {
    "id": "orient",
    "focus": "Orient to the exam and set up your practice environment",
    "min": 35,
    "tasks": [
      {
        "tag": "study",
        "pri": 1,
        "text": "Confirm the official blueprint and the scoring distinction: a scaled 700 is not 70% correct.",
        "href": "index.html#exam-facts"
      },
      {
        "tag": "logistics",
        "pri": 1,
        "text": "Confirm your Pearson VUE booking and check the sandbox. For online testing, run the provider's system check in advance.",
        "href": "index.html#exam-day"
      }
    ]
  },
  {
    "id": "exam1",
    "focus": "Practice Exam 1: cold baseline",
    "min": 120,
    "tasks": [
      {
        "tag": "exam",
        "pri": 1,
        "text": "Take Practice Exam 1: 60 original questions in 120 minutes.",
        "href": "practice-exam-1.html"
      }
    ],
    "isExam": true
  },
  {
    "id": "repair1",
    "focus": "Review Practice Exam 1",
    "min": 50,
    "tasks": [
      {
        "tag": "review",
        "pri": 1,
        "text": "Review missed and guessed answers. Write the rule that would have changed your decision.",
        "href": "practice-exam-1.html"
      },
      {
        "tag": "cards",
        "pri": 2,
        "text": "Log your two most important misses and drill the weakest objective.",
        "href": "tools.html#errorlog"
      }
    ],
    "isReview": true
  }
];
    var MID = [
  {
    "id": "planning",
    "focus": "Enterprise design and identity",
    "min": 54,
    "tasks": [
      {
        "tag": "study",
        "pri": 1,
        "text": "Study Enterprise integration and reusable design and explain the key decision out loud.",
        "href": "plan-configure.html#planning"
      },
      {
        "tag": "drill",
        "pri": 2,
        "text": "Run the short drill and review the distractors.",
        "href": "drills.html?set=planning"
      },
      {
        "tag": "study",
        "pri": 1,
        "text": "Study Identity and delegated access and explain the key decision out loud.",
        "href": "plan-configure.html#identity"
      },
      {
        "tag": "drill",
        "pri": 2,
        "text": "Run the short drill and review the distractors.",
        "href": "drills.html?set=identity"
      },
      {
        "tag": "lab",
        "pri": 3,
        "text": "Draw the caller, retrieval identity, and action connection for one business request. Name the control that rejects unauthorized access.",
        "href": ""
      }
    ]
  },
  {
    "id": "deployment",
    "focus": "Channels, governance, and audience safety",
    "min": 54,
    "tasks": [
      {
        "tag": "study",
        "pri": 1,
        "text": "Study Channels and audiences and explain the key decision out loud.",
        "href": "plan-configure.html#deployment"
      },
      {
        "tag": "drill",
        "pri": 2,
        "text": "Run the short drill and review the distractors.",
        "href": "drills.html?set=deployment"
      },
      {
        "tag": "study",
        "pri": 1,
        "text": "Study Governance and responsible AI and explain the key decision out loud.",
        "href": "plan-configure.html#governance"
      },
      {
        "tag": "drill",
        "pri": 2,
        "text": "Run the short drill and review the distractors.",
        "href": "drills.html?set=governance"
      }
    ]
  },
  {
    "id": "workflows",
    "focus": "Workflow contracts, approvals, and recovery",
    "min": 54,
    "tasks": [
      {
        "tag": "study",
        "pri": 1,
        "text": "Study Workflow contracts and connector actions and explain the key decision out loud.",
        "href": "plan-configure.html#workflows"
      },
      {
        "tag": "drill",
        "pri": 2,
        "text": "Run the short drill and review the distractors.",
        "href": "drills.html?set=workflows"
      },
      {
        "tag": "study",
        "pri": 1,
        "text": "Study Human approvals and error paths and explain the key decision out loud.",
        "href": "plan-configure.html#human-review"
      },
      {
        "tag": "drill",
        "pri": 2,
        "text": "Run the short drill and review the distractors.",
        "href": "drills.html?set=human-review"
      },
      {
        "tag": "lab",
        "pri": 3,
        "text": "In a permitted sandbox, sketch a read-only action with typed inputs, explicit result status, and one failed run.",
        "href": ""
      }
    ]
  },
  {
    "id": "skills",
    "focus": "Skills and agent instructions",
    "min": 54,
    "tasks": [
      {
        "tag": "study",
        "pri": 1,
        "text": "Study Create and upload reusable skills and explain the key decision out loud.",
        "href": "plan-configure.html#skills"
      },
      {
        "tag": "drill",
        "pri": 2,
        "text": "Run the short drill and review the distractors.",
        "href": "drills.html?set=skills"
      },
      {
        "tag": "study",
        "pri": 1,
        "text": "Study Instructions, safety, and access and explain the key decision out loud.",
        "href": "plan-configure.html#instructions"
      },
      {
        "tag": "drill",
        "pri": 2,
        "text": "Run the short drill and review the distractors.",
        "href": "drills.html?set=instructions"
      },
      {
        "tag": "lab",
        "pri": 3,
        "text": "Create or inspect a small skill in a supported sandbox harness. Test an intended request and a realistic near miss.",
        "href": ""
      }
    ]
  },
  {
    "id": "memory",
    "focus": "Memory and model selection",
    "min": 42,
    "tasks": [
      {
        "tag": "study",
        "pri": 1,
        "text": "Study Memory and model selection and explain the key decision out loud.",
        "href": "plan-configure.html#memory"
      },
      {
        "tag": "drill",
        "pri": 2,
        "text": "Run the short drill and review the distractors.",
        "href": "drills.html?set=memory"
      }
    ]
  },
  {
    "id": "connectors",
    "focus": "Connectors and MCP tools",
    "min": 54,
    "tasks": [
      {
        "tag": "study",
        "pri": 1,
        "text": "Study Copilot connectors and action connectors and explain the key decision out loud.",
        "href": "integrate-extend.html#connectors"
      },
      {
        "tag": "drill",
        "pri": 2,
        "text": "Run the short drill and review the distractors.",
        "href": "drills.html?set=connectors"
      },
      {
        "tag": "study",
        "pri": 1,
        "text": "Study Model Context Protocol tools and explain the key decision out loud.",
        "href": "integrate-extend.html#mcp"
      },
      {
        "tag": "drill",
        "pri": 2,
        "text": "Run the short drill and review the distractors.",
        "href": "drills.html?set=mcp"
      }
    ]
  },
  {
    "id": "exam2",
    "focus": "Practice Exam 2: checkpoint",
    "min": 120,
    "tasks": [
      {
        "tag": "exam",
        "pri": 1,
        "text": "Take Practice Exam 2: 60 original questions in 120 minutes.",
        "href": "practice-exam-2.html"
      }
    ],
    "isExam": true
  },
  {
    "id": "repair2",
    "focus": "Review Practice Exam 2",
    "min": 50,
    "tasks": [
      {
        "tag": "review",
        "pri": 1,
        "text": "Review missed and guessed answers. Write the rule that would have changed your decision.",
        "href": "practice-exam-2.html"
      },
      {
        "tag": "cards",
        "pri": 2,
        "text": "Log your two most important misses and drill the weakest objective.",
        "href": "tools.html#errorlog"
      }
    ],
    "isReview": true
  },
  {
    "id": "enterprise-data",
    "focus": "Grounding and specialist handoffs",
    "min": 54,
    "tasks": [
      {
        "tag": "study",
        "pri": 1,
        "text": "Study Foundry IQ and Fabric IQ and explain the key decision out loud.",
        "href": "integrate-extend.html#enterprise-data"
      },
      {
        "tag": "drill",
        "pri": 2,
        "text": "Run the short drill and review the distractors.",
        "href": "drills.html?set=enterprise-data"
      },
      {
        "tag": "study",
        "pri": 1,
        "text": "Study Connected agents and collaboration and explain the key decision out loud.",
        "href": "integrate-extend.html#multi-agent"
      },
      {
        "tag": "drill",
        "pri": 2,
        "text": "Run the short drill and review the distractors.",
        "href": "drills.html?set=multi-agent"
      },
      {
        "tag": "lab",
        "pri": 3,
        "text": "Compare how a policy question and a governed sales metric would be grounded. Name the source owner and access test.",
        "href": ""
      }
    ]
  },
  {
    "id": "test-sets",
    "focus": "Evaluation sets and methods",
    "min": 54,
    "tasks": [
      {
        "tag": "study",
        "pri": 1,
        "text": "Study Build representative evaluation test sets and explain the key decision out loud.",
        "href": "test-manage.html#test-sets"
      },
      {
        "tag": "drill",
        "pri": 2,
        "text": "Run the short drill and review the distractors.",
        "href": "drills.html?set=test-sets"
      },
      {
        "tag": "study",
        "pri": 1,
        "text": "Study Choose suitable evaluation methods and explain the key decision out loud.",
        "href": "test-manage.html#methods"
      },
      {
        "tag": "drill",
        "pri": 2,
        "text": "Run the short drill and review the distractors.",
        "href": "drills.html?set=methods"
      },
      {
        "tag": "lab",
        "pri": 3,
        "text": "Write six labeled cases for one agent: two common, two ambiguous, one restricted, and one upstream failure.",
        "href": ""
      }
    ]
  },
  {
    "id": "results",
    "focus": "Interpret results and compare models",
    "min": 42,
    "tasks": [
      {
        "tag": "study",
        "pri": 1,
        "text": "Study Interpret results and compare models and explain the key decision out loud.",
        "href": "test-manage.html#results"
      },
      {
        "tag": "drill",
        "pri": 2,
        "text": "Run the short drill and review the distractors.",
        "href": "drills.html?set=results"
      },
      {
        "tag": "lab",
        "pri": 3,
        "text": "Compare model candidates with the same prompts and tool state. Choose a release-blocking failure type ahead of time.",
        "href": ""
      }
    ]
  },
  {
    "id": "solutions",
    "focus": "Solutions, pipelines, and release validation",
    "min": 54,
    "tasks": [
      {
        "tag": "study",
        "pri": 1,
        "text": "Study Solutions and environment-specific configuration and explain the key decision out loud.",
        "href": "test-manage.html#solutions"
      },
      {
        "tag": "drill",
        "pri": 2,
        "text": "Run the short drill and review the distractors.",
        "href": "drills.html?set=solutions"
      },
      {
        "tag": "study",
        "pri": 1,
        "text": "Study Deployment pipelines and release gates and explain the key decision out loud.",
        "href": "test-manage.html#pipelines"
      },
      {
        "tag": "drill",
        "pri": 2,
        "text": "Run the short drill and review the distractors.",
        "href": "drills.html?set=pipelines"
      },
      {
        "tag": "lab",
        "pri": 3,
        "text": "Draw Dev \u2192 Test \u2192 Prod and identify the deployment gate, nonsecret config, target bindings, and smoke-test owner.",
        "href": ""
      }
    ]
  }
];
    var TAIL = [
  {
    "id": "exam3",
    "focus": "Practice Exam 3: dress rehearsal",
    "min": 120,
    "tasks": [
      {
        "tag": "exam",
        "pri": 1,
        "text": "Take Practice Exam 3: 60 original questions in 120 minutes.",
        "href": "practice-exam-3.html"
      }
    ],
    "isExam": true
  },
  {
    "id": "repair3",
    "focus": "Review Practice Exam 3",
    "min": 50,
    "tasks": [
      {
        "tag": "review",
        "pri": 1,
        "text": "Review missed and guessed answers. Write the rule that would have changed your decision.",
        "href": "practice-exam-3.html"
      },
      {
        "tag": "cards",
        "pri": 2,
        "text": "Log your two most important misses and drill the weakest objective.",
        "href": "tools.html#errorlog"
      }
    ],
    "isReview": true
  },
  {
    "id": "taper",
    "focus": "Light recall and exam logistics",
    "min": 25,
    "tasks": [
      {
        "tag": "cards",
        "pri": 1,
        "text": "Review the missed-only deck. Stop at the time you planned.",
        "href": "tools.html#flashcards"
      },
      {
        "tag": "logistics",
        "pri": 1,
        "text": "Confirm the time, ID, check-in route, and accommodations in the appointment confirmation.",
        "href": "index.html#exam-day"
      }
    ],
    "isRest": true
  }
];
    var REINFORCE = [
  {
    "id": "reinforce-plan",
    "focus": "Reinforce design decisions",
    "min": 35,
    "tasks": [
      {
        "tag": "drill",
        "pri": 1,
        "text": "Redo one weak set without notes, then explain each miss in your own words.",
        "href": "drills.html"
      },
      {
        "tag": "cards",
        "pri": 2,
        "text": "Use the missed-only deck, then write one distinguishing rule.",
        "href": "tools.html#flashcards"
      }
    ],
    "isExtra": true
  },
  {
    "id": "reinforce-integrate",
    "focus": "Reinforce tool and grounding choices",
    "min": 35,
    "tasks": [
      {
        "tag": "drill",
        "pri": 1,
        "text": "Redo one weak set without notes, then explain each miss in your own words.",
        "href": "drills.html"
      },
      {
        "tag": "cards",
        "pri": 2,
        "text": "Use the missed-only deck, then write one distinguishing rule.",
        "href": "tools.html#flashcards"
      }
    ],
    "isExtra": true
  },
  {
    "id": "reinforce-manage",
    "focus": "Reinforce evaluation and ALM",
    "min": 35,
    "tasks": [
      {
        "tag": "drill",
        "pri": 1,
        "text": "Redo one weak set without notes, then explain each miss in your own words.",
        "href": "drills.html"
      },
      {
        "tag": "cards",
        "pri": 2,
        "text": "Use the missed-only deck, then write one distinguishing rule.",
        "href": "tools.html#flashcards"
      }
    ],
    "isExtra": true
  }
];
    var CRAM = [
  {
    "id": "triage-design",
    "focus": "Triage: agent design and workflow controls",
    "min": 45,
    "tasks": [
      {
        "tag": "study",
        "pri": 1,
        "text": "Review identity, approvals, tool contracts, and skill routing.",
        "href": "plan-configure.html"
      },
      {
        "tag": "drill",
        "pri": 1,
        "text": "Drill approvals and failure paths.",
        "href": "drills.html?set=human-review"
      }
    ]
  },
  {
    "id": "triage-tools",
    "focus": "Triage: integrations and release tests",
    "min": 40,
    "tasks": [
      {
        "tag": "study",
        "pri": 1,
        "text": "Compare grounding, tool execution, and delegation.",
        "href": "integrate-extend.html"
      },
      {
        "tag": "study",
        "pri": 1,
        "text": "Review evaluation criteria and environment bindings.",
        "href": "test-manage.html"
      }
    ]
  },
  {
    "id": "taper",
    "focus": "Light recall and exam logistics",
    "min": 25,
    "tasks": [
      {
        "tag": "cards",
        "pri": 1,
        "text": "Review the missed-only deck. Stop at the time you planned.",
        "href": "tools.html#flashcards"
      },
      {
        "tag": "logistics",
        "pri": 1,
        "text": "Confirm the time, ID, check-in route, and accommodations in the appointment confirmation.",
        "href": "index.html#exam-day"
      }
    ],
    "isRest": true
  }
];

    AB6.BLOCK_COUNT = HEAD.length + MID.length + TAIL.length;

    function cloneBlock(b) {
        var t = [];
        for (var i = 0; i < b.tasks.length; i++) {
            var s = b.tasks[i];
            t.push({ id: b.id + '-' + i, tag: s.tag, pri: s.pri, text: s.text, href: s.href });
        }
        return { id: b.id, focus: b.focus, min: b.min, tasks: t,
            isExam: !!b.isExam, isReview: !!b.isReview, isRest: !!b.isRest, isExtra: !!b.isExtra };
    }

    /* Build the ordered block sequence for a plan of n days. */
    function sequenceFor(n) {
        var seq = [], i;

        if (n <= 3) {
            return CRAM.slice(0, Math.max(0, n - 1)).concat(n ? [CRAM[2]] : []).map(cloneBlock);
        }

        for (i = 0; i < HEAD.length; i++) seq.push(cloneBlock(HEAD[i]));
        var mid = [];
        for (i = 0; i < MID.length; i++) mid.push(cloneBlock(MID[i]));

        // Stretch: sprinkle reinforcement days through the middle of the plan.
        var extra = n - AB6.BLOCK_COUNT;
        if (extra > 0) {
            var step = mid.length / (extra + 1);
            for (i = extra; i >= 1; i--) {
                var at = Math.min(mid.length, Math.max(1, Math.round(step * i)));
                mid.splice(at, 0, cloneBlock(REINFORCE[(i - 1) % REINFORCE.length]));
            }
        }

        for (i = 0; i < mid.length; i++) seq.push(mid[i]);
        for (i = 0; i < TAIL.length; i++) seq.push(cloneBlock(TAIL[i]));
        return seq;
    }

    /* Merge a list of blocks into a single day. */
    function mergeBlocks(list, dayNum) {
        if (list.length === 1) {
            var only = list[0];
            only.d = dayNum;
            only.merged = false;
            return only;
        }
        var focus = [], tasks = [], min = 0, flags = { isExam: false, isReview: false, isRest: false };
        for (var i = 0; i < list.length; i++) {
            var b = list[i];
            focus.push(b.focus);
            min += b.min;
            for (var t = 0; t < b.tasks.length; t++) tasks.push(b.tasks[t]);
            if (b.isExam) flags.isExam = true;
            if (b.isReview) flags.isReview = true;
            if (b.isRest) flags.isRest = true;
        }
        // A merged day is genuinely overloaded, so shed the optional work.
        if (tasks.length > 7) {
            var trimmed = [];
            for (var k = 0; k < tasks.length; k++) if (tasks[k].pri < 3) trimmed.push(tasks[k]);
            if (trimmed.length >= 4) tasks = trimmed;
        }
        if (tasks.length > 9) {
            var core = [];
            for (var m = 0; m < tasks.length; m++) if (tasks[m].pri < 2) core.push(tasks[m]);
            if (core.length >= 4) tasks = core;
        }
        return {
            d: dayNum, id: list[0].id + "+", merged: true,
            focus: focus.join(" \u00b7 "), min: Math.min(min, 210), tasks: tasks,
            isExam: flags.isExam, isReview: flags.isReview, isRest: flags.isRest, isExtra: false
        };
    }

    var planCache = null, planCacheKey = null;

    /* The generated plan: an array of day objects, day 1 first. */
    AB6.plan = function () {
        var n = AB6.planLength();
        var key = n + "|" + AB6.examISO() + "|" + AB6.toISO(AB6.today());
        if (planCache && planCacheKey === key) return planCache;

        var seq = sequenceFor(n);
        var days = [], i;

        if (seq.length <= n) {
            // One block per day; if the cram path left us short, pad by
            // repeating reinforcement so every day still has a job.
            for (i = 0; i < n; i++) {
                var b = i < seq.length ? seq[i] : cloneBlock(REINFORCE[(i - seq.length) % REINFORCE.length]);
                b.d = i + 1;
                b.merged = false;
                days.push(b);
            }
        } else {
            // Compress: distribute blocks across the available days in order,
            // but always reserve the final day for the taper so a short plan
            // never puts a full practice exam the night before.
            var reserveTaper = (n >= 4 && seq.length > 1 && seq[seq.length - 1].id === "taper");
            var body = reserveTaper ? seq.slice(0, seq.length - 1) : seq;
            var bodyDays = reserveTaper ? n - 1 : n;
            for (i = 0; i < bodyDays; i++) {
                var from = Math.floor(i * body.length / bodyDays);
                var to = Math.floor((i + 1) * body.length / bodyDays);
                if (to <= from) to = from + 1;
                days.push(mergeBlocks(body.slice(from, to), i + 1));
            }
            if (reserveTaper) {
                var tap = seq[seq.length - 1];
                tap.d = n;
                tap.merged = false;
                days.push(tap);
            }
        }

        planCache = days;
        planCacheKey = key;
        return days;
    };

    AB6.planTaskCount = function () {
        var p = AB6.plan(), n = 0;
        for (var i = 0; i < p.length; i++) n += p[i].tasks.length;
        return n;
    };

    /* Which plan day holds a given practice exam, so other pages can
       print the scheduled date next to each exam card. The first day that
       links to an exam is the day it is taken; later links are review days. */
    AB6.examSchedule = function () {
        var out = { exam1: null, exam2: null, exam3: null };
        AB6.plan().forEach(function (day) {
            day.tasks.forEach(function (task) {
                var m = /^practice-exam-([123])\.html$/.exec(task.href);
                if (m && task.tag === "exam") out["exam" + m[1]] = day.d;
            });
        });
        return out;
    };

    AB6.taskKey = function (day, task) {
        var date = day.isExtra ? AB6.toISO(AB6.dateForDay(day.d)) : null;
        return encodeURIComponent(JSON.stringify([task.id, date]));
    };

    AB6.completedPlanTasks = function () {
        var state = AB6.store.get("plan", {});
        return AB6.plan().reduce(function (total, day) {
            return total + day.tasks.filter(function (t) {
                return !!state[AB6.taskKey(day, t)];
            }).length;
        }, 0);
    };

    /* ---------- theme ---------- */
    AB6.initTheme = function () {
        var saved = AB6.store.get("theme", null);
        var prefersDark = global.matchMedia && global.matchMedia("(prefers-color-scheme: dark)").matches;
        document.documentElement.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));
    };

    AB6.toggleTheme = function () {
        var cur = document.documentElement.getAttribute("data-theme");
        var next = cur === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        AB6.store.set("theme", next);
        var btn = document.getElementById("themeBtn");
        if (btn) {
            btn.textContent = next === "dark" ? "\u2600" : "\u263D";
            btn.setAttribute("aria-label", next === "dark" ? "Switch to light mode" : "Switch to dark mode");
        }
    };

    /* ---------- navigation ---------- */
    var NAV = [
  {
    "href": "index.html",
    "label": "Home"
  },
  {
    "href": "plan.html",
    "label": "Plan"
  },
  {
    "href": "plan-configure.html",
    "label": "Plan &amp; configure"
  },
  {
    "href": "integrate-extend.html",
    "label": "Integrate &amp; extend"
  },
  {
    "href": "test-manage.html",
    "label": "Test &amp; manage"
  },
  {
    "href": "drills.html",
    "label": "Drills"
  },
  {
    "href": "exams.html",
    "label": "Exams"
  },
  {
    "href": "tools.html",
    "label": "Tools"
  }
];

    function currentFile() {
        var p = global.location.pathname.split("/").pop();
        return (!p || p === "") ? "index.html" : p;
    }

    AB6.renderTopbar = function () {
        var host = document.getElementById("topbar");
        if (!host) return;
        var here = currentFile();
        var links = "";
        for (var i = 0; i < NAV.length; i++) {
            var isActive = NAV[i].href === here ||
                (here.indexOf("practice-exam") === 0 && NAV[i].href === "exams.html");
            links += '<a href="' + NAV[i].href + '"' + (isActive ? ' class="active" aria-current="page"' : "") + ">" +
                NAV[i].label + "</a>";
        }

        var set = AB6.hasExamDate();
        var left = AB6.daysLeft();
        var pill;
        if (!set) {
            pill = '<a class="countdown-pill" href="index.html#examdate" ' +
                'title="Pick your exam date and the whole site recalculates">Set your exam date</a>';
        } else if (AB6.isPast()) {
            pill = '<a class="countdown-pill" href="index.html#examdate" ' +
                'title="Change your exam date">Exam date passed</a>';
        } else {
            pill = '<a class="countdown-pill" href="index.html#examdate" title="Exam day: ' +
                AB6.fmtLong(AB6.examDate()) + '. Click to change."><b>' + left + "</b> day" +
                (left === 1 ? "" : "s") + " left</a>";
        }

        var sub = set ? AB6.fmtShort(AB6.examDate()) : "no date set";
        var isDark = document.documentElement.getAttribute("data-theme") === "dark";

        host.className = "topbar";
        host.innerHTML =
            '<div class="topbar-inner">' +
            '<a class="brand" href="index.html"><span class="brand-mark">AB</span>' +
            '<span>AB-620 Exam Prep <span class="brand-sub">' + sub + "</span></span></a>" +
            '<nav class="nav" id="mainNav" aria-label="Main">' + links + "</nav>" +
            '<div style="margin-left:auto;display:flex;align-items:center;gap:.5rem">' + pill +
            '<button class="icon-btn" id="themeBtn" type="button" aria-label="' +
            (isDark ? "Switch to light mode" : "Switch to dark mode") + '">' + (isDark ? "\u2600" : "\u263D") + "</button>" +
            '<button class="icon-btn nav-toggle" id="navBtn" type="button" aria-label="Toggle menu" aria-expanded="false">\u2261</button>' +
            "</div></div>";

        document.getElementById("themeBtn").addEventListener("click", AB6.toggleTheme);
        var navBtn = document.getElementById("navBtn");
        navBtn.addEventListener("click", function () {
            var nav = document.getElementById("mainNav");
            var open = nav.classList.toggle("open");
            navBtn.setAttribute("aria-expanded", open ? "true" : "false");
        });
    };

    AB6.renderFooter = function () {
        var host = document.getElementById("footer");
        if (!host) return;
        host.className = "footer";
        host.innerHTML = '<div class="wrap">' +
            "<p>Independent prep for Microsoft Exam AB-620. Built to the " + AB6.SKILLS_DATE +
            " skills blueprint. Original practice material; not affiliated with or endorsed by Microsoft.</p>" +
            '<p class="faint">Practice scores are percent correct, not predicted Microsoft scores. ' +
            'See the <a href="https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ab-620">official study guide</a> for updates. Your exam date, results, ' +
            'and notes stay in this browser.</p></div>';
    };

    /* ============================================================
       The exam-date picker, reused on every page that needs it
       ============================================================ */
    AB6.renderDatePicker = function (host, opts) {
        if (!host) return;
        opts = opts || {};
        var set = AB6.hasExamDate();
        var iso = AB6.examISO();
        var min = AB6.toISO(AB6.today());

        var head = set
            ? "<h3 style=\"margin-top:0\">Your exam date</h3>"
            : "<h3 style=\"margin-top:0\">Start here: when is your exam?</h3>";

        var body = set
            ? "<p>Everything on this site is calculated from this one date \u2014 the countdown, the length of " +
              "your study plan, the date on every task, and when each practice exam lands. Change it and " +
              "the whole plan rebuilds.</p>"
            : "<p>Pick the day you are sitting AB-620. The study plan, the countdown, and the practice-exam " +
              "schedule are all generated from it. If you have not booked yet, pick a target date \u2014 you " +
              "can change it whenever you like.</p>";

        host.innerHTML =
            '<div class="card" id="dateCard">' + head + body +
            '<div class="grid grid-2">' +
            '<div class="field"><label for="examDateInput">Exam date</label>' +
            '<input type="date" id="examDateInput" min="' + min + '" value="' + iso + '"></div>' +
            '<div class="field"><label for="examDateSave">&nbsp;</label>' +
            '<button class="btn" id="examDateSave" style="width:100%">' +
            (set ? "Update my plan" : "Build my plan") + "</button></div></div>" +
            '<div class="btn-row" id="quickDates" style="margin-top:-.4rem"></div>' +
            '<div id="dateSummary" style="margin-top:1.1rem"></div>' +
            (set ? '<div class="btn-row" style="margin-top:.9rem">' +
                '<button class="btn ghost sm" id="examDateClear">Clear my exam date</button></div>' : "") +
            "</div>";

        var quick = [
            { label: "In 1 week", d: 7 },
            { label: "In 2 weeks", d: 14 },
            { label: "In 3 weeks", d: 21 },
            { label: "In 1 month", d: 30 },
            { label: "In 6 weeks", d: 42 }
        ];
        var qh = "";
        for (var i = 0; i < quick.length; i++) {
            var qd = AB6.today();
            qd.setDate(qd.getDate() + quick[i].d);
            qh += '<button class="btn ghost sm" type="button" data-iso="' + AB6.toISO(qd) + '">' +
                quick[i].label + "</button>";
        }
        document.getElementById("quickDates").innerHTML = qh;

        function summary() {
            var box = document.getElementById("dateSummary");
            var val = document.getElementById("examDateInput").value;
            var d = AB6.parseISO(val);
            if (!d) { box.innerHTML = '<p class="muted" style="margin-bottom:0">Pick a valid date.</p>'; return; }
            var days = Math.round((startOfDay(d) - AB6.today()) / DAY_MS);
            if (days < 0) {
                box.innerHTML = '<div class="callout warn" style="margin-bottom:0">' +
                    '<span class="callout-title">That date is in the past</span>' +
                    '<p style="margin-bottom:0">Pick today or later so the plan has somewhere to go.</p></div>';
                return;
            }
            var planN = Math.min(AB6.MAX_PLAN_DAYS, days);
            var runway = Math.max(0, days - planN);
            var shape = planN <= 3
                ? "a compressed triage plan"
                : (planN < AB6.BLOCK_COUNT
                    ? "a condensed plan with combined study days"
                    : "the full plan with reinforcement days built in");
            var msg = "<p><strong>" + AB6.fmtLong(d) + "</strong> is <strong>" + days +
                "</strong> day" + (days === 1 ? "" : "s") + " away. That gives you <strong>" + planN +
                "</strong> study day" + (planN === 1 ? "" : "s") + " and " + shape + ".</p>";
            if (runway > 0) {
                msg += '<p class="muted" style="margin-bottom:0"><small>The plan itself starts in ' + runway +
                    " day" + (runway === 1 ? "" : "s") + ". Until then, work through the guides at your own pace " +
                    "and take Practice Exam 1 whenever you want an early baseline.</small></p>";
            } else if (planN > 0) {
                msg += '<p class="muted" style="margin-bottom:0"><small>Day 1 is today. Use the exam hub to see which practice exams are scheduled.</small></p>';
            }
            box.innerHTML = '<div class="callout key" style="margin-bottom:0">' +
                '<span class="callout-title">What this date gives you</span>' + msg + "</div>";
        }

        function save(val) {
            if (!AB6.setExamDate(val)) { AB6.toast("Pick a valid date first."); return; }
            AB6.toast("Exam date saved. Rebuilding your plan\u2026");
            global.setTimeout(function () {
                if (opts.go) global.location.href = opts.go;
                else global.location.reload();
            }, 500);
        }

        document.getElementById("examDateInput").addEventListener("input", summary);
        document.getElementById("examDateInput").addEventListener("change", summary);
        document.getElementById("examDateSave").addEventListener("click", function () {
            save(document.getElementById("examDateInput").value);
        });
        var qbtns = document.getElementById("quickDates").getElementsByTagName("button");
        for (var b = 0; b < qbtns.length; b++) {
            qbtns[b].addEventListener("click", function () {
                document.getElementById("examDateInput").value = this.getAttribute("data-iso");
                summary();
            });
        }
        var clr = document.getElementById("examDateClear");
        if (clr) {
            clr.addEventListener("click", function () {
                if (global.confirm("Clear your exam date? The plan will fall back to a default 21-day window.")) {
                    AB6.clearExamDate();
                    global.location.reload();
                }
            });
        }
        summary();
    };

    /* A compact banner for pages other than the home page. */
    AB6.renderDateBanner = function (host) {
        if (!host) return;
        if (AB6.hasExamDate() && !AB6.isPast()) { host.innerHTML = ""; return; }
        var msg = AB6.hasExamDate()
            ? "<span class=\"callout-title\">Your exam date has passed</span>" +
              "<p style=\"margin-bottom:0\">The plan below is still showing the old schedule. " +
              "<a href=\"index.html#examdate\">Set a new exam date</a> to rebuild it.</p>"
            : "<span class=\"callout-title\">No exam date set yet</span>" +
              "<p style=\"margin-bottom:0\">Everything here is currently using a default " +
              AB6.DEFAULT_LEAD_DAYS + "-day window. " +
              "<a href=\"index.html#examdate\">Pick your real exam date</a> and the countdown, the plan " +
              "length, and every date on the site recalculate around it.</p>";
        host.innerHTML = '<div class="callout warn">' + msg + "</div>";
    };

    /* ---------- toast ---------- */
    var toastEl = null, toastTimer = null;
    AB6.toast = function (msg, ms) {
        if (!toastEl) {
            toastEl = document.createElement("div");
            toastEl.className = "toast";
            toastEl.setAttribute("role", "status");
            document.body.appendChild(toastEl);
        }
        toastEl.textContent = msg;
        void toastEl.offsetWidth;
        toastEl.classList.add("show");
        global.clearTimeout(toastTimer);
        toastTimer = global.setTimeout(function () { toastEl.classList.remove("show"); }, ms || 2200);
    };

    /* ---------- meters ---------- */
    AB6.fillMeter = function (el, pct) {
        if (!el) return;
        var bar = el.tagName === "I" ? el : el.querySelector("i");
        if (!bar) return;
        var v = Math.max(0, Math.min(100, pct)) / 100;
        global.requestAnimationFrame(function () { bar.style.transform = "scaleX(" + v + ")"; });
    };

    AB6.autoFillMeters = function (root) {
        var nodes = (root || document).querySelectorAll("[data-pct]");
        for (var i = 0; i < nodes.length; i++) {
            AB6.fillMeter(nodes[i], parseFloat(nodes[i].getAttribute("data-pct")) || 0);
        }
    };

    /* ---------- persistent checkboxes ---------- */
    AB6.bindPersistentChecks = function (storeKey, root) {
        var state = AB6.store.get(storeKey, {});
        var boxes = (root || document).querySelectorAll('input[type="checkbox"][data-key]');
        for (var i = 0; i < boxes.length; i++) {
            (function (box) {
                var k = box.getAttribute("data-key");
                if (state[k]) box.checked = true;
                box.addEventListener("change", function () {
                    var s = AB6.store.get(storeKey, {});
                    if (box.checked) { s[k] = 1; } else { delete s[k]; }
                    AB6.store.set(storeKey, s);
                    if (typeof AB6.onCheckChange === "function") AB6.onCheckChange(s);
                });
            })(boxes[i]);
        }
        return state;
    };

    /* ---------- misc helpers ---------- */
    AB6.escapeHtml = function (s) {
        return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    };

    var LETTERS = ["A", "B", "C", "D", "E", "F"];
    AB6.letters = function () { return LETTERS; };

    AB6.pluralize = function (n, word) { return n + " " + word + (n === 1 ? "" : "s"); };

    /* ---------- boot ---------- */
    AB6.initTheme();
    document.addEventListener("DOMContentLoaded", function () {
        AB6.renderTopbar();
        AB6.renderFooter();
        AB6.autoFillMeters(document);
    });

})(window);
