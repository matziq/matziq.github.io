window.AB6_DATA = window.AB6_DATA || {};
window.AB6_DATA.flashcards = [
  {
    "id": "identity-1",
    "deck": "Plan & configure",
    "tag": "Identity and delegated access",
    "front": "Two signed-in testers have different rights to a knowledge source. What should enforce that difference?",
    "back": "<p><strong>Use caller-delegated access and enforce permissions at the source.</strong></p><p>The source checks each caller&#x27;s rights, so a shared agent does not confer the maker&#x27;s access.</p>"
  },
  {
    "id": "identity-2",
    "deck": "Plan & configure",
    "tag": "Identity and delegated access",
    "front": "An unattended flow needs stable access to one queue. The connector supports workload authentication. What is the least-privilege design?",
    "back": "<p><strong>Use an approved workload identity with narrowly scoped permissions.</strong></p><p>A background job needs a nonhuman identity that can perform only its documented operations, if the integration supports it.</p>"
  },
  {
    "id": "identity-3",
    "deck": "Plan & configure",
    "tag": "Identity and delegated access",
    "front": "How should a reimbursement action limit edits to claims the caller is authorized to update?",
    "back": "<p><strong>Validate authorization in the system performing the action.</strong></p><p>A trusted service must check whether the authenticated caller may act on the specific record, even when the agent can present an action.</p>"
  },
  {
    "id": "identity-4",
    "deck": "Plan & configure",
    "tag": "Identity and delegated access",
    "front": "An agent is available to a pilot group, but the group is not in the source's access list. What should the rollout owner verify?",
    "back": "<p><strong>Separate agent sharing from source and tool permissions.</strong></p><p>Sharing controls who can reach the agent; it does not by itself grant access to back-end data or capabilities.</p>"
  },
  {
    "id": "deployment-1",
    "deck": "Plan & configure",
    "tag": "Channels and audiences",
    "front": "Where should you pilot an internal-only assistant that reads user-specific records?",
    "back": "<p><strong>Use a private authenticated channel and test as typical employees.</strong></p><p>An internal agent belongs on an approved authenticated surface whose identity and capabilities can be tested as its intended users.</p>"
  },
  {
    "id": "deployment-2",
    "deck": "Plan & configure",
    "tag": "Channels and audiences",
    "front": "An external site handles public FAQs and private booking changes. Which design fits both audiences?",
    "back": "<p><strong>Separate public information from authenticated operations.</strong></p><p>Anonymous users can get approved public facts. Account-specific data and actions go through a separately authorized experience.</p>"
  },
  {
    "id": "deployment-3",
    "deck": "Plan & configure",
    "tag": "Channels and audiences",
    "front": "The dialog looks good in preview. What should you do before publishing to two channels?",
    "back": "<p><strong>Test parity on each real channel and design a fallback.</strong></p><p>Channels can differ in sign-in, card rendering, actions, and handoff. Test those differences and provide an alternate path.</p>"
  },
  {
    "id": "deployment-4",
    "deck": "Plan & configure",
    "tag": "Channels and audiences",
    "front": "A stakeholder treats a successful preview as proof a rollout is complete. What else must be verified?",
    "back": "<p><strong>Verify publishing, channel distribution, and audience access separately.</strong></p><p>An authoring change, a published version, channel availability, and audience grants are separate release milestones.</p>"
  },
  {
    "id": "governance-1",
    "deck": "Plan & configure",
    "tag": "Governance and responsible AI",
    "front": "One pilot tool must be prevented from mixing business and personal connectors. What enforces this at the environment level?",
    "back": "<p><strong>Use the environment data policy and approved connector classification.</strong></p><p>Connector combinations and designated connector use are governed by actual environment policies, not descriptions.</p>"
  },
  {
    "id": "governance-2",
    "deck": "Plan & configure",
    "tag": "Governance and responsible AI",
    "front": "An agent cannot cite an approved policy exception. What is the responsible response?",
    "back": "<p><strong>Ground in approved material and escalate when evidence is missing.</strong></p><p>Answer from evidence, state limits clearly, and use the designated human path for unsupported decisions.</p>"
  },
  {
    "id": "governance-3",
    "deck": "Plan & configure",
    "tag": "Governance and responsible AI",
    "front": "How can a builder verify the intended access and escalation boundary rather than just response fluency?",
    "back": "<p><strong>Exercise role boundaries, faults, and misuse before broad release.</strong></p><p>Representative users and adverse cases reveal leakage, unsafe actions, or failed escalation that happy-path checks miss.</p>"
  },
  {
    "id": "workflows-1",
    "deck": "Plan & configure",
    "tag": "Workflow contracts and connector actions",
    "front": "What should a booking workflow publish so an agent can call it and reliably report its result?",
    "back": "<p><strong>Define required typed inputs and return a structured result.</strong></p><p>Explicit boundaries let the caller map values, reject malformed requests, and report the exact downstream outcome.</p>"
  },
  {
    "id": "workflows-2",
    "deck": "Plan & configure",
    "tag": "Workflow contracts and connector actions",
    "front": "What connects an approved workflow to the actual service operation and supplies the requested field values?",
    "back": "<p><strong>Configure the connector action against the approved connection and map fields explicitly.</strong></p><p>The connector needs a real authorized connection and values mapped to its operation schema.</p>"
  },
  {
    "id": "workflows-3",
    "deck": "Plan & configure",
    "tag": "Workflow contracts and connector actions",
    "front": "Which surface can show whether the connector received its inputs and which workflow step failed?",
    "back": "<p><strong>Inspect the workflow run history and trace the failed action.</strong></p><p>Run outputs and errors locate the failing step and its integration behavior; avoid logging sensitive inputs beyond need.</p>"
  },
  {
    "id": "human-review-1",
    "deck": "Plan & configure",
    "tag": "Human approvals and error paths",
    "front": "How should the workflow enforce an explicit human yes before sending a contract draft externally?",
    "back": "<p><strong>Put a human approval before the state-changing step.</strong></p><p>Use an explicit workflow gate, check the actual decision, and handle rejection or timeout without the write.</p>"
  },
  {
    "id": "human-review-2",
    "deck": "Plan & configure",
    "tag": "Human approvals and error paths",
    "front": "If a create operation times out after the server may have committed it, how can the workflow avoid duplication?",
    "back": "<p><strong>Retry only transient failures and make repeated requests safe.</strong></p><p>A retry can repeat a write. Use a stable operation key or check prior completion before retrying a state-changing operation.</p>"
  },
  {
    "id": "human-review-3",
    "deck": "Plan & configure",
    "tag": "Human approvals and error paths",
    "front": "An action reaches a permanent validation failure. What behavior helps both the requester and support?",
    "back": "<p><strong>Return a structured failure with a safe recovery route.</strong></p><p>Branch on the workflow&#x27;s status and show an appropriate next action plus a correlation ID when available; do not expose raw secrets or claim success.</p>"
  },
  {
    "id": "skills-1",
    "deck": "Plan & configure",
    "tag": "Create and upload reusable skills",
    "front": "What should a skill contain so the agent can choose it for the right request and follow it correctly?",
    "back": "<p><strong>Create a scoped reusable skill with a clear description and instructions.</strong></p><p>A task-specific skill makes activation and behavior explicit instead of bloating the agent&#x27;s general instructions.</p>"
  },
  {
    "id": "skills-2",
    "deck": "Plan & configure",
    "tag": "Create and upload reusable skills",
    "front": "What should you check when adopting a skill package someone else built?",
    "back": "<p><strong>Upload the supported skill file or package and inspect it before testing.</strong></p><p>The platform can add an existing skill in a supported harness; review the instructions and dependencies rather than trusting the package by name.</p>"
  },
  {
    "id": "skills-3",
    "deck": "Plan & configure",
    "tag": "Create and upload reusable skills",
    "front": "How should a skill hand work to an approved, already-configured specialist capability?",
    "back": "<p><strong>Reference configured capabilities explicitly and validate them.</strong></p><p>Skill instructions can refer to tools or connected agents that actually exist and whose authorization is set independently.</p>"
  },
  {
    "id": "skills-4",
    "deck": "Plan & configure",
    "tag": "Create and upload reusable skills",
    "front": "Which test design finds both missed skill activations and activations in the wrong context?",
    "back": "<p><strong>Test both intended activation and nearby nonmatching requests.</strong></p><p>A positive and near-miss test suite exposes overly broad descriptions and competing skills.</p>"
  },
  {
    "id": "instructions-1",
    "deck": "Plan & configure",
    "tag": "Instructions, safety, and access",
    "front": "What makes an instruction useful when a single agent can select among related skills, tools, and connected agents?",
    "back": "<p><strong>State when to use each configured capability and what to do when none applies.</strong></p><p>Purpose, input conditions, guardrails, and fallback give the orchestrator meaningful routing cues.</p>"
  },
  {
    "id": "instructions-2",
    "deck": "Plan & configure",
    "tag": "Instructions, safety, and access",
    "front": "What is the difference between safe response phrasing and executable access rules?",
    "back": "<p><strong>Configure safety and access controls separately from style instructions.</strong></p><p>Restrict features and actions with the supported configuration and source controls. Use prompt text only to guide supported behavior.</p>"
  },
  {
    "id": "instructions-3",
    "deck": "Plan & configure",
    "tag": "Instructions, safety, and access",
    "front": "How do you verify that prompt edits improve the target behavior without making adjacent cases worse?",
    "back": "<p><strong>Validate instructions using a small before-and-after scenario set.</strong></p><p>Keep source, model, and inputs fixed when isolating an instruction change; check failures and false positives.</p>"
  },
  {
    "id": "memory-1",
    "deck": "Plan & configure",
    "tag": "Memory and model selection",
    "front": "Where should a permitted individual preference live so it does not affect another user?",
    "back": "<p><strong>Enable scoped user memory for approved personalization and test isolation.</strong></p><p>Appropriate preferences may persist for that user when supported and allowed; they should not leak to other users.</p>"
  },
  {
    "id": "memory-2",
    "deck": "Plan & configure",
    "tag": "Memory and model selection",
    "front": "Which information should not be retained in user memory even when it could make a later turn easier?",
    "back": "<p><strong>Keep secrets and authoritative policy outside conversational memory.</strong></p><p>Memory is not a credential vault, durable policy catalog, or permission grant. Use approved secrets storage and authoritative sources.</p>"
  },
  {
    "id": "memory-3",
    "deck": "Plan & configure",
    "tag": "Memory and model selection",
    "front": "How can the team choose between two supported models when accuracy, latency, and consumption all matter?",
    "back": "<p><strong>Evaluate candidate models against real workload constraints.</strong></p><p>Compare quality, safety, latency, and cost on representative cases before selecting a model.</p>"
  },
  {
    "id": "planning-1",
    "deck": "Plan & configure",
    "tag": "Enterprise integration and reusable design",
    "front": "Should an agent answering knowledge questions use the same privileges as its state-changing workflow by default?",
    "back": "<p><strong>Separate trusted retrieval from state-changing actions.</strong></p><p>Use grounded read access to explain facts, and use separately authorized tools to write or trigger a process.</p>"
  },
  {
    "id": "planning-2",
    "deck": "Plan & configure",
    "tag": "Enterprise integration and reusable design",
    "front": "What makes a connector-backed process safe to reuse across agents and environments?",
    "back": "<p><strong>Use a standard reusable component with a documented contract and owner.</strong></p><p>Reuse needs/version boundaries, explicit inputs and outputs, and an owner. Copies without a lifecycle diverge.</p>"
  },
  {
    "id": "planning-3",
    "deck": "Plan & configure",
    "tag": "Enterprise integration and reusable design",
    "front": "What should be documented about a lookup integration before you let it support daily operations?",
    "back": "<p><strong>Plan ownership, failure modes, and fallback before production integration.</strong></p><p>A readiness plan names system owners, access prerequisites, observable outcomes, and a supported route around outages.</p>"
  },
  {
    "id": "planning-4",
    "deck": "Plan & configure",
    "tag": "Enterprise integration and reusable design",
    "front": "How should a builder choose which data and tools to expose to a public audience versus authenticated staff?",
    "back": "<p><strong>Design for the specific audience&#x27;s intended tasks and data boundaries.</strong></p><p>Think through trust, user needs, permissions, and escalation for each audience before choosing what to expose.</p>"
  },
  {
    "id": "connectors-1",
    "deck": "Integrate & extend",
    "tag": "Copilot connectors and action connectors",
    "front": "Which capability fits grounding Copilot responses in supported external enterprise content rather than creating new records?",
    "back": "<p><strong>Use a supported Copilot connector for indexed enterprise knowledge.</strong></p><p>Content retrieval fits a search-and-ground scenario when source permissions and indexing freshness are appropriate.</p>"
  },
  {
    "id": "connectors-2",
    "deck": "Integrate & extend",
    "tag": "Copilot connectors and action connectors",
    "front": "When the requirements say \u201cchange the shipping date and return the new ID,\u201d what component should satisfy the operation?",
    "back": "<p><strong>Use an authorized connector action for live service operations.</strong></p><p>Action calls are appropriate for current transactional data and sanctioned writes; configure credentials and validate the operation&#x27;s result.</p>"
  },
  {
    "id": "connectors-3",
    "deck": "Integrate & extend",
    "tag": "Copilot connectors and action connectors",
    "front": "How should a builder offer a multi-step workflow as one callable capability?",
    "back": "<p><strong>Wrap ordered or approved steps in a workflow exposed as a tool.</strong></p><p>A workflow defines sequence, branching, approval, and failure handling; the orchestrator sees one named operation.</p>"
  },
  {
    "id": "mcp-1",
    "deck": "Integrate & extend",
    "tag": "Model Context Protocol tools",
    "front": "How do you give an agent access to supported MCP operations rather than telling it merely that they exist?",
    "back": "<p><strong>Add the vetted MCP server as a tool and verify exposed capabilities.</strong></p><p>The agent can discover the server&#x27;s tools subject to configured authentication and platform support; inspect names, schemas, and allowed operations.</p>"
  },
  {
    "id": "mcp-2",
    "deck": "Integrate & extend",
    "tag": "Model Context Protocol tools",
    "front": "What controls should still be in place when a server successfully exposes callable tools through MCP?",
    "back": "<p><strong>Keep authenticated access and sensitive operations scoped.</strong></p><p>Control authentication and exposed tools so the agent can only access authorized capabilities. Test denied as well as permitted requests.</p>"
  },
  {
    "id": "mcp-3",
    "deck": "Integrate & extend",
    "tag": "Model Context Protocol tools",
    "front": "Which option is used to invoke exposed server functions, and which hands off work to a specialist agent?",
    "back": "<p><strong>Use MCP for tool access and a connected agent for specialist delegation.</strong></p><p>Exposed MCP tools call operations. Connected agents encapsulate task handling. Neither integration concept is a substitute for the other.</p>"
  },
  {
    "id": "enterprise-data-1",
    "deck": "Integrate & extend",
    "tag": "Foundry IQ and Fabric IQ",
    "front": "Which option links an agent to a Foundry-managed knowledge base so it can retrieve from its curated sources?",
    "back": "<p><strong>Connect to the existing Foundry IQ knowledge base.</strong></p><p>Reuse the tuned enterprise retrieval setup and check source scope, permissions, and citation behavior in the agent.</p>"
  },
  {
    "id": "enterprise-data-2",
    "deck": "Integrate & extend",
    "tag": "Foundry IQ and Fabric IQ",
    "front": "What capability fits a governed business-data question using Fabric-managed semantic context?",
    "back": "<p><strong>Use the supported Fabric IQ connection for governed analytics and business semantics.</strong></p><p>Connect to the appropriate Fabric asset and test the agent against the expected measure definitions and user permissions.</p>"
  },
  {
    "id": "enterprise-data-3",
    "deck": "Integrate & extend",
    "tag": "Foundry IQ and Fabric IQ",
    "front": "How do you verify that an enterprise source powers answers without disclosing data outside the user's allowed scope?",
    "back": "<p><strong>Test real retrieval in scope, missing evidence, and access denial.</strong></p><p>A visible connection does not prove useful retrieval. Evaluate citations and in-scope/out-of-scope behavior for the intended user roles.</p>"
  },
  {
    "id": "enterprise-data-4",
    "deck": "Integrate & extend",
    "tag": "Foundry IQ and Fabric IQ",
    "front": "Which boundary matters when an agent must explain a measure and also correct the underlying business record?",
    "back": "<p><strong>Choose retrieval or a transactional tool based on the result needed.</strong></p><p>Retrieval explains facts from knowledge or analytics; record changes need supported authorized operations.</p>"
  },
  {
    "id": "multi-agent-1",
    "deck": "Integrate & extend",
    "tag": "Connected agents and collaboration",
    "front": "What should you do when the required specialist already exists and is allowed to be connected?",
    "back": "<p><strong>Connect the existing specialist with a narrowly defined routing purpose.</strong></p><p>Reuse the independently maintained agent and specify the intents, context, and expected result for delegation.</p>"
  },
  {
    "id": "multi-agent-2",
    "deck": "Integrate & extend",
    "tag": "Connected agents and collaboration",
    "front": "How should two agents hand off enough context without assuming all the parent's context should be shared?",
    "back": "<p><strong>Define a handoff contract and limit the transferred context.</strong></p><p>Pass only the task parameters the specialist needs and specify what success or failure looks like.</p>"
  },
  {
    "id": "multi-agent-3",
    "deck": "Integrate & extend",
    "tag": "Connected agents and collaboration",
    "front": "What should happen if a connected specialist cannot answer within the intended scope or availability window?",
    "back": "<p><strong>Prevent delegation loops and define a failure path.</strong></p><p>Assign end states and routing boundaries, cap unnecessary handoffs, and surface a real fallback when no specialist resolves the request.</p>"
  },
  {
    "id": "test-sets-1",
    "deck": "Test & manage",
    "tag": "Build representative evaluation test sets",
    "front": "What belongs in a regression set in addition to common successful requests?",
    "back": "<p><strong>Build a labeled set covering common, edge, and restricted requests.</strong></p><p>A representative set exposes both typical completion quality and boundary failures.</p>"
  },
  {
    "id": "test-sets-2",
    "deck": "Test & manage",
    "tag": "Build representative evaluation test sets",
    "front": "What must a test case contain to tell the difference between a good answer and a fluent wrong answer?",
    "back": "<p><strong>Define expected answer, evidence, or capability use per case.</strong></p><p>Test cases need explicit acceptance criteria matched to what the business actually expects.</p>"
  },
  {
    "id": "test-sets-3",
    "deck": "Test & manage",
    "tag": "Build representative evaluation test sets",
    "front": "How do you test whether routing works for similar meaning without triggering on similar words alone?",
    "back": "<p><strong>Include independently written paraphrases and near-miss negatives.</strong></p><p>Variation tests generalization and lets you detect accidental routes triggered by keywords.</p>"
  },
  {
    "id": "test-sets-4",
    "deck": "Test & manage",
    "tag": "Build representative evaluation test sets",
    "front": "Which test arrangement preserves comparability but still lets a team learn from new scenarios?",
    "back": "<p><strong>Keep a stable regression set and maintain a separate exploratory set.</strong></p><p>Keep a fixed benchmark for comparison while adding new production-like failures as reviewed cases.</p>"
  },
  {
    "id": "methods-1",
    "deck": "Test & manage",
    "tag": "Choose suitable evaluation methods",
    "front": "Which evaluation fits when the expected content is fixed but wording can differ?",
    "back": "<p><strong>Use a meaning-based comparison for equivalent answers with different wording.</strong></p><p>The criterion is semantic agreement, not exact string equality.</p>"
  },
  {
    "id": "methods-2",
    "deck": "Test & manage",
    "tag": "Choose suitable evaluation methods",
    "front": "What method checks whether a specified agent tool or skill was used?",
    "back": "<p><strong>Evaluate required capability use when the process matters.</strong></p><p>A capability-use criterion can verify the intended workflow, connector, or skill ran rather than grading the final prose alone.</p>"
  },
  {
    "id": "methods-3",
    "deck": "Test & manage",
    "tag": "Choose suitable evaluation methods",
    "front": "When should a builder prefer explicit custom criteria or literal checks over only a broad quality rating?",
    "back": "<p><strong>Use a rubric or applicable keyword check for strict requirements.</strong></p><p>Choose explicit criteria for safety or completeness and literal checks only when exact codes or required phrases matter.</p>"
  },
  {
    "id": "results-1",
    "deck": "Test & manage",
    "tag": "Interpret results and compare models",
    "front": "How should an evaluator investigate a stable overall score that hides a failing policy domain?",
    "back": "<p><strong>Inspect failing cases by intent and trace the first divergence.</strong></p><p>Per-case outputs and traces show whether selection, retrieval, permissions, or tool execution failed.</p>"
  },
  {
    "id": "results-2",
    "deck": "Test & manage",
    "tag": "Interpret results and compare models",
    "front": "How do you separate a model effect from a simultaneous prompt or source change?",
    "back": "<p><strong>Compare model candidates with the same test cases, configuration, and criteria.</strong></p><p>Hold other variables constant, then weigh quality, regressions, latency, and cost on the real workload.</p>"
  },
  {
    "id": "results-3",
    "deck": "Test & manage",
    "tag": "Interpret results and compare models",
    "front": "Can a high average make a critical security or authorization failure acceptable?",
    "back": "<p><strong>Apply a release gate based on critical failure types, not just averages.</strong></p><p>A safety or permission failure can block release even if most unrelated cases pass.</p>"
  },
  {
    "id": "solutions-1",
    "deck": "Test & manage",
    "tag": "Solutions and environment-specific configuration",
    "front": "Which artifact should contain the agent and its required components for promotion across environments?",
    "back": "<p><strong>Create a solution and add the existing agent with required dependencies.</strong></p><p>Solution-aware packaging includes the agent and required components so it can move consistently between environments.</p>"
  },
  {
    "id": "solutions-2",
    "deck": "Test & manage",
    "tag": "Solutions and environment-specific configuration",
    "front": "What should hold a different nonsecret endpoint URL in each target environment?",
    "back": "<p><strong>Use environment variables for configuration that changes by stage.</strong></p><p>Keep target-specific values out of logic and provide correct values on deployment. Secrets require approved secure handling.</p>"
  },
  {
    "id": "solutions-3",
    "deck": "Test & manage",
    "tag": "Solutions and environment-specific configuration",
    "front": "Which component governs which existing target connection a solution-aware workflow uses?",
    "back": "<p><strong>Bind the target connection reference to an appropriate connection.</strong></p><p>A connection reference directs solution-aware components to the credentialed connection available in the target environment.</p>"
  },
  {
    "id": "pipelines-1",
    "deck": "Test & manage",
    "tag": "Deployment pipelines and release gates",
    "front": "What replaces ad hoc copy-and-paste deployments between Power Platform environments?",
    "back": "<p><strong>Promote solution artifacts through development, test, and production with Power Platform pipelines.</strong></p><p>Pipelines automate repeatable solution deployment and validate prerequisites across approved stages.</p>"
  },
  {
    "id": "pipelines-2",
    "deck": "Test & manage",
    "tag": "Deployment pipelines and release gates",
    "front": "Where should a required decision run if it must prevent a production deployment from starting?",
    "back": "<p><strong>Extend the pipeline with an approved predeployment gate.</strong></p><p>Use an appropriate supported extension to enforce required checks or approvals before the target stage is deployed.</p>"
  },
  {
    "id": "pipelines-3",
    "deck": "Test & manage",
    "tag": "Deployment pipelines and release gates",
    "front": "What should a builder confirm after a successful solution deployment before calling the rollout complete?",
    "back": "<p><strong>Verify the target version, connections, audience and channels after deployment.</strong></p><p>A successful transport is not a functional acceptance test. Confirm that the target behaves correctly with realistic identities.</p>"
  }
];
