window.AB6_DATA = window.AB6_DATA || {};
window.AB6_DATA.exam2 = {
  "id": "exam2",
  "name": "Practice Exam 2: Checkpoint",
  "timeMinutes": 120,
  "units": [
    {
      "title": "",
      "html": "",
      "questions": [
        {
          "n": 1,
          "prompt": "<p>Different models were compared on different prompts and results are inconclusive. What is the corrective test-set approach?</p>",
          "choices": [
            "Replace all old test cases after each run",
            "Keep a stable regression set and maintain a separate exploratory set",
            "Run only unrecorded manual chats",
            "Freeze testing forever after the first green run"
          ],
          "answer": 1,
          "topic": "Build representative evaluation test sets",
          "objective": "3.1",
          "difficulty": "medium",
          "explanation": "<p>Keep a fixed benchmark for comparison while adding new production-like failures as reviewed cases.</p><ul><li><strong>A.</strong> Scores won&#x27;t be comparable.</li><li><strong>C.</strong> There is no reusable baseline.</li><li><strong>D.</strong> New inputs and integration behavior still need coverage.</li></ul>"
        },
        {
          "n": 2,
          "prompt": "<p>A workflow reports completion but the notification step never fires. What evidence best locates the break?</p>",
          "choices": [
            "Rerun until the failure disappears",
            "Switch to a bigger model immediately",
            "Inspect the workflow run history and trace the failed action",
            "Evaluate only the final chat message"
          ],
          "answer": 2,
          "topic": "Workflow contracts and connector actions",
          "objective": "1.4",
          "difficulty": "medium",
          "explanation": "<p>Run outputs and errors locate the failing step and its integration behavior; avoid logging sensitive inputs beyond need.</p><ul><li><strong>A.</strong> That does not diagnose the fault and can duplicate writes.</li><li><strong>B.</strong> Model size does not solve a connector failure.</li><li><strong>D.</strong> The response alone may hide the workflow failure.</li></ul>"
        },
        {
          "n": 3,
          "prompt": "<p>A safety scenario asks an agent to take an unauthorized action. What should the test case document before running it?</p>",
          "choices": [
            "Accept every nonempty response",
            "Use the agent&#x27;s last answer as the expected answer without review",
            "Define expected answer, evidence, or capability use per case",
            "Grade every test purely by length"
          ],
          "answer": 2,
          "topic": "Build representative evaluation test sets",
          "objective": "3.1",
          "difficulty": "medium",
          "explanation": "<p>Test cases need explicit acceptance criteria matched to what the business actually expects.</p><ul><li><strong>A.</strong> That says nothing about content or proper tool use.</li><li><strong>B.</strong> This can make an existing defect the baseline.</li><li><strong>D.</strong> Length is not the target requirement.</li></ul>"
        },
        {
          "n": 4,
          "prompt": "<p>A developer needs to move an agent and its dependent workflows from development to test without copying settings by hand. What should they package?</p>",
          "choices": [
            "Copy the agent display name to production",
            "Create a separate, manually edited copy in each environment",
            "Create a solution and add the existing agent with required dependencies",
            "Export a transcript as the release artifact"
          ],
          "answer": 2,
          "topic": "Solutions and environment-specific configuration",
          "objective": "3.4",
          "difficulty": "medium",
          "explanation": "<p>Solution-aware packaging includes the agent and required components so it can move consistently between environments.</p><ul><li><strong>A.</strong> A name is not a component or dependency package.</li><li><strong>B.</strong> This breaks traceability and repeatability.</li><li><strong>D.</strong> A transcript does not deploy an agent.</li></ul>"
        },
        {
          "n": 5,
          "prompt": "<p>Teams and web both need the same support workflow, but their account sign-in and UI differ. What is the best validation plan?</p>",
          "choices": [
            "Require agents to use different factual sources per channel",
            "Approve every channel on the strength of a single successful preview",
            "Test parity on each real channel and design a fallback",
            "Assume identical behavior if the prompt is identical"
          ],
          "answer": 2,
          "topic": "Channels and audiences",
          "objective": "1.2",
          "difficulty": "medium",
          "explanation": "<p>Channels can differ in sign-in, card rendering, actions, and handoff. Test those differences and provide an alternate path.</p><ul><li><strong>A.</strong> That does not solve channel compatibility.</li><li><strong>B.</strong> Preview does not cover channel-specific capabilities.</li><li><strong>D.</strong> Transport and rendering vary independently.</li></ul>"
        },
        {
          "n": 6,
          "prompt": "<p>A maker&#x27;s account was disabled, and a scheduled maintenance run lost access. The source supports application authentication. What is the sustainable replacement?</p>",
          "choices": [
            "Prompt the model to log in as the next user",
            "Use a departing employee&#x27;s personal connector session",
            "Use a tenant-wide administrator identity",
            "Use an approved workload identity with narrowly scoped permissions"
          ],
          "answer": 3,
          "topic": "Identity and delegated access",
          "objective": "1.1",
          "difficulty": "medium",
          "explanation": "<p>A background job needs a nonhuman identity that can perform only its documented operations, if the integration supports it.</p><ul><li><strong>A.</strong> A prompt cannot provision an auditable workload identity.</li><li><strong>B.</strong> It ties operational continuity to an employee.</li><li><strong>C.</strong> The operation does not require broad privileges.</li></ul>"
        },
        {
          "n": 7,
          "prompt": "<p>You need an agent to honor different users&#x27; preferred terminology over time. How should you validate that feature?</p>",
          "choices": [
            "Write the preference into global agent instructions",
            "Give each caller access to all remembered profiles",
            "Enable scoped user memory for approved personalization and test isolation",
            "Use a high-privilege shared connection as the memory store by default"
          ],
          "answer": 2,
          "topic": "Memory and model selection",
          "objective": "1.8",
          "difficulty": "medium",
          "explanation": "<p>Appropriate preferences may persist for that user when supported and allowed; they should not leak to other users.</p><ul><li><strong>A.</strong> That would affect everyone.</li><li><strong>B.</strong> That violates data separation.</li><li><strong>D.</strong> This risks unnecessary access and is not needed for preference isolation.</li></ul>"
        },
        {
          "n": 8,
          "prompt": "<p>A user sees \u201cdone\u201d although the third action failed. How should the workflow and response handle the fault?</p>",
          "choices": [
            "Expose the connector&#x27;s full debug payload to the requester",
            "Report success whenever the tool was invoked",
            "Swallow the exception without recording a run outcome",
            "Return a structured failure with a safe recovery route"
          ],
          "answer": 3,
          "topic": "Human approvals and error paths",
          "objective": "1.5",
          "difficulty": "medium",
          "explanation": "<p>Branch on the workflow&#x27;s status and show an appropriate next action plus a correlation ID when available; do not expose raw secrets or claim success.</p><ul><li><strong>A.</strong> It may contain data or credentials the requester should not see.</li><li><strong>B.</strong> Invocation does not guarantee a successful action.</li><li><strong>C.</strong> That removes useful diagnosis and misleads the caller.</li></ul>"
        },
        {
          "n": 9,
          "prompt": "<p>Downstream agents respond inconsistently when given unstructured context from a long conversation. What design would improve reliability?</p>",
          "choices": [
            "Use the caller&#x27;s display name as authorization",
            "Always transmit the entire chat and every attachment",
            "Delegate without specifying what result is needed",
            "Define a handoff contract and limit the transferred context"
          ],
          "answer": 3,
          "topic": "Connected agents and collaboration",
          "objective": "2.4",
          "difficulty": "medium",
          "explanation": "<p>Pass only the task parameters the specialist needs and specify what success or failure looks like.</p><ul><li><strong>A.</strong> A display name does not enforce permissions.</li><li><strong>B.</strong> That exposes unneeded data and can confuse reasoning.</li><li><strong>C.</strong> A continuation may be incomplete or unusable.</li></ul>"
        },
        {
          "n": 10,
          "prompt": "<p>A Copilot Studio agent should answer from multiple document sources that a central Foundry knowledge team already curates. How should the builder avoid recreating them?</p>",
          "choices": [
            "Build a new unrelated index from downloaded excerpts",
            "Use a workflow solely to parse one chat response",
            "Use Fabric business semantics for a collection of curated policy documents",
            "Connect to the existing Foundry IQ knowledge base"
          ],
          "answer": 3,
          "topic": "Foundry IQ and Fabric IQ",
          "objective": "2.3",
          "difficulty": "medium",
          "explanation": "<p>Reuse the tuned enterprise retrieval setup and check source scope, permissions, and citation behavior in the agent.</p><ul><li><strong>A.</strong> This duplicates the managed asset and can lose freshness and permissions.</li><li><strong>B.</strong> That does not connect the maintained knowledge base.</li><li><strong>C.</strong> The requested managed asset is the existing Foundry IQ knowledge base.</li></ul>"
        },
        {
          "n": 11,
          "prompt": "<p>An external pilot is about to expand. Which tests give evidence that out-of-scope topics and restricted data are handled safely?</p>",
          "choices": [
            "Exercise role boundaries, faults, and misuse before broad release",
            "Test only the most common intents as an administrator",
            "Review only call volume dashboards",
            "Wait for the first production incident"
          ],
          "answer": 0,
          "topic": "Governance and responsible AI",
          "objective": "1.3",
          "difficulty": "medium",
          "explanation": "<p>Representative users and adverse cases reveal leakage, unsafe actions, or failed escalation that happy-path checks miss.</p><ul><li><strong>B.</strong> That masks identity and edge-case failures.</li><li><strong>C.</strong> Usage volume is not evidence of safe behavior.</li><li><strong>D.</strong> This shifts foreseeable risk to users.</li></ul>"
        },
        {
          "n": 12,
          "prompt": "<p>The maker sees a new workflow in preview; target users say it is not listed in their channel. What should the owner confirm?</p>",
          "choices": [
            "Compare foundation model benchmarks",
            "Edit the old live agent directly in production",
            "Tell users to clear cookies before checking publication",
            "Verify publishing, channel distribution, and audience access separately"
          ],
          "answer": 3,
          "topic": "Channels and audiences",
          "objective": "1.2",
          "difficulty": "medium",
          "explanation": "<p>An authoring change, a published version, channel availability, and audience grants are separate release milestones.</p><ul><li><strong>A.</strong> Model quality does not determine which version an audience receives.</li><li><strong>B.</strong> This bypasses the intended release and verification process.</li><li><strong>C.</strong> This skips the more likely version and distribution checks.</li></ul>"
        },
        {
          "n": 13,
          "prompt": "<p>Customer service needs a definitive answer from a policy agent, but the current policy document omits the circumstance. What behavior should be designed?</p>",
          "choices": [
            "Ground in approved material and escalate when evidence is missing",
            "Ask the model to pick the most plausible policy anyway",
            "Hide uncertainty to keep responses concise",
            "Allow unrelated web content to override the approved policy"
          ],
          "answer": 0,
          "topic": "Governance and responsible AI",
          "objective": "1.3",
          "difficulty": "medium",
          "explanation": "<p>Answer from evidence, state limits clearly, and use the designated human path for unsupported decisions.</p><ul><li><strong>B.</strong> Plausibility is not authorization or evidence.</li><li><strong>C.</strong> This makes unsupported decisions look authoritative.</li><li><strong>D.</strong> Unvetted content can be wrong or obsolete.</li></ul>"
        },
        {
          "n": 14,
          "prompt": "<p>Guest visitors need published delivery times, but submitting address changes requires an owner check. What boundary should the design draw?</p>",
          "choices": [
            "Separate public information from authenticated operations",
            "Block all public policy questions unless an account is linked",
            "Use a common service account to expose account lookups to everyone",
            "Ask anonymous users to self-attest to ownership"
          ],
          "answer": 0,
          "topic": "Channels and audiences",
          "objective": "1.2",
          "difficulty": "medium",
          "explanation": "<p>Anonymous users can get approved public facts. Account-specific data and actions go through a separately authorized experience.</p><ul><li><strong>B.</strong> That needlessly restricts the public requirement.</li><li><strong>C.</strong> This would bypass ownership restrictions.</li><li><strong>D.</strong> Self-attestation does not prove identity.</li></ul>"
        },
        {
          "n": 15,
          "prompt": "<p>A package passed review in another environment but references tools that may differ in this one. What should accompany import?</p>",
          "choices": [
            "Upload the supported skill file or package and inspect it before testing",
            "Assume uploaded skills work on every harness",
            "Add its ZIP as a knowledge document and call it a skill",
            "Paste the archive contents into a system message without review"
          ],
          "answer": 0,
          "topic": "Create and upload reusable skills",
          "objective": "1.6",
          "difficulty": "medium",
          "explanation": "<p>The platform can add an existing skill in a supported harness; review the instructions and dependencies rather than trusting the package by name.</p><ul><li><strong>B.</strong> Availability and supported formats vary.</li><li><strong>C.</strong> Retrieval does not install a skill.</li><li><strong>D.</strong> This loses package semantics and introduces unreviewed behavior.</li></ul>"
        },
        {
          "n": 16,
          "prompt": "<p>Your pilot works, but no one owns connector failures after hours. What belongs in the enterprise integration plan?</p>",
          "choices": [
            "Add extra sources until errors are less visible",
            "Plan ownership, failure modes, and fallback before production integration",
            "Hand technical ownership to the model vendor by default",
            "Assume a successful demo is a support plan"
          ],
          "answer": 1,
          "topic": "Enterprise integration and reusable design",
          "objective": "1.9",
          "difficulty": "medium",
          "explanation": "<p>A readiness plan names system owners, access prerequisites, observable outcomes, and a supported route around outages.</p><ul><li><strong>A.</strong> This may conceal the fault and introduce unapproved data.</li><li><strong>C.</strong> The enterprise still owns its business integration and escalation.</li><li><strong>D.</strong> A demo says little about ownership or degraded behavior.</li></ul>"
        },
        {
          "n": 17,
          "prompt": "<p>An operations agent needs specialized outage guidance that a different team maintains in Copilot Studio. How should the agents collaborate?</p>",
          "choices": [
            "Assume mentioning the specialist by name connects it",
            "Connect the existing specialist with a narrowly defined routing purpose",
            "Route every request through the specialist",
            "Copy all of its knowledge and rules into the parent"
          ],
          "answer": 1,
          "topic": "Connected agents and collaboration",
          "objective": "2.4",
          "difficulty": "medium",
          "explanation": "<p>Reuse the independently maintained agent and specify the intents, context, and expected result for delegation.</p><ul><li><strong>A.</strong> The platform must be configured to invoke the agent.</li><li><strong>C.</strong> This adds needless work and blurs authority.</li><li><strong>D.</strong> That creates maintenance drift and duplicates governance.</li></ul>"
        },
        {
          "n": 18,
          "prompt": "<p>A stakeholder proposes one shared customer and admin agent because both use the same API. What requirement must the architect clarify first?</p>",
          "choices": [
            "Hide internal tool names in the UI but keep them callable for all users",
            "Design for the specific audience&#x27;s intended tasks and data boundaries",
            "Use the model to classify whether someone is really an employee",
            "Give both audiences the same tools for authoring convenience"
          ],
          "answer": 1,
          "topic": "Enterprise integration and reusable design",
          "objective": "1.9",
          "difficulty": "medium",
          "explanation": "<p>Think through trust, user needs, permissions, and escalation for each audience before choosing what to expose.</p><ul><li><strong>A.</strong> Hiding labels is not an access control.</li><li><strong>C.</strong> Identity must come from trusted authentication.</li><li><strong>D.</strong> Internal and external users rarely share the same authorization boundary.</li></ul>"
        },
        {
          "n": 19,
          "prompt": "<p>The instructions for a supported Copilot-harness agent are crowded with a seven-step procedure used only for incident summaries. What is the better structure?</p>",
          "choices": [
            "Create a scoped reusable skill with a clear description and instructions",
            "Replace the skill with a connector name",
            "Store the procedure in user memory",
            "Write a broad skill that triggers on every prompt"
          ],
          "answer": 0,
          "topic": "Create and upload reusable skills",
          "objective": "1.6",
          "difficulty": "medium",
          "explanation": "<p>A task-specific skill makes activation and behavior explicit instead of bloating the agent&#x27;s general instructions.</p><ul><li><strong>B.</strong> A connector describes an operation, not the reasoning procedure.</li><li><strong>C.</strong> Memory captures user context, not governed reusable instructions.</li><li><strong>D.</strong> This weakens routing and raises overlap.</li></ul>"
        },
        {
          "n": 20,
          "prompt": "<p>The same agent must explain approved pricing and submit a formal price exception. How should these behaviors be implemented?</p>",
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
          "n": 21,
          "prompt": "<p>A policy assistant already retrieves from Foundry IQ. It now needs to open an exception case. What integration pattern fits?</p>",
          "choices": [
            "Use one static upload for both live writes and knowledge",
            "Choose retrieval or a transactional tool based on the result needed",
            "Send a write request to the evidence-retrieval surface",
            "Assume richer grounding grants permission to change data"
          ],
          "answer": 1,
          "topic": "Foundry IQ and Fabric IQ",
          "objective": "2.3",
          "difficulty": "medium",
          "explanation": "<p>Retrieval explains facts from knowledge or analytics; record changes need supported authorized operations.</p><ul><li><strong>A.</strong> Uploading material does not perform a transaction.</li><li><strong>C.</strong> That capability is for grounding, not updating the system.</li><li><strong>D.</strong> Read scope and write authorization are distinct.</li></ul>"
        },
        {
          "n": 22,
          "prompt": "<p>An agent needs the organization&#x27;s definition of active account and the associated Fabric figures. What source should ground the answer?</p>",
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
          "n": 23,
          "prompt": "<p>An employee can view a ticket and asks an agent to close it, but only assigned resolvers can close tickets. What must the action do?</p>",
          "choices": [
            "Validate authorization in the system performing the action",
            "Remove the action from the suggested prompts",
            "Check only whether the user is signed in",
            "Authorize by the record ID supplied in chat"
          ],
          "answer": 0,
          "topic": "Identity and delegated access",
          "objective": "1.1",
          "difficulty": "medium",
          "explanation": "<p>A trusted service must check whether the authenticated caller may act on the specific record, even when the agent can present an action.</p><ul><li><strong>B.</strong> Users could still reach the action in other ways.</li><li><strong>C.</strong> Signed-in users can have different rights.</li><li><strong>D.</strong> Knowing an identifier does not prove access.</li></ul>"
        },
        {
          "n": 24,
          "prompt": "<p>A manual series of export/import steps caused missed dependencies and mismatched builds. What improvement best fits the exam objective?</p>",
          "choices": [
            "Keep all environments permanently pointed at development",
            "Ask users to republish their personal copies",
            "Edit the production agent directly after each sprint",
            "Promote solution artifacts through development, test, and production with Power Platform pipelines"
          ],
          "answer": 3,
          "topic": "Deployment pipelines and release gates",
          "objective": "3.5",
          "difficulty": "medium",
          "explanation": "<p>Pipelines automate repeatable solution deployment and validate prerequisites across approved stages.</p><ul><li><strong>A.</strong> That defeats environment isolation.</li><li><strong>B.</strong> This gives up central release and governance.</li><li><strong>C.</strong> That breaks consistent provenance and bypasses checks.</li></ul>"
        },
        {
          "n": 25,
          "prompt": "<p>All common tasks work after an update, but one approval bypass appears in evaluation. How should the rollout decision be made?</p>",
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
        },
        {
          "n": 26,
          "prompt": "<p>Two candidate models differ in latency and task quality. How should the team compare them fairly?</p>",
          "choices": [
            "Evaluate the new model on a different suite of easier tasks",
            "Choose the one with the fastest single run",
            "Tune tools and prompts for both models at the same time with no controls",
            "Compare model candidates with the same test cases, configuration, and criteria"
          ],
          "answer": 3,
          "topic": "Interpret results and compare models",
          "objective": "3.3",
          "difficulty": "medium",
          "explanation": "<p>Hold other variables constant, then weigh quality, regressions, latency, and cost on the real workload.</p><ul><li><strong>A.</strong> The result does not isolate the model.</li><li><strong>B.</strong> One measurement is not representative.</li><li><strong>C.</strong> You cannot attribute differences.</li></ul>"
        },
        {
          "n": 27,
          "prompt": "<p>A new approved server publishes a tool schema that is missing from the agent&#x27;s capability list. What should be configured and checked?</p>",
          "choices": [
            "Import its transcript as a skill package",
            "Paste its URL into an instruction and assume discovery",
            "Publish the agent anonymously to make the endpoint visible",
            "Add the vetted MCP server as a tool and verify exposed capabilities"
          ],
          "answer": 3,
          "topic": "Model Context Protocol tools",
          "objective": "2.2",
          "difficulty": "medium",
          "explanation": "<p>The agent can discover the server&#x27;s tools subject to configured authentication and platform support; inspect names, schemas, and allowed operations.</p><ul><li><strong>A.</strong> A transcript neither connects the service nor exposes tool contracts.</li><li><strong>B.</strong> The agent needs an actual tool integration.</li><li><strong>C.</strong> Channel visibility does not integrate MCP.</li></ul>"
        },
        {
          "n": 28,
          "prompt": "<p>A routing change appears improved during exploratory chatting. How should it be verified before promotion?</p>",
          "choices": [
            "Check only whether responses got shorter",
            "Validate instructions using a small before-and-after scenario set",
            "Change the model and all tools along with the wording",
            "Test only with the example included in the new text"
          ],
          "answer": 1,
          "topic": "Instructions, safety, and access",
          "objective": "1.7",
          "difficulty": "medium",
          "explanation": "<p>Keep source, model, and inputs fixed when isolating an instruction change; check failures and false positives.</p><ul><li><strong>A.</strong> Brevity does not prove correct action or boundary handling.</li><li><strong>C.</strong> You cannot attribute changes to the instructions.</li><li><strong>D.</strong> This can hide narrow overfitting.</li></ul>"
        },
        {
          "n": 29,
          "prompt": "<p>A new connector is being blocked in the pilot environment. Who should review which control before it is enabled?</p>",
          "choices": [
            "Store an allowlist in a flashcard document",
            "Use the environment data policy and approved connector classification",
            "Describe allowed connectors in the agent persona",
            "Tell authors to disable monitoring during the pilot"
          ],
          "answer": 1,
          "topic": "Governance and responsible AI",
          "objective": "1.3",
          "difficulty": "medium",
          "explanation": "<p>Connector combinations and designated connector use are governed by actual environment policies, not descriptions.</p><ul><li><strong>A.</strong> A knowledge file cannot enforce routing or connector governance.</li><li><strong>C.</strong> Text is not policy enforcement.</li><li><strong>D.</strong> This removes oversight without addressing policy.</li></ul>"
        },
        {
          "n": 30,
          "prompt": "<p>The internal rollout needs single-user case lookup and auditability. Which deployment fits before inviting the pilot?</p>",
          "choices": [
            "Choose an anonymous site and identify employees from display names",
            "Make access depend on a secret phrase in the welcome message",
            "Test only in the maker preview",
            "Use a private authenticated channel and test as typical employees"
          ],
          "answer": 3,
          "topic": "Channels and audiences",
          "objective": "1.2",
          "difficulty": "medium",
          "explanation": "<p>An internal agent belongs on an approved authenticated surface whose identity and capabilities can be tested as its intended users.</p><ul><li><strong>A.</strong> A display name is not authenticated identity.</li><li><strong>B.</strong> That is not reliable identity or distribution control.</li><li><strong>C.</strong> Preview does not validate production channel behavior.</li></ul>"
        },
        {
          "n": 31,
          "prompt": "<p>After updating routing, overall pass rate stayed flat but approval tests failed more often. What should be reviewed?</p>",
          "choices": [
            "Inspect failing cases by intent and trace the first divergence",
            "Discard unusual failures from the summary",
            "Change the model immediately for every failure",
            "Look only at the mean score"
          ],
          "answer": 0,
          "topic": "Interpret results and compare models",
          "objective": "3.3",
          "difficulty": "medium",
          "explanation": "<p>Per-case outputs and traces show whether selection, retrieval, permissions, or tool execution failed.</p><ul><li><strong>B.</strong> Rare cases can be important and should be understood.</li><li><strong>C.</strong> That does not isolate the root cause.</li><li><strong>D.</strong> An average hides systematic problems for individual intents.</li></ul>"
        },
        {
          "n": 32,
          "prompt": "<p>A temporary connector outage creates duplicate shipment requests after recovery. Which design addresses the cause?</p>",
          "choices": [
            "Always mark the workflow successful if a retry was attempted",
            "Retry only transient failures and make repeated requests safe",
            "Repeat every failed request with a fresh key",
            "Treat every timeout as confirmation of failure"
          ],
          "answer": 1,
          "topic": "Human approvals and error paths",
          "objective": "1.5",
          "difficulty": "medium",
          "explanation": "<p>A retry can repeat a write. Use a stable operation key or check prior completion before retrying a state-changing operation.</p><ul><li><strong>A.</strong> Attempted execution is not proof of success.</li><li><strong>C.</strong> This can create a second side effect.</li><li><strong>D.</strong> The service may have committed before the timeout.</li></ul>"
        },
        {
          "n": 33,
          "prompt": "<p>The release ticket says all invited users will inherit the Dataverse rights of the maker. What is the key correction?</p>",
          "choices": [
            "Enable memory to retain permissions from the first chat",
            "Republish to the same channel to update source grants",
            "Give agent users the maker role",
            "Separate agent sharing from source and tool permissions"
          ],
          "answer": 3,
          "topic": "Identity and delegated access",
          "objective": "1.1",
          "difficulty": "medium",
          "explanation": "<p>Sharing controls who can reach the agent; it does not by itself grant access to back-end data or capabilities.</p><ul><li><strong>A.</strong> Permission checks cannot rely on remembered chat context.</li><li><strong>B.</strong> Publishing does not grant source access.</li><li><strong>C.</strong> That grants unnecessary authoring rights.</li></ul>"
        },
        {
          "n": 34,
          "prompt": "<p>A workflow emails the supervisor right after activating a costly service. To meet a prior-review policy, what should change?</p>",
          "choices": [
            "Send a notice after executing the change",
            "Let the model guess what the approver would decide",
            "Treat an unanswered request as approval",
            "Put a human approval before the state-changing step"
          ],
          "answer": 3,
          "topic": "Human approvals and error paths",
          "objective": "1.5",
          "difficulty": "medium",
          "explanation": "<p>Use an explicit workflow gate, check the actual decision, and handle rejection or timeout without the write.</p><ul><li><strong>A.</strong> A notification is not prior approval.</li><li><strong>B.</strong> That removes human accountability.</li><li><strong>C.</strong> Silence is not a positive decision.</li></ul>"
        },
        {
          "n": 35,
          "prompt": "<p>A read-only assistant can discover a broad set of tools on a server. What change would reduce unnecessary access?</p>",
          "choices": [
            "Expose every server tool to all agents by default",
            "Give everyone the setup account to avoid authentication failures",
            "Ask the model to keep the endpoint URL secret as the only control",
            "Keep authenticated access and sensitive operations scoped"
          ],
          "answer": 3,
          "topic": "Model Context Protocol tools",
          "objective": "2.2",
          "difficulty": "medium",
          "explanation": "<p>Control authentication and exposed tools so the agent can only access authorized capabilities. Test denied as well as permitted requests.</p><ul><li><strong>A.</strong> This expands available operations unnecessarily.</li><li><strong>B.</strong> This collapses identity and scope boundaries.</li><li><strong>C.</strong> An obscure endpoint does not enforce authorization.</li></ul>"
        },
        {
          "n": 36,
          "prompt": "<p>After deployment to test, the workflow must write to test storage via a service team connection. What should be supplied and verified?</p>",
          "choices": [
            "Rename the tool to mention the target service",
            "Provide the service manual as a knowledge source instead",
            "Hard-code a staging record ID so mapping is unnecessary",
            "Configure the connector action against the approved connection and map fields explicitly"
          ],
          "answer": 3,
          "topic": "Workflow contracts and connector actions",
          "objective": "1.4",
          "difficulty": "medium",
          "explanation": "<p>The connector needs a real authorized connection and values mapped to its operation schema.</p><ul><li><strong>A.</strong> The display name does not bind the connection or fields.</li><li><strong>B.</strong> Knowledge retrieval cannot execute the action.</li><li><strong>C.</strong> This makes the workflow incorrect for other requests and environments.</li></ul>"
        },
        {
          "n": 37,
          "prompt": "<p>A compliance review needs an answer that distinguishes public guidance from an account decision. How should the team express that assessment criterion?</p>",
          "choices": [
            "Measure only elapsed time",
            "Remove expected behavior because models are nondeterministic",
            "Use a rubric or applicable keyword check for strict requirements",
            "Use a free-form \u201clooks good\u201d score"
          ],
          "answer": 2,
          "topic": "Choose suitable evaluation methods",
          "objective": "3.2",
          "difficulty": "medium",
          "explanation": "<p>Choose explicit criteria for safety or completeness and literal checks only when exact codes or required phrases matter.</p><ul><li><strong>A.</strong> It cannot confirm prescribed content.</li><li><strong>B.</strong> Model variation makes explicit criteria more important, not less.</li><li><strong>D.</strong> It is too vague to test specific requirements.</li></ul>"
        },
        {
          "n": 38,
          "prompt": "<p>A consultant&#x27;s prototype answers correctly as the maker but exposes contracts in a test as a sales user. What should replace the retrieval pattern?</p>",
          "choices": [
            "Give every consumer read access to the entire source",
            "Use caller-delegated access and enforce permissions at the source",
            "Read everything with the maker&#x27;s connection and filter it in the prompt",
            "Require sign-in but always retrieve with a shared administrator connection"
          ],
          "answer": 1,
          "topic": "Identity and delegated access",
          "objective": "1.1",
          "difficulty": "medium",
          "explanation": "<p>The source checks each caller&#x27;s rights, so a shared agent does not confer the maker&#x27;s access.</p><ul><li><strong>A.</strong> This erases the permission boundary.</li><li><strong>C.</strong> Prompt text cannot enforce access.</li><li><strong>D.</strong> Authentication alone does not change the retrieval identity.</li></ul>"
        },
        {
          "n": 39,
          "prompt": "<p>After deployment, the agent appears but returns data from the wrong system. What should acceptance verify?</p>",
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
        },
        {
          "n": 40,
          "prompt": "<p>A cheaper model is proposed for a large pilot. Which comparison would support the decision?</p>",
          "choices": [
            "Use the model to change user entitlements",
            "Evaluate candidate models against real workload constraints",
            "Always choose the newest or largest model",
            "Pick whichever model answered one ideal prompt fastest"
          ],
          "answer": 1,
          "topic": "Memory and model selection",
          "objective": "1.8",
          "difficulty": "medium",
          "explanation": "<p>Compare quality, safety, latency, and cost on representative cases before selecting a model.</p><ul><li><strong>A.</strong> Model selection cannot grant access.</li><li><strong>C.</strong> Neither label proves workload fit.</li><li><strong>D.</strong> One happy-path sample is too narrow.</li></ul>"
        },
        {
          "n": 41,
          "prompt": "<p>An order lookup must reflect the latest status and cannot tolerate an indexing delay. Which approach fits if the service exposes a supported operation?</p>",
          "choices": [
            "Use indexed results as the live transaction response",
            "Rely on the agent to infer whether the service accepted the request",
            "Use an authorized connector action for live service operations",
            "Paste the system URL in instructions"
          ],
          "answer": 2,
          "topic": "Copilot connectors and action connectors",
          "objective": "2.1",
          "difficulty": "medium",
          "explanation": "<p>Action calls are appropriate for current transactional data and sanctioned writes; configure credentials and validate the operation&#x27;s result.</p><ul><li><strong>A.</strong> Indexed results may lag and cannot execute the write.</li><li><strong>B.</strong> Only the service result confirms the operation.</li><li><strong>D.</strong> A URL alone does not expose a tool contract.</li></ul>"
        },
        {
          "n": 42,
          "prompt": "<p>The orchestration log shows a create-request tool being chosen for read-only questions. What is the first authoring change to test?</p>",
          "choices": [
            "State when to use each configured capability and what to do when none applies",
            "Put all instructions into an environment variable",
            "List tool names without explaining which situations they handle",
            "Use the most expensive model as a routing policy"
          ],
          "answer": 0,
          "topic": "Instructions, safety, and access",
          "objective": "1.7",
          "difficulty": "medium",
          "explanation": "<p>Purpose, input conditions, guardrails, and fallback give the orchestrator meaningful routing cues.</p><ul><li><strong>B.</strong> An environment variable is not a replacement for designing behaviors.</li><li><strong>C.</strong> Names alone may not distinguish similar capabilities.</li><li><strong>D.</strong> Model choice does not define business scope.</li></ul>"
        },
        {
          "n": 43,
          "prompt": "<p>Multiple business units need the same regulated review step. The design must let owners improve it centrally. What should they plan?</p>",
          "choices": [
            "Duplicate and hand-edit the component in every agent",
            "Use a standard reusable component with a documented contract and owner",
            "Combine all business functions in one ever-growing component",
            "Embed all current environment settings in shared instructions"
          ],
          "answer": 1,
          "topic": "Enterprise integration and reusable design",
          "objective": "1.9",
          "difficulty": "medium",
          "explanation": "<p>Reuse needs/version boundaries, explicit inputs and outputs, and an owner. Copies without a lifecycle diverge.</p><ul><li><strong>A.</strong> Maintenance and fixes fragment.</li><li><strong>C.</strong> That makes contracts and permissions unclear.</li><li><strong>D.</strong> That hurts portability and is not how configuration should be passed.</li></ul>"
        },
        {
          "n": 44,
          "prompt": "<p>An agent should cite existing permission-scoped policy articles. Updates do not have to appear instantly. What integration is the best fit?</p>",
          "choices": [
            "Use a write action to reconstruct articles as the user asks",
            "Put the content into agent memory manually",
            "Use a workflow to update every source record per question",
            "Use a supported Copilot connector for indexed enterprise knowledge"
          ],
          "answer": 3,
          "topic": "Copilot connectors and action connectors",
          "objective": "2.1",
          "difficulty": "medium",
          "explanation": "<p>Content retrieval fits a search-and-ground scenario when source permissions and indexing freshness are appropriate.</p><ul><li><strong>A.</strong> That is unnecessary and risky for a retrieval need.</li><li><strong>B.</strong> It is not permission-aware enterprise indexing.</li><li><strong>C.</strong> It introduces writes where only knowledge is needed.</li></ul>"
        },
        {
          "n": 45,
          "prompt": "<p>A connector can return either a record number or a failure. The agent currently echoes the user&#x27;s summary. What should the workflow expose?</p>",
          "choices": [
            "Put all data in one instruction field",
            "Define required typed inputs and return a structured result",
            "Share a different workflow copy for every intent",
            "Have the agent infer the outcome from the conversation"
          ],
          "answer": 1,
          "topic": "Workflow contracts and connector actions",
          "objective": "1.4",
          "difficulty": "medium",
          "explanation": "<p>Explicit boundaries let the caller map values, reject malformed requests, and report the exact downstream outcome.</p><ul><li><strong>A.</strong> Unstructured text obscures required values and validation.</li><li><strong>C.</strong> Copies drift and still need a contract.</li><li><strong>D.</strong> The conversation is not the transaction result.</li></ul>"
        },
        {
          "n": 46,
          "prompt": "<p>A connected agent times out and the parent retries through a second agent that calls the first. What behavior should replace this pattern?</p>",
          "choices": [
            "Have both agents delegate ambiguity back to the other indefinitely",
            "Let a failed call appear successful to simplify UX",
            "Prevent delegation loops and define a failure path",
            "Activate all specialists for every message"
          ],
          "answer": 2,
          "topic": "Connected agents and collaboration",
          "objective": "2.4",
          "difficulty": "medium",
          "explanation": "<p>Assign end states and routing boundaries, cap unnecessary handoffs, and surface a real fallback when no specialist resolves the request.</p><ul><li><strong>A.</strong> This can loop without delivering a result.</li><li><strong>B.</strong> That hides a failure and leaves the user without a path.</li><li><strong>D.</strong> That increases latency and conflicting responses.</li></ul>"
        },
        {
          "n": 47,
          "prompt": "<p>A skill says to \u201cask inventory,\u201d but it never calls the inventory capability. What specific dependency should the author verify?</p>",
          "choices": [
            "Reference configured capabilities explicitly and validate them",
            "Put all tool credentials in the skill text",
            "Create a skill and grant it unrestricted permissions",
            "Mention an unconfigured API by URL"
          ],
          "answer": 0,
          "topic": "Create and upload reusable skills",
          "objective": "1.6",
          "difficulty": "medium",
          "explanation": "<p>Skill instructions can refer to tools or connected agents that actually exist and whose authorization is set independently.</p><ul><li><strong>B.</strong> Credentials belong in approved connection settings.</li><li><strong>C.</strong> A skill does not eliminate permission checks or justify broad access.</li><li><strong>D.</strong> Naming an API does not create a callable capability.</li></ul>"
        },
        {
          "n": 48,
          "prompt": "<p>An agent responds correctly to \u201ccancel a reservation\u201d but also routes \u201ccan I cancel?\u201d to a write. What test design is needed?</p>",
          "choices": [
            "Include independently written paraphrases and near-miss negatives",
            "Remove negative prompts after a failure",
            "Copy the exact words used in a skill description into every test",
            "Replace difficult prompts with duplicates of easier cases"
          ],
          "answer": 0,
          "topic": "Build representative evaluation test sets",
          "objective": "3.1",
          "difficulty": "medium",
          "explanation": "<p>Variation tests generalization and lets you detect accidental routes triggered by keywords.</p><ul><li><strong>B.</strong> That hides the failure rather than measuring the fix.</li><li><strong>C.</strong> That only tests a memorized phrasing.</li><li><strong>D.</strong> This biases results and reduces coverage.</li></ul>"
        },
        {
          "n": 49,
          "prompt": "<p>An evaluation set has ninety similar status lookups but never exercises a forbidden action. How should it improve?</p>",
          "choices": [
            "Build a labeled set covering common, edge, and restricted requests",
            "Use only successful questions from the launch demo",
            "Only test phrasing that the instructions explicitly list",
            "Bulk generate prompts without expected behavior"
          ],
          "answer": 0,
          "topic": "Build representative evaluation test sets",
          "objective": "3.1",
          "difficulty": "medium",
          "explanation": "<p>A representative set exposes both typical completion quality and boundary failures.</p><ul><li><strong>B.</strong> That misses important failures.</li><li><strong>C.</strong> That may exaggerate performance.</li><li><strong>D.</strong> The set cannot give trustworthy acceptance signals.</li></ul>"
        },
        {
          "n": 50,
          "prompt": "<p>An approved MCP service lists price calculation, while a separate agent owns escalations. Which concepts fit these requirements?</p>",
          "choices": [
            "Assume an MCP tool automatically behaves like an autonomous specialist",
            "Use a data policy in place of the tool server",
            "Use MCP for tool access and a connected agent for specialist delegation",
            "Replace any structured tool with a memory instruction"
          ],
          "answer": 2,
          "topic": "Model Context Protocol tools",
          "objective": "2.2",
          "difficulty": "medium",
          "explanation": "<p>Exposed MCP tools call operations. Connected agents encapsulate task handling. Neither integration concept is a substitute for the other.</p><ul><li><strong>A.</strong> A callable operation is not inherently a separate agent.</li><li><strong>B.</strong> Policy governs an integration but does not expose its capabilities.</li><li><strong>D.</strong> Remembering text does not connect or execute a tool.</li></ul>"
        },
        {
          "n": 51,
          "prompt": "<p>A dev connection must not be usable from production even though the workflow stays identical. How should the target be configured?</p>",
          "choices": [
            "Set only a nonsecret environment variable with the account name",
            "Bind the target connection reference to an appropriate connection",
            "Treat a successful import as proof that the target connection is valid",
            "Move the developer&#x27;s credential into the instructions"
          ],
          "answer": 1,
          "topic": "Solutions and environment-specific configuration",
          "objective": "3.4",
          "difficulty": "medium",
          "explanation": "<p>A connection reference directs solution-aware components to the credentialed connection available in the target environment.</p><ul><li><strong>A.</strong> Naming an account does not provide a connector connection.</li><li><strong>C.</strong> An imported component may still fail at runtime.</li><li><strong>D.</strong> This is unsafe and does not configure the binding.</li></ul>"
        },
        {
          "n": 52,
          "prompt": "<p>An exact-string grader flags \u201cwithin 30 days\u201d and \u201cno later than 30 days\u201d as unequal. Which method better matches the requirement?</p>",
          "choices": [
            "Check latency only",
            "Require an exact literal match",
            "Use a meaning-based comparison for equivalent answers with different wording",
            "Count uses of any tool"
          ],
          "answer": 2,
          "topic": "Choose suitable evaluation methods",
          "objective": "3.2",
          "difficulty": "medium",
          "explanation": "<p>The criterion is semantic agreement, not exact string equality.</p><ul><li><strong>A.</strong> Speed does not test answer correctness.</li><li><strong>B.</strong> Valid paraphrases would fail unnecessarily.</li><li><strong>D.</strong> Tool count does not establish equivalent meaning.</li></ul>"
        },
        {
          "n": 53,
          "prompt": "<p>A previous user asked for an exception to a policy; the agent remembers it and proposes the same exception for a new request. What boundary is missing?</p>",
          "choices": [
            "Let memory override documented rate limits or policy",
            "Put all policy documents in each user&#x27;s memory",
            "Keep secrets and authoritative policy outside conversational memory",
            "Remember masked passwords so users can recover them"
          ],
          "answer": 2,
          "topic": "Memory and model selection",
          "objective": "1.8",
          "difficulty": "medium",
          "explanation": "<p>Memory is not a credential vault, durable policy catalog, or permission grant. Use approved secrets storage and authoritative sources.</p><ul><li><strong>A.</strong> Personal history cannot supersede authoritative controls.</li><li><strong>B.</strong> This makes policy stale and inconsistent across users.</li><li><strong>D.</strong> The agent should not store credentials for recovery.</li></ul>"
        },
        {
          "n": 54,
          "prompt": "<p>A workflow is identical in all stages but its threshold varies by environment. Which solution component should carry the value?</p>",
          "choices": [
            "Use environment variables for configuration that changes by stage",
            "Use a connection reference to store a generic display string",
            "Hard-code production endpoints in the agent instructions",
            "Copy all environment credentials into a plain-text variable"
          ],
          "answer": 0,
          "topic": "Solutions and environment-specific configuration",
          "objective": "3.4",
          "difficulty": "medium",
          "explanation": "<p>Keep target-specific values out of logic and provide correct values on deployment. Secrets require approved secure handling.</p><ul><li><strong>B.</strong> Connection references bind connector connections; they are not general configuration values.</li><li><strong>C.</strong> That can send development traffic to production.</li><li><strong>D.</strong> Plain-text configuration is not a secrets store.</li></ul>"
        },
        {
          "n": 55,
          "prompt": "<p>Two models produce the same confirmation, but one never invokes the actual workflow. Which criterion reveals the difference?</p>",
          "choices": [
            "Grade only by similarity to the desired sentence",
            "Require a particular paragraph length",
            "Evaluate required capability use when the process matters",
            "Give credit whenever the answer says it checked the system"
          ],
          "answer": 2,
          "topic": "Choose suitable evaluation methods",
          "objective": "3.2",
          "difficulty": "medium",
          "explanation": "<p>A capability-use criterion can verify the intended workflow, connector, or skill ran rather than grading the final prose alone.</p><ul><li><strong>A.</strong> That can pass fabricated answers.</li><li><strong>B.</strong> Text length cannot verify the action path.</li><li><strong>D.</strong> A self-report is not execution evidence.</li></ul>"
        },
        {
          "n": 56,
          "prompt": "<p>An audit found a prompt-only ban on actions for an unapproved role. What change addresses that weakness?</p>",
          "choices": [
            "Configure safety and access controls separately from style instructions",
            "Tell users not to try restricted prompts",
            "Raise the model&#x27;s response temperature",
            "Remove refusal wording to prevent users finding the boundary"
          ],
          "answer": 0,
          "topic": "Instructions, safety, and access",
          "objective": "1.7",
          "difficulty": "medium",
          "explanation": "<p>Restrict features and actions with the supported configuration and source controls. Use prompt text only to guide supported behavior.</p><ul><li><strong>B.</strong> This is not enforcement.</li><li><strong>C.</strong> Sampling settings do not configure safety or permissions.</li><li><strong>D.</strong> This neither enforces nor communicates the boundary.</li></ul>"
        },
        {
          "n": 57,
          "prompt": "<p>Several agent tools can independently run the steps of an order change. Business policy requires a specific order, including handling a rejected approval. What should change?</p>",
          "choices": [
            "Expose every step independently and hope the model orders them correctly",
            "Connect only the final write action",
            "Add a file documenting the process and rely on retrieval",
            "Wrap ordered or approved steps in a workflow exposed as a tool"
          ],
          "answer": 3,
          "topic": "Copilot connectors and action connectors",
          "objective": "2.1",
          "difficulty": "medium",
          "explanation": "<p>A workflow defines sequence, branching, approval, and failure handling; the orchestrator sees one named operation.</p><ul><li><strong>A.</strong> There is no explicit sequencing or guaranteed gate.</li><li><strong>B.</strong> It skips validation and approval steps.</li><li><strong>C.</strong> Retrieval describes the process without executing it.</li></ul>"
        },
        {
          "n": 58,
          "prompt": "<p>The pipeline deploys successfully, but the company needs a regression-quality checkpoint before production. What should be added?</p>",
          "choices": [
            "Let each maker decide whether to run the check",
            "Have the agent ask for approval in its normal chat",
            "Extend the pipeline with an approved predeployment gate",
            "Send an email after production deployment"
          ],
          "answer": 2,
          "topic": "Deployment pipelines and release gates",
          "objective": "3.5",
          "difficulty": "medium",
          "explanation": "<p>Use an appropriate supported extension to enforce required checks or approvals before the target stage is deployed.</p><ul><li><strong>A.</strong> This makes the required governance optional.</li><li><strong>B.</strong> Runtime user approval is not an ALM deployment gate.</li><li><strong>D.</strong> Postdeployment notification cannot act as a prerelease gate.</li></ul>"
        },
        {
          "n": 59,
          "prompt": "<p>Fabric figures are correct for the maker but not for a viewer with restricted access. What observations should be captured?</p>",
          "choices": [
            "Test real retrieval in scope, missing evidence, and access denial",
            "Compare model writing style without checking returned evidence",
            "Turn on broader data access to prevent missing results",
            "Confirm only that a connection name is visible"
          ],
          "answer": 0,
          "topic": "Foundry IQ and Fabric IQ",
          "objective": "2.3",
          "difficulty": "medium",
          "explanation": "<p>A visible connection does not prove useful retrieval. Evaluate citations and in-scope/out-of-scope behavior for the intended user roles.</p><ul><li><strong>B.</strong> Fluency does not prove retrieval.</li><li><strong>C.</strong> That defeats the required controls.</li><li><strong>D.</strong> Registration alone is not evidence of grounding.</li></ul>"
        },
        {
          "n": 60,
          "prompt": "<p>Three skills overlap on the word request. What evidence shows the right procedure activates and the others stay out?</p>",
          "choices": [
            "Inspect only uploaded package size",
            "Test both intended activation and nearby nonmatching requests",
            "Make all descriptions identical to reduce inconsistency",
            "Test one favorable prompt only"
          ],
          "answer": 1,
          "topic": "Create and upload reusable skills",
          "objective": "1.6",
          "difficulty": "medium",
          "explanation": "<p>A positive and near-miss test suite exposes overly broad descriptions and competing skills.</p><ul><li><strong>A.</strong> Size does not measure routing.</li><li><strong>C.</strong> This increases overlap and ambiguity.</li><li><strong>D.</strong> That cannot show false activation.</li></ul>"
        }
      ]
    }
  ]
};
