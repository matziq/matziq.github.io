window.AB6_DATA = window.AB6_DATA || {};
window.AB6_DATA.exam1 = {
  "id": "exam1",
  "name": "Practice Exam 1: Baseline",
  "timeMinutes": 120,
  "units": [
    {
      "title": "",
      "html": "",
      "questions": [
        {
          "n": 1,
          "prompt": "<p>A partner service exposes vetted inventory lookup operations over MCP. How should the builder make the operations available to Copilot Studio?</p>",
          "choices": [
            "Paste its URL into an instruction and assume discovery",
            "Add the vetted MCP server as a tool and verify exposed capabilities",
            "Import its transcript as a skill package",
            "Publish the agent anonymously to make the endpoint visible"
          ],
          "answer": 1,
          "topic": "Model Context Protocol tools",
          "objective": "2.2",
          "difficulty": "medium",
          "explanation": "<p>The agent can discover the server&#x27;s tools subject to configured authentication and platform support; inspect names, schemas, and allowed operations.</p><ul><li><strong>A.</strong> The agent needs an actual tool integration.</li><li><strong>C.</strong> A transcript neither connects the service nor exposes tool contracts.</li><li><strong>D.</strong> Channel visibility does not integrate MCP.</li></ul>"
        },
        {
          "n": 2,
          "prompt": "<p>An approval card works in Teams but the same button is absent in the website pilot. What release check was missed?</p>",
          "choices": [
            "Assume identical behavior if the prompt is identical",
            "Approve every channel on the strength of a single successful preview",
            "Require agents to use different factual sources per channel",
            "Test parity on each real channel and design a fallback"
          ],
          "answer": 3,
          "topic": "Channels and audiences",
          "objective": "1.2",
          "difficulty": "medium",
          "explanation": "<p>Channels can differ in sign-in, card rendering, actions, and handoff. Test those differences and provide an alternate path.</p><ul><li><strong>A.</strong> Transport and rendering vary independently.</li><li><strong>B.</strong> Preview does not cover channel-specific capabilities.</li><li><strong>C.</strong> That does not solve channel compatibility.</li></ul>"
        },
        {
          "n": 3,
          "prompt": "<p>The portal needs a standard item-lookup operation and a separate specialist for a legal review dialog. How should the architect distinguish the components?</p>",
          "choices": [
            "Use a data policy in place of the tool server",
            "Use MCP for tool access and a connected agent for specialist delegation",
            "Replace any structured tool with a memory instruction",
            "Assume an MCP tool automatically behaves like an autonomous specialist"
          ],
          "answer": 1,
          "topic": "Model Context Protocol tools",
          "objective": "2.2",
          "difficulty": "medium",
          "explanation": "<p>Exposed MCP tools call operations. Connected agents encapsulate task handling. Neither integration concept is a substitute for the other.</p><ul><li><strong>A.</strong> Policy governs an integration but does not expose its capabilities.</li><li><strong>C.</strong> Remembering text does not connect or execute a tool.</li><li><strong>D.</strong> A callable operation is not inherently a separate agent.</li></ul>"
        },
        {
          "n": 4,
          "prompt": "<p>Security must approve production promotion after tests but before deployment. Where should the gate live?</p>",
          "choices": [
            "Extend the pipeline with an approved predeployment gate",
            "Have the agent ask for approval in its normal chat",
            "Send an email after production deployment",
            "Let each maker decide whether to run the check"
          ],
          "answer": 0,
          "topic": "Deployment pipelines and release gates",
          "objective": "3.5",
          "difficulty": "medium",
          "explanation": "<p>Use an appropriate supported extension to enforce required checks or approvals before the target stage is deployed.</p><ul><li><strong>B.</strong> Runtime user approval is not an ALM deployment gate.</li><li><strong>C.</strong> Postdeployment notification cannot act as a prerelease gate.</li><li><strong>D.</strong> This makes the required governance optional.</li></ul>"
        },
        {
          "n": 5,
          "prompt": "<p>An assistant must run a lookup with live data rather than repeat a plausible stale number. What should the evaluation assess?</p>",
          "choices": [
            "Require a particular paragraph length",
            "Evaluate required capability use when the process matters",
            "Give credit whenever the answer says it checked the system",
            "Grade only by similarity to the desired sentence"
          ],
          "answer": 1,
          "topic": "Choose suitable evaluation methods",
          "objective": "3.2",
          "difficulty": "medium",
          "explanation": "<p>A capability-use criterion can verify the intended workflow, connector, or skill ran rather than grading the final prose alone.</p><ul><li><strong>A.</strong> Text length cannot verify the action path.</li><li><strong>C.</strong> A self-report is not execution evidence.</li><li><strong>D.</strong> That can pass fabricated answers.</li></ul>"
        },
        {
          "n": 6,
          "prompt": "<p>A travel agent can retrieve policy, create a request, and connect to a booking specialist. How should its top-level instructions guide capability use?</p>",
          "choices": [
            "Put all instructions into an environment variable",
            "Use the most expensive model as a routing policy",
            "List tool names without explaining which situations they handle",
            "State when to use each configured capability and what to do when none applies"
          ],
          "answer": 3,
          "topic": "Instructions, safety, and access",
          "objective": "1.7",
          "difficulty": "medium",
          "explanation": "<p>Purpose, input conditions, guardrails, and fallback give the orchestrator meaningful routing cues.</p><ul><li><strong>A.</strong> An environment variable is not a replacement for designing behaviors.</li><li><strong>B.</strong> Model choice does not define business scope.</li><li><strong>C.</strong> Names alone may not distinguish similar capabilities.</li></ul>"
        },
        {
          "n": 7,
          "prompt": "<p>A rental support agent has been tested on easy bookings only. What content should its release test set add?</p>",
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
          "n": 8,
          "prompt": "<p>A dispatch agent depends on an outside work-order service with scheduled outages. What design decision should be made before release?</p>",
          "choices": [
            "Plan ownership, failure modes, and fallback before production integration",
            "Hand technical ownership to the model vendor by default",
            "Add extra sources until errors are less visible",
            "Assume a successful demo is a support plan"
          ],
          "answer": 0,
          "topic": "Enterprise integration and reusable design",
          "objective": "1.9",
          "difficulty": "medium",
          "explanation": "<p>A readiness plan names system owners, access prerequisites, observable outcomes, and a supported route around outages.</p><ul><li><strong>B.</strong> The enterprise still owns its business integration and escalation.</li><li><strong>C.</strong> This may conceal the fault and introduce unapproved data.</li><li><strong>D.</strong> A demo says little about ownership or degraded behavior.</li></ul>"
        },
        {
          "n": 9,
          "prompt": "<p>An MCP server offers report lookup and a restricted maintenance operation. How should a help desk agent connect to it?</p>",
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
          "n": 10,
          "prompt": "<p>A quote skill must call a configured pricing tool and hand contract questions to a connected agent. How should its instructions be written?</p>",
          "choices": [
            "Reference configured capabilities explicitly and validate them",
            "Create a skill and grant it unrestricted permissions",
            "Put all tool credentials in the skill text",
            "Mention an unconfigured API by URL"
          ],
          "answer": 0,
          "topic": "Create and upload reusable skills",
          "objective": "1.6",
          "difficulty": "medium",
          "explanation": "<p>Skill instructions can refer to tools or connected agents that actually exist and whose authorization is set independently.</p><ul><li><strong>B.</strong> A skill does not eliminate permission checks or justify broad access.</li><li><strong>C.</strong> Credentials belong in approved connection settings.</li><li><strong>D.</strong> Naming an API does not create a callable capability.</li></ul>"
        },
        {
          "n": 11,
          "prompt": "<p>An engineer rewrites fallback instructions after several incorrect refunds. What test best shows if the change helped?</p>",
          "choices": [
            "Change the model and all tools along with the wording",
            "Check only whether responses got shorter",
            "Validate instructions using a small before-and-after scenario set",
            "Test only with the example included in the new text"
          ],
          "answer": 2,
          "topic": "Instructions, safety, and access",
          "objective": "1.7",
          "difficulty": "medium",
          "explanation": "<p>Keep source, model, and inputs fixed when isolating an instruction change; check failures and false positives.</p><ul><li><strong>A.</strong> You cannot attribute changes to the instructions.</li><li><strong>B.</strong> Brevity does not prove correct action or boundary handling.</li><li><strong>D.</strong> This can hide narrow overfitting.</li></ul>"
        },
        {
          "n": 12,
          "prompt": "<p>A maker wants the agent to remember vendor credentials, an approval limit, and the user&#x27;s preference for bullets. What design distinguishes these correctly?</p>",
          "choices": [
            "Put all policy documents in each user&#x27;s memory",
            "Remember masked passwords so users can recover them",
            "Keep secrets and authoritative policy outside conversational memory",
            "Let memory override documented rate limits or policy"
          ],
          "answer": 2,
          "topic": "Memory and model selection",
          "objective": "1.8",
          "difficulty": "medium",
          "explanation": "<p>Memory is not a credential vault, durable policy catalog, or permission grant. Use approved secrets storage and authoritative sources.</p><ul><li><strong>A.</strong> This makes policy stale and inconsistent across users.</li><li><strong>B.</strong> The agent should not store credentials for recovery.</li><li><strong>D.</strong> Personal history cannot supersede authoritative controls.</li></ul>"
        },
        {
          "n": 13,
          "prompt": "<p>A help desk assistant needs payroll answers from an existing approved payroll agent owned by HR. What is the best design?</p>",
          "choices": [
            "Copy all of its knowledge and rules into the parent",
            "Route every request through the specialist",
            "Assume mentioning the specialist by name connects it",
            "Connect the existing specialist with a narrowly defined routing purpose"
          ],
          "answer": 3,
          "topic": "Connected agents and collaboration",
          "objective": "2.4",
          "difficulty": "medium",
          "explanation": "<p>Reuse the independently maintained agent and specify the intents, context, and expected result for delegation.</p><ul><li><strong>A.</strong> That creates maintenance drift and duplicates governance.</li><li><strong>B.</strong> This adds needless work and blurs authority.</li><li><strong>C.</strong> The platform must be configured to invoke the agent.</li></ul>"
        },
        {
          "n": 14,
          "prompt": "<p>A team wants to prevent business records from flowing to an unapproved consumer service. Where should the control be configured?</p>",
          "choices": [
            "Describe allowed connectors in the agent persona",
            "Use the environment data policy and approved connector classification",
            "Tell authors to disable monitoring during the pilot",
            "Store an allowlist in a flashcard document"
          ],
          "answer": 1,
          "topic": "Governance and responsible AI",
          "objective": "1.3",
          "difficulty": "medium",
          "explanation": "<p>Connector combinations and designated connector use are governed by actual environment policies, not descriptions.</p><ul><li><strong>A.</strong> Text is not policy enforcement.</li><li><strong>C.</strong> This removes oversight without addressing policy.</li><li><strong>D.</strong> A knowledge file cannot enforce routing or connector governance.</li></ul>"
        },
        {
          "n": 15,
          "prompt": "<p>Managers can see reports for their own stores, but not neighboring stores. How should your agent retrieve the reports?</p>",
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
          "n": 16,
          "prompt": "<p>The Fabric-grounded pilot answers questions about pending orders. A new requirement is to approve one. What must be added?</p>",
          "choices": [
            "Assume richer grounding grants permission to change data",
            "Use one static upload for both live writes and knowledge",
            "Send a write request to the evidence-retrieval surface",
            "Choose retrieval or a transactional tool based on the result needed"
          ],
          "answer": 3,
          "topic": "Foundry IQ and Fabric IQ",
          "objective": "2.3",
          "difficulty": "medium",
          "explanation": "<p>Retrieval explains facts from knowledge or analytics; record changes need supported authorized operations.</p><ul><li><strong>A.</strong> Read scope and write authorization are distinct.</li><li><strong>B.</strong> Uploading material does not perform a transaction.</li><li><strong>C.</strong> That capability is for grounding, not updating the system.</li></ul>"
        },
        {
          "n": 17,
          "prompt": "<p>The quality team needs to compare four releases but still wants to explore newly reported failures. How should it organize tests?</p>",
          "choices": [
            "Run only unrecorded manual chats",
            "Replace all old test cases after each run",
            "Freeze testing forever after the first green run",
            "Keep a stable regression set and maintain a separate exploratory set"
          ],
          "answer": 3,
          "topic": "Build representative evaluation test sets",
          "objective": "3.1",
          "difficulty": "medium",
          "explanation": "<p>Keep a fixed benchmark for comparison while adding new production-like failures as reviewed cases.</p><ul><li><strong>A.</strong> There is no reusable baseline.</li><li><strong>B.</strong> Scores won&#x27;t be comparable.</li><li><strong>C.</strong> New inputs and integration behavior still need coverage.</li></ul>"
        },
        {
          "n": 18,
          "prompt": "<p>The same work order workflow is called from two agents. Both need to supply a location ID and receive a request ID. What should the builder define?</p>",
          "choices": [
            "Have the agent infer the outcome from the conversation",
            "Define required typed inputs and return a structured result",
            "Put all data in one instruction field",
            "Share a different workflow copy for every intent"
          ],
          "answer": 1,
          "topic": "Workflow contracts and connector actions",
          "objective": "1.4",
          "difficulty": "medium",
          "explanation": "<p>Explicit boundaries let the caller map values, reject malformed requests, and report the exact downstream outcome.</p><ul><li><strong>A.</strong> The conversation is not the transaction result.</li><li><strong>C.</strong> Unstructured text obscures required values and validation.</li><li><strong>D.</strong> Copies drift and still need a contract.</li></ul>"
        },
        {
          "n": 19,
          "prompt": "<p>An action succeeds in preview but production reports an intermittent service error. Where do you first investigate the action status?</p>",
          "choices": [
            "Evaluate only the final chat message",
            "Switch to a bigger model immediately",
            "Inspect the workflow run history and trace the failed action",
            "Rerun until the failure disappears"
          ],
          "answer": 2,
          "topic": "Workflow contracts and connector actions",
          "objective": "1.4",
          "difficulty": "medium",
          "explanation": "<p>Run outputs and errors locate the failing step and its integration behavior; avoid logging sensitive inputs beyond need.</p><ul><li><strong>A.</strong> The response alone may hide the workflow failure.</li><li><strong>B.</strong> Model size does not solve a connector failure.</li><li><strong>D.</strong> That does not diagnose the fault and can duplicate writes.</li></ul>"
        },
        {
          "n": 20,
          "prompt": "<p>Your pilot handles employee-specific support cases. How should you deliver and validate it?</p>",
          "choices": [
            "Make access depend on a secret phrase in the welcome message",
            "Choose an anonymous site and identify employees from display names",
            "Test only in the maker preview",
            "Use a private authenticated channel and test as typical employees"
          ],
          "answer": 3,
          "topic": "Channels and audiences",
          "objective": "1.2",
          "difficulty": "medium",
          "explanation": "<p>An internal agent belongs on an approved authenticated surface whose identity and capabilities can be tested as its intended users.</p><ul><li><strong>A.</strong> That is not reliable identity or distribution control.</li><li><strong>B.</strong> A display name is not authenticated identity.</li><li><strong>C.</strong> Preview does not validate production channel behavior.</li></ul>"
        },
        {
          "n": 21,
          "prompt": "<p>A content team wants searchable support articles from an external system that has a supported Copilot connector. Which option fits?</p>",
          "choices": [
            "Use a workflow to update every source record per question",
            "Use a write action to reconstruct articles as the user asks",
            "Put the content into agent memory manually",
            "Use a supported Copilot connector for indexed enterprise knowledge"
          ],
          "answer": 3,
          "topic": "Copilot connectors and action connectors",
          "objective": "2.1",
          "difficulty": "medium",
          "explanation": "<p>Content retrieval fits a search-and-ground scenario when source permissions and indexing freshness are appropriate.</p><ul><li><strong>A.</strong> It introduces writes where only knowledge is needed.</li><li><strong>B.</strong> That is unnecessary and risky for a retrieval need.</li><li><strong>C.</strong> It is not permission-aware enterprise indexing.</li></ul>"
        },
        {
          "n": 22,
          "prompt": "<p>An agent connected to a Foundry IQ base emits uncited confident answers. What should you check before rollout?</p>",
          "choices": [
            "Confirm only that a connection name is visible",
            "Compare model writing style without checking returned evidence",
            "Turn on broader data access to prevent missing results",
            "Test real retrieval in scope, missing evidence, and access denial"
          ],
          "answer": 3,
          "topic": "Foundry IQ and Fabric IQ",
          "objective": "2.3",
          "difficulty": "medium",
          "explanation": "<p>A visible connection does not prove useful retrieval. Evaluate citations and in-scope/out-of-scope behavior for the intended user roles.</p><ul><li><strong>A.</strong> Registration alone is not evidence of grounding.</li><li><strong>B.</strong> Fluency does not prove retrieval.</li><li><strong>C.</strong> That defeats the required controls.</li></ul>"
        },
        {
          "n": 23,
          "prompt": "<p>An agent must respond quickly while reliably identifying ambiguous returns requests. How should a builder choose a model?</p>",
          "choices": [
            "Use the model to change user entitlements",
            "Pick whichever model answered one ideal prompt fastest",
            "Evaluate candidate models against real workload constraints",
            "Always choose the newest or largest model"
          ],
          "answer": 2,
          "topic": "Memory and model selection",
          "objective": "1.8",
          "difficulty": "medium",
          "explanation": "<p>Compare quality, safety, latency, and cost on representative cases before selecting a model.</p><ul><li><strong>A.</strong> Model selection cannot grant access.</li><li><strong>B.</strong> One happy-path sample is too narrow.</li><li><strong>D.</strong> Neither label proves workload fit.</li></ul>"
        },
        {
          "n": 24,
          "prompt": "<p>A pipeline reported success, but users cannot use one capability in production. What did the release smoke test need to cover?</p>",
          "choices": [
            "Check the development preview only",
            "Fix errors by immediately editing the unmanaged production agent",
            "Verify the target version, connections, audience and channels after deployment",
            "Treat the pipeline green status as a guarantee that answers are grounded"
          ],
          "answer": 2,
          "topic": "Deployment pipelines and release gates",
          "objective": "3.5",
          "difficulty": "medium",
          "explanation": "<p>A successful transport is not a functional acceptance test. Confirm that the target behaves correctly with realistic identities.</p><ul><li><strong>A.</strong> That does not exercise the deployed connection or channel.</li><li><strong>B.</strong> That bypasses reproducible release controls.</li><li><strong>D.</strong> Deployment status measures transport, not response quality.</li></ul>"
        },
        {
          "n": 25,
          "prompt": "<p>A support portal URL differs in development, test, and production. How should the solution represent it?</p>",
          "choices": [
            "Use a connection reference to store a generic display string",
            "Copy all environment credentials into a plain-text variable",
            "Hard-code production endpoints in the agent instructions",
            "Use environment variables for configuration that changes by stage"
          ],
          "answer": 3,
          "topic": "Solutions and environment-specific configuration",
          "objective": "3.4",
          "difficulty": "medium",
          "explanation": "<p>Keep target-specific values out of logic and provide correct values on deployment. Secrets require approved secure handling.</p><ul><li><strong>A.</strong> Connection references bind connector connections; they are not general configuration values.</li><li><strong>B.</strong> Plain-text configuration is not a secrets store.</li><li><strong>C.</strong> That can send development traffic to production.</li></ul>"
        },
        {
          "n": 26,
          "prompt": "<p>A transfer requires validation, manager approval, a mutation, and an audit entry. Which tool design fits?</p>",
          "choices": [
            "Wrap ordered or approved steps in a workflow exposed as a tool",
            "Expose every step independently and hope the model orders them correctly",
            "Add a file documenting the process and rely on retrieval",
            "Connect only the final write action"
          ],
          "answer": 0,
          "topic": "Copilot connectors and action connectors",
          "objective": "2.1",
          "difficulty": "medium",
          "explanation": "<p>A workflow defines sequence, branching, approval, and failure handling; the orchestrator sees one named operation.</p><ul><li><strong>B.</strong> There is no explicit sequencing or guaranteed gate.</li><li><strong>C.</strong> Retrieval describes the process without executing it.</li><li><strong>D.</strong> It skips validation and approval steps.</li></ul>"
        },
        {
          "n": 27,
          "prompt": "<p>A specialist agent needs a SKU and issue type but not pricing history or unrelated chat content. How should the handoff be designed?</p>",
          "choices": [
            "Delegate without specifying what result is needed",
            "Define a handoff contract and limit the transferred context",
            "Always transmit the entire chat and every attachment",
            "Use the caller&#x27;s display name as authorization"
          ],
          "answer": 1,
          "topic": "Connected agents and collaboration",
          "objective": "2.4",
          "difficulty": "medium",
          "explanation": "<p>Pass only the task parameters the specialist needs and specify what success or failure looks like.</p><ul><li><strong>A.</strong> A continuation may be incomplete or unusable.</li><li><strong>C.</strong> That exposes unneeded data and can confuse reasoning.</li><li><strong>D.</strong> A display name does not enforce permissions.</li></ul>"
        },
        {
          "n": 28,
          "prompt": "<p>A connector rejects a submission as invalid. What should the workflow return to the agent?</p>",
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
          "n": 29,
          "prompt": "<p>Three agents need to create the same kind of request with identical validation. What design will age best?</p>",
          "choices": [
            "Use a standard reusable component with a documented contract and owner",
            "Embed all current environment settings in shared instructions",
            "Duplicate and hand-edit the component in every agent",
            "Combine all business functions in one ever-growing component"
          ],
          "answer": 0,
          "topic": "Enterprise integration and reusable design",
          "objective": "1.9",
          "difficulty": "medium",
          "explanation": "<p>Reuse needs/version boundaries, explicit inputs and outputs, and an owner. Copies without a lifecycle diverge.</p><ul><li><strong>B.</strong> That hurts portability and is not how configuration should be passed.</li><li><strong>C.</strong> Maintenance and fixes fragment.</li><li><strong>D.</strong> That makes contracts and permissions unclear.</li></ul>"
        },
        {
          "n": 30,
          "prompt": "<p>A restock skill activates for purchase orders even though only shelf stock should trigger it. How should the author test a scope fix?</p>",
          "choices": [
            "Inspect only uploaded package size",
            "Test one favorable prompt only",
            "Test both intended activation and nearby nonmatching requests",
            "Make all descriptions identical to reduce inconsistency"
          ],
          "answer": 2,
          "topic": "Create and upload reusable skills",
          "objective": "1.6",
          "difficulty": "medium",
          "explanation": "<p>A positive and near-miss test suite exposes overly broad descriptions and competing skills.</p><ul><li><strong>A.</strong> Size does not measure routing.</li><li><strong>B.</strong> That cannot show false activation.</li><li><strong>D.</strong> This increases overlap and ambiguity.</li></ul>"
        },
        {
          "n": 31,
          "prompt": "<p>A mature agent was originally authored outside the team&#x27;s new solution. How should it be prepared for repeatable deployment?</p>",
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
          "n": 32,
          "prompt": "<p>A model passed 97% of tests but exposed a restricted record. What should the release owner do?</p>",
          "choices": [
            "Raise the threshold on response speed instead",
            "Ignore the failed test if the policy domain is small",
            "Ship whenever the overall pass rate improves",
            "Apply a release gate based on critical failure types, not just averages"
          ],
          "answer": 3,
          "topic": "Interpret results and compare models",
          "objective": "3.3",
          "difficulty": "medium",
          "explanation": "<p>A safety or permission failure can block release even if most unrelated cases pass.</p><ul><li><strong>A.</strong> Speed cannot resolve a permission leak.</li><li><strong>B.</strong> Low volume does not make a severe failure acceptable.</li><li><strong>C.</strong> Aggregate improvement can mask a critical regression.</li></ul>"
        },
        {
          "n": 33,
          "prompt": "<p>A team tested a claims assistant on five successful administrator chats. What must be added before rollout?</p>",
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
        },
        {
          "n": 34,
          "prompt": "<p>A team wants consistent promotion of a solution including the exact tested agent version. What should it implement?</p>",
          "choices": [
            "Edit the production agent directly after each sprint",
            "Promote solution artifacts through development, test, and production with Power Platform pipelines",
            "Keep all environments permanently pointed at development",
            "Ask users to republish their personal copies"
          ],
          "answer": 1,
          "topic": "Deployment pipelines and release gates",
          "objective": "3.5",
          "difficulty": "medium",
          "explanation": "<p>Pipelines automate repeatable solution deployment and validate prerequisites across approved stages.</p><ul><li><strong>A.</strong> That breaks consistent provenance and bypasses checks.</li><li><strong>C.</strong> That defeats environment isolation.</li><li><strong>D.</strong> This gives up central release and governance.</li></ul>"
        },
        {
          "n": 35,
          "prompt": "<p>An approved overnight job writes a single audit table without an interactive user. The integration supports workload credentials. Which identity fits?</p>",
          "choices": [
            "Use a departing employee&#x27;s personal connector session",
            "Prompt the model to log in as the next user",
            "Use an approved workload identity with narrowly scoped permissions",
            "Use a tenant-wide administrator identity"
          ],
          "answer": 2,
          "topic": "Identity and delegated access",
          "objective": "1.1",
          "difficulty": "medium",
          "explanation": "<p>A background job needs a nonhuman identity that can perform only its documented operations, if the integration supports it.</p><ul><li><strong>A.</strong> It ties operational continuity to an employee.</li><li><strong>B.</strong> A prompt cannot provision an auditable workload identity.</li><li><strong>D.</strong> The operation does not require broad privileges.</li></ul>"
        },
        {
          "n": 36,
          "prompt": "<p>Several agents need the same escalation-writing method for a narrowly defined situation. What component should you create?</p>",
          "choices": [
            "Create a scoped reusable skill with a clear description and instructions",
            "Write a broad skill that triggers on every prompt",
            "Store the procedure in user memory",
            "Replace the skill with a connector name"
          ],
          "answer": 0,
          "topic": "Create and upload reusable skills",
          "objective": "1.6",
          "difficulty": "medium",
          "explanation": "<p>A task-specific skill makes activation and behavior explicit instead of bloating the agent&#x27;s general instructions.</p><ul><li><strong>B.</strong> This weakens routing and raises overlap.</li><li><strong>C.</strong> Memory captures user context, not governed reusable instructions.</li><li><strong>D.</strong> A connector describes an operation, not the reasoning procedure.</li></ul>"
        },
        {
          "n": 37,
          "prompt": "<p>Average quality improved, but claims questions are failing after a connector change. How should the owner investigate?</p>",
          "choices": [
            "Change the model immediately for every failure",
            "Look only at the mean score",
            "Inspect failing cases by intent and trace the first divergence",
            "Discard unusual failures from the summary"
          ],
          "answer": 2,
          "topic": "Interpret results and compare models",
          "objective": "3.3",
          "difficulty": "medium",
          "explanation": "<p>Per-case outputs and traces show whether selection, retrieval, permissions, or tool execution failed.</p><ul><li><strong>A.</strong> That does not isolate the root cause.</li><li><strong>B.</strong> An average hides systematic problems for individual intents.</li><li><strong>D.</strong> Rare cases can be important and should be understood.</li></ul>"
        },
        {
          "n": 38,
          "prompt": "<p>A support test fails to show whether the correct tool was used even when the final answer looks good. What should the test author add?</p>",
          "choices": [
            "Define expected answer, evidence, or capability use per case",
            "Grade every test purely by length",
            "Use the agent&#x27;s last answer as the expected answer without review",
            "Accept every nonempty response"
          ],
          "answer": 0,
          "topic": "Build representative evaluation test sets",
          "objective": "3.1",
          "difficulty": "medium",
          "explanation": "<p>Test cases need explicit acceptance criteria matched to what the business actually expects.</p><ul><li><strong>B.</strong> Length is not the target requirement.</li><li><strong>C.</strong> This can make an existing defect the baseline.</li><li><strong>D.</strong> That says nothing about content or proper tool use.</li></ul>"
        },
        {
          "n": 39,
          "prompt": "<p>An assistant must never reveal a restricted record even if a user phrases a plausible exception. What needs configuring beyond instructions?</p>",
          "choices": [
            "Raise the model&#x27;s response temperature",
            "Configure safety and access controls separately from style instructions",
            "Tell users not to try restricted prompts",
            "Remove refusal wording to prevent users finding the boundary"
          ],
          "answer": 1,
          "topic": "Instructions, safety, and access",
          "objective": "1.7",
          "difficulty": "medium",
          "explanation": "<p>Restrict features and actions with the supported configuration and source controls. Use prompt text only to guide supported behavior.</p><ul><li><strong>A.</strong> Sampling settings do not configure safety or permissions.</li><li><strong>C.</strong> This is not enforcement.</li><li><strong>D.</strong> This neither enforces nor communicates the boundary.</li></ul>"
        },
        {
          "n": 40,
          "prompt": "<p>A new model is cheaper. What experiment determines whether it is an acceptable replacement?</p>",
          "choices": [
            "Tune tools and prompts for both models at the same time with no controls",
            "Evaluate the new model on a different suite of easier tasks",
            "Compare model candidates with the same test cases, configuration, and criteria",
            "Choose the one with the fastest single run"
          ],
          "answer": 2,
          "topic": "Interpret results and compare models",
          "objective": "3.3",
          "difficulty": "medium",
          "explanation": "<p>Hold other variables constant, then weigh quality, regressions, latency, and cost on the real workload.</p><ul><li><strong>A.</strong> You cannot attribute differences.</li><li><strong>B.</strong> The result does not isolate the model.</li><li><strong>D.</strong> One measurement is not representative.</li></ul>"
        },
        {
          "n": 41,
          "prompt": "<p>A support agent may remember preferred summary length on later visits. How should the team design it?</p>",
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
          "n": 42,
          "prompt": "<p>A pilot opens the production agent but still sees last week&#x27;s welcome text. Which checkpoints should you investigate?</p>",
          "choices": [
            "Verify publishing, channel distribution, and audience access separately",
            "Edit the old live agent directly in production",
            "Compare foundation model benchmarks",
            "Tell users to clear cookies before checking publication"
          ],
          "answer": 0,
          "topic": "Channels and audiences",
          "objective": "1.2",
          "difficulty": "medium",
          "explanation": "<p>An authoring change, a published version, channel availability, and audience grants are separate release milestones.</p><ul><li><strong>B.</strong> This bypasses the intended release and verification process.</li><li><strong>C.</strong> Model quality does not determine which version an audience receives.</li><li><strong>D.</strong> This skips the more likely version and distribution checks.</li></ul>"
        },
        {
          "n": 43,
          "prompt": "<p>Anyone can supply an order ID to the agent; only the order owner may cancel it. Where should ownership be checked?</p>",
          "choices": [
            "Validate authorization in the system performing the action",
            "Check only whether the user is signed in",
            "Remove the action from the suggested prompts",
            "Authorize by the record ID supplied in chat"
          ],
          "answer": 0,
          "topic": "Identity and delegated access",
          "objective": "1.1",
          "difficulty": "medium",
          "explanation": "<p>A trusted service must check whether the authenticated caller may act on the specific record, even when the agent can present an action.</p><ul><li><strong>B.</strong> Signed-in users can have different rights.</li><li><strong>C.</strong> Users could still reach the action in other ways.</li><li><strong>D.</strong> Knowing an identifier does not prove access.</li></ul>"
        },
        {
          "n": 44,
          "prompt": "<p>A ticket creation request timed out but may have reached the service. What safeguard makes retry safe?</p>",
          "choices": [
            "Always mark the workflow successful if a retry was attempted",
            "Retry only transient failures and make repeated requests safe",
            "Treat every timeout as confirmation of failure",
            "Repeat every failed request with a fresh key"
          ],
          "answer": 1,
          "topic": "Human approvals and error paths",
          "objective": "1.5",
          "difficulty": "medium",
          "explanation": "<p>A retry can repeat a write. Use a stable operation key or check prior completion before retrying a state-changing operation.</p><ul><li><strong>A.</strong> Attempted execution is not proof of success.</li><li><strong>C.</strong> The service may have committed before the timeout.</li><li><strong>D.</strong> This can create a second side effect.</li></ul>"
        },
        {
          "n": 45,
          "prompt": "<p>A claims assistant finds two old FAQ entries and no approved rule for a request. What should it do?</p>",
          "choices": [
            "Ground in approved material and escalate when evidence is missing",
            "Allow unrelated web content to override the approved policy",
            "Ask the model to pick the most plausible policy anyway",
            "Hide uncertainty to keep responses concise"
          ],
          "answer": 0,
          "topic": "Governance and responsible AI",
          "objective": "1.3",
          "difficulty": "medium",
          "explanation": "<p>Answer from evidence, state limits clearly, and use the designated human path for unsupported decisions.</p><ul><li><strong>B.</strong> Unvetted content can be wrong or obsolete.</li><li><strong>C.</strong> Plausibility is not authorization or evidence.</li><li><strong>D.</strong> This makes unsupported decisions look authoritative.</li></ul>"
        },
        {
          "n": 46,
          "prompt": "<p>After sharing an intranet agent, new users can start chats but cannot read an approved library. What distinction should you check first?</p>",
          "choices": [
            "Enable memory to retain permissions from the first chat",
            "Separate agent sharing from source and tool permissions",
            "Give agent users the maker role",
            "Republish to the same channel to update source grants"
          ],
          "answer": 1,
          "topic": "Identity and delegated access",
          "objective": "1.1",
          "difficulty": "medium",
          "explanation": "<p>Sharing controls who can reach the agent; it does not by itself grant access to back-end data or capabilities.</p><ul><li><strong>A.</strong> Permission checks cannot rely on remembered chat context.</li><li><strong>C.</strong> That grants unnecessary authoring rights.</li><li><strong>D.</strong> Publishing does not grant source access.</li></ul>"
        },
        {
          "n": 47,
          "prompt": "<p>An approved team has shared a reusable skill package for a Microsoft Copilot-harness agent. How should the builder incorporate it?</p>",
          "choices": [
            "Paste the archive contents into a system message without review",
            "Add its ZIP as a knowledge document and call it a skill",
            "Assume uploaded skills work on every harness",
            "Upload the supported skill file or package and inspect it before testing"
          ],
          "answer": 3,
          "topic": "Create and upload reusable skills",
          "objective": "1.6",
          "difficulty": "medium",
          "explanation": "<p>The platform can add an existing skill in a supported harness; review the instructions and dependencies rather than trusting the package by name.</p><ul><li><strong>A.</strong> This loses package semantics and introduces unreviewed behavior.</li><li><strong>B.</strong> Retrieval does not install a skill.</li><li><strong>C.</strong> Availability and supported formats vary.</li></ul>"
        },
        {
          "n": 48,
          "prompt": "<p>A flow has a configured create-ticket action but submits blank category and requester fields. What should the author fix?</p>",
          "choices": [
            "Rename the tool to mention the target service",
            "Provide the service manual as a knowledge source instead",
            "Configure the connector action against the approved connection and map fields explicitly",
            "Hard-code a staging record ID so mapping is unnecessary"
          ],
          "answer": 2,
          "topic": "Workflow contracts and connector actions",
          "objective": "1.4",
          "difficulty": "medium",
          "explanation": "<p>The connector needs a real authorized connection and values mapped to its operation schema.</p><ul><li><strong>A.</strong> The display name does not bind the connection or fields.</li><li><strong>B.</strong> Knowledge retrieval cannot execute the action.</li><li><strong>D.</strong> This makes the workflow incorrect for other requests and environments.</li></ul>"
        },
        {
          "n": 49,
          "prompt": "<p>The solution imported in test but its service connector cannot run. The test service account is provisioned. What should be checked?</p>",
          "choices": [
            "Move the developer&#x27;s credential into the instructions",
            "Bind the target connection reference to an appropriate connection",
            "Set only a nonsecret environment variable with the account name",
            "Treat a successful import as proof that the target connection is valid"
          ],
          "answer": 1,
          "topic": "Solutions and environment-specific configuration",
          "objective": "3.4",
          "difficulty": "medium",
          "explanation": "<p>A connection reference directs solution-aware components to the credentialed connection available in the target environment.</p><ul><li><strong>A.</strong> This is unsafe and does not configure the binding.</li><li><strong>C.</strong> Naming an account does not provide a connector connection.</li><li><strong>D.</strong> An imported component may still fail at runtime.</li></ul>"
        },
        {
          "n": 50,
          "prompt": "<p>A pilot only passes when users echo the wording of the skill name. What should the benchmark include?</p>",
          "choices": [
            "Include independently written paraphrases and near-miss negatives",
            "Replace difficult prompts with duplicates of easier cases",
            "Remove negative prompts after a failure",
            "Copy the exact words used in a skill description into every test"
          ],
          "answer": 0,
          "topic": "Build representative evaluation test sets",
          "objective": "3.1",
          "difficulty": "medium",
          "explanation": "<p>Variation tests generalization and lets you detect accidental routes triggered by keywords.</p><ul><li><strong>B.</strong> This biases results and reduces coverage.</li><li><strong>C.</strong> That hides the failure rather than measuring the fix.</li><li><strong>D.</strong> That only tests a memorized phrasing.</li></ul>"
        },
        {
          "n": 51,
          "prompt": "<p>A return policy may be correctly paraphrased in multiple ways. What evaluator best checks the substance?</p>",
          "choices": [
            "Check latency only",
            "Use a meaning-based comparison for equivalent answers with different wording",
            "Count uses of any tool",
            "Require an exact literal match"
          ],
          "answer": 1,
          "topic": "Choose suitable evaluation methods",
          "objective": "3.2",
          "difficulty": "medium",
          "explanation": "<p>The criterion is semantic agreement, not exact string equality.</p><ul><li><strong>A.</strong> Speed does not test answer correctness.</li><li><strong>C.</strong> Tool count does not establish equivalent meaning.</li><li><strong>D.</strong> Valid paraphrases would fail unnecessarily.</li></ul>"
        },
        {
          "n": 52,
          "prompt": "<p>A retailer needs anonymous returns-policy answers and signed-in order status. How should it split access?</p>",
          "choices": [
            "Separate public information from authenticated operations",
            "Block all public policy questions unless an account is linked",
            "Ask anonymous users to self-attest to ownership",
            "Use a common service account to expose account lookups to everyone"
          ],
          "answer": 0,
          "topic": "Channels and audiences",
          "objective": "1.2",
          "difficulty": "medium",
          "explanation": "<p>Anonymous users can get approved public facts. Account-specific data and actions go through a separately authorized experience.</p><ul><li><strong>B.</strong> That needlessly restricts the public requirement.</li><li><strong>C.</strong> Self-attestation does not prove identity.</li><li><strong>D.</strong> This would bypass ownership restrictions.</li></ul>"
        },
        {
          "n": 53,
          "prompt": "<p>Two specialist agents forward account questions back and forth without answering. What is the architectural fix?</p>",
          "choices": [
            "Activate all specialists for every message",
            "Prevent delegation loops and define a failure path",
            "Have both agents delegate ambiguity back to the other indefinitely",
            "Let a failed call appear successful to simplify UX"
          ],
          "answer": 1,
          "topic": "Connected agents and collaboration",
          "objective": "2.4",
          "difficulty": "medium",
          "explanation": "<p>Assign end states and routing boundaries, cap unnecessary handoffs, and surface a real fallback when no specialist resolves the request.</p><ul><li><strong>A.</strong> That increases latency and conflicting responses.</li><li><strong>C.</strong> This can loop without delivering a result.</li><li><strong>D.</strong> That hides a failure and leaves the user without a path.</li></ul>"
        },
        {
          "n": 54,
          "prompt": "<p>An escalation message must include a particular status code and omit sensitive data. Which evaluation design fits?</p>",
          "choices": [
            "Use a free-form \u201clooks good\u201d score",
            "Remove expected behavior because models are nondeterministic",
            "Measure only elapsed time",
            "Use a rubric or applicable keyword check for strict requirements"
          ],
          "answer": 3,
          "topic": "Choose suitable evaluation methods",
          "objective": "3.2",
          "difficulty": "medium",
          "explanation": "<p>Choose explicit criteria for safety or completeness and literal checks only when exact codes or required phrases matter.</p><ul><li><strong>A.</strong> It is too vague to test specific requirements.</li><li><strong>B.</strong> Model variation makes explicit criteria more important, not less.</li><li><strong>C.</strong> It cannot confirm prescribed content.</li></ul>"
        },
        {
          "n": 55,
          "prompt": "<p>A search team already maintains a Foundry IQ policy knowledge base with tuned retrieval. Which integration reuses it?</p>",
          "choices": [
            "Connect to the existing Foundry IQ knowledge base",
            "Build a new unrelated index from downloaded excerpts",
            "Use a workflow solely to parse one chat response",
            "Use Fabric business semantics for a collection of curated policy documents"
          ],
          "answer": 0,
          "topic": "Foundry IQ and Fabric IQ",
          "objective": "2.3",
          "difficulty": "medium",
          "explanation": "<p>Reuse the tuned enterprise retrieval setup and check source scope, permissions, and citation behavior in the agent.</p><ul><li><strong>B.</strong> This duplicates the managed asset and can lose freshness and permissions.</li><li><strong>C.</strong> That does not connect the maintained knowledge base.</li><li><strong>D.</strong> The requested managed asset is the existing Foundry IQ knowledge base.</li></ul>"
        },
        {
          "n": 56,
          "prompt": "<p>A business asks for sales by region using governed measures and definitions in Fabric. Which integration should be evaluated?</p>",
          "choices": [
            "Upload periodic screenshots and ask the model to infer current measures",
            "Use a case-creation connector as an analytics layer",
            "Use the supported Fabric IQ connection for governed analytics and business semantics",
            "Treat a glossary of terms as the live analytic data source"
          ],
          "answer": 2,
          "topic": "Foundry IQ and Fabric IQ",
          "objective": "2.3",
          "difficulty": "medium",
          "explanation": "<p>Connect to the appropriate Fabric asset and test the agent against the expected measure definitions and user permissions.</p><ul><li><strong>A.</strong> Screenshots are stale and lose semantic context.</li><li><strong>B.</strong> A ticket write action cannot resolve Fabric measures.</li><li><strong>D.</strong> A glossary cannot calculate operational results.</li></ul>"
        },
        {
          "n": 57,
          "prompt": "<p>The same organization serves staff and public customers. Staff need case notes, and customers need delivery status only. What should guide the initial design?</p>",
          "choices": [
            "Design for the specific audience&#x27;s intended tasks and data boundaries",
            "Hide internal tool names in the UI but keep them callable for all users",
            "Give both audiences the same tools for authoring convenience",
            "Use the model to classify whether someone is really an employee"
          ],
          "answer": 0,
          "topic": "Enterprise integration and reusable design",
          "objective": "1.9",
          "difficulty": "medium",
          "explanation": "<p>Think through trust, user needs, permissions, and escalation for each audience before choosing what to expose.</p><ul><li><strong>B.</strong> Hiding labels is not an access control.</li><li><strong>C.</strong> Internal and external users rarely share the same authorization boundary.</li><li><strong>D.</strong> Identity must come from trusted authentication.</li></ul>"
        },
        {
          "n": 58,
          "prompt": "<p>The support agent must create a record immediately in a system with a supported action connector. What should it call?</p>",
          "choices": [
            "Paste the system URL in instructions",
            "Use an authorized connector action for live service operations",
            "Rely on the agent to infer whether the service accepted the request",
            "Use indexed results as the live transaction response"
          ],
          "answer": 1,
          "topic": "Copilot connectors and action connectors",
          "objective": "2.1",
          "difficulty": "medium",
          "explanation": "<p>Action calls are appropriate for current transactional data and sanctioned writes; configure credentials and validate the operation&#x27;s result.</p><ul><li><strong>A.</strong> A URL alone does not expose a tool contract.</li><li><strong>C.</strong> Only the service result confirms the operation.</li><li><strong>D.</strong> Indexed results may lag and cannot execute the write.</li></ul>"
        },
        {
          "n": 59,
          "prompt": "<p>A request asks for delivery policy and sometimes changes a shipping address. What design draws the right boundary?</p>",
          "choices": [
            "Ask employees to copy account data into chat instead",
            "Use a single unrestricted read/write integration for every intent",
            "Separate trusted retrieval from state-changing actions",
            "Let the model update source records from the text of a response"
          ],
          "answer": 2,
          "topic": "Enterprise integration and reusable design",
          "objective": "1.9",
          "difficulty": "medium",
          "explanation": "<p>Use grounded read access to explain facts, and use separately authorized tools to write or trigger a process.</p><ul><li><strong>A.</strong> That does not solve access, freshness, or operational requirements.</li><li><strong>B.</strong> That expands scope and weakens auditability.</li><li><strong>D.</strong> A response is not a write operation.</li></ul>"
        },
        {
          "n": 60,
          "prompt": "<p>An agent can propose a refund but finance must approve before issuing it. Where does the approval go?</p>",
          "choices": [
            "Send a notice after executing the change",
            "Let the model guess what the approver would decide",
            "Put a human approval before the state-changing step",
            "Treat an unanswered request as approval"
          ],
          "answer": 2,
          "topic": "Human approvals and error paths",
          "objective": "1.5",
          "difficulty": "medium",
          "explanation": "<p>Use an explicit workflow gate, check the actual decision, and handle rejection or timeout without the write.</p><ul><li><strong>A.</strong> A notification is not prior approval.</li><li><strong>B.</strong> That removes human accountability.</li><li><strong>D.</strong> Silence is not a positive decision.</li></ul>"
        }
      ]
    }
  ]
};
