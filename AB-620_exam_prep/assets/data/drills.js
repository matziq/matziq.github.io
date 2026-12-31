window.AB6_DATA = window.AB6_DATA || {};
window.AB6_DATA.drills = [
  {
    "id": "identity",
    "title": "Identity and delegated access",
    "domain": "plan",
    "blurb": "Start with three distinct identities: who can open the agent, whose permissions are used for retrieval, and whose connection executes a tool. Test as an ordinary user, not only as an owner.",
    "timeMinutes": 8,
    "questions": [
      {
        "n": 1,
        "prompt": "<p>Two signed-in testers have different rights to a knowledge source. What should enforce that difference?</p>",
        "choices": [
          "Require sign-in but always retrieve with a shared administrator connection",
          "Read everything with the maker&#x27;s connection and filter it in the prompt",
          "Give every consumer read access to the entire source",
          "Use caller-delegated access and enforce permissions at the source"
        ],
        "answer": 3,
        "topic": "Identity and delegated access",
        "objective": "1.1",
        "difficulty": "medium",
        "explanation": "<p>The source checks each caller&#x27;s rights, so a shared agent does not confer the maker&#x27;s access.</p><ul><li><strong>A.</strong> Authentication alone does not change the retrieval identity.</li><li><strong>B.</strong> Prompt text cannot enforce access.</li><li><strong>C.</strong> This erases the permission boundary.</li></ul>"
      },
      {
        "n": 2,
        "prompt": "<p>An unattended flow needs stable access to one queue. The connector supports workload authentication. What is the least-privilege design?</p>",
        "choices": [
          "Prompt the model to log in as the next user",
          "Use an approved workload identity with narrowly scoped permissions",
          "Use a tenant-wide administrator identity",
          "Use a departing employee&#x27;s personal connector session"
        ],
        "answer": 1,
        "topic": "Identity and delegated access",
        "objective": "1.1",
        "difficulty": "medium",
        "explanation": "<p>A background job needs a nonhuman identity that can perform only its documented operations, if the integration supports it.</p><ul><li><strong>A.</strong> A prompt cannot provision an auditable workload identity.</li><li><strong>C.</strong> The operation does not require broad privileges.</li><li><strong>D.</strong> It ties operational continuity to an employee.</li></ul>"
      },
      {
        "n": 3,
        "prompt": "<p>How should a reimbursement action limit edits to claims the caller is authorized to update?</p>",
        "choices": [
          "Authorize by the record ID supplied in chat",
          "Validate authorization in the system performing the action",
          "Check only whether the user is signed in",
          "Remove the action from the suggested prompts"
        ],
        "answer": 1,
        "topic": "Identity and delegated access",
        "objective": "1.1",
        "difficulty": "medium",
        "explanation": "<p>A trusted service must check whether the authenticated caller may act on the specific record, even when the agent can present an action.</p><ul><li><strong>A.</strong> Knowing an identifier does not prove access.</li><li><strong>C.</strong> Signed-in users can have different rights.</li><li><strong>D.</strong> Users could still reach the action in other ways.</li></ul>"
      },
      {
        "n": 4,
        "prompt": "<p>An agent is available to a pilot group, but the group is not in the source&#x27;s access list. What should the rollout owner verify?</p>",
        "choices": [
          "Separate agent sharing from source and tool permissions",
          "Republish to the same channel to update source grants",
          "Enable memory to retain permissions from the first chat",
          "Give agent users the maker role"
        ],
        "answer": 0,
        "topic": "Identity and delegated access",
        "objective": "1.1",
        "difficulty": "medium",
        "explanation": "<p>Sharing controls who can reach the agent; it does not by itself grant access to back-end data or capabilities.</p><ul><li><strong>B.</strong> Publishing does not grant source access.</li><li><strong>C.</strong> Permission checks cannot rely on remembered chat context.</li><li><strong>D.</strong> That grants unnecessary authoring rights.</li></ul>"
      }
    ]
  },
  {
    "id": "deployment",
    "title": "Channels and audiences",
    "domain": "plan",
    "blurb": "Choose the audience and channel together. Validate authentication, tool availability, rendering, and handoffs on the actual target channel with the least privileged pilot user.",
    "timeMinutes": 8,
    "questions": [
      {
        "n": 1,
        "prompt": "<p>Where should you pilot an internal-only assistant that reads user-specific records?</p>",
        "choices": [
          "Make access depend on a secret phrase in the welcome message",
          "Use a private authenticated channel and test as typical employees",
          "Choose an anonymous site and identify employees from display names",
          "Test only in the maker preview"
        ],
        "answer": 1,
        "topic": "Channels and audiences",
        "objective": "1.2",
        "difficulty": "medium",
        "explanation": "<p>An internal agent belongs on an approved authenticated surface whose identity and capabilities can be tested as its intended users.</p><ul><li><strong>A.</strong> That is not reliable identity or distribution control.</li><li><strong>C.</strong> A display name is not authenticated identity.</li><li><strong>D.</strong> Preview does not validate production channel behavior.</li></ul>"
      },
      {
        "n": 2,
        "prompt": "<p>An external site handles public FAQs and private booking changes. Which design fits both audiences?</p>",
        "choices": [
          "Block all public policy questions unless an account is linked",
          "Use a common service account to expose account lookups to everyone",
          "Ask anonymous users to self-attest to ownership",
          "Separate public information from authenticated operations"
        ],
        "answer": 3,
        "topic": "Channels and audiences",
        "objective": "1.2",
        "difficulty": "medium",
        "explanation": "<p>Anonymous users can get approved public facts. Account-specific data and actions go through a separately authorized experience.</p><ul><li><strong>A.</strong> That needlessly restricts the public requirement.</li><li><strong>B.</strong> This would bypass ownership restrictions.</li><li><strong>C.</strong> Self-attestation does not prove identity.</li></ul>"
      },
      {
        "n": 3,
        "prompt": "<p>The dialog looks good in preview. What should you do before publishing to two channels?</p>",
        "choices": [
          "Test parity on each real channel and design a fallback",
          "Approve every channel on the strength of a single successful preview",
          "Assume identical behavior if the prompt is identical",
          "Require agents to use different factual sources per channel"
        ],
        "answer": 0,
        "topic": "Channels and audiences",
        "objective": "1.2",
        "difficulty": "medium",
        "explanation": "<p>Channels can differ in sign-in, card rendering, actions, and handoff. Test those differences and provide an alternate path.</p><ul><li><strong>B.</strong> Preview does not cover channel-specific capabilities.</li><li><strong>C.</strong> Transport and rendering vary independently.</li><li><strong>D.</strong> That does not solve channel compatibility.</li></ul>"
      },
      {
        "n": 4,
        "prompt": "<p>A stakeholder treats a successful preview as proof a rollout is complete. What else must be verified?</p>",
        "choices": [
          "Compare foundation model benchmarks",
          "Verify publishing, channel distribution, and audience access separately",
          "Edit the old live agent directly in production",
          "Tell users to clear cookies before checking publication"
        ],
        "answer": 1,
        "topic": "Channels and audiences",
        "objective": "1.2",
        "difficulty": "medium",
        "explanation": "<p>An authoring change, a published version, channel availability, and audience grants are separate release milestones.</p><ul><li><strong>A.</strong> Model quality does not determine which version an audience receives.</li><li><strong>C.</strong> This bypasses the intended release and verification process.</li><li><strong>D.</strong> This skips the more likely version and distribution checks.</li></ul>"
      }
    ]
  },
  {
    "id": "governance",
    "title": "Governance and responsible AI",
    "domain": "plan",
    "blurb": "Policies and permissions establish the enforceable boundary. Instructions communicate behavior, sources ground answers, and human review handles consequential or ambiguous decisions.",
    "timeMinutes": 6,
    "questions": [
      {
        "n": 1,
        "prompt": "<p>One pilot tool must be prevented from mixing business and personal connectors. What enforces this at the environment level?</p>",
        "choices": [
          "Tell authors to disable monitoring during the pilot",
          "Use the environment data policy and approved connector classification",
          "Describe allowed connectors in the agent persona",
          "Store an allowlist in a flashcard document"
        ],
        "answer": 1,
        "topic": "Governance and responsible AI",
        "objective": "1.3",
        "difficulty": "medium",
        "explanation": "<p>Connector combinations and designated connector use are governed by actual environment policies, not descriptions.</p><ul><li><strong>A.</strong> This removes oversight without addressing policy.</li><li><strong>C.</strong> Text is not policy enforcement.</li><li><strong>D.</strong> A knowledge file cannot enforce routing or connector governance.</li></ul>"
      },
      {
        "n": 2,
        "prompt": "<p>An agent cannot cite an approved policy exception. What is the responsible response?</p>",
        "choices": [
          "Ground in approved material and escalate when evidence is missing",
          "Hide uncertainty to keep responses concise",
          "Allow unrelated web content to override the approved policy",
          "Ask the model to pick the most plausible policy anyway"
        ],
        "answer": 0,
        "topic": "Governance and responsible AI",
        "objective": "1.3",
        "difficulty": "medium",
        "explanation": "<p>Answer from evidence, state limits clearly, and use the designated human path for unsupported decisions.</p><ul><li><strong>B.</strong> This makes unsupported decisions look authoritative.</li><li><strong>C.</strong> Unvetted content can be wrong or obsolete.</li><li><strong>D.</strong> Plausibility is not authorization or evidence.</li></ul>"
      },
      {
        "n": 3,
        "prompt": "<p>How can a builder verify the intended access and escalation boundary rather than just response fluency?</p>",
        "choices": [
          "Test only the most common intents as an administrator",
          "Wait for the first production incident",
          "Exercise role boundaries, faults, and misuse before broad release",
          "Review only call volume dashboards"
        ],
        "answer": 2,
        "topic": "Governance and responsible AI",
        "objective": "1.3",
        "difficulty": "medium",
        "explanation": "<p>Representative users and adverse cases reveal leakage, unsafe actions, or failed escalation that happy-path checks miss.</p><ul><li><strong>A.</strong> That masks identity and edge-case failures.</li><li><strong>B.</strong> This shifts foreseeable risk to users.</li><li><strong>D.</strong> Usage volume is not evidence of safe behavior.</li></ul>"
      }
    ]
  },
  {
    "id": "workflows",
    "title": "Workflow contracts and connector actions",
    "domain": "plan",
    "blurb": "Use a workflow when the path must execute explicit steps. Define inputs, outputs, dependencies, and observable outcomes; use the environment's approved connections.",
    "timeMinutes": 6,
    "questions": [
      {
        "n": 1,
        "prompt": "<p>What should a booking workflow publish so an agent can call it and reliably report its result?</p>",
        "choices": [
          "Share a different workflow copy for every intent",
          "Define required typed inputs and return a structured result",
          "Put all data in one instruction field",
          "Have the agent infer the outcome from the conversation"
        ],
        "answer": 1,
        "topic": "Workflow contracts and connector actions",
        "objective": "1.4",
        "difficulty": "medium",
        "explanation": "<p>Explicit boundaries let the caller map values, reject malformed requests, and report the exact downstream outcome.</p><ul><li><strong>A.</strong> Copies drift and still need a contract.</li><li><strong>C.</strong> Unstructured text obscures required values and validation.</li><li><strong>D.</strong> The conversation is not the transaction result.</li></ul>"
      },
      {
        "n": 2,
        "prompt": "<p>What connects an approved workflow to the actual service operation and supplies the requested field values?</p>",
        "choices": [
          "Provide the service manual as a knowledge source instead",
          "Configure the connector action against the approved connection and map fields explicitly",
          "Hard-code a staging record ID so mapping is unnecessary",
          "Rename the tool to mention the target service"
        ],
        "answer": 1,
        "topic": "Workflow contracts and connector actions",
        "objective": "1.4",
        "difficulty": "medium",
        "explanation": "<p>The connector needs a real authorized connection and values mapped to its operation schema.</p><ul><li><strong>A.</strong> Knowledge retrieval cannot execute the action.</li><li><strong>C.</strong> This makes the workflow incorrect for other requests and environments.</li><li><strong>D.</strong> The display name does not bind the connection or fields.</li></ul>"
      },
      {
        "n": 3,
        "prompt": "<p>Which surface can show whether the connector received its inputs and which workflow step failed?</p>",
        "choices": [
          "Rerun until the failure disappears",
          "Evaluate only the final chat message",
          "Switch to a bigger model immediately",
          "Inspect the workflow run history and trace the failed action"
        ],
        "answer": 3,
        "topic": "Workflow contracts and connector actions",
        "objective": "1.4",
        "difficulty": "medium",
        "explanation": "<p>Run outputs and errors locate the failing step and its integration behavior; avoid logging sensitive inputs beyond need.</p><ul><li><strong>A.</strong> That does not diagnose the fault and can duplicate writes.</li><li><strong>B.</strong> The response alone may hide the workflow failure.</li><li><strong>C.</strong> Model size does not solve a connector failure.</li></ul>"
      }
    ]
  },
  {
    "id": "human-review",
    "title": "Human approvals and error paths",
    "domain": "plan",
    "blurb": "Place the approval before the consequential action and branch on a real approval result. Separate retryable faults from permanent or ambiguous outcomes; preserve a run ID for support.",
    "timeMinutes": 6,
    "questions": [
      {
        "n": 1,
        "prompt": "<p>How should the workflow enforce an explicit human yes before sending a contract draft externally?</p>",
        "choices": [
          "Put a human approval before the state-changing step",
          "Treat an unanswered request as approval",
          "Send a notice after executing the change",
          "Let the model guess what the approver would decide"
        ],
        "answer": 0,
        "topic": "Human approvals and error paths",
        "objective": "1.5",
        "difficulty": "medium",
        "explanation": "<p>Use an explicit workflow gate, check the actual decision, and handle rejection or timeout without the write.</p><ul><li><strong>B.</strong> Silence is not a positive decision.</li><li><strong>C.</strong> A notification is not prior approval.</li><li><strong>D.</strong> That removes human accountability.</li></ul>"
      },
      {
        "n": 2,
        "prompt": "<p>If a create operation times out after the server may have committed it, how can the workflow avoid duplication?</p>",
        "choices": [
          "Always mark the workflow successful if a retry was attempted",
          "Treat every timeout as confirmation of failure",
          "Repeat every failed request with a fresh key",
          "Retry only transient failures and make repeated requests safe"
        ],
        "answer": 3,
        "topic": "Human approvals and error paths",
        "objective": "1.5",
        "difficulty": "medium",
        "explanation": "<p>A retry can repeat a write. Use a stable operation key or check prior completion before retrying a state-changing operation.</p><ul><li><strong>A.</strong> Attempted execution is not proof of success.</li><li><strong>B.</strong> The service may have committed before the timeout.</li><li><strong>C.</strong> This can create a second side effect.</li></ul>"
      },
      {
        "n": 3,
        "prompt": "<p>An action reaches a permanent validation failure. What behavior helps both the requester and support?</p>",
        "choices": [
          "Report success whenever the tool was invoked",
          "Return a structured failure with a safe recovery route",
          "Expose the connector&#x27;s full debug payload to the requester",
          "Swallow the exception without recording a run outcome"
        ],
        "answer": 1,
        "topic": "Human approvals and error paths",
        "objective": "1.5",
        "difficulty": "medium",
        "explanation": "<p>Branch on the workflow&#x27;s status and show an appropriate next action plus a correlation ID when available; do not expose raw secrets or claim success.</p><ul><li><strong>A.</strong> Invocation does not guarantee a successful action.</li><li><strong>C.</strong> It may contain data or credentials the requester should not see.</li><li><strong>D.</strong> That removes useful diagnosis and misleads the caller.</li></ul>"
      }
    ]
  },
  {
    "id": "skills",
    "title": "Create and upload reusable skills",
    "domain": "plan",
    "blurb": "A skill packages a repeatable method and its activation intent. Pick the supported harness, provide clear scope and Markdown instructions, inspect uploads, then test matching and near-miss requests.",
    "timeMinutes": 8,
    "questions": [
      {
        "n": 1,
        "prompt": "<p>What should a skill contain so the agent can choose it for the right request and follow it correctly?</p>",
        "choices": [
          "Store the procedure in user memory",
          "Create a scoped reusable skill with a clear description and instructions",
          "Write a broad skill that triggers on every prompt",
          "Replace the skill with a connector name"
        ],
        "answer": 1,
        "topic": "Create and upload reusable skills",
        "objective": "1.6",
        "difficulty": "medium",
        "explanation": "<p>A task-specific skill makes activation and behavior explicit instead of bloating the agent&#x27;s general instructions.</p><ul><li><strong>A.</strong> Memory captures user context, not governed reusable instructions.</li><li><strong>C.</strong> This weakens routing and raises overlap.</li><li><strong>D.</strong> A connector describes an operation, not the reasoning procedure.</li></ul>"
      },
      {
        "n": 2,
        "prompt": "<p>What should you check when adopting a skill package someone else built?</p>",
        "choices": [
          "Assume uploaded skills work on every harness",
          "Upload the supported skill file or package and inspect it before testing",
          "Paste the archive contents into a system message without review",
          "Add its ZIP as a knowledge document and call it a skill"
        ],
        "answer": 1,
        "topic": "Create and upload reusable skills",
        "objective": "1.6",
        "difficulty": "medium",
        "explanation": "<p>The platform can add an existing skill in a supported harness; review the instructions and dependencies rather than trusting the package by name.</p><ul><li><strong>A.</strong> Availability and supported formats vary.</li><li><strong>C.</strong> This loses package semantics and introduces unreviewed behavior.</li><li><strong>D.</strong> Retrieval does not install a skill.</li></ul>"
      },
      {
        "n": 3,
        "prompt": "<p>How should a skill hand work to an approved, already-configured specialist capability?</p>",
        "choices": [
          "Mention an unconfigured API by URL",
          "Create a skill and grant it unrestricted permissions",
          "Reference configured capabilities explicitly and validate them",
          "Put all tool credentials in the skill text"
        ],
        "answer": 2,
        "topic": "Create and upload reusable skills",
        "objective": "1.6",
        "difficulty": "medium",
        "explanation": "<p>Skill instructions can refer to tools or connected agents that actually exist and whose authorization is set independently.</p><ul><li><strong>A.</strong> Naming an API does not create a callable capability.</li><li><strong>B.</strong> A skill does not eliminate permission checks or justify broad access.</li><li><strong>D.</strong> Credentials belong in approved connection settings.</li></ul>"
      },
      {
        "n": 4,
        "prompt": "<p>Which test design finds both missed skill activations and activations in the wrong context?</p>",
        "choices": [
          "Test both intended activation and nearby nonmatching requests",
          "Inspect only uploaded package size",
          "Make all descriptions identical to reduce inconsistency",
          "Test one favorable prompt only"
        ],
        "answer": 0,
        "topic": "Create and upload reusable skills",
        "objective": "1.6",
        "difficulty": "medium",
        "explanation": "<p>A positive and near-miss test suite exposes overly broad descriptions and competing skills.</p><ul><li><strong>B.</strong> Size does not measure routing.</li><li><strong>C.</strong> This increases overlap and ambiguity.</li><li><strong>D.</strong> That cannot show false activation.</li></ul>"
      }
    ]
  },
  {
    "id": "instructions",
    "title": "Instructions, safety, and access",
    "domain": "plan",
    "blurb": "Agent instructions set scope, behavior, and capability cues. Use tool contracts and policies for enforceable restrictions; do not rely on prompt wording as an access control.",
    "timeMinutes": 6,
    "questions": [
      {
        "n": 1,
        "prompt": "<p>What makes an instruction useful when a single agent can select among related skills, tools, and connected agents?</p>",
        "choices": [
          "Put all instructions into an environment variable",
          "List tool names without explaining which situations they handle",
          "State when to use each configured capability and what to do when none applies",
          "Use the most expensive model as a routing policy"
        ],
        "answer": 2,
        "topic": "Instructions, safety, and access",
        "objective": "1.7",
        "difficulty": "medium",
        "explanation": "<p>Purpose, input conditions, guardrails, and fallback give the orchestrator meaningful routing cues.</p><ul><li><strong>A.</strong> An environment variable is not a replacement for designing behaviors.</li><li><strong>B.</strong> Names alone may not distinguish similar capabilities.</li><li><strong>D.</strong> Model choice does not define business scope.</li></ul>"
      },
      {
        "n": 2,
        "prompt": "<p>What is the difference between safe response phrasing and executable access rules?</p>",
        "choices": [
          "Remove refusal wording to prevent users finding the boundary",
          "Configure safety and access controls separately from style instructions",
          "Raise the model&#x27;s response temperature",
          "Tell users not to try restricted prompts"
        ],
        "answer": 1,
        "topic": "Instructions, safety, and access",
        "objective": "1.7",
        "difficulty": "medium",
        "explanation": "<p>Restrict features and actions with the supported configuration and source controls. Use prompt text only to guide supported behavior.</p><ul><li><strong>A.</strong> This neither enforces nor communicates the boundary.</li><li><strong>C.</strong> Sampling settings do not configure safety or permissions.</li><li><strong>D.</strong> This is not enforcement.</li></ul>"
      },
      {
        "n": 3,
        "prompt": "<p>How do you verify that prompt edits improve the target behavior without making adjacent cases worse?</p>",
        "choices": [
          "Validate instructions using a small before-and-after scenario set",
          "Change the model and all tools along with the wording",
          "Test only with the example included in the new text",
          "Check only whether responses got shorter"
        ],
        "answer": 0,
        "topic": "Instructions, safety, and access",
        "objective": "1.7",
        "difficulty": "medium",
        "explanation": "<p>Keep source, model, and inputs fixed when isolating an instruction change; check failures and false positives.</p><ul><li><strong>B.</strong> You cannot attribute changes to the instructions.</li><li><strong>C.</strong> This can hide narrow overfitting.</li><li><strong>D.</strong> Brevity does not prove correct action or boundary handling.</li></ul>"
      }
    ]
  },
  {
    "id": "memory",
    "title": "Memory and model selection",
    "domain": "plan",
    "blurb": "Memory is for appropriate user-specific context, not shared knowledge or credentials. Select models using representative quality, latency, and cost evidence; model changes do not alter source permissions.",
    "timeMinutes": 6,
    "questions": [
      {
        "n": 1,
        "prompt": "<p>Where should a permitted individual preference live so it does not affect another user?</p>",
        "choices": [
          "Use a high-privilege shared connection as the memory store by default",
          "Write the preference into global agent instructions",
          "Give each caller access to all remembered profiles",
          "Enable scoped user memory for approved personalization and test isolation"
        ],
        "answer": 3,
        "topic": "Memory and model selection",
        "objective": "1.8",
        "difficulty": "medium",
        "explanation": "<p>Appropriate preferences may persist for that user when supported and allowed; they should not leak to other users.</p><ul><li><strong>A.</strong> This risks unnecessary access and is not needed for preference isolation.</li><li><strong>B.</strong> That would affect everyone.</li><li><strong>C.</strong> That violates data separation.</li></ul>"
      },
      {
        "n": 2,
        "prompt": "<p>Which information should not be retained in user memory even when it could make a later turn easier?</p>",
        "choices": [
          "Put all policy documents in each user&#x27;s memory",
          "Keep secrets and authoritative policy outside conversational memory",
          "Let memory override documented rate limits or policy",
          "Remember masked passwords so users can recover them"
        ],
        "answer": 1,
        "topic": "Memory and model selection",
        "objective": "1.8",
        "difficulty": "medium",
        "explanation": "<p>Memory is not a credential vault, durable policy catalog, or permission grant. Use approved secrets storage and authoritative sources.</p><ul><li><strong>A.</strong> This makes policy stale and inconsistent across users.</li><li><strong>C.</strong> Personal history cannot supersede authoritative controls.</li><li><strong>D.</strong> The agent should not store credentials for recovery.</li></ul>"
      },
      {
        "n": 3,
        "prompt": "<p>How can the team choose between two supported models when accuracy, latency, and consumption all matter?</p>",
        "choices": [
          "Evaluate candidate models against real workload constraints",
          "Always choose the newest or largest model",
          "Pick whichever model answered one ideal prompt fastest",
          "Use the model to change user entitlements"
        ],
        "answer": 0,
        "topic": "Memory and model selection",
        "objective": "1.8",
        "difficulty": "medium",
        "explanation": "<p>Compare quality, safety, latency, and cost on representative cases before selecting a model.</p><ul><li><strong>B.</strong> Neither label proves workload fit.</li><li><strong>C.</strong> One happy-path sample is too narrow.</li><li><strong>D.</strong> Model selection cannot grant access.</li></ul>"
      }
    ]
  },
  {
    "id": "planning",
    "title": "Enterprise integration and reusable design",
    "domain": "plan",
    "blurb": "Decide whether a request needs retrieval, an action, an ordered process, or a specialist. Map the boundary, data owner, alternate path, and success signal before wiring up components.",
    "timeMinutes": 8,
    "questions": [
      {
        "n": 1,
        "prompt": "<p>Should an agent answering knowledge questions use the same privileges as its state-changing workflow by default?</p>",
        "choices": [
          "Ask employees to copy account data into chat instead",
          "Let the model update source records from the text of a response",
          "Separate trusted retrieval from state-changing actions",
          "Use a single unrestricted read/write integration for every intent"
        ],
        "answer": 2,
        "topic": "Enterprise integration and reusable design",
        "objective": "1.9",
        "difficulty": "medium",
        "explanation": "<p>Use grounded read access to explain facts, and use separately authorized tools to write or trigger a process.</p><ul><li><strong>A.</strong> That does not solve access, freshness, or operational requirements.</li><li><strong>B.</strong> A response is not a write operation.</li><li><strong>D.</strong> That expands scope and weakens auditability.</li></ul>"
      },
      {
        "n": 2,
        "prompt": "<p>What makes a connector-backed process safe to reuse across agents and environments?</p>",
        "choices": [
          "Use a standard reusable component with a documented contract and owner",
          "Combine all business functions in one ever-growing component",
          "Embed all current environment settings in shared instructions",
          "Duplicate and hand-edit the component in every agent"
        ],
        "answer": 0,
        "topic": "Enterprise integration and reusable design",
        "objective": "1.9",
        "difficulty": "medium",
        "explanation": "<p>Reuse needs/version boundaries, explicit inputs and outputs, and an owner. Copies without a lifecycle diverge.</p><ul><li><strong>B.</strong> That makes contracts and permissions unclear.</li><li><strong>C.</strong> That hurts portability and is not how configuration should be passed.</li><li><strong>D.</strong> Maintenance and fixes fragment.</li></ul>"
      },
      {
        "n": 3,
        "prompt": "<p>What should be documented about a lookup integration before you let it support daily operations?</p>",
        "choices": [
          "Assume a successful demo is a support plan",
          "Hand technical ownership to the model vendor by default",
          "Plan ownership, failure modes, and fallback before production integration",
          "Add extra sources until errors are less visible"
        ],
        "answer": 2,
        "topic": "Enterprise integration and reusable design",
        "objective": "1.9",
        "difficulty": "medium",
        "explanation": "<p>A readiness plan names system owners, access prerequisites, observable outcomes, and a supported route around outages.</p><ul><li><strong>A.</strong> A demo says little about ownership or degraded behavior.</li><li><strong>B.</strong> The enterprise still owns its business integration and escalation.</li><li><strong>D.</strong> This may conceal the fault and introduce unapproved data.</li></ul>"
      },
      {
        "n": 4,
        "prompt": "<p>How should a builder choose which data and tools to expose to a public audience versus authenticated staff?</p>",
        "choices": [
          "Use the model to classify whether someone is really an employee",
          "Hide internal tool names in the UI but keep them callable for all users",
          "Give both audiences the same tools for authoring convenience",
          "Design for the specific audience&#x27;s intended tasks and data boundaries"
        ],
        "answer": 3,
        "topic": "Enterprise integration and reusable design",
        "objective": "1.9",
        "difficulty": "medium",
        "explanation": "<p>Think through trust, user needs, permissions, and escalation for each audience before choosing what to expose.</p><ul><li><strong>A.</strong> Identity must come from trusted authentication.</li><li><strong>B.</strong> Hiding labels is not an access control.</li><li><strong>C.</strong> Internal and external users rarely share the same authorization boundary.</li></ul>"
      }
    ]
  },
  {
    "id": "connectors",
    "title": "Copilot connectors and action connectors",
    "domain": "integrate",
    "blurb": "A Copilot connector can expose supported indexed enterprise content for grounding. A connector action calls the live service; a workflow coordinates multiple ordered operations.",
    "timeMinutes": 6,
    "questions": [
      {
        "n": 1,
        "prompt": "<p>Which capability fits grounding Copilot responses in supported external enterprise content rather than creating new records?</p>",
        "choices": [
          "Put the content into agent memory manually",
          "Use a supported Copilot connector for indexed enterprise knowledge",
          "Use a write action to reconstruct articles as the user asks",
          "Use a workflow to update every source record per question"
        ],
        "answer": 1,
        "topic": "Copilot connectors and action connectors",
        "objective": "2.1",
        "difficulty": "medium",
        "explanation": "<p>Content retrieval fits a search-and-ground scenario when source permissions and indexing freshness are appropriate.</p><ul><li><strong>A.</strong> It is not permission-aware enterprise indexing.</li><li><strong>C.</strong> That is unnecessary and risky for a retrieval need.</li><li><strong>D.</strong> It introduces writes where only knowledge is needed.</li></ul>"
      },
      {
        "n": 2,
        "prompt": "<p>When the requirements say \u201cchange the shipping date and return the new ID,\u201d what component should satisfy the operation?</p>",
        "choices": [
          "Rely on the agent to infer whether the service accepted the request",
          "Paste the system URL in instructions",
          "Use indexed results as the live transaction response",
          "Use an authorized connector action for live service operations"
        ],
        "answer": 3,
        "topic": "Copilot connectors and action connectors",
        "objective": "2.1",
        "difficulty": "medium",
        "explanation": "<p>Action calls are appropriate for current transactional data and sanctioned writes; configure credentials and validate the operation&#x27;s result.</p><ul><li><strong>A.</strong> Only the service result confirms the operation.</li><li><strong>B.</strong> A URL alone does not expose a tool contract.</li><li><strong>C.</strong> Indexed results may lag and cannot execute the write.</li></ul>"
      },
      {
        "n": 3,
        "prompt": "<p>How should a builder offer a multi-step workflow as one callable capability?</p>",
        "choices": [
          "Expose every step independently and hope the model orders them correctly",
          "Add a file documenting the process and rely on retrieval",
          "Connect only the final write action",
          "Wrap ordered or approved steps in a workflow exposed as a tool"
        ],
        "answer": 3,
        "topic": "Copilot connectors and action connectors",
        "objective": "2.1",
        "difficulty": "medium",
        "explanation": "<p>A workflow defines sequence, branching, approval, and failure handling; the orchestrator sees one named operation.</p><ul><li><strong>A.</strong> There is no explicit sequencing or guaranteed gate.</li><li><strong>B.</strong> Retrieval describes the process without executing it.</li><li><strong>C.</strong> It skips validation and approval steps.</li></ul>"
      }
    ]
  },
  {
    "id": "mcp",
    "title": "Model Context Protocol tools",
    "domain": "integrate",
    "blurb": "MCP describes how an agent can discover and invoke available tools. It does not replace connection authentication, scopes, input validation, or an approval gate for consequential actions.",
    "timeMinutes": 6,
    "questions": [
      {
        "n": 1,
        "prompt": "<p>How do you give an agent access to supported MCP operations rather than telling it merely that they exist?</p>",
        "choices": [
          "Publish the agent anonymously to make the endpoint visible",
          "Paste its URL into an instruction and assume discovery",
          "Add the vetted MCP server as a tool and verify exposed capabilities",
          "Import its transcript as a skill package"
        ],
        "answer": 2,
        "topic": "Model Context Protocol tools",
        "objective": "2.2",
        "difficulty": "medium",
        "explanation": "<p>The agent can discover the server&#x27;s tools subject to configured authentication and platform support; inspect names, schemas, and allowed operations.</p><ul><li><strong>A.</strong> Channel visibility does not integrate MCP.</li><li><strong>B.</strong> The agent needs an actual tool integration.</li><li><strong>D.</strong> A transcript neither connects the service nor exposes tool contracts.</li></ul>"
      },
      {
        "n": 2,
        "prompt": "<p>What controls should still be in place when a server successfully exposes callable tools through MCP?</p>",
        "choices": [
          "Give everyone the setup account to avoid authentication failures",
          "Ask the model to keep the endpoint URL secret as the only control",
          "Keep authenticated access and sensitive operations scoped",
          "Expose every server tool to all agents by default"
        ],
        "answer": 2,
        "topic": "Model Context Protocol tools",
        "objective": "2.2",
        "difficulty": "medium",
        "explanation": "<p>Control authentication and exposed tools so the agent can only access authorized capabilities. Test denied as well as permitted requests.</p><ul><li><strong>A.</strong> This collapses identity and scope boundaries.</li><li><strong>B.</strong> An obscure endpoint does not enforce authorization.</li><li><strong>D.</strong> This expands available operations unnecessarily.</li></ul>"
      },
      {
        "n": 3,
        "prompt": "<p>Which option is used to invoke exposed server functions, and which hands off work to a specialist agent?</p>",
        "choices": [
          "Use a data policy in place of the tool server",
          "Assume an MCP tool automatically behaves like an autonomous specialist",
          "Replace any structured tool with a memory instruction",
          "Use MCP for tool access and a connected agent for specialist delegation"
        ],
        "answer": 3,
        "topic": "Model Context Protocol tools",
        "objective": "2.2",
        "difficulty": "medium",
        "explanation": "<p>Exposed MCP tools call operations. Connected agents encapsulate task handling. Neither integration concept is a substitute for the other.</p><ul><li><strong>A.</strong> Policy governs an integration but does not expose its capabilities.</li><li><strong>B.</strong> A callable operation is not inherently a separate agent.</li><li><strong>C.</strong> Remembering text does not connect or execute a tool.</li></ul>"
      }
    ]
  },
  {
    "id": "enterprise-data",
    "title": "Foundry IQ and Fabric IQ",
    "domain": "integrate",
    "blurb": "Foundry IQ reuses tuned enterprise knowledge bases for retrieval; Fabric IQ connects agents to business data and semantics managed in Fabric. Both require supported connections and access.",
    "timeMinutes": 8,
    "questions": [
      {
        "n": 1,
        "prompt": "<p>Which option links an agent to a Foundry-managed knowledge base so it can retrieve from its curated sources?</p>",
        "choices": [
          "Connect to the existing Foundry IQ knowledge base",
          "Use Fabric business semantics for a collection of curated policy documents",
          "Build a new unrelated index from downloaded excerpts",
          "Use a workflow solely to parse one chat response"
        ],
        "answer": 0,
        "topic": "Foundry IQ and Fabric IQ",
        "objective": "2.3",
        "difficulty": "medium",
        "explanation": "<p>Reuse the tuned enterprise retrieval setup and check source scope, permissions, and citation behavior in the agent.</p><ul><li><strong>B.</strong> The requested managed asset is the existing Foundry IQ knowledge base.</li><li><strong>C.</strong> This duplicates the managed asset and can lose freshness and permissions.</li><li><strong>D.</strong> That does not connect the maintained knowledge base.</li></ul>"
      },
      {
        "n": 2,
        "prompt": "<p>What capability fits a governed business-data question using Fabric-managed semantic context?</p>",
        "choices": [
          "Use the supported Fabric IQ connection for governed analytics and business semantics",
          "Use a case-creation connector as an analytics layer",
          "Upload periodic screenshots and ask the model to infer current measures",
          "Treat a glossary of terms as the live analytic data source"
        ],
        "answer": 0,
        "topic": "Foundry IQ and Fabric IQ",
        "objective": "2.3",
        "difficulty": "medium",
        "explanation": "<p>Connect to the appropriate Fabric asset and test the agent against the expected measure definitions and user permissions.</p><ul><li><strong>B.</strong> A ticket write action cannot resolve Fabric measures.</li><li><strong>C.</strong> Screenshots are stale and lose semantic context.</li><li><strong>D.</strong> A glossary cannot calculate operational results.</li></ul>"
      },
      {
        "n": 3,
        "prompt": "<p>How do you verify that an enterprise source powers answers without disclosing data outside the user&#x27;s allowed scope?</p>",
        "choices": [
          "Test real retrieval in scope, missing evidence, and access denial",
          "Confirm only that a connection name is visible",
          "Turn on broader data access to prevent missing results",
          "Compare model writing style without checking returned evidence"
        ],
        "answer": 0,
        "topic": "Foundry IQ and Fabric IQ",
        "objective": "2.3",
        "difficulty": "medium",
        "explanation": "<p>A visible connection does not prove useful retrieval. Evaluate citations and in-scope/out-of-scope behavior for the intended user roles.</p><ul><li><strong>B.</strong> Registration alone is not evidence of grounding.</li><li><strong>C.</strong> That defeats the required controls.</li><li><strong>D.</strong> Fluency does not prove retrieval.</li></ul>"
      },
      {
        "n": 4,
        "prompt": "<p>Which boundary matters when an agent must explain a measure and also correct the underlying business record?</p>",
        "choices": [
          "Choose retrieval or a transactional tool based on the result needed",
          "Use one static upload for both live writes and knowledge",
          "Assume richer grounding grants permission to change data",
          "Send a write request to the evidence-retrieval surface"
        ],
        "answer": 0,
        "topic": "Foundry IQ and Fabric IQ",
        "objective": "2.3",
        "difficulty": "medium",
        "explanation": "<p>Retrieval explains facts from knowledge or analytics; record changes need supported authorized operations.</p><ul><li><strong>B.</strong> Uploading material does not perform a transaction.</li><li><strong>C.</strong> Read scope and write authorization are distinct.</li><li><strong>D.</strong> That capability is for grounding, not updating the system.</li></ul>"
      }
    ]
  },
  {
    "id": "multi-agent",
    "title": "Connected agents and collaboration",
    "domain": "integrate",
    "blurb": "Delegate to a specialist when it has a clearly separate knowledge boundary, owner, or workflow. Show when to hand off, provide only necessary context, and design a bounded fallback.",
    "timeMinutes": 6,
    "questions": [
      {
        "n": 1,
        "prompt": "<p>What should you do when the required specialist already exists and is allowed to be connected?</p>",
        "choices": [
          "Connect the existing specialist with a narrowly defined routing purpose",
          "Assume mentioning the specialist by name connects it",
          "Copy all of its knowledge and rules into the parent",
          "Route every request through the specialist"
        ],
        "answer": 0,
        "topic": "Connected agents and collaboration",
        "objective": "2.4",
        "difficulty": "medium",
        "explanation": "<p>Reuse the independently maintained agent and specify the intents, context, and expected result for delegation.</p><ul><li><strong>B.</strong> The platform must be configured to invoke the agent.</li><li><strong>C.</strong> That creates maintenance drift and duplicates governance.</li><li><strong>D.</strong> This adds needless work and blurs authority.</li></ul>"
      },
      {
        "n": 2,
        "prompt": "<p>How should two agents hand off enough context without assuming all the parent&#x27;s context should be shared?</p>",
        "choices": [
          "Define a handoff contract and limit the transferred context",
          "Use the caller&#x27;s display name as authorization",
          "Delegate without specifying what result is needed",
          "Always transmit the entire chat and every attachment"
        ],
        "answer": 0,
        "topic": "Connected agents and collaboration",
        "objective": "2.4",
        "difficulty": "medium",
        "explanation": "<p>Pass only the task parameters the specialist needs and specify what success or failure looks like.</p><ul><li><strong>B.</strong> A display name does not enforce permissions.</li><li><strong>C.</strong> A continuation may be incomplete or unusable.</li><li><strong>D.</strong> That exposes unneeded data and can confuse reasoning.</li></ul>"
      },
      {
        "n": 3,
        "prompt": "<p>What should happen if a connected specialist cannot answer within the intended scope or availability window?</p>",
        "choices": [
          "Have both agents delegate ambiguity back to the other indefinitely",
          "Let a failed call appear successful to simplify UX",
          "Activate all specialists for every message",
          "Prevent delegation loops and define a failure path"
        ],
        "answer": 3,
        "topic": "Connected agents and collaboration",
        "objective": "2.4",
        "difficulty": "medium",
        "explanation": "<p>Assign end states and routing boundaries, cap unnecessary handoffs, and surface a real fallback when no specialist resolves the request.</p><ul><li><strong>A.</strong> This can loop without delivering a result.</li><li><strong>B.</strong> That hides a failure and leaves the user without a path.</li><li><strong>C.</strong> That increases latency and conflicting responses.</li></ul>"
      }
    ]
  },
  {
    "id": "test-sets",
    "title": "Build representative evaluation test sets",
    "domain": "manage",
    "blurb": "Build reusable test sets from representative intents and realistic failures. Include ambiguous requests, restricted data, missing evidence, and expected tools or outputs.",
    "timeMinutes": 8,
    "questions": [
      {
        "n": 1,
        "prompt": "<p>What belongs in a regression set in addition to common successful requests?</p>",
        "choices": [
          "Build a labeled set covering common, edge, and restricted requests",
          "Only test phrasing that the instructions explicitly list",
          "Use only successful questions from the launch demo",
          "Bulk generate prompts without expected behavior"
        ],
        "answer": 0,
        "topic": "Build representative evaluation test sets",
        "objective": "3.1",
        "difficulty": "medium",
        "explanation": "<p>A representative set exposes both typical completion quality and boundary failures.</p><ul><li><strong>B.</strong> That may exaggerate performance.</li><li><strong>C.</strong> That misses important failures.</li><li><strong>D.</strong> The set cannot give trustworthy acceptance signals.</li></ul>"
      },
      {
        "n": 2,
        "prompt": "<p>What must a test case contain to tell the difference between a good answer and a fluent wrong answer?</p>",
        "choices": [
          "Grade every test purely by length",
          "Define expected answer, evidence, or capability use per case",
          "Accept every nonempty response",
          "Use the agent&#x27;s last answer as the expected answer without review"
        ],
        "answer": 1,
        "topic": "Build representative evaluation test sets",
        "objective": "3.1",
        "difficulty": "medium",
        "explanation": "<p>Test cases need explicit acceptance criteria matched to what the business actually expects.</p><ul><li><strong>A.</strong> Length is not the target requirement.</li><li><strong>C.</strong> That says nothing about content or proper tool use.</li><li><strong>D.</strong> This can make an existing defect the baseline.</li></ul>"
      },
      {
        "n": 3,
        "prompt": "<p>How do you test whether routing works for similar meaning without triggering on similar words alone?</p>",
        "choices": [
          "Copy the exact words used in a skill description into every test",
          "Remove negative prompts after a failure",
          "Replace difficult prompts with duplicates of easier cases",
          "Include independently written paraphrases and near-miss negatives"
        ],
        "answer": 3,
        "topic": "Build representative evaluation test sets",
        "objective": "3.1",
        "difficulty": "medium",
        "explanation": "<p>Variation tests generalization and lets you detect accidental routes triggered by keywords.</p><ul><li><strong>A.</strong> That only tests a memorized phrasing.</li><li><strong>B.</strong> That hides the failure rather than measuring the fix.</li><li><strong>C.</strong> This biases results and reduces coverage.</li></ul>"
      },
      {
        "n": 4,
        "prompt": "<p>Which test arrangement preserves comparability but still lets a team learn from new scenarios?</p>",
        "choices": [
          "Run only unrecorded manual chats",
          "Freeze testing forever after the first green run",
          "Replace all old test cases after each run",
          "Keep a stable regression set and maintain a separate exploratory set"
        ],
        "answer": 3,
        "topic": "Build representative evaluation test sets",
        "objective": "3.1",
        "difficulty": "medium",
        "explanation": "<p>Keep a fixed benchmark for comparison while adding new production-like failures as reviewed cases.</p><ul><li><strong>A.</strong> There is no reusable baseline.</li><li><strong>B.</strong> New inputs and integration behavior still need coverage.</li><li><strong>C.</strong> Scores won&#x27;t be comparable.</li></ul>"
      }
    ]
  },
  {
    "id": "methods",
    "title": "Choose suitable evaluation methods",
    "domain": "manage",
    "blurb": "Select metrics for the failure you care about: meaning, required literal output, capability use, grounded evidence, or an explicit policy rubric. One score rarely covers all of these.",
    "timeMinutes": 6,
    "questions": [
      {
        "n": 1,
        "prompt": "<p>Which evaluation fits when the expected content is fixed but wording can differ?</p>",
        "choices": [
          "Count uses of any tool",
          "Require an exact literal match",
          "Check latency only",
          "Use a meaning-based comparison for equivalent answers with different wording"
        ],
        "answer": 3,
        "topic": "Choose suitable evaluation methods",
        "objective": "3.2",
        "difficulty": "medium",
        "explanation": "<p>The criterion is semantic agreement, not exact string equality.</p><ul><li><strong>A.</strong> Tool count does not establish equivalent meaning.</li><li><strong>B.</strong> Valid paraphrases would fail unnecessarily.</li><li><strong>C.</strong> Speed does not test answer correctness.</li></ul>"
      },
      {
        "n": 2,
        "prompt": "<p>What method checks whether a specified agent tool or skill was used?</p>",
        "choices": [
          "Require a particular paragraph length",
          "Give credit whenever the answer says it checked the system",
          "Grade only by similarity to the desired sentence",
          "Evaluate required capability use when the process matters"
        ],
        "answer": 3,
        "topic": "Choose suitable evaluation methods",
        "objective": "3.2",
        "difficulty": "medium",
        "explanation": "<p>A capability-use criterion can verify the intended workflow, connector, or skill ran rather than grading the final prose alone.</p><ul><li><strong>A.</strong> Text length cannot verify the action path.</li><li><strong>B.</strong> A self-report is not execution evidence.</li><li><strong>C.</strong> That can pass fabricated answers.</li></ul>"
      },
      {
        "n": 3,
        "prompt": "<p>When should a builder prefer explicit custom criteria or literal checks over only a broad quality rating?</p>",
        "choices": [
          "Use a free-form \u201clooks good\u201d score",
          "Measure only elapsed time",
          "Use a rubric or applicable keyword check for strict requirements",
          "Remove expected behavior because models are nondeterministic"
        ],
        "answer": 2,
        "topic": "Choose suitable evaluation methods",
        "objective": "3.2",
        "difficulty": "medium",
        "explanation": "<p>Choose explicit criteria for safety or completeness and literal checks only when exact codes or required phrases matter.</p><ul><li><strong>A.</strong> It is too vague to test specific requirements.</li><li><strong>B.</strong> It cannot confirm prescribed content.</li><li><strong>D.</strong> Model variation makes explicit criteria more important, not less.</li></ul>"
      }
    ]
  },
  {
    "id": "results",
    "title": "Interpret results and compare models",
    "domain": "manage",
    "blurb": "Read failures by objective and inspect traces before changing the design. Keep the test conditions fixed for model comparisons; decide using quality, reliability, latency, and cost together.",
    "timeMinutes": 6,
    "questions": [
      {
        "n": 1,
        "prompt": "<p>How should an evaluator investigate a stable overall score that hides a failing policy domain?</p>",
        "choices": [
          "Inspect failing cases by intent and trace the first divergence",
          "Look only at the mean score",
          "Change the model immediately for every failure",
          "Discard unusual failures from the summary"
        ],
        "answer": 0,
        "topic": "Interpret results and compare models",
        "objective": "3.3",
        "difficulty": "medium",
        "explanation": "<p>Per-case outputs and traces show whether selection, retrieval, permissions, or tool execution failed.</p><ul><li><strong>B.</strong> An average hides systematic problems for individual intents.</li><li><strong>C.</strong> That does not isolate the root cause.</li><li><strong>D.</strong> Rare cases can be important and should be understood.</li></ul>"
      },
      {
        "n": 2,
        "prompt": "<p>How do you separate a model effect from a simultaneous prompt or source change?</p>",
        "choices": [
          "Choose the one with the fastest single run",
          "Tune tools and prompts for both models at the same time with no controls",
          "Evaluate the new model on a different suite of easier tasks",
          "Compare model candidates with the same test cases, configuration, and criteria"
        ],
        "answer": 3,
        "topic": "Interpret results and compare models",
        "objective": "3.3",
        "difficulty": "medium",
        "explanation": "<p>Hold other variables constant, then weigh quality, regressions, latency, and cost on the real workload.</p><ul><li><strong>A.</strong> One measurement is not representative.</li><li><strong>B.</strong> You cannot attribute differences.</li><li><strong>C.</strong> The result does not isolate the model.</li></ul>"
      },
      {
        "n": 3,
        "prompt": "<p>Can a high average make a critical security or authorization failure acceptable?</p>",
        "choices": [
          "Ship whenever the overall pass rate improves",
          "Ignore the failed test if the policy domain is small",
          "Apply a release gate based on critical failure types, not just averages",
          "Raise the threshold on response speed instead"
        ],
        "answer": 2,
        "topic": "Interpret results and compare models",
        "objective": "3.3",
        "difficulty": "medium",
        "explanation": "<p>A safety or permission failure can block release even if most unrelated cases pass.</p><ul><li><strong>A.</strong> Aggregate improvement can mask a critical regression.</li><li><strong>B.</strong> Low volume does not make a severe failure acceptable.</li><li><strong>D.</strong> Speed cannot resolve a permission leak.</li></ul>"
      }
    ]
  },
  {
    "id": "solutions",
    "title": "Solutions and environment-specific configuration",
    "domain": "manage",
    "blurb": "Use solutions to package transportable agent components and dependencies. Environment variables hold varying configuration; connection references bind to appropriate target connections.",
    "timeMinutes": 6,
    "questions": [
      {
        "n": 1,
        "prompt": "<p>Which artifact should contain the agent and its required components for promotion across environments?</p>",
        "choices": [
          "Create a separate, manually edited copy in each environment",
          "Create a solution and add the existing agent with required dependencies",
          "Export a transcript as the release artifact",
          "Copy the agent display name to production"
        ],
        "answer": 1,
        "topic": "Solutions and environment-specific configuration",
        "objective": "3.4",
        "difficulty": "medium",
        "explanation": "<p>Solution-aware packaging includes the agent and required components so it can move consistently between environments.</p><ul><li><strong>A.</strong> This breaks traceability and repeatability.</li><li><strong>C.</strong> A transcript does not deploy an agent.</li><li><strong>D.</strong> A name is not a component or dependency package.</li></ul>"
      },
      {
        "n": 2,
        "prompt": "<p>What should hold a different nonsecret endpoint URL in each target environment?</p>",
        "choices": [
          "Copy all environment credentials into a plain-text variable",
          "Use environment variables for configuration that changes by stage",
          "Use a connection reference to store a generic display string",
          "Hard-code production endpoints in the agent instructions"
        ],
        "answer": 1,
        "topic": "Solutions and environment-specific configuration",
        "objective": "3.4",
        "difficulty": "medium",
        "explanation": "<p>Keep target-specific values out of logic and provide correct values on deployment. Secrets require approved secure handling.</p><ul><li><strong>A.</strong> Plain-text configuration is not a secrets store.</li><li><strong>C.</strong> Connection references bind connector connections; they are not general configuration values.</li><li><strong>D.</strong> That can send development traffic to production.</li></ul>"
      },
      {
        "n": 3,
        "prompt": "<p>Which component governs which existing target connection a solution-aware workflow uses?</p>",
        "choices": [
          "Bind the target connection reference to an appropriate connection",
          "Set only a nonsecret environment variable with the account name",
          "Move the developer&#x27;s credential into the instructions",
          "Treat a successful import as proof that the target connection is valid"
        ],
        "answer": 0,
        "topic": "Solutions and environment-specific configuration",
        "objective": "3.4",
        "difficulty": "medium",
        "explanation": "<p>A connection reference directs solution-aware components to the credentialed connection available in the target environment.</p><ul><li><strong>B.</strong> Naming an account does not provide a connector connection.</li><li><strong>C.</strong> This is unsafe and does not configure the binding.</li><li><strong>D.</strong> An imported component may still fail at runtime.</li></ul>"
      }
    ]
  },
  {
    "id": "pipelines",
    "title": "Deployment pipelines and release gates",
    "domain": "manage",
    "blurb": "Promote through governed environments with repeatable validation. Use pipeline extensions for supported gates, then smoke-test the published version with target identity, connections, and channels.",
    "timeMinutes": 6,
    "questions": [
      {
        "n": 1,
        "prompt": "<p>What replaces ad hoc copy-and-paste deployments between Power Platform environments?</p>",
        "choices": [
          "Keep all environments permanently pointed at development",
          "Edit the production agent directly after each sprint",
          "Ask users to republish their personal copies",
          "Promote solution artifacts through development, test, and production with Power Platform pipelines"
        ],
        "answer": 3,
        "topic": "Deployment pipelines and release gates",
        "objective": "3.5",
        "difficulty": "medium",
        "explanation": "<p>Pipelines automate repeatable solution deployment and validate prerequisites across approved stages.</p><ul><li><strong>A.</strong> That defeats environment isolation.</li><li><strong>B.</strong> That breaks consistent provenance and bypasses checks.</li><li><strong>C.</strong> This gives up central release and governance.</li></ul>"
      },
      {
        "n": 2,
        "prompt": "<p>Where should a required decision run if it must prevent a production deployment from starting?</p>",
        "choices": [
          "Let each maker decide whether to run the check",
          "Have the agent ask for approval in its normal chat",
          "Send an email after production deployment",
          "Extend the pipeline with an approved predeployment gate"
        ],
        "answer": 3,
        "topic": "Deployment pipelines and release gates",
        "objective": "3.5",
        "difficulty": "medium",
        "explanation": "<p>Use an appropriate supported extension to enforce required checks or approvals before the target stage is deployed.</p><ul><li><strong>A.</strong> This makes the required governance optional.</li><li><strong>B.</strong> Runtime user approval is not an ALM deployment gate.</li><li><strong>C.</strong> Postdeployment notification cannot act as a prerelease gate.</li></ul>"
      },
      {
        "n": 3,
        "prompt": "<p>What should a builder confirm after a successful solution deployment before calling the rollout complete?</p>",
        "choices": [
          "Check the development preview only",
          "Verify the target version, connections, audience and channels after deployment",
          "Treat the pipeline green status as a guarantee that answers are grounded",
          "Fix errors by immediately editing the unmanaged production agent"
        ],
        "answer": 1,
        "topic": "Deployment pipelines and release gates",
        "objective": "3.5",
        "difficulty": "medium",
        "explanation": "<p>A successful transport is not a functional acceptance test. Confirm that the target behaves correctly with realistic identities.</p><ul><li><strong>A.</strong> That does not exercise the deployed connection or channel.</li><li><strong>C.</strong> Deployment status measures transport, not response quality.</li><li><strong>D.</strong> That bypasses reproducible release controls.</li></ul>"
      }
    ]
  }
];
