window.AB6_DATA = window.AB6_DATA || {};
window.AB6_DATA.exam3 = {
  "id": "exam3",
  "name": "Practice Exam 3: Dress rehearsal",
  "timeMinutes": 120,
  "units": [
    {
      "title": "",
      "html": "",
      "questions": [
        {
          "n": 1,
          "prompt": "<p>Different evaluators disagree on what \u201cgood\u201d means for ambiguous questions. What should the owner specify?</p>",
          "choices": [
            "Grade every test purely by length",
            "Use the agent&#x27;s last answer as the expected answer without review",
            "Accept every nonempty response",
            "Define expected answer, evidence, or capability use per case"
          ],
          "answer": 3,
          "topic": "Build representative evaluation test sets",
          "objective": "3.1",
          "difficulty": "medium",
          "explanation": "<p>Test cases need explicit acceptance criteria matched to what the business actually expects.</p><ul><li><strong>A.</strong> Length is not the target requirement.</li><li><strong>B.</strong> This can make an existing defect the baseline.</li><li><strong>C.</strong> That says nothing about content or proper tool use.</li></ul>"
        },
        {
          "n": 2,
          "prompt": "<p>An operations team needs enough information to trace failures without showing sensitive service traces to users. What should the agent return?</p>",
          "choices": [
            "Swallow the exception without recording a run outcome",
            "Report success whenever the tool was invoked",
            "Expose the connector&#x27;s full debug payload to the requester",
            "Return a structured failure with a safe recovery route"
          ],
          "answer": 3,
          "topic": "Human approvals and error paths",
          "objective": "1.5",
          "difficulty": "medium",
          "explanation": "<p>Branch on the workflow&#x27;s status and show an appropriate next action plus a correlation ID when available; do not expose raw secrets or claim success.</p><ul><li><strong>A.</strong> That removes useful diagnosis and misleads the caller.</li><li><strong>B.</strong> Invocation does not guarantee a successful action.</li><li><strong>C.</strong> It may contain data or credentials the requester should not see.</li></ul>"
        },
        {
          "n": 3,
          "prompt": "<p>The solution imported successfully, but the target team cannot find the new assistant. What checks remain before go-live?</p>",
          "choices": [
            "Verify publishing, channel distribution, and audience access separately",
            "Edit the old live agent directly in production",
            "Tell users to clear cookies before checking publication",
            "Compare foundation model benchmarks"
          ],
          "answer": 0,
          "topic": "Channels and audiences",
          "objective": "1.2",
          "difficulty": "medium",
          "explanation": "<p>An authoring change, a published version, channel availability, and audience grants are separate release milestones.</p><ul><li><strong>B.</strong> This bypasses the intended release and verification process.</li><li><strong>C.</strong> This skips the more likely version and distribution checks.</li><li><strong>D.</strong> Model quality does not determine which version an audience receives.</li></ul>"
        },
        {
          "n": 4,
          "prompt": "<p>A manager wants to launch an agent on a public site because authoring preview works. The agent uses employee data. What is the safer launch choice?</p>",
          "choices": [
            "Make access depend on a secret phrase in the welcome message",
            "Test only in the maker preview",
            "Use a private authenticated channel and test as typical employees",
            "Choose an anonymous site and identify employees from display names"
          ],
          "answer": 2,
          "topic": "Channels and audiences",
          "objective": "1.2",
          "difficulty": "medium",
          "explanation": "<p>An internal agent belongs on an approved authenticated surface whose identity and capabilities can be tested as its intended users.</p><ul><li><strong>A.</strong> That is not reliable identity or distribution control.</li><li><strong>B.</strong> Preview does not validate production channel behavior.</li><li><strong>D.</strong> A display name is not authenticated identity.</li></ul>"
        },
        {
          "n": 5,
          "prompt": "<p>A handoff pilot has no owner for unresolved requests. What should be designed before broad rollout?</p>",
          "choices": [
            "Prevent delegation loops and define a failure path",
            "Activate all specialists for every message",
            "Have both agents delegate ambiguity back to the other indefinitely",
            "Let a failed call appear successful to simplify UX"
          ],
          "answer": 0,
          "topic": "Connected agents and collaboration",
          "objective": "2.4",
          "difficulty": "medium",
          "explanation": "<p>Assign end states and routing boundaries, cap unnecessary handoffs, and surface a real fallback when no specialist resolves the request.</p><ul><li><strong>B.</strong> That increases latency and conflicting responses.</li><li><strong>C.</strong> This can loop without delivering a result.</li><li><strong>D.</strong> That hides a failure and leaves the user without a path.</li></ul>"
        },
        {
          "n": 6,
          "prompt": "<p>A pilot audience changes from trained operators to external callers. What needs rethinking besides the welcome message?</p>",
          "choices": [
            "Give both audiences the same tools for authoring convenience",
            "Design for the specific audience&#x27;s intended tasks and data boundaries",
            "Use the model to classify whether someone is really an employee",
            "Hide internal tool names in the UI but keep them callable for all users"
          ],
          "answer": 1,
          "topic": "Enterprise integration and reusable design",
          "objective": "1.9",
          "difficulty": "medium",
          "explanation": "<p>Think through trust, user needs, permissions, and escalation for each audience before choosing what to expose.</p><ul><li><strong>A.</strong> Internal and external users rarely share the same authorization boundary.</li><li><strong>C.</strong> Identity must come from trusted authentication.</li><li><strong>D.</strong> Hiding labels is not an access control.</li></ul>"
        },
        {
          "n": 7,
          "prompt": "<p>Every deployment currently edits three URLs in the flow itself. How should the builder make promotion repeatable?</p>",
          "choices": [
            "Use a connection reference to store a generic display string",
            "Hard-code production endpoints in the agent instructions",
            "Copy all environment credentials into a plain-text variable",
            "Use environment variables for configuration that changes by stage"
          ],
          "answer": 3,
          "topic": "Solutions and environment-specific configuration",
          "objective": "3.4",
          "difficulty": "medium",
          "explanation": "<p>Keep target-specific values out of logic and provide correct values on deployment. Secrets require approved secure handling.</p><ul><li><strong>A.</strong> Connection references bind connector connections; they are not general configuration values.</li><li><strong>B.</strong> That can send development traffic to production.</li><li><strong>C.</strong> Plain-text configuration is not a secrets store.</li></ul>"
        },
        {
          "n": 8,
          "prompt": "<p>The support team wants correct but natural answers rather than scripted wording. How should these cases be evaluated?</p>",
          "choices": [
            "Require an exact literal match",
            "Use a meaning-based comparison for equivalent answers with different wording",
            "Check latency only",
            "Count uses of any tool"
          ],
          "answer": 1,
          "topic": "Choose suitable evaluation methods",
          "objective": "3.2",
          "difficulty": "medium",
          "explanation": "<p>The criterion is semantic agreement, not exact string equality.</p><ul><li><strong>A.</strong> Valid paraphrases would fail unnecessarily.</li><li><strong>C.</strong> Speed does not test answer correctness.</li><li><strong>D.</strong> Tool count does not establish equivalent meaning.</li></ul>"
        },
        {
          "n": 9,
          "prompt": "<p>An agent should support general assistance but not expose certain capabilities externally. Where should this separation be implemented?</p>",
          "choices": [
            "Configure safety and access controls separately from style instructions",
            "Remove refusal wording to prevent users finding the boundary",
            "Raise the model&#x27;s response temperature",
            "Tell users not to try restricted prompts"
          ],
          "answer": 0,
          "topic": "Instructions, safety, and access",
          "objective": "1.7",
          "difficulty": "medium",
          "explanation": "<p>Restrict features and actions with the supported configuration and source controls. Use prompt text only to guide supported behavior.</p><ul><li><strong>B.</strong> This neither enforces nor communicates the boundary.</li><li><strong>C.</strong> Sampling settings do not configure safety or permissions.</li><li><strong>D.</strong> This is not enforcement.</li></ul>"
        },
        {
          "n": 10,
          "prompt": "<p>A lead wants to know whether a change in system wording alone fixed the wrong-agent problem. What experiment should the builder run?</p>",
          "choices": [
            "Change the model and all tools along with the wording",
            "Check only whether responses got shorter",
            "Test only with the example included in the new text",
            "Validate instructions using a small before-and-after scenario set"
          ],
          "answer": 3,
          "topic": "Instructions, safety, and access",
          "objective": "1.7",
          "difficulty": "medium",
          "explanation": "<p>Keep source, model, and inputs fixed when isolating an instruction change; check failures and false positives.</p><ul><li><strong>A.</strong> You cannot attribute changes to the instructions.</li><li><strong>B.</strong> Brevity does not prove correct action or boundary handling.</li><li><strong>C.</strong> This can hide narrow overfitting.</li></ul>"
        },
        {
          "n": 11,
          "prompt": "<p>A pilot has approved remembering writing preferences but not changing shared policy. Which component is appropriate?</p>",
          "choices": [
            "Enable scoped user memory for approved personalization and test isolation",
            "Give each caller access to all remembered profiles",
            "Use a high-privilege shared connection as the memory store by default",
            "Write the preference into global agent instructions"
          ],
          "answer": 0,
          "topic": "Memory and model selection",
          "objective": "1.8",
          "difficulty": "medium",
          "explanation": "<p>Appropriate preferences may persist for that user when supported and allowed; they should not leak to other users.</p><ul><li><strong>B.</strong> That violates data separation.</li><li><strong>C.</strong> This risks unnecessary access and is not needed for preference isolation.</li><li><strong>D.</strong> That would affect everyone.</li></ul>"
        },
        {
          "n": 12,
          "prompt": "<p>A colleague says an existing connector is required even though an approved MCP integration already exposes the desired functions. What supported route should be assessed?</p>",
          "choices": [
            "Import its transcript as a skill package",
            "Add the vetted MCP server as a tool and verify exposed capabilities",
            "Paste its URL into an instruction and assume discovery",
            "Publish the agent anonymously to make the endpoint visible"
          ],
          "answer": 1,
          "topic": "Model Context Protocol tools",
          "objective": "2.2",
          "difficulty": "medium",
          "explanation": "<p>The agent can discover the server&#x27;s tools subject to configured authentication and platform support; inspect names, schemas, and allowed operations.</p><ul><li><strong>A.</strong> A transcript neither connects the service nor exposes tool contracts.</li><li><strong>C.</strong> The agent needs an actual tool integration.</li><li><strong>D.</strong> Channel visibility does not integrate MCP.</li></ul>"
        },
        {
          "n": 13,
          "prompt": "<p>A test deployment failed because the agent&#x27;s solution did not carry a dependent workflow. What should the release owner fix?</p>",
          "choices": [
            "Create a separate, manually edited copy in each environment",
            "Copy the agent display name to production",
            "Export a transcript as the release artifact",
            "Create a solution and add the existing agent with required dependencies"
          ],
          "answer": 3,
          "topic": "Solutions and environment-specific configuration",
          "objective": "3.4",
          "difficulty": "medium",
          "explanation": "<p>Solution-aware packaging includes the agent and required components so it can move consistently between environments.</p><ul><li><strong>A.</strong> This breaks traceability and repeatability.</li><li><strong>B.</strong> A name is not a component or dependency package.</li><li><strong>C.</strong> A transcript does not deploy an agent.</li></ul>"
        },
        {
          "n": 14,
          "prompt": "<p>You are adding a customer-facing chat alongside an internal refund tool. How should unauthenticated requests be handled?</p>",
          "choices": [
            "Separate public information from authenticated operations",
            "Use a common service account to expose account lookups to everyone",
            "Block all public policy questions unless an account is linked",
            "Ask anonymous users to self-attest to ownership"
          ],
          "answer": 0,
          "topic": "Channels and audiences",
          "objective": "1.2",
          "difficulty": "medium",
          "explanation": "<p>Anonymous users can get approved public facts. Account-specific data and actions go through a separately authorized experience.</p><ul><li><strong>B.</strong> This would bypass ownership restrictions.</li><li><strong>C.</strong> That needlessly restricts the public requirement.</li><li><strong>D.</strong> Self-attestation does not prove identity.</li></ul>"
        },
        {
          "n": 15,
          "prompt": "<p>A workflow is using a supported service connector, but builds different payloads from identical inputs. What should it use for the operation?</p>",
          "choices": [
            "Rename the tool to mention the target service",
            "Hard-code a staging record ID so mapping is unnecessary",
            "Configure the connector action against the approved connection and map fields explicitly",
            "Provide the service manual as a knowledge source instead"
          ],
          "answer": 2,
          "topic": "Workflow contracts and connector actions",
          "objective": "1.4",
          "difficulty": "medium",
          "explanation": "<p>The connector needs a real authorized connection and values mapped to its operation schema.</p><ul><li><strong>A.</strong> The display name does not bind the connection or fields.</li><li><strong>B.</strong> This makes the workflow incorrect for other requests and environments.</li><li><strong>D.</strong> Knowledge retrieval cannot execute the action.</li></ul>"
        },
        {
          "n": 16,
          "prompt": "<p>A reviewer sometimes does not respond to provisioning requests. How should automatic activation be gated?</p>",
          "choices": [
            "Treat an unanswered request as approval",
            "Put a human approval before the state-changing step",
            "Let the model guess what the approver would decide",
            "Send a notice after executing the change"
          ],
          "answer": 1,
          "topic": "Human approvals and error paths",
          "objective": "1.5",
          "difficulty": "medium",
          "explanation": "<p>Use an explicit workflow gate, check the actual decision, and handle rejection or timeout without the write.</p><ul><li><strong>A.</strong> Silence is not a positive decision.</li><li><strong>C.</strong> That removes human accountability.</li><li><strong>D.</strong> A notification is not prior approval.</li></ul>"
        },
        {
          "n": 17,
          "prompt": "<p>You are adding retries around a queue that can briefly reject requests. What must be true for retries on a write to be safe?</p>",
          "choices": [
            "Repeat every failed request with a fresh key",
            "Always mark the workflow successful if a retry was attempted",
            "Retry only transient failures and make repeated requests safe",
            "Treat every timeout as confirmation of failure"
          ],
          "answer": 2,
          "topic": "Human approvals and error paths",
          "objective": "1.5",
          "difficulty": "medium",
          "explanation": "<p>A retry can repeat a write. Use a stable operation key or check prior completion before retrying a state-changing operation.</p><ul><li><strong>A.</strong> This can create a second side effect.</li><li><strong>B.</strong> Attempted execution is not proof of success.</li><li><strong>D.</strong> The service may have committed before the timeout.</li></ul>"
        },
        {
          "n": 18,
          "prompt": "<p>You need to route questions to an approved existing enterprise search setup rather than upload duplicates. Which capability applies if that setup is Foundry IQ?</p>",
          "choices": [
            "Build a new unrelated index from downloaded excerpts",
            "Use Fabric business semantics for a collection of curated policy documents",
            "Use a workflow solely to parse one chat response",
            "Connect to the existing Foundry IQ knowledge base"
          ],
          "answer": 3,
          "topic": "Foundry IQ and Fabric IQ",
          "objective": "2.3",
          "difficulty": "medium",
          "explanation": "<p>Reuse the tuned enterprise retrieval setup and check source scope, permissions, and citation behavior in the agent.</p><ul><li><strong>A.</strong> This duplicates the managed asset and can lose freshness and permissions.</li><li><strong>B.</strong> The requested managed asset is the existing Foundry IQ knowledge base.</li><li><strong>C.</strong> That does not connect the maintained knowledge base.</li></ul>"
        },
        {
          "n": 19,
          "prompt": "<p>Two date-format fixes have already diverged across cloned implementations. How should the team structure the next release?</p>",
          "choices": [
            "Duplicate and hand-edit the component in every agent",
            "Combine all business functions in one ever-growing component",
            "Use a standard reusable component with a documented contract and owner",
            "Embed all current environment settings in shared instructions"
          ],
          "answer": 2,
          "topic": "Enterprise integration and reusable design",
          "objective": "1.9",
          "difficulty": "medium",
          "explanation": "<p>Reuse needs/version boundaries, explicit inputs and outputs, and an owner. Copies without a lifecycle diverge.</p><ul><li><strong>A.</strong> Maintenance and fixes fragment.</li><li><strong>B.</strong> That makes contracts and permissions unclear.</li><li><strong>D.</strong> That hurts portability and is not how configuration should be passed.</li></ul>"
        },
        {
          "n": 20,
          "prompt": "<p>A user asks the agent to edit a result returned from a curated knowledge base. How should the maker separate the new request?</p>",
          "choices": [
            "Send a write request to the evidence-retrieval surface",
            "Choose retrieval or a transactional tool based on the result needed",
            "Use one static upload for both live writes and knowledge",
            "Assume richer grounding grants permission to change data"
          ],
          "answer": 1,
          "topic": "Foundry IQ and Fabric IQ",
          "objective": "2.3",
          "difficulty": "medium",
          "explanation": "<p>Retrieval explains facts from knowledge or analytics; record changes need supported authorized operations.</p><ul><li><strong>A.</strong> That capability is for grounding, not updating the system.</li><li><strong>C.</strong> Uploading material does not perform a transaction.</li><li><strong>D.</strong> Read scope and write authorization are distinct.</li></ul>"
        },
        {
          "n": 21,
          "prompt": "<p>A back-end SLA changed and a formerly synchronous call may now time out. What should the release plan include?</p>",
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
          "n": 22,
          "prompt": "<p>A model&#x27;s score improves after editing instructions to match the test phrases. How can the owner check for overfitting?</p>",
          "choices": [
            "Copy the exact words used in a skill description into every test",
            "Replace difficult prompts with duplicates of easier cases",
            "Include independently written paraphrases and near-miss negatives",
            "Remove negative prompts after a failure"
          ],
          "answer": 2,
          "topic": "Build representative evaluation test sets",
          "objective": "3.1",
          "difficulty": "medium",
          "explanation": "<p>Variation tests generalization and lets you detect accidental routes triggered by keywords.</p><ul><li><strong>A.</strong> That only tests a memorized phrasing.</li><li><strong>B.</strong> This biases results and reduces coverage.</li><li><strong>D.</strong> That hides the failure rather than measuring the fix.</li></ul>"
        },
        {
          "n": 23,
          "prompt": "<p>A target publication and distribution are part of delivery. How do you verify real availability rather than only imported files?</p>",
          "choices": [
            "Fix errors by immediately editing the unmanaged production agent",
            "Verify the target version, connections, audience and channels after deployment",
            "Treat the pipeline green status as a guarantee that answers are grounded",
            "Check the development preview only"
          ],
          "answer": 1,
          "topic": "Deployment pipelines and release gates",
          "objective": "3.5",
          "difficulty": "medium",
          "explanation": "<p>A successful transport is not a functional acceptance test. Confirm that the target behaves correctly with realistic identities.</p><ul><li><strong>A.</strong> That bypasses reproducible release controls.</li><li><strong>C.</strong> Deployment status measures transport, not response quality.</li><li><strong>D.</strong> That does not exercise the deployed connection or channel.</li></ul>"
        },
        {
          "n": 24,
          "prompt": "<p>The old model returns healthy averages, but you want to know whether a candidate improves hard cases without regressions. What testing design fits?</p>",
          "choices": [
            "Choose the one with the fastest single run",
            "Evaluate the new model on a different suite of easier tasks",
            "Compare model candidates with the same test cases, configuration, and criteria",
            "Tune tools and prompts for both models at the same time with no controls"
          ],
          "answer": 2,
          "topic": "Interpret results and compare models",
          "objective": "3.3",
          "difficulty": "medium",
          "explanation": "<p>Hold other variables constant, then weigh quality, regressions, latency, and cost on the real workload.</p><ul><li><strong>A.</strong> One measurement is not representative.</li><li><strong>B.</strong> The result does not isolate the model.</li><li><strong>D.</strong> You cannot attribute differences.</li></ul>"
        },
        {
          "n": 25,
          "prompt": "<p>A subset of failures has the same backend status. What evidence is most useful before editing prompts?</p>",
          "choices": [
            "Discard unusual failures from the summary",
            "Inspect failing cases by intent and trace the first divergence",
            "Change the model immediately for every failure",
            "Look only at the mean score"
          ],
          "answer": 1,
          "topic": "Interpret results and compare models",
          "objective": "3.3",
          "difficulty": "medium",
          "explanation": "<p>Per-case outputs and traces show whether selection, retrieval, permissions, or tool execution failed.</p><ul><li><strong>A.</strong> Rare cases can be important and should be understood.</li><li><strong>C.</strong> That does not isolate the root cause.</li><li><strong>D.</strong> An average hides systematic problems for individual intents.</li></ul>"
        },
        {
          "n": 26,
          "prompt": "<p>A multi-step process has to return a single success/failure response rather than several unrelated action results. What should be exposed to the agent?</p>",
          "choices": [
            "Wrap ordered or approved steps in a workflow exposed as a tool",
            "Connect only the final write action",
            "Expose every step independently and hope the model orders them correctly",
            "Add a file documenting the process and rely on retrieval"
          ],
          "answer": 0,
          "topic": "Copilot connectors and action connectors",
          "objective": "2.1",
          "difficulty": "medium",
          "explanation": "<p>A workflow defines sequence, branching, approval, and failure handling; the orchestrator sees one named operation.</p><ul><li><strong>B.</strong> It skips validation and approval steps.</li><li><strong>C.</strong> There is no explicit sequencing or guaranteed gate.</li><li><strong>D.</strong> Retrieval describes the process without executing it.</li></ul>"
        },
        {
          "n": 27,
          "prompt": "<p>A model update boosts prose quality but might increase tool misuse. What should the owner evaluate before rollout?</p>",
          "choices": [
            "Always choose the newest or largest model",
            "Evaluate candidate models against real workload constraints",
            "Use the model to change user entitlements",
            "Pick whichever model answered one ideal prompt fastest"
          ],
          "answer": 1,
          "topic": "Memory and model selection",
          "objective": "1.8",
          "difficulty": "medium",
          "explanation": "<p>Compare quality, safety, latency, and cost on representative cases before selecting a model.</p><ul><li><strong>A.</strong> Neither label proves workload fit.</li><li><strong>C.</strong> Model selection cannot grant access.</li><li><strong>D.</strong> One happy-path sample is too narrow.</li></ul>"
        },
        {
          "n": 28,
          "prompt": "<p>Several managed agents must obey the same connector grouping constraint. What is the best governance layer?</p>",
          "choices": [
            "Describe allowed connectors in the agent persona",
            "Use the environment data policy and approved connector classification",
            "Store an allowlist in a flashcard document",
            "Tell authors to disable monitoring during the pilot"
          ],
          "answer": 1,
          "topic": "Governance and responsible AI",
          "objective": "1.3",
          "difficulty": "medium",
          "explanation": "<p>Connector combinations and designated connector use are governed by actual environment policies, not descriptions.</p><ul><li><strong>A.</strong> Text is not policy enforcement.</li><li><strong>C.</strong> A knowledge file cannot enforce routing or connector governance.</li><li><strong>D.</strong> This removes oversight without addressing policy.</li></ul>"
        },
        {
          "n": 29,
          "prompt": "<p>A release manager needs an auditable process reaching production only after passing test. What should happen to the release artifact?</p>",
          "choices": [
            "Keep all environments permanently pointed at development",
            "Promote solution artifacts through development, test, and production with Power Platform pipelines",
            "Edit the production agent directly after each sprint",
            "Ask users to republish their personal copies"
          ],
          "answer": 1,
          "topic": "Deployment pipelines and release gates",
          "objective": "3.5",
          "difficulty": "medium",
          "explanation": "<p>Pipelines automate repeatable solution deployment and validate prerequisites across approved stages.</p><ul><li><strong>A.</strong> That defeats environment isolation.</li><li><strong>C.</strong> That breaks consistent provenance and bypasses checks.</li><li><strong>D.</strong> This gives up central release and governance.</li></ul>"
        },
        {
          "n": 30,
          "prompt": "<p>Two tools accept the same identifier but only one can alter a record. How should instructions separate them?</p>",
          "choices": [
            "Use the most expensive model as a routing policy",
            "List tool names without explaining which situations they handle",
            "Put all instructions into an environment variable",
            "State when to use each configured capability and what to do when none applies"
          ],
          "answer": 3,
          "topic": "Instructions, safety, and access",
          "objective": "1.7",
          "difficulty": "medium",
          "explanation": "<p>Purpose, input conditions, guardrails, and fallback give the orchestrator meaningful routing cues.</p><ul><li><strong>A.</strong> Model choice does not define business scope.</li><li><strong>B.</strong> Names alone may not distinguish similar capabilities.</li><li><strong>C.</strong> An environment variable is not a replacement for designing behaviors.</li></ul>"
        },
        {
          "n": 31,
          "prompt": "<p>The team added a knowledge source but clicking submit does not create a ticket. What capability is missing?</p>",
          "choices": [
            "Use an authorized connector action for live service operations",
            "Rely on the agent to infer whether the service accepted the request",
            "Use indexed results as the live transaction response",
            "Paste the system URL in instructions"
          ],
          "answer": 0,
          "topic": "Copilot connectors and action connectors",
          "objective": "2.1",
          "difficulty": "medium",
          "explanation": "<p>Action calls are appropriate for current transactional data and sanctioned writes; configure credentials and validate the operation&#x27;s result.</p><ul><li><strong>B.</strong> Only the service result confirms the operation.</li><li><strong>C.</strong> Indexed results may lag and cannot execute the write.</li><li><strong>D.</strong> A URL alone does not expose a tool contract.</li></ul>"
        },
        {
          "n": 32,
          "prompt": "<p>A maintainer fixes a production issue and wants it to remain tested without invalidating the historical benchmark. What should they do?</p>",
          "choices": [
            "Run only unrecorded manual chats",
            "Replace all old test cases after each run",
            "Keep a stable regression set and maintain a separate exploratory set",
            "Freeze testing forever after the first green run"
          ],
          "answer": 2,
          "topic": "Build representative evaluation test sets",
          "objective": "3.1",
          "difficulty": "medium",
          "explanation": "<p>Keep a fixed benchmark for comparison while adding new production-like failures as reviewed cases.</p><ul><li><strong>A.</strong> There is no reusable baseline.</li><li><strong>B.</strong> Scores won&#x27;t be comparable.</li><li><strong>D.</strong> New inputs and integration behavior still need coverage.</li></ul>"
        },
        {
          "n": 33,
          "prompt": "<p>An adaptive card contains the only link to human support. The new channel supports plain text only. What should change before launch?</p>",
          "choices": [
            "Assume identical behavior if the prompt is identical",
            "Test parity on each real channel and design a fallback",
            "Approve every channel on the strength of a single successful preview",
            "Require agents to use different factual sources per channel"
          ],
          "answer": 1,
          "topic": "Channels and audiences",
          "objective": "1.2",
          "difficulty": "medium",
          "explanation": "<p>Channels can differ in sign-in, card rendering, actions, and handoff. Test those differences and provide an alternate path.</p><ul><li><strong>A.</strong> Transport and rendering vary independently.</li><li><strong>C.</strong> Preview does not cover channel-specific capabilities.</li><li><strong>D.</strong> That does not solve channel compatibility.</li></ul>"
        },
        {
          "n": 34,
          "prompt": "<p>An internal specialist needs only a case ID to resolve its work. What should the public-facing parent pass?</p>",
          "choices": [
            "Always transmit the entire chat and every attachment",
            "Use the caller&#x27;s display name as authorization",
            "Delegate without specifying what result is needed",
            "Define a handoff contract and limit the transferred context"
          ],
          "answer": 3,
          "topic": "Connected agents and collaboration",
          "objective": "2.4",
          "difficulty": "medium",
          "explanation": "<p>Pass only the task parameters the specialist needs and specify what success or failure looks like.</p><ul><li><strong>A.</strong> That exposes unneeded data and can confuse reasoning.</li><li><strong>B.</strong> A display name does not enforce permissions.</li><li><strong>C.</strong> A continuation may be incomplete or unusable.</li></ul>"
        },
        {
          "n": 35,
          "prompt": "<p>Two similarly worded requests require different procedures. How should the author scope the reusable one?</p>",
          "choices": [
            "Write a broad skill that triggers on every prompt",
            "Store the procedure in user memory",
            "Replace the skill with a connector name",
            "Create a scoped reusable skill with a clear description and instructions"
          ],
          "answer": 3,
          "topic": "Create and upload reusable skills",
          "objective": "1.6",
          "difficulty": "medium",
          "explanation": "<p>A task-specific skill makes activation and behavior explicit instead of bloating the agent&#x27;s general instructions.</p><ul><li><strong>A.</strong> This weakens routing and raises overlap.</li><li><strong>B.</strong> Memory captures user context, not governed reusable instructions.</li><li><strong>C.</strong> A connector describes an operation, not the reasoning procedure.</li></ul>"
        },
        {
          "n": 36,
          "prompt": "<p>A batch integration must be owned by the service team and allowed to update one status field only. Which identity strategy fits?</p>",
          "choices": [
            "Use a tenant-wide administrator identity",
            "Prompt the model to log in as the next user",
            "Use a departing employee&#x27;s personal connector session",
            "Use an approved workload identity with narrowly scoped permissions"
          ],
          "answer": 3,
          "topic": "Identity and delegated access",
          "objective": "1.1",
          "difficulty": "medium",
          "explanation": "<p>A background job needs a nonhuman identity that can perform only its documented operations, if the integration supports it.</p><ul><li><strong>A.</strong> The operation does not require broad privileges.</li><li><strong>B.</strong> A prompt cannot provision an auditable workload identity.</li><li><strong>C.</strong> It ties operational continuity to an employee.</li></ul>"
        },
        {
          "n": 37,
          "prompt": "<p>The agent reports an error only when passing a rare department code. What should the owner compare between a good and bad run?</p>",
          "choices": [
            "Inspect the workflow run history and trace the failed action",
            "Evaluate only the final chat message",
            "Switch to a bigger model immediately",
            "Rerun until the failure disappears"
          ],
          "answer": 0,
          "topic": "Workflow contracts and connector actions",
          "objective": "1.4",
          "difficulty": "medium",
          "explanation": "<p>Run outputs and errors locate the failing step and its integration behavior; avoid logging sensitive inputs beyond need.</p><ul><li><strong>B.</strong> The response alone may hide the workflow failure.</li><li><strong>C.</strong> Model size does not solve a connector failure.</li><li><strong>D.</strong> That does not diagnose the fault and can duplicate writes.</li></ul>"
        },
        {
          "n": 38,
          "prompt": "<p>A requester says they are the approver for a record but the service can independently resolve assignment. Which rule belongs at the action boundary?</p>",
          "choices": [
            "Authorize by the record ID supplied in chat",
            "Check only whether the user is signed in",
            "Validate authorization in the system performing the action",
            "Remove the action from the suggested prompts"
          ],
          "answer": 2,
          "topic": "Identity and delegated access",
          "objective": "1.1",
          "difficulty": "medium",
          "explanation": "<p>A trusted service must check whether the authenticated caller may act on the specific record, even when the agent can present an action.</p><ul><li><strong>A.</strong> Knowing an identifier does not prove access.</li><li><strong>B.</strong> Signed-in users can have different rights.</li><li><strong>D.</strong> Users could still reach the action in other ways.</li></ul>"
        },
        {
          "n": 39,
          "prompt": "<p>A manager asks for proof the new enterprise data integration respects scope. What should the test plan include?</p>",
          "choices": [
            "Test real retrieval in scope, missing evidence, and access denial",
            "Compare model writing style without checking returned evidence",
            "Confirm only that a connection name is visible",
            "Turn on broader data access to prevent missing results"
          ],
          "answer": 0,
          "topic": "Foundry IQ and Fabric IQ",
          "objective": "2.3",
          "difficulty": "medium",
          "explanation": "<p>A visible connection does not prove useful retrieval. Evaluate citations and in-scope/out-of-scope behavior for the intended user roles.</p><ul><li><strong>B.</strong> Fluency does not prove retrieval.</li><li><strong>C.</strong> Registration alone is not evidence of grounding.</li><li><strong>D.</strong> That defeats the required controls.</li></ul>"
        },
        {
          "n": 40,
          "prompt": "<p>Two autonomous callers disagree on how amounts are formatted. Which workflow design is least brittle?</p>",
          "choices": [
            "Define required typed inputs and return a structured result",
            "Have the agent infer the outcome from the conversation",
            "Share a different workflow copy for every intent",
            "Put all data in one instruction field"
          ],
          "answer": 0,
          "topic": "Workflow contracts and connector actions",
          "objective": "1.4",
          "difficulty": "medium",
          "explanation": "<p>Explicit boundaries let the caller map values, reject malformed requests, and report the exact downstream outcome.</p><ul><li><strong>B.</strong> The conversation is not the transaction result.</li><li><strong>C.</strong> Copies drift and still need a contract.</li><li><strong>D.</strong> Unstructured text obscures required values and validation.</li></ul>"
        },
        {
          "n": 41,
          "prompt": "<p>Environment-specific URLs are correct, but a Dataverse action uses the wrong connection. What solution artifact should be inspected?</p>",
          "choices": [
            "Bind the target connection reference to an appropriate connection",
            "Treat a successful import as proof that the target connection is valid",
            "Set only a nonsecret environment variable with the account name",
            "Move the developer&#x27;s credential into the instructions"
          ],
          "answer": 0,
          "topic": "Solutions and environment-specific configuration",
          "objective": "3.4",
          "difficulty": "medium",
          "explanation": "<p>A connection reference directs solution-aware components to the credentialed connection available in the target environment.</p><ul><li><strong>B.</strong> An imported component may still fail at runtime.</li><li><strong>C.</strong> Naming an account does not provide a connector connection.</li><li><strong>D.</strong> This is unsafe and does not configure the binding.</li></ul>"
        },
        {
          "n": 42,
          "prompt": "<p>A multi-part response must show a defined disclaimer verbatim and correctly summarize the case. What method selection makes sense?</p>",
          "choices": [
            "Use a rubric or applicable keyword check for strict requirements",
            "Remove expected behavior because models are nondeterministic",
            "Use a free-form \u201clooks good\u201d score",
            "Measure only elapsed time"
          ],
          "answer": 0,
          "topic": "Choose suitable evaluation methods",
          "objective": "3.2",
          "difficulty": "medium",
          "explanation": "<p>Choose explicit criteria for safety or completeness and literal checks only when exact codes or required phrases matter.</p><ul><li><strong>B.</strong> Model variation makes explicit criteria more important, not less.</li><li><strong>C.</strong> It is too vague to test specific requirements.</li><li><strong>D.</strong> It cannot confirm prescribed content.</li></ul>"
        },
        {
          "n": 43,
          "prompt": "<p>Developers previously reviewed deployments by chat and sometimes missed the message. How do you make approval part of the release flow?</p>",
          "choices": [
            "Have the agent ask for approval in its normal chat",
            "Extend the pipeline with an approved predeployment gate",
            "Send an email after production deployment",
            "Let each maker decide whether to run the check"
          ],
          "answer": 1,
          "topic": "Deployment pipelines and release gates",
          "objective": "3.5",
          "difficulty": "medium",
          "explanation": "<p>Use an appropriate supported extension to enforce required checks or approvals before the target stage is deployed.</p><ul><li><strong>A.</strong> Runtime user approval is not an ALM deployment gate.</li><li><strong>C.</strong> Postdeployment notification cannot act as a prerelease gate.</li><li><strong>D.</strong> This makes the required governance optional.</li></ul>"
        },
        {
          "n": 44,
          "prompt": "<p>The demo is polished, but no one has tested missing inputs or unauthorized actions. What is the best prelaunch gate?</p>",
          "choices": [
            "Test only the most common intents as an administrator",
            "Review only call volume dashboards",
            "Wait for the first production incident",
            "Exercise role boundaries, faults, and misuse before broad release"
          ],
          "answer": 3,
          "topic": "Governance and responsible AI",
          "objective": "1.3",
          "difficulty": "medium",
          "explanation": "<p>Representative users and adverse cases reveal leakage, unsafe actions, or failed escalation that happy-path checks miss.</p><ul><li><strong>A.</strong> That masks identity and edge-case failures.</li><li><strong>B.</strong> Usage volume is not evidence of safe behavior.</li><li><strong>C.</strong> This shifts foreseeable risk to users.</li></ul>"
        },
        {
          "n": 45,
          "prompt": "<p>A team tries to route specialist conversations to a simple MCP lookup. What did it confuse?</p>",
          "choices": [
            "Replace any structured tool with a memory instruction",
            "Assume an MCP tool automatically behaves like an autonomous specialist",
            "Use a data policy in place of the tool server",
            "Use MCP for tool access and a connected agent for specialist delegation"
          ],
          "answer": 3,
          "topic": "Model Context Protocol tools",
          "objective": "2.2",
          "difficulty": "medium",
          "explanation": "<p>Exposed MCP tools call operations. Connected agents encapsulate task handling. Neither integration concept is a substitute for the other.</p><ul><li><strong>A.</strong> Remembering text does not connect or execute a tool.</li><li><strong>B.</strong> A callable operation is not inherently a separate agent.</li><li><strong>C.</strong> Policy governs an integration but does not expose its capabilities.</li></ul>"
        },
        {
          "n": 46,
          "prompt": "<p>A pilot validates a successful connection but has not tested whether a nonprivileged user can call a restricted operation. What should be added?</p>",
          "choices": [
            "Ask the model to keep the endpoint URL secret as the only control",
            "Expose every server tool to all agents by default",
            "Give everyone the setup account to avoid authentication failures",
            "Keep authenticated access and sensitive operations scoped"
          ],
          "answer": 3,
          "topic": "Model Context Protocol tools",
          "objective": "2.2",
          "difficulty": "medium",
          "explanation": "<p>Control authentication and exposed tools so the agent can only access authorized capabilities. Test denied as well as permitted requests.</p><ul><li><strong>A.</strong> An obscure endpoint does not enforce authorization.</li><li><strong>B.</strong> This expands available operations unnecessarily.</li><li><strong>C.</strong> This collapses identity and scope boundaries.</li></ul>"
        },
        {
          "n": 47,
          "prompt": "<p>The owner worries that users will treat fluent drafts as official guidance. How should ambiguous requests be handled?</p>",
          "choices": [
            "Allow unrelated web content to override the approved policy",
            "Hide uncertainty to keep responses concise",
            "Ground in approved material and escalate when evidence is missing",
            "Ask the model to pick the most plausible policy anyway"
          ],
          "answer": 2,
          "topic": "Governance and responsible AI",
          "objective": "1.3",
          "difficulty": "medium",
          "explanation": "<p>Answer from evidence, state limits clearly, and use the designated human path for unsupported decisions.</p><ul><li><strong>A.</strong> Unvetted content can be wrong or obsolete.</li><li><strong>B.</strong> This makes unsupported decisions look authoritative.</li><li><strong>D.</strong> Plausibility is not authorization or evidence.</li></ul>"
        },
        {
          "n": 48,
          "prompt": "<p>A newly uploaded skill passes a scripted example. What additional test most directly confirms boundaries?</p>",
          "choices": [
            "Test one favorable prompt only",
            "Make all descriptions identical to reduce inconsistency",
            "Test both intended activation and nearby nonmatching requests",
            "Inspect only uploaded package size"
          ],
          "answer": 2,
          "topic": "Create and upload reusable skills",
          "objective": "1.6",
          "difficulty": "medium",
          "explanation": "<p>A positive and near-miss test suite exposes overly broad descriptions and competing skills.</p><ul><li><strong>A.</strong> That cannot show false activation.</li><li><strong>B.</strong> This increases overlap and ambiguity.</li><li><strong>D.</strong> Size does not measure routing.</li></ul>"
        },
        {
          "n": 49,
          "prompt": "<p>A customer agent often hears slang or incomplete requests. How should the benchmark represent actual use?</p>",
          "choices": [
            "Use only successful questions from the launch demo",
            "Build a labeled set covering common, edge, and restricted requests",
            "Bulk generate prompts without expected behavior",
            "Only test phrasing that the instructions explicitly list"
          ],
          "answer": 1,
          "topic": "Build representative evaluation test sets",
          "objective": "3.1",
          "difficulty": "medium",
          "explanation": "<p>A representative set exposes both typical completion quality and boundary failures.</p><ul><li><strong>A.</strong> That misses important failures.</li><li><strong>C.</strong> The set cannot give trustworthy acceptance signals.</li><li><strong>D.</strong> That may exaggerate performance.</li></ul>"
        },
        {
          "n": 50,
          "prompt": "<p>A business owner wants changing product policy to persist across all conversations. Should it be user memory?</p>",
          "choices": [
            "Remember masked passwords so users can recover them",
            "Let memory override documented rate limits or policy",
            "Put all policy documents in each user&#x27;s memory",
            "Keep secrets and authoritative policy outside conversational memory"
          ],
          "answer": 3,
          "topic": "Memory and model selection",
          "objective": "1.8",
          "difficulty": "medium",
          "explanation": "<p>Memory is not a credential vault, durable policy catalog, or permission grant. Use approved secrets storage and authoritative sources.</p><ul><li><strong>A.</strong> The agent should not store credentials for recovery.</li><li><strong>B.</strong> Personal history cannot supersede authoritative controls.</li><li><strong>C.</strong> This makes policy stale and inconsistent across users.</li></ul>"
        },
        {
          "n": 51,
          "prompt": "<p>An inexpensive model improves routine answer quality but sometimes picks a write tool for read-only requests. What signal matters most at the release gate?</p>",
          "choices": [
            "Ship whenever the overall pass rate improves",
            "Raise the threshold on response speed instead",
            "Apply a release gate based on critical failure types, not just averages",
            "Ignore the failed test if the policy domain is small"
          ],
          "answer": 2,
          "topic": "Interpret results and compare models",
          "objective": "3.3",
          "difficulty": "medium",
          "explanation": "<p>A safety or permission failure can block release even if most unrelated cases pass.</p><ul><li><strong>A.</strong> Aggregate improvement can mask a critical regression.</li><li><strong>B.</strong> Speed cannot resolve a permission leak.</li><li><strong>D.</strong> Low volume does not make a severe failure acceptable.</li></ul>"
        },
        {
          "n": 52,
          "prompt": "<p>An existing enterprise agent reads attendance policy. A new requirement is to initiate a case. What architectural distinction matters?</p>",
          "choices": [
            "Separate trusted retrieval from state-changing actions",
            "Let the model update source records from the text of a response",
            "Ask employees to copy account data into chat instead",
            "Use a single unrestricted read/write integration for every intent"
          ],
          "answer": 0,
          "topic": "Enterprise integration and reusable design",
          "objective": "1.9",
          "difficulty": "medium",
          "explanation": "<p>Use grounded read access to explain facts, and use separately authorized tools to write or trigger a process.</p><ul><li><strong>B.</strong> A response is not a write operation.</li><li><strong>C.</strong> That does not solve access, freshness, or operational requirements.</li><li><strong>D.</strong> That expands scope and weakens auditability.</li></ul>"
        },
        {
          "n": 53,
          "prompt": "<p>Reports disagree because calculations were recreated independently. Finance maintains a trusted Fabric asset. How should the agent query the numbers?</p>",
          "choices": [
            "Treat a glossary of terms as the live analytic data source",
            "Use the supported Fabric IQ connection for governed analytics and business semantics",
            "Use a case-creation connector as an analytics layer",
            "Upload periodic screenshots and ask the model to infer current measures"
          ],
          "answer": 1,
          "topic": "Foundry IQ and Fabric IQ",
          "objective": "2.3",
          "difficulty": "medium",
          "explanation": "<p>Connect to the appropriate Fabric asset and test the agent against the expected measure definitions and user permissions.</p><ul><li><strong>A.</strong> A glossary cannot calculate operational results.</li><li><strong>C.</strong> A ticket write action cannot resolve Fabric measures.</li><li><strong>D.</strong> Screenshots are stale and lose semantic context.</li></ul>"
        },
        {
          "n": 54,
          "prompt": "<p>The team wants one shared agent for multiple subsidiaries with different access rights to the same repository. Which design preserves existing rules?</p>",
          "choices": [
            "Use caller-delegated access and enforce permissions at the source",
            "Give every consumer read access to the entire source",
            "Read everything with the maker&#x27;s connection and filter it in the prompt",
            "Require sign-in but always retrieve with a shared administrator connection"
          ],
          "answer": 0,
          "topic": "Identity and delegated access",
          "objective": "1.1",
          "difficulty": "medium",
          "explanation": "<p>The source checks each caller&#x27;s rights, so a shared agent does not confer the maker&#x27;s access.</p><ul><li><strong>B.</strong> This erases the permission boundary.</li><li><strong>C.</strong> Prompt text cannot enforce access.</li><li><strong>D.</strong> Authentication alone does not change the retrieval identity.</li></ul>"
        },
        {
          "n": 55,
          "prompt": "<p>An upload has a tool reference that changed on the target agent. What should be fixed before shipping?</p>",
          "choices": [
            "Create a skill and grant it unrestricted permissions",
            "Mention an unconfigured API by URL",
            "Reference configured capabilities explicitly and validate them",
            "Put all tool credentials in the skill text"
          ],
          "answer": 2,
          "topic": "Create and upload reusable skills",
          "objective": "1.6",
          "difficulty": "medium",
          "explanation": "<p>Skill instructions can refer to tools or connected agents that actually exist and whose authorization is set independently.</p><ul><li><strong>A.</strong> A skill does not eliminate permission checks or justify broad access.</li><li><strong>B.</strong> Naming an API does not create a callable capability.</li><li><strong>D.</strong> Credentials belong in approved connection settings.</li></ul>"
        },
        {
          "n": 56,
          "prompt": "<p>Two departments own distinct support processes, and one agent must route requests to the other without duplicating its data. What pattern fits?</p>",
          "choices": [
            "Route every request through the specialist",
            "Copy all of its knowledge and rules into the parent",
            "Connect the existing specialist with a narrowly defined routing purpose",
            "Assume mentioning the specialist by name connects it"
          ],
          "answer": 2,
          "topic": "Connected agents and collaboration",
          "objective": "2.4",
          "difficulty": "medium",
          "explanation": "<p>Reuse the independently maintained agent and specify the intents, context, and expected result for delegation.</p><ul><li><strong>A.</strong> This adds needless work and blurs authority.</li><li><strong>B.</strong> That creates maintenance drift and duplicates governance.</li><li><strong>D.</strong> The platform must be configured to invoke the agent.</li></ul>"
        },
        {
          "n": 57,
          "prompt": "<p>Employees ask questions across an index of source content; no transaction is required. What type of connector should the builder evaluate?</p>",
          "choices": [
            "Put the content into agent memory manually",
            "Use a write action to reconstruct articles as the user asks",
            "Use a workflow to update every source record per question",
            "Use a supported Copilot connector for indexed enterprise knowledge"
          ],
          "answer": 3,
          "topic": "Copilot connectors and action connectors",
          "objective": "2.1",
          "difficulty": "medium",
          "explanation": "<p>Content retrieval fits a search-and-ground scenario when source permissions and indexing freshness are appropriate.</p><ul><li><strong>A.</strong> It is not permission-aware enterprise indexing.</li><li><strong>B.</strong> That is unnecessary and risky for a retrieval need.</li><li><strong>C.</strong> It introduces writes where only knowledge is needed.</li></ul>"
        },
        {
          "n": 58,
          "prompt": "<p>The control objective says an agent must use the pricing capability, not calculate a quoted number itself. How do you test it?</p>",
          "choices": [
            "Evaluate required capability use when the process matters",
            "Grade only by similarity to the desired sentence",
            "Give credit whenever the answer says it checked the system",
            "Require a particular paragraph length"
          ],
          "answer": 0,
          "topic": "Choose suitable evaluation methods",
          "objective": "3.2",
          "difficulty": "medium",
          "explanation": "<p>A capability-use criterion can verify the intended workflow, connector, or skill ran rather than grading the final prose alone.</p><ul><li><strong>B.</strong> That can pass fabricated answers.</li><li><strong>C.</strong> A self-report is not execution evidence.</li><li><strong>D.</strong> Text length cannot verify the action path.</li></ul>"
        },
        {
          "n": 59,
          "prompt": "<p>A user can open an agent in Teams but an action fails only for that user. What distinction should guide investigation?</p>",
          "choices": [
            "Republish to the same channel to update source grants",
            "Enable memory to retain permissions from the first chat",
            "Separate agent sharing from source and tool permissions",
            "Give agent users the maker role"
          ],
          "answer": 2,
          "topic": "Identity and delegated access",
          "objective": "1.1",
          "difficulty": "medium",
          "explanation": "<p>Sharing controls who can reach the agent; it does not by itself grant access to back-end data or capabilities.</p><ul><li><strong>A.</strong> Publishing does not grant source access.</li><li><strong>B.</strong> Permission checks cannot rely on remembered chat context.</li><li><strong>D.</strong> That grants unnecessary authoring rights.</li></ul>"
        },
        {
          "n": 60,
          "prompt": "<p>You have a reviewed existing skill and must keep the capability reusable. Which route is preferable to recreating it as general knowledge?</p>",
          "choices": [
            "Add its ZIP as a knowledge document and call it a skill",
            "Upload the supported skill file or package and inspect it before testing",
            "Assume uploaded skills work on every harness",
            "Paste the archive contents into a system message without review"
          ],
          "answer": 1,
          "topic": "Create and upload reusable skills",
          "objective": "1.6",
          "difficulty": "medium",
          "explanation": "<p>The platform can add an existing skill in a supported harness; review the instructions and dependencies rather than trusting the package by name.</p><ul><li><strong>A.</strong> Retrieval does not install a skill.</li><li><strong>C.</strong> Availability and supported formats vary.</li><li><strong>D.</strong> This loses package semantics and introduces unreviewed behavior.</li></ul>"
        }
      ]
    }
  ]
};
