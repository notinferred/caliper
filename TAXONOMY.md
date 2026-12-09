# Taxonomy of disciplines

Version 0.3, 7 December 2026. Version 0.3 records the owner's decisions on every rule and placement version 0.2.1 left recommended, except the provisional phase groupings (DECISIONS.md, D80 to D84); no rule's wording changed. Version 0.2 recorded the owner's decisions on the questions version 0.1 left open and closed the gaps the 0.1 sorting test found; it was then tested (section 8). Version 0.2.1 adds the owner's three decided cases of what a moment is and names a retirement among the moment's examples. The 0.2.1 wording has not been tested.

## 1. Purpose and basis

**What it is for.** The skills library holds instruction files for an AI coding agent that makes software products. This taxonomy has two jobs: route any request to exactly one discipline, and give every future skill and principle exactly one home, so that what is built now (Design) does not overlap what is added later.

**The split question.** Every discipline answers one question: *which kind of decision does this discipline own?* This basis is the **owner's decision**. No published scheme splits the field this way. SWEBOK splits by subject, ISO/IEC/IEEE 12207 by kind of process, the European e-Competence Framework (e-CF) by business process (plan, build, run, enable, manage), and the 2651x documentation standards by stakeholder viewpoint. SFIA says its categories "are just a navigation aid" (OPENED, meaning the text was read; the evidence marks are explained under "Marks" below). The sources can warrant a class (show that a field is treated as distinct); they cannot warrant the basis.

**What kind of structure this is.** A shallow classification: one row of sibling disciplines under one question, plus three levels that are not disciplines (strategy, moments, shared records). A candidate that answers a different question is not made a sibling:

- an **activity** (research, testing, review) goes with the decision it informs;
- a **quality** (security, accessibility, performance) cuts across disciplines; a request about it goes where the decision it asks for belongs;
- a **life-cycle stage** (maintenance, release) becomes a phase inside a discipline;
- an **artefact** (a requirement, a document) goes with the decision it records.

**Marks.** Each class and border is *sourced* (a primary source draws it this way), *owner's decision*, or *recommended* (a proposal for the owner to decide). Decisions the owner gave on 7 December 2026 in answer to version 0.1 are marked *owner's decision (7 December 2026)*. A decision does not add evidence: section 7 lists which decisions rest on a source and which do not. Evidence is OPENED (text read), SEVOCAB (verbatim definition read in the IEEE/ISO vocabulary database; the standard itself not read) or SECONDARY (reported by another page). "Preview" means only the front matter (contents, scope, definitions) of a paywalled standard was readable.

## 2. The structure at a glance

| ID | Label | Level | Kind of decision owned | Status | Mark |
|---|---|---|---|---|---|
| DIS-01 | Product | Strategy level and discipline | What to build, for whom and why | Next after Design | Owner's decision |
| DIS-02 | Design | Discipline | How people experience and use the product | Build now | Owner's decision |
| DIS-03 | Architecture | Discipline | How the system is divided and connected | Later | Owner's decision |
| DIS-04 | Engineering | Discipline | How the code inside each part is written, tested and kept healthy | Later | Owner's decision; scope and label: owner's decision (7 December 2026) |
| DIS-05 | Writing | Discipline | How the product is explained to its users | Later | Owner's decision |
| DIS-06 | Operations | Discipline | How the product is delivered to where it runs and kept running | Later | Owner's decision (7 December 2026) |
| MOMENT | Moments | Cross-cutting level | None of its own; orders disciplines' work for a dated occasion | Later | Level: owner's; meaning: owner's decision (7 December 2026) |
| RECORDS | Shared records | Supporting level | None of its own; each record owned by one discipline | Later | Level: owner's; rule: owner's decision (7 December 2026, version 0.3) |
| NONE | Not covered | Residual | No decision about the product | n/a | Owner's decision (7 December 2026; the rest in version 0.3) |

**What the strategy level means in practice** (owner's decision, partial warrant). Every other discipline reads Product's output (vision, target users, scope, priorities) before it produces work, and does not re-decide it. If that output is wrong or missing, the question goes back to Product. Warrant: ISPMA (International Software Product Management Association) puts UX design scope in the product strategy (OPENED). Against: SFIA, 12207 and ISO 9241 place nothing above development or design.

## 3. The disciplines

**Phases** (owner's decision, 7 December 2026). Design's four phases are fixed. Every other discipline's phases are provisional until that discipline is built; a source behind a provisional phase is recorded but does not fix it.

### DIS-01 Product

- **Label:** Product (practitioners: product management).
- **Definition:** Decides what the product is for: which users and problems it serves, what it must achieve, what is in and out of scope, and in what order it is delivered.
- **Covers:** Product vision and goals; choice of target users, markets and the problems to solve; positioning, business model and pricing; which user needs the product will meet and their priority; scope, roadmap and the content of each release; success measures, what product analytics records, and whether the product is meeting them; which qualities matter for the product and the level expected, as commitments the owning discipline then meets (D92); what the offering consists of as sold (editions, packages).
- **Does not cover:** How the chosen users carry out their tasks and what the interface must let them do (DIS-02); how the system is divided (DIS-03); how anything is built, run or explained (DIS-04, DIS-06, DIS-05); how the work is scheduled and staffed (NONE).
- **Evidence:** ISPMA puts intended users and UX design scope in the product definition; the Scrum Guide makes the Product Owner accountable for the product's value; SWEBOK puts business analysis and project management outside software engineering (all OPENED).
- **Relations:** Strategy level; all others inherit from it. Hands target users to DIS-02, system goals to DIS-03, release content to DIS-06 and MOMENT. Borders DIS-02 (B1), DIS-03 (B6).
- **Not to be confused with:** "the product" (the thing built); "product design" as a job title (DIS-02); business analysis (BABOK, SECONDARY), which overlaps but is enterprise-wide; project management (NONE).

| Phase | Meaning | Status |
|---|---|---|
| P1 Understand the market | Study customers, competitors and the business problem. | Provisional |
| P2 Define the product | Set vision, target users, positioning, scope and product requirements. | Provisional |
| P3 Plan delivery | Order the work into a roadmap; decide each release's content. | Provisional |
| P4 Measure and steer | Check outcomes against goals; adjust, grow or withdraw. | Provisional |

No source states four phases of product work; the grouping is the taxonomy's. Sources: [`taxonomy/sources.md`](taxonomy/sources.md).

### DIS-02 Design

- **Label:** Design (practitioners: UX design, product design, interaction design).
- **Definition:** Decides how people experience and use the product: what they perceive and do at each point, and how the interface responds, for any interface a person operates directly (screen, voice, command line, physical device).
- **Covers:** The context of use (who the chosen users are in practice, their tasks, equipment and environment); user requirements for the interaction; information architecture (how content and navigation are organised for users); flows, interaction and states; layout and visual presentation of the interface, including the values recorded as design tokens; the words on controls, prompts and messages that users act on; accessibility of the interaction; usability evaluation with users.
- **Does not cover:** Which users to serve and which needs to meet first (DIS-01); the code that renders the interface (DIS-04); help, guides and reference content (DIS-05); interfaces called by code, such as APIs (DIS-03); brand identity and marketing graphics (NONE).
- **Evidence:** ISO 9241-210 treats human-centred design of any interactive system, from web sites to vending machines, as its own approach (preview, OPENED); SFIA has a User centred design subcategory (OPENED); ACM CCS has Human-centered computing at top level (SECONDARY). Against: SWEBOK has no UX knowledge area (OPENED).
- **Relations:** Inherits from DIS-01. Hands interface specifications to DIS-04 and interface terms to DIS-05. Borders DIS-01 (B1), DIS-04 (B3), DIS-05 (B4), DIS-03 (B5).
- **Not to be confused with:** "design" as software structure or as a documentation stage (section 5); brand graphics (NONE; 9241-110 excludes "marketing, aesthetics and corporate identity").

| Phase | Meaning | Status |
|---|---|---|
| P1 Understand the context of use | Learn who uses it, for what tasks, with what equipment, where. | Sourced; owner's decision (7 December 2026) |
| P2 Specify user requirements | State what the interaction must let users achieve. | Sourced; owner's decision (7 December 2026) |
| P3 Produce design solutions | Create and refine flows, layouts and prototypes. | Sourced; owner's decision (7 December 2026) |
| P4 Evaluate the design | Test the design with users against the requirements. | Sourced; owner's decision (7 December 2026) |

ISO 9241-210 states these four (clauses 7.2 to 7.5, headings only). Sources: [`taxonomy/sources.md`](taxonomy/sources.md).

### DIS-03 Architecture

- **Label:** Architecture (practitioners: software or system architecture).
- **Definition:** Decides how the system is divided into parts and how those parts connect to each other and to the outside world, including the qualities the whole system must have.
- **Covers:** Components or services and their responsibilities; interfaces and contracts between parts, including APIs called by other systems; where data is stored and which part owns it; integration with external systems; technology and platform choices that bind more than one part; deployment topology; system-wide qualities such as availability, scalability and security boundaries; records of architecture decisions.
- **Does not cover:** Structure inside a single part (DIS-04); what the offering consists of as sold (DIS-01); the day-to-day running of environments (DIS-06).
- **Evidence:** 42010 defines architecture (SEVOCAB); 12207 has system architecture definition as a process separate from design definition (preview); SWEBOK v4 made Architecture its own knowledge area (OPENED). Against: SWEBOK also calls architecture part of Software Design (OPENED).
- **Relations:** Inherits from DIS-01. Hands the division into parts to DIS-04 and topology to DIS-06. Borders DIS-04 (B2), DIS-02 (B5), DIS-01 (B6).
- **Not to be confused with:** information architecture (DIS-02); offering architecture (DIS-01); enterprise architecture (NONE).

| Phase | Meaning | Status |
|---|---|---|
| P1 Conceptualise | Identify concerns and drivers; form candidate structures. | Provisional |
| P2 Evaluate | Assess candidates against concerns and qualities. | Provisional |
| P3 Elaborate | Describe the chosen architecture in enough detail to build from. | Provisional |
| P4 Govern | Check the build conforms; maintain and improve the architecture. | Provisional |

From 42020's six processes and SWEBOK's three activities; the grouping is the taxonomy's, and meanings are inferred from titles. Sources: [`taxonomy/sources.md`](taxonomy/sources.md).

### DIS-04 Engineering

- **Label:** Engineering (practitioners: software development, coding).
- **Definition:** Decides how the code inside each part is structured, written, tested and kept healthy, within the division the architecture sets.
- **Covers:** Detailed design inside one part (modules, classes, algorithms, data structures); writing code, including implementing a given interface design; code review; unit and integration tests; debugging; refactoring and dependency upkeep; version control, builds, and pipelines that only build and test the code; instrumenting the code to record the measures DIS-01 chose; comments and documentation kept in the code for its maintainers; performance and security of the code itself.
- **Does not cover:** Decisions that bind more than one part (DIS-03); how the interface should look or behave (DIS-02); releasing, deploying and running in production (DIS-06); documentation for people who use the product (DIS-05).
- **Evidence:** 24765 defines construction as detailed design, coding, unit testing and debugging (SEVOCAB); SWEBOK has Construction, Testing, Maintenance and Configuration Management knowledge areas; SFIA groups programming, software design and testing (OPENED).
- **Relations:** Inherits from DIS-01; works inside DIS-03's structure; implements DIS-02's specifications; hands built software to DIS-06. Borders DIS-03 (B2), DIS-02 (B3), DIS-05 (B4), DIS-06 (B7).
- **Not to be confused with:** "software engineering", the whole field in the standards (SEVOCAB); "software design", split by B2. The label is kept despite the collision (owner's decision, 7 December 2026).

| Phase | Meaning | Status |
|---|---|---|
| P1 Detailed design | Decide the structure inside one part. | Provisional |
| P2 Build | Write and integrate the code. | Provisional |
| P3 Verify | Test, review and debug the code. | Provisional |
| P4 Maintain | Change existing code to keep it correct and healthy. | Provisional |

From 24765's four construction activities, with maintenance added to cover "kept healthy"; the grouping is the taxonomy's. Sources: [`taxonomy/sources.md`](taxonomy/sources.md).

### DIS-05 Writing

- **Label:** Writing (practitioners: technical writing, documentation).
- **Definition:** Decides how the product is explained to the people who use it: the information they read to learn it, look things up, solve problems or keep up with changes, wherever that information appears.
- **Covers:** User guides, tutorials, help pages and reference; embedded help that explains concepts, such as help panels and explanatory tooltips; documentation for developers who use the product's API; release notes; messages to people who already use the product, such as onboarding emails, change notices and maintenance warnings, including notices shown in the interface that users read but do not act on; terminology and style for explanatory content; review, translation, publishing and upkeep of that content.
- **Does not cover:** Words on controls, prompts and messages that users act on (DIS-02); comments and documentation kept in the code for its maintainers (DIS-04); documents that record decisions for the people building the product (the discipline that owns the decision); messages to win people who are not yet users, and other marketing and sales copy (NONE).
- **Evidence:** 26514 defines information for users, "provided separately or embedded in the product or both" (preview, OPENED); the 2651x family and 82079-1 each define a process; SFIA and e-CF each have a documentation skill (OPENED). Against: SWEBOK has no documentation knowledge area; ACM files it low down (SECONDARY).
- **Relations:** Inherits from DIS-01; uses DIS-02's interface terms. Borders DIS-02 and DIS-04 (B4).
- **Not to be confused with:** "documentation" as any collection of documents (26514, 3.1.21); UX writing of interface text (DIS-02, B4).

| Phase | Meaning | Status |
|---|---|---|
| P1 Analyse and plan | Identify audience, tasks and the information needed. | Sourced; provisional |
| P2 Develop | Design and write the content, with review, editing and testing. | Sourced; provisional |
| P3 Produce and distribute | Assemble, publish and deliver it. | Sourced; provisional |
| P4 Sustain | Maintain and improve it as the product changes. | Sourced; provisional |

82079-1 states these four (clauses 6.2 to 6.5, contents only); 26515 names a different four. Sources: [`taxonomy/sources.md`](taxonomy/sources.md).

### DIS-06 Operations

- **Label:** Operations (practitioners: ops, DevOps, site reliability).
- **Definition:** Decides how the product is delivered to where it runs and kept running there.
- **Covers:** Environments and infrastructure configuration; release packaging, and pipelines that release or deploy; switching features on or off in production to roll out or roll back; monitoring and alerting; incident response; backup and recovery; capacity and cost of running; access and patching in production; retiring a running system.
- **Does not cover:** The shape of the system's parts and their connections (DIS-03); building and testing the code (DIS-04); what goes into a release (DIS-01).
- **Evidence:** SWEBOK v4, SFIA and e-CF each treat operations as distinct (OPENED); 12207 has Transition, Operation and Disposal processes (preview). Added as a sixth discipline on this evidence (owner's decision, 7 December 2026).
- **Relations:** Inherits from DIS-01; receives software from DIS-04 and topology from DIS-03. Borders DIS-04 and DIS-01 (B7).
- **Not to be confused with:** a user operating an interface (DIS-02).

| Phase | Meaning | Status |
|---|---|---|
| P1 Plan operations | Decide environments, capacity and service levels. | Provisional |
| P2 Deliver | Release and deploy. | Provisional |
| P3 Control | Monitor, respond to incidents, recover. | Provisional |
| P4 Retire | Shut down and remove a running system. | Provisional |

Three from SWEBOK, the fourth from 12207; the grouping is the taxonomy's. Sources: [`taxonomy/sources.md`](taxonomy/sources.md).

### Do the phases repeat?

Partly, as the phases stand (only Design's and Product's are fixed; Product's by D92). Design (understand, specify, produce, evaluate) and Product (understand, define, plan, measure) share one pattern: understand, define, make, check. The others do not. Engineering, Writing and Operations end with keeping something alive. Architecture checks in the middle and ends by governing others' work. One shared set would fit Design and Product but hide the upkeep phases elsewhere. Most sources call their phases iterative, not sequential.

## 4. Borders

Each rule carries its mark. Each rule below is worded as the sorters see it. Parts added in version 0.2 to close gaps the 0.1 sorting test found were marked *recommended*; the owner decided them in version 0.3.

**B0. Requests touching several decisions.** Owner's decision (7 December 2026) for (a) and (b), and for applying (b) before (a) (version 0.3); the order's marks are under "Dependency order" below. *Rule:* (a) A request that asks for two decisions is placed with the decision the other depends on; that discipline makes its decision and hands the rest to the discipline that owns it. Where the request does not show which depends on which, take this order: DIS-01, DIS-02, DIS-03, DIS-04, DIS-06, DIS-05. (b) A request for an occasion with a fixed date that needs decisions from two or more disciplines goes to MOMENT, and (b) is applied before (a). One discipline's work with a deadline stays in that discipline; work after the occasion, such as a review, goes to the discipline whose subject it reviews. *Reason:* (a) the decision the other depends on has to be made first, and its owner knows what it hands on; (b) a moment decides nothing, so it is needed only when several disciplines must be ordered for one date. No source draws either rule.
- "Add a page where customers change their delivery address; nothing has been designed yet": DIS-02, which designs the page and hands the specification to DIS-04.
- "Cap free accounts at three projects and make the system refuse a fourth": DIS-01, which sets the limit and hands its enforcement to DIS-03.
- "Add bulk delete to the file list, with a help page explaining it": DIS-02, then DIS-05 (the help page explains what Design decides).
- "Prepare the version 3 launch on 14 May: final feature list, release notes and deployment plan": MOMENT, which orders the work and hands each decision to DIS-01, DIS-05 and DIS-06.
- "Finish the search filter's code before the demo on 2 June": DIS-04 (one discipline's work with a deadline).
- "Review last week's launch: which deployment steps failed and why": DIS-06 (the subject reviewed is deployment).

*Decided cases for (b)* (owner's decision, 7 December 2026: they came with the option he chose for what a moment is):
- "Pull billing out of the monolith before Black Friday": DIS-03 (one discipline's work with a deadline).
- "Retire the public API on June 30: write the notice and plan the shutdown": MOMENT (Writing and Operations, one date). A retirement is an occasion just as a launch is.
- "Write the review of last week's failed logins": DIS-06 (work after the occasion goes to the discipline whose subject it reviews).

**Dependency order** (used by B0 (a)). Product, then Design, then Architecture, then Engineering, then Operations, then Writing.
- Product first: owner's decision (Product is the strategy level the others inherit from; his rate-limit example puts Product before Architecture).
- Design before Engineering: owner's decision (his example of a screen with no design). Code implements an interface design, not the reverse.
- Architecture before Engineering: owner's decision (version 0.3). It follows from B2: Engineering works within the division the architecture sets.
- Engineering before Operations: owner's decision (version 0.3). Operations delivers and runs what has been built.
- Writing last: owner's decision (version 0.3). It explains what the other disciplines decided, including operational events such as maintenance, and none of them depends on it.
- Design and Architecture have no natural order: an interaction can require a system quality (a response time), and a system constraint can limit an interaction. Tie-break, owner's decision (version 0.3): Design first, because the system is divided to serve what people must be able to do. Where a request shows the dependency running the other way, follow the request.

**B1. Users and their needs (Product / Design).** The most important border. Owner's decision (7 December 2026), as drafted; no source draws this split. *Rule:* Choosing which users and problems to serve, and which needs to meet first, is DIS-01; finding out how the chosen users do their tasks, and specifying what the interface must let them do, is DIS-02; user research goes with the decision it informs. *Reason:* choosing whom to serve answers "what to build and for whom"; describing tasks and context answers "how they use it". ISPMA supports the Product side; ISO 9241-210 claims both sides for design but leaves the allocation of roles open; requirements engineering claims the same ground; no source gives "specify user requirements" to one owner (detail in [`taxonomy/sources.md`](taxonomy/sources.md)). *Alternative, not chosen:* Design owns all user research and needs (closer to ISO 9241).
- "Interview ten shop owners to find out whether they would pay for stock tracking": DIS-01.
- "Watch warehouse staff scan parcels while wearing gloves, and list what the scanning screen must let them do": DIS-02.
- "Rank the needs found in last month's research for the next release": DIS-01.

**B2. Architecture / Engineering.** Owner's decision (7 December 2026): two disciplines, split by reach. The part on technology choices: owner's decision (version 0.3). *Rule:* A structural decision that binds more than one part of the system, or how the system connects to the outside, is DIS-03; one that stays inside a single part is DIS-04. A technology choice whose reach the request does not state is DIS-03 if other parts would have to follow it or connect through it (a database, a message system, the language or framework for the product) and DIS-04 if only one part's code would use it (a library inside one service); if that cannot be told, DIS-03, which hands any choice internal to one part down to DIS-04. *Reason:* SWEBOK says architecture decides the fundamentals and defers the internals of components (OPENED). The rule tests the reach of a decision, not its topic, because SWEBOK notes that even a sorting algorithm can be architecturally significant in one system. Two disciplines rests on a source (12207); software design below the architecture going to Engineering rests on none, and SWEBOK groups it the other way (detail in `taxonomy/sources.md`). *Alternative, not chosen:* one discipline for all software design.
- "Split billing out of the main application into its own service": DIS-03.
- "Choose a data structure for the search index inside the search service": DIS-04.

**B3. Design / Engineering.** Owner's decision (7 December 2026, version 0.3). *Rule:* What the user sees, hears and does is DIS-02; how the code produces it is DIS-04. Design decisions expressed in code, such as design tokens for colour, spacing and type, are DIS-02 for their values and DIS-04 for the code that stores and applies them. *Reason:* the experience and its implementation are different kinds of decision. This is the taxonomy's own reasoning; no source draws the line, and SWEBOK lists "User interfaces" under detailed design in its own sense of "design" (OPENED). A request for both a design and its implementation is settled by B0 (a).
- "Decide whether the date field offers a calendar or accepts typed dates": DIS-02.
- "Build the date picker component in React to the agreed specification": DIS-04.

**B4. Words in and around the product.** Owner's decision (7 December 2026): the first sentence as drafted, and messages to users and non-users. That a trial counts as use, and the sentence on notices users read but do not act on: owner's decision (version 0.3). *Rule:* Words that users act on (labels, prompts, error and confirmation messages) are DIS-02; information users read to learn, look things up or solve problems, even inside the interface, is DIS-05; content for people who build the product goes with the discipline whose decisions it records; comments in code are DIS-04. Messages to people who already use the product, including on a trial, such as onboarding emails, change notices and maintenance warnings, are DIS-05; messages to win people who are not yet users are NONE. A notice users read but do not act on is DIS-05 even inside the interface; the words on any control it carries are DIS-02. *Reason:* the two decisions meet at action: a message a user acts on inside the interface is Design; a notice they read is Writing, wherever it appears. The audience test for messages follows the split question: explaining the product to its users is Writing's decision, winning new users is not a decision about the product. 26514 claims interface text only partly; against the rule, 26514, SFIA and 24495-1 each give some interface text to writers; no source places code comments or messages to users (detail in `taxonomy/sources.md`). *Alternative, not chosen:* Writing owns all words, including interface text.
- "Rewrite the message shown when a card payment fails": DIS-02.
- "Write the tooltip that explains what 'net margin' means": DIS-05 (26514's example of embedded information is "Pop-up help and help text on a screen").
- "Document the public REST API for customers' developers": DIS-05.
- "Write the banner telling users the service will be down on Sunday night": DIS-05.

**B5. Interfaces people operate versus interfaces code calls.** Owner's decision (7 December 2026, version 0.3). *Rule:* An interface a person operates directly is DIS-02; an interface called by code, such as an API, is DIS-03 for its contract and DIS-04 for its implementation. *Reason:* ISO 9241's interactive system is one "users interact with" (preview, OPENED).
- "Design the command-line flags and help output for the CLI tool": DIS-02.
- "Define the webhook payload partners will receive": DIS-03.

**B6. Product / Architecture.** Owner's decision (7 December 2026, version 0.3). *Rule:* What the offering consists of as sold is DIS-01; how the software is divided into parts is DIS-03. *Reason:* ISPMA splits architecture between the product manager (offering and business architecture) and the technical architect (OPENED).
- "Decide which features go in the free and paid editions": DIS-01.
- "Decide how paid features are switched on per customer": DIS-03.

**B7. Release.** Owner's decision (7 December 2026, version 0.3). *Rule:* Building and testing code is DIS-04; releasing, deploying and running it is DIS-06; deciding what goes into a release is DIS-01. A pipeline that only builds and tests code is DIS-04; one that packages, releases or deploys it is DIS-06. Feature flags go by the decision asked: who gets a feature, DIS-01; a flag system several parts share, DIS-03; adding a flag inside one part's code, DIS-04; switching flags in production to roll out or roll back, DIS-06. *Reason:* 12207 separates Implementation and Verification from Transition and Operation (preview); ISPMA puts Release Planning in Product Planning (OPENED). A pipeline or a flag is a tool, so it goes with the decision it carries out.
- "Fix the flaky test in the payment module": DIS-04.
- "Set up blue-green deployment for the API": DIS-06.

**B8. Qualities.** Owner's decision (7 December 2026). *Rule:* A request about a quality (security, accessibility, performance, privacy, reliability) goes where the decision it asks for belongs, not by the quality. *Reason:* each quality appears inside several sources' classes; SWEBOK lists "user experience" as an architectural concern (OPENED).
- "Find injection vulnerabilities in the login handler": DIS-04.
- "Make checkout usable with a screen reader": DIS-02.

**The moment level.** Owner's decision (7 December 2026): kept, for sequencing only. By the split question a moment owns no kind of decision: everything decided for a launch belongs to a discipline (release content DIS-01, release notes DIS-05, deployment DIS-06). So it is a level that orders disciplines' work, not a discipline. The evidence does not support it as a level: SFIA files release under operations, e-CF under build, 12207 as the Transition process; none treats release as cross-cutting. It rests on the owner's structural choice from the model library. *Alternative, not chosen:* drop it; release becomes DIS-06.P2.
- **ID:** MOMENT. **Label:** Moments.
- **Definition:** Orders the disciplines' work for one occasion with a fixed date that needs decisions from two or more disciplines, such as a launch, a major release, or the retirement of a product, version or public interface; it decides nothing itself and hands each decision to its discipline. (The retirement example was added in 0.2.1 because 0.2's sorters doubted that a retirement is an occasion; the case it reflects is the owner's decision.) It has no phases of its own: it orders the phases of the disciplines it calls on (owner's decision, version 0.3).
- **Covers:** Sequencing and checklists for such an occasion.
- **Does not cover:** Any single kind of decision, even when it is made for a launch (the owning discipline); one discipline's work with a deadline (that discipline); work after the occasion, such as a review (the discipline whose subject it reviews); the mechanics of deploying (DIS-06).
- **Not to be confused with:** a release (a version made available, 12207) or a deployment (DIS-06).

**Shared records** (owner's decision, version 0.3). Each record (product brief, decision log, glossary) names one owning discipline, so the level holds no decisions. Until DIS-01 exists, Design reads a product brief the owner fills in by hand (owner's decision).

## 5. Terms that collide

| Term | Sense used here | Other senses, and where they go |
|---|---|---|
| design | How people experience and use the product (DIS-02; ISO 9241 sense) | Internal software structure (12207 "design definition", SWEBOK): "software design", split by B2 between DIS-03 and DIS-04 ("detailed design"). A documentation stage (26514): DIS-05.P2. Brand graphics: NONE |
| architecture | System or software architecture (DIS-03) | Information architecture: DIS-02. Offering architecture: DIS-01. Enterprise architecture: NONE |
| engineering | Code inside each part (DIS-04) | Software engineering, the whole field (SWEBOK, 12207): the whole library |
| requirement | Goes with the decision it records | Product requirements: DIS-01. User requirements: DIS-02. Architectural drivers: DIS-03 |
| user experience | An outcome of use (9241-11) | UX design and UX research: DIS-02; research into whom to serve: DIS-01 |
| documentation | Information for people who use the product (DIS-05) | Code documentation: DIS-04. Architecture descriptions: DIS-03 |
| release | A version made available (12207) | Release content: DIS-01. Deploying: DIS-06. A launch: MOMENT |
| testing | Code testing (DIS-04.P3) | Usability evaluation: DIS-02.P4. Outcomes against goals: DIS-01.P4 |

## 6. What has no home

Fields the published schemes treat as first-class that are not disciplines here. Each row's mark is given; an alternative the owner has decided against is kept as a record of what the sources would allow.

| Field | Evidence | Placement and reason | Mark | Alternative |
|---|---|---|---|---|
| Testing, verification, validation | SWEBOK knowledge area; 12207 processes; SFIA and e-CF group testing with building | An activity inside each discipline: its last phase and its gate; code testing is DIS-04.P3 | Owner's decision (7 December 2026), against SWEBOK and 12207 | Not chosen: a Quality discipline |
| Operations | SWEBOK (new in v4), 12207, SFIA, e-CF RUN | A discipline (DIS-06): a distinct decision | Owner's decision (7 December 2026), on this evidence | Not chosen: fold into DIS-04 |
| Maintenance | SWEBOK; 12207 | A stage: DIS-04.P4, DIS-05.P4, DIS-06 | Owner's decision (version 0.3) | A discipline |
| Security | SWEBOK, SFIA, ACM top level | A quality (B8): boundaries DIS-03, code DIS-04, production access DIS-06, accepted risk and privacy DIS-01 | Quality: owner's decision (7 December 2026); the split: owner's decision (version 0.3) | Not chosen: a Security discipline |
| Quality | SWEBOK; 12207 quality assurance; 25010 | A quality (B8) plus each discipline's check phase | Owner's decision (7 December 2026) | Not chosen: a Quality discipline |
| Configuration management | SWEBOK; ACM | Version control, builds and build-and-test pipelines DIS-04; release packaging and deployment pipelines DIS-06 | Owner's decision (version 0.3) | All in DIS-06 |
| Data | SWEBOK lists Data Science as related only; SFIA Data and analytics | Data stores and ownership DIS-03; schemas inside a part DIS-04; product analytics (what to measure) DIS-01, with instrumenting the code DIS-04; data science NONE | Owner's decision (7 December 2026); instrumentation: owner's decision (version 0.3) | Not chosen: a Data discipline |
| Project management | Outside software engineering per SWEBOK; e-CF MANAGE | NONE: it decides how work is organised, not the product; release planning stays DIS-01 | Owner's decision (7 December 2026), with SWEBOK | Not chosen: a Delivery discipline |
| Requirements engineering | SWEBOK, 29148, SFIA | An activity; each requirement goes with the decision it records | Owner's decision (version 0.3) | A discipline |
| Economics, pricing | SWEBOK; ISPMA | DIS-01 | Owner's decision (version 0.3) | Outside the library |
| Process, people and skills, agreement, marketing, sales | SWEBOK, SFIA, e-CF, 12207 | NONE | Marketing: owner's decision (7 December 2026); the rest: owner's decision (version 0.3), with product commitments inside a contract going to their discipline (B8) | Separate libraries; process inside the library |

**The residual, NONE.** The request asks for no decision about the product: for example marketing and sales, including messages to win people who are not yet users; hiring and team management; scheduling and staffing the work; contracts and purchasing; enterprise IT; data science; or research unrelated to a product being built.

## 7. Sourced, decided, recommended

- **Sourced:** Design, Architecture, Engineering (as construction), Writing and Operations are each treated as distinct by at least one primary scheme. Architecture and design definition are separate processes (12207). Design's four phases (9241-210, headings only) and Writing's four phases (82079-1, contents only). Product above design scope (ISPMA only).
- **Owner's decision:** the split question; the starting five; Product as strategy level; the moments and shared-records levels; standards first, the owner's practice later.
- **Owner's decision (7 December 2026):** Operations as DIS-06; B0 (a) and (b); B1 and B4 as drafted; messages to users and to non-users (B4); B2's two disciplines split by reach; B8; the moments level kept for sequencing only, with what counts as a moment; testing and quality as an activity inside each discipline; the placements of data, project management and marketing; the label "Engineering"; Design's four phases fixed; the other five disciplines' phases provisional; in the dependency order, Product first and Design before Engineering; a hand-filled product brief until DIS-01 exists.
  - *Resting on a source:* Operations (SWEBOK v4, 12207, SFIA, e-CF); two disciplines for architecture and code (12207); Design's phases (9241-210, headings only); project management outside (SWEBOK); Product first (ISPMA only).
  - *Resting on no source, or against one:* B0; B1 (no source splits it, and ISO 9241-210 leans towards Design owning user research); B4 (26514 and SFIA give some interface text to writing) and messages to users (no source places them); Engineering owning software design below the architecture (SWEBOK groups all software design together); the moments level (no source treats release as cross-cutting); testing as an activity (SWEBOK and 12207 treat it as its own area or process); Product as a level above the rest (SFIA and 12207 do not); the label "Engineering" (it collides with "software engineering", section 5).
- **Owner's decision (7 December 2026, version 0.3):** B3, B5, B6 and B7; the parts added in version 0.2 to B2 (technology choices), B3 (design tokens), B4 (trials; notices users read but do not act on) and B7 (pipelines; feature flags); the scope-note additions for analytics and pipelines; applying B0 (b) before (a); the rest of the dependency order and its tie-break; one owning discipline per shared record; the moments level having no phases; the section 6 placements of maintenance, security, configuration management, requirements engineering and economics; the residual NONE.
  - *Resting on no source:* B3 (its reason is the taxonomy's own); the dependency order beyond Product first; maintenance and requirements engineering as parts of other disciplines (SWEBOK and 12207 treat them as areas of their own).
- **Recommended:** the provisional phase groupings of the disciplines other than Design.

## 8. What this does not establish; testing and governance

- **Reliability** (two people place the same request the same way) was tested twice, on versions 0.1 and 0.2. Each round measured agreement between five runs of one AI model, not between people. Versions 0.2.1 and 0.3 have not been tested; 0.3 changed no rule's wording.
- **Validity** (the classes mean something) is partly established: each discipline has warrant from at least one primary source, but the basis has none, and several warrants rest on previews (section 9). The owner's decisions settle what he wants where he gave them; they add no evidence.
- The owner's practice is not gathered: he decided the taxonomy is followed as decided (DECISIONS.md, D86). No provisional phase grouping has been checked against real work.
- Product is the discipline expected after Design, so B1 (Product / Design) is the border that matters most next and the one to watch when Product is built. It is decided, but no source draws it, and ISO 9241-210 leans towards Design owning all user research.

**Sorting tests, 7 December 2026.** An agent that had not seen the taxonomy wrote 44 requests, 26 plain and 18 written to sit on a border. Five separate runs of one AI model (Claude Sonnet), each given only the definitions, scope notes and rules, placed every request in one class. On version 0.1 and again on version 0.2, all five agreed on 42 of the 44 (Fleiss' kappa 0.97; kappa is agreement corrected for chance, where 1 is complete agreement and 0 is chance). Between the rounds four majority placements changed; one of them, the API retirement, moved away from the owner's decided case, which is why version 0.2.1 names a retirement among a moment's examples. On many requests the sorters said the text did not fully decide and chose the same class anyway, and they still reported eight kinds of request the 0.2 text leaves undecided. Because the sorters are one model reading one text, their agreement is an upper bound on what people would reach, and it cannot show whether the placements are the ones the owner wants. The requests, every sorter's results, the full record of both rounds and how to run the test again are in [`taxonomy/sorting-test/README.md`](taxonomy/sorting-test/README.md). Where sorters disagree, fix the definition or rule, not the request.

**Extending.** Add a discipline when requests keep landing in NONE or splitting across two disciplines, and the candidate owns a kind of decision no discipline owns. It takes the next unused ID (DIS-07 onward); its neighbours gain a "does not cover" line pointing to it. Nothing else moves. IDs are stable and labels may change; the rules for changing the taxonomy and the dated change log are in [`taxonomy/README.md`](taxonomy/README.md).

## 9. Sources

None of the ISO, IEC or IEEE standards was read in full; most were read only in preview. What each discipline and phase rests on, with quotations, and what was and was not opened, are in [`taxonomy/sources.md`](taxonomy/sources.md). The three evidence reports behind it are in [`taxonomy/evidence/`](taxonomy/evidence/).
