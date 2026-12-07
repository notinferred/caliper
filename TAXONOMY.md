# Taxonomy of disciplines

Version 0.1, 7 December 2026. A draft for the owner's review and the sorting test (section 8). Nothing here has been tested yet.

## 1. Purpose and basis

**What it is for.** The skills library holds instruction files for an AI coding agent that makes software products. This taxonomy has two jobs: route any request to exactly one discipline, and give every future skill and principle exactly one home, so that what is built now (Design) does not overlap what is added later.

**The split question.** Every discipline answers one question: *which kind of decision does this discipline own?* This basis is the **owner's decision**. No published scheme splits the field this way. SWEBOK splits by subject, ISO/IEC/IEEE 12207 by kind of process, the European e-Competence Framework (e-CF) by business process (plan, build, run, enable, manage), and the 2651x documentation standards by stakeholder viewpoint. SFIA says its categories "are just a navigation aid" (OPENED). The sources can warrant a class (show that a field is treated as distinct); they cannot warrant the basis.

**What kind of structure this is.** A shallow classification: one row of sibling disciplines under one question, plus three levels that are not disciplines (strategy, moments, shared records). A candidate that answers a different question is not made a sibling:

- an **activity** (research, testing, review) goes with the decision it informs;
- a **quality** (security, accessibility, performance) cuts across disciplines; a request about it goes where the decision it asks for belongs;
- a **life-cycle stage** (maintenance, release) becomes a phase inside a discipline;
- an **artefact** (a requirement, a document) goes with the decision it records.

**Marks.** Each class and border is *sourced* (a primary source draws it this way), *owner's decision*, or *recommended* (a proposal for the owner to decide). Evidence is OPENED (text read), SEVOCAB (verbatim definition read in the IEEE/ISO vocabulary database; the standard itself not read) or SECONDARY (reported by another page). "Preview" means only the front matter (contents, scope, definitions) of a paywalled standard was readable.

## 2. The structure at a glance

| ID | Label | Level | Kind of decision owned | Status | Mark |
|---|---|---|---|---|---|
| DIS-01 | Product | Strategy level and discipline | What to build, for whom and why | Later (see 8) | Owner's decision |
| DIS-02 | Design | Discipline | How people experience and use the product | Build now | Owner's decision |
| DIS-03 | Architecture | Discipline | How the system is divided and connected | Later | Owner's decision |
| DIS-04 | Engineering | Discipline | How the code inside each part is written, tested and kept healthy | Later | Owner's decision; scope recommended |
| DIS-05 | Writing | Discipline | How the product is explained to its users | Later | Owner's decision |
| DIS-06 | Operations | Discipline | How the product is delivered to where it runs and kept running | Provisional | Recommended |
| MOMENT | Moments | Cross-cutting level | None of its own; coordinates disciplines for a dated occasion | Later | Level: owner's; meaning: recommended |
| RECORDS | Shared records | Supporting level | None of its own; each record owned by one discipline | Later | Level: owner's; rule: recommended |
| NONE | Not covered | Residual | No decision about the product | n/a | Recommended |

**What the strategy level means in practice** (owner's decision, partial warrant). Every other discipline reads Product's output (vision, target users, scope, priorities) before it produces work, and does not re-decide it. If that output is wrong or missing, the question goes back to Product. Warrant: ISPMA (International Software Product Management Association): "The UX design scope and expectation for a product is described in the Product Strategy under Product Definition" (OPENED). Against: SFIA puts product management inside development; 12207 makes business or mission analysis the first technical process, not a level above; ISO 9241 places human-centred design under no product level.

## 3. The disciplines

### DIS-01 Product

- **Label:** Product (practitioners: product management).
- **Definition:** Decides what the product is for: which users and problems it serves, what it must achieve, what is in and out of scope, and in what order it is delivered.
- **Covers:** Product vision and goals; choice of target users, markets and the problems to solve; positioning, business model and pricing; which user needs the product will meet and their priority; scope, roadmap and the content of each release; success measures and whether the product is meeting them; what the offering consists of as sold (editions, packages).
- **Does not cover:** How the chosen users carry out their tasks and what the interface must let them do (DIS-02); how the system is divided (DIS-03); how anything is built, run or explained (DIS-04, DIS-06, DIS-05); how the work is scheduled and staffed (NONE).
- **Evidence:** ISPMA's product definition states "Intended use and users" and "User experience (UX) design scope"; "Product RE is part of the software product manager's responsibilities" (OPENED). Scrum: the Product Owner "is accountable for maximizing the value of the product" (OPENED). SWEBOK puts business analysis and project management outside software engineering (OPENED).
- **Relations:** Strategy level; all others inherit from it. Hands target users to DIS-02, system goals to DIS-03, release content to DIS-06 and MOMENT. Borders DIS-02 (B1), DIS-03 (B6).
- **Not to be confused with:** "the product" (the thing built); "product design" as a job title (DIS-02); business analysis (BABOK, SECONDARY), which overlaps but is enterprise-wide; project management (NONE).

| Phase | Meaning | Source | Status |
|---|---|---|---|
| P1 Understand the market | Study customers, competitors and the business problem. | ISPMA "Customer Insight" (OPENED); 12207 and 29148 "Business or mission analysis" (preview) | Recommended |
| P2 Define the product | Set vision, target users, positioning, scope and product requirements. | ISPMA "Positioning and Product Definition", "Product Requirements Engineering" (OPENED) | Recommended |
| P3 Plan delivery | Order the work into a roadmap; decide each release's content. | ISPMA "Roadmapping", "Release Planning" (OPENED) | Recommended |
| P4 Measure and steer | Check outcomes against goals; adjust, grow or withdraw. | ISPMA "Performance and Risk Management", "Product Life Cycle Management" (OPENED) | Recommended |

No source states four phases of product work. ISPMA's six-phase life cycle (conception to withdrawal) describes the product's life in the market, not the work. The grouping is the taxonomy's.

### DIS-02 Design

- **Label:** Design (practitioners: UX design, product design, interaction design).
- **Definition:** Decides how people experience and use the product: what they perceive and do at each point, and how the interface responds, for any interface a person operates directly (screen, voice, command line, physical device).
- **Covers:** The context of use (who the chosen users are in practice, their tasks, equipment and environment); user requirements for the interaction; information architecture (how content and navigation are organised for users); flows, interaction and states; layout and visual presentation of the interface; the words on controls, prompts and messages that users act on; accessibility of the interaction; usability evaluation with users.
- **Does not cover:** Which users to serve and which needs to meet first (DIS-01); the code that renders the interface (DIS-04); help, guides and reference content (DIS-05); interfaces called by code, such as APIs (DIS-03); brand identity and marketing graphics (NONE).
- **Evidence:** ISO 9241-210 defines human-centred design as an "approach to systems design and development that aims to make interactive systems more usable" and covers systems from "Web sites" to "vending machines, mobile phones and digital television" (preview, OPENED). SFIA has a User centred design subcategory (OPENED); ACM CCS has Human-centered computing at top level (SECONDARY). Against: SWEBOK has no UX knowledge area and files user-centred design under Software Design (OPENED).
- **Relations:** Inherits from DIS-01. Hands interface specifications to DIS-04 and interface terms to DIS-05. Borders DIS-01 (B1), DIS-04 (B3), DIS-05 (B4), DIS-03 (B5).
- **Not to be confused with:** "design" as software structure or as a documentation stage (section 5); brand graphics (NONE; 9241-110 excludes "marketing, aesthetics and corporate identity").

| Phase | Meaning | Source | Status |
|---|---|---|---|
| P1 Understand the context of use | Learn who uses it, for what tasks, with what equipment, where. | ISO 9241-210, 7.2 (heading only, preview) | Sourced |
| P2 Specify user requirements | State what the interaction must let users achieve. | ISO 9241-210, 7.3 (heading only) | Sourced |
| P3 Produce design solutions | Create and refine flows, layouts and prototypes. | ISO 9241-210, 7.4 (heading only) | Sourced |
| P4 Evaluate the design | Test the design with users against the requirements. | ISO 9241-210, 7.5 (heading only) | Sourced |

The source states these four, as iterative and "applicable… at any stage". 9241-220 HCP.3 has the same four plus "Plan and manage" (contents only). The Double Diamond also has four (OPENED), but its first diamond frames the problem, which this taxonomy gives to DIS-01.

### DIS-03 Architecture

- **Label:** Architecture (practitioners: software or system architecture).
- **Definition:** Decides how the system is divided into parts and how those parts connect to each other and to the outside world, including the qualities the whole system must have.
- **Covers:** Components or services and their responsibilities; interfaces and contracts between parts, including APIs called by other systems; where data is stored and which part owns it; integration with external systems; technology and platform choices that bind more than one part; deployment topology; system-wide qualities such as availability, scalability and security boundaries; records of architecture decisions.
- **Does not cover:** Structure inside a single part (DIS-04); what the offering consists of as sold (DIS-01); the day-to-day running of environments (DIS-06).
- **Evidence:** 42010:2022 defines architecture as "fundamental concepts or properties of an entity in its environment and governing principles for the realization and evolution of this entity" (SEVOCAB). 12207:2026 has "System architecture definition" as a process separate from "Design definition" (preview). SWEBOK v4 made Architecture its own knowledge area (OPENED). Against: SWEBOK also says architecture "is also considered part of Software Design" (OPENED).
- **Relations:** Inherits from DIS-01. Hands the division into parts to DIS-04 and topology to DIS-06. Borders DIS-04 (B2), DIS-02 (B5), DIS-01 (B6).
- **Not to be confused with:** information architecture (DIS-02); offering architecture (DIS-01); enterprise architecture (NONE).

| Phase | Meaning | Source | Status |
|---|---|---|---|
| P1 Conceptualise | Identify concerns and drivers; form candidate structures. | 42020 cl. 8 (title only, preview); SWEBOK analysis, synthesis (OPENED) | Recommended |
| P2 Evaluate | Assess candidates against concerns and qualities. | 42020 cl. 9 (title only); SWEBOK evaluation (OPENED) | Recommended |
| P3 Elaborate | Describe the chosen architecture in enough detail to build from. | 42020 cl. 10 (title only); 42010 "expressing, documenting" (SEVOCAB) | Recommended |
| P4 Govern | Check the build conforms; maintain and improve the architecture. | 42020 cl. 6 to 7 (titles only); 42010 "certifying proper implementation of, maintaining and improving" (SEVOCAB) | Recommended |

42020 has six processes; SWEBOK has three activities. The grouping is the taxonomy's: Governance and Management merge into P4; Enablement (cl. 11, building an organisation's capacity for architecture) is left out. Meanings are inferred from titles; the process purposes were not opened.

### DIS-04 Engineering

- **Label:** Engineering (practitioners: software development, coding).
- **Definition:** Decides how the code inside each part is structured, written, tested and kept healthy, within the division the architecture sets.
- **Covers:** Detailed design inside one part (modules, classes, algorithms, data structures); writing code, including implementing a given interface design; code review; unit and integration tests; debugging; refactoring and dependency upkeep; version control and builds; comments and documentation kept in the code for its maintainers; performance and security of the code itself.
- **Does not cover:** Decisions that bind more than one part (DIS-03); how the interface should look or behave (DIS-02); releasing, deploying and running in production (DIS-06); documentation for people who use the product (DIS-05).
- **Evidence:** 24765 defines construction as "activity in software development consisting of detailed design, coding, unit testing, and debugging" (SEVOCAB). SWEBOK has Construction, Testing, Maintenance and Configuration Management knowledge areas; SFIA groups programming, software design and testing in Systems development (OPENED).
- **Relations:** Inherits from DIS-01; works inside DIS-03's structure; implements DIS-02's specifications; hands built software to DIS-06. Borders DIS-03 (B2), DIS-02 (B3), DIS-05 (B4), DIS-06 (B7).
- **Not to be confused with:** "software engineering", the whole field in the standards (SEVOCAB); "software design", split by B2.

| Phase | Meaning | Source | Status |
|---|---|---|---|
| P1 Detailed design | Decide the structure inside one part. | 24765 construction (SEVOCAB); SWEBOK detailed design (OPENED) | Recommended |
| P2 Build | Write and integrate the code. | 24765 "coding"; SWEBOK construction (OPENED) | Recommended |
| P3 Verify | Test, review and debug the code. | 24765 "unit testing, and debugging"; SWEBOK Testing (OPENED) | Recommended |
| P4 Maintain | Change existing code to keep it correct and healthy. | 14764 "perform maintenance" (via SWEBOK, OPENED); 25010 maintainability (SEVOCAB) | Recommended |

24765 lists four activities (detailed design, coding, unit testing, debugging) but no maintenance; SWEBOK's construction has no stage sequence. The grouping is the taxonomy's: testing and debugging merge, and maintenance is added to cover "kept healthy". SWEBOK warns that "much design work is performed during construction".

### DIS-05 Writing

- **Label:** Writing (practitioners: technical writing, documentation).
- **Definition:** Decides how the product is explained to the people who use it: the information they read to learn it, look things up or solve problems, wherever that information appears.
- **Covers:** User guides, tutorials, help pages and reference; embedded help that explains concepts, such as help panels and explanatory tooltips; documentation for developers who use the product's API; release notes; terminology and style for explanatory content; review, translation, publishing and upkeep of that content.
- **Does not cover:** Words on controls, prompts and messages that users act on (DIS-02); comments and documentation kept in the code for its maintainers (DIS-04); documents that record decisions for the people building the product (the discipline that owns the decision); marketing and sales copy (NONE).
- **Evidence:** 26514:2022 defines information for users as giving "concepts, procedures and reference material for the safe, effective, and efficient use of a supported product", "provided separately or embedded in the product or both" (preview, OPENED). The 2651x family and 82079-1 each define a process; SFIA has Content management; e-CF has B.5 Documentation Production (OPENED). Against: SWEBOK has no documentation knowledge area; ACM files it as a fourth-level leaf (SECONDARY).
- **Relations:** Inherits from DIS-01; uses DIS-02's interface terms. Borders DIS-02 and DIS-04 (B4).
- **Not to be confused with:** "documentation" as any collection of documents (26514, 3.1.21); UX writing of interface text (DIS-02, B4).

| Phase | Meaning | Source | Status |
|---|---|---|---|
| P1 Analyse and plan | Identify audience, tasks and the information needed. | 82079-1, 6.2 (contents, preview) | Sourced |
| P2 Develop | Design and write the content, with review, editing and testing. | 82079-1, 6.3 "Design and development" (contents) | Sourced |
| P3 Produce and distribute | Assemble, publish and deliver it. | 82079-1, 6.4 (contents) | Sourced |
| P4 Sustain | Maintain and improve it as the product changes. | 82079-1, 6.5 (contents) | Sourced |

The source states these four. 26515 names a different four ("analysis, design, development, and review", OPENED). 26514 says its clause order "does not imply" a development order.

### DIS-06 Operations (recommended)

- **Label:** Operations (practitioners: ops, DevOps, site reliability).
- **Definition:** Decides how the product is delivered to where it runs and kept running there.
- **Covers:** Environments and infrastructure configuration; release packaging and deployment pipelines; monitoring and alerting; incident response; backup and recovery; capacity and cost of running; access and patching in production; retiring a running system.
- **Does not cover:** The shape of the system's parts and their connections (DIS-03); building and testing the code (DIS-04); what goes into a release (DIS-01).
- **Evidence:** SWEBOK v4 added an Operations knowledge area; SFIA has Delivery and operation; e-CF has RUN (OPENED). 12207 has Transition, Operation and Disposal processes (preview).
- **Relations:** Inherits from DIS-01; receives software from DIS-04 and topology from DIS-03. Borders DIS-04 and DIS-01 (B7).
- **Not to be confused with:** a user operating an interface (DIS-02).

| Phase | Meaning | Source | Status |
|---|---|---|---|
| P1 Plan operations | Decide environments, capacity and service levels. | SWEBOK ch. 6 "Planning" (headings, OPENED) | Provisional |
| P2 Deliver | Release and deploy. | SWEBOK ch. 6 "Delivery", 3.2 "Deployment/Release Engineering" | Provisional |
| P3 Control | Monitor, respond to incidents, recover. | SWEBOK ch. 6 "Control" | Provisional |
| P4 Retire | Shut down and remove a running system. | 12207 6.4.14 Disposal (preview) | Provisional |

SWEBOK states three groupings; the fourth comes from 12207. The grouping is the taxonomy's.

### Do the phases repeat?

Partly. Design (understand, specify, produce, evaluate) and Product (understand, define, plan, measure) share one pattern: understand, define, make, check. The others do not. Engineering, Writing and Operations end with keeping something alive. Architecture checks in the middle and ends by governing others' work. One shared set would fit Design and Product but hide the upkeep phases elsewhere. Most sources call their phases iterative, not sequential.

## 4. Borders

All rules are **recommended** except where marked. Each rule below is worded as the sorters see it.

**B0. Requests touching several decisions.** *Rule:* Place a request by the kind of decision its main output records; a request for an occasion with a fixed date that needs decisions from two or more disciplines goes to MOMENT. *Reason:* the sorting test needs one answer per request.

**B1. Users and their needs (Product / Design).** The most important border. *Rule:* Choosing which users and problems to serve, and which needs to meet first, is DIS-01; finding out how the chosen users do their tasks, and specifying what the interface must let them do, is DIS-02; user research goes with the decision it informs. *Reason:* choosing whom to serve answers "what to build and for whom"; describing tasks and context answers "how they use it". *For Product:* ISPMA puts "Intended use and users" in the product definition (OPENED). *For Design:* 9241-210 claims context of use and user requirements (7.2, 7.3) and says "all relevant user and stakeholder groups should be identified"; but it applies "Whatever the design process and allocation of responsibilities and roles adopted", which leaves room for this split (preview, OPENED). Requirements engineering claims the same ground (29148 6.3; SWEBOK elicitation). No source gives "specify user requirements" to one owner. *Alternative:* Design owns all user research and needs; Product chooses from Design's findings (closer to ISO 9241).
- "Interview ten shop owners to find out whether they would pay for stock tracking": DIS-01.
- "Watch warehouse staff scan parcels while wearing gloves, and list what the scanning screen must let them do": DIS-02.
- "Rank the needs found in last month's research for the next release": DIS-01.

**B2. Architecture / Engineering.** *Rule:* A structural decision that binds more than one part of the system, or how the system connects to the outside, is DIS-03; one that stays inside a single part is DIS-04. *Reason:* SWEBOK: "In architectural design, fundamentals of the system are decided, but other aspects, such as the internal details of major components are deferred" (OPENED). *Against:* SWEBOK calls architecture "part of Software Design" and says "Design and architecture are often blurred"; 24765 puts detailed design inside construction (SEVOCAB). SWEBOK's sorting algorithm that "could be architecturally significant" in one system is why the rule tests the reach of a decision, not its topic. Two disciplines is *sourced* (12207); software design below the architecture going to Engineering is *recommended*. *Alternative:* one discipline for all software design, as SWEBOK groups it.
- "Split billing out of the main application into its own service": DIS-03.
- "Choose a data structure for the search index inside the search service": DIS-04.

**B3. Design / Engineering.** *Rule:* What the user sees, hears and does is DIS-02; how the code produces it is DIS-04. *Reason:* the experience and its implementation are different kinds of decision; SWEBOK lists "User interfaces" under detailed design only because of its sense of "design" (OPENED).
- "Decide whether the date field offers a calendar or accepts typed dates": DIS-02.
- "Build the date picker component in React to the agreed specification": DIS-04.

**B4. Words in and around the product.** *Rule:* Words that users act on (labels, prompts, error and confirmation messages) are DIS-02; information users read to learn, look things up or solve problems, even inside the interface, is DIS-05; content for people who build the product goes with the discipline whose decisions it records; comments in code are DIS-04. *Reason:* 26514 claims interface text only partly ("although it does not cover all aspects of them") and names "user interface designers… working together to design the presentation of the information on the screen" (preview, OPENED). *Against:* 26514 has a clause on "Structure of error messages"; SFIA's content skill lists "user interface text"; 24495-1 names "UX (user experience) writers" (OPENED). No source places code comments. *Alternative:* Writing owns all words, including interface text.
- "Rewrite the message shown when a card payment fails": DIS-02.
- "Write the tooltip that explains what 'net margin' means": DIS-05 (26514's example of embedded information is "Pop-up help and help text on a screen").
- "Document the public REST API for customers' developers": DIS-05.

**B5. Interfaces people operate versus interfaces code calls.** *Rule:* An interface a person operates directly is DIS-02; an interface called by code, such as an API, is DIS-03 for its contract and DIS-04 for its implementation. *Reason:* ISO 9241's interactive system is one "users interact with" (preview, OPENED).
- "Design the command-line flags and help output for the CLI tool": DIS-02.
- "Define the webhook payload partners will receive": DIS-03.

**B6. Product / Architecture.** *Rule:* What the offering consists of as sold is DIS-01; how the software is divided into parts is DIS-03. *Reason:* ISPMA splits architecture between the product manager (offering and business architecture) and the technical architect (OPENED).
- "Decide which features go in the free and paid editions": DIS-01.
- "Decide how paid features are switched on per customer": DIS-03.

**B7. Release.** *Rule:* Building and testing code is DIS-04; releasing, deploying and running it is DIS-06; deciding what goes into a release is DIS-01. *Reason:* 12207 separates Implementation and Verification from Transition and Operation (preview); ISPMA puts Release Planning in Product Planning (OPENED).
- "Fix the flaky test in the payment module": DIS-04.
- "Set up blue-green deployment for the API": DIS-06.

**B8. Qualities.** *Rule:* A request about a quality (security, accessibility, performance, privacy, reliability) goes where the decision it asks for belongs, not by the quality. *Reason:* each quality appears inside several sources' classes; SWEBOK lists "user experience" as an architectural concern (OPENED).
- "Find injection vulnerabilities in the login handler": DIS-04.
- "Make checkout usable with a screen reader": DIS-02.

**The moment level** (meaning recommended). By the split question a moment owns no kind of decision: everything decided for a launch belongs to a discipline (release content DIS-01, release notes DIS-05, deployment DIS-06). So it cannot be a discipline, only a level that sequences disciplines' work. The evidence does not support it as a level either: SFIA files release under operations, e-CF under build, 12207 as the Transition process; none treats release as cross-cutting. The level is the owner's structural choice from the model library. *Recommended:* keep it on condition its skills only sequence and hand off, never decide. *Alternative:* drop it; release becomes DIS-06.P2.
- **ID:** MOMENT. **Label:** Moments.
- **Definition:** Coordinates work from several disciplines for one occasion with a fixed date or time box, such as a launch or a major release; it owns no kind of decision of its own and hands each decision to its discipline.
- **Covers:** Sequencing and checklists for an occasion that needs decisions from two or more disciplines.
- **Does not cover:** Any single kind of decision, even when it is made for a launch (the owning discipline); the mechanics of deploying (DIS-06).
- **Not to be confused with:** a release (a version made available, 12207) or a deployment (DIS-06).

**Shared records** (recommended). Each record (product brief, decision log, glossary) names one owning discipline, so the level holds no decisions.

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

Fields the published schemes treat as first-class that are not disciplines here. All placements are **recommended**.

| Field | Evidence | Recommended placement and reason | Alternative |
|---|---|---|---|
| Testing, verification, validation | SWEBOK knowledge area; 12207 processes; SFIA and e-CF group testing with building | An activity: each discipline checks its own work in P4 or its verify phase; code testing is DIS-04.P3 | A Quality discipline owning the go/no-go decision |
| Operations | SWEBOK (new in v4), 12207, SFIA, e-CF RUN | A discipline (DIS-06): a distinct decision | Fold into DIS-04, or out of scope |
| Maintenance | SWEBOK; 12207 | A stage: DIS-04.P4, DIS-05.P4, DIS-06 | A discipline |
| Security | SWEBOK, SFIA, ACM top level | A quality (B8): boundaries DIS-03, code DIS-04, production access DIS-06, accepted risk and privacy DIS-01 | A Security discipline owning risk acceptance |
| Quality | SWEBOK; 12207 quality assurance; 25010 | A quality (B8) plus each discipline's check phase | A Quality discipline |
| Configuration management | SWEBOK; ACM | Version control and builds DIS-04; release packaging DIS-06 | All in DIS-06 |
| Data | SWEBOK lists Data Science as related only; SFIA Data and analytics | Data stores and ownership DIS-03; schemas inside a part DIS-04; product analytics DIS-01; data science NONE | A Data discipline later |
| Project management | Outside software engineering per SWEBOK; e-CF MANAGE | NONE: it decides how work is organised, not the product; release planning stays DIS-01 | A Delivery discipline later |
| Requirements engineering | SWEBOK, 29148, SFIA | An activity; each requirement goes with the decision it records | A discipline |
| Economics, pricing | SWEBOK; ISPMA | DIS-01 | none proposed |
| Process, people and skills, agreement, marketing, sales | SWEBOK, SFIA, e-CF, 12207 | NONE | Separate libraries |

**The residual, NONE.** The request asks for no decision about the product: for example marketing and sales, hiring and team management, scheduling and staffing the work, contracts and purchasing, enterprise IT, or research unrelated to a product being built.

## 7. Sourced, decided, recommended

- **Sourced:** Design, Architecture, Engineering (as construction), Writing and Operations are each treated as distinct by at least one primary scheme. Architecture and design definition are separate processes (12207). Design's four phases (9241-210) and Writing's four phases (82079-1). Product above design scope (ISPMA only).
- **Owner's decision:** the split question; the starting five; Product as strategy level; the moments and shared-records levels; standards first, the owner's practice later.
- **Recommended:** adding Operations; software design below the architecture in Engineering; rules B0 to B8; the meaning of the moment and records levels; the placements in section 6; phase groupings for Product, Architecture, Engineering and Operations; the residual NONE.

## 8. What this does not establish; testing and governance

- **Reliability** (two people place the same request the same way) has had one test, reported under "Sorting test" below. It measured agreement between five runs of one AI model, not between people.
- **Validity** (the classes mean something) is partly established: each discipline has warrant from at least one primary source, but the basis has none, and several warrants rest on previews (section 9).
- The owner's practice has not been gathered and may move borders. No "recommended" phase grouping has been checked against real work.

**Testing.** Sorters get only `taxonomy-definitions.json`: definitions, scope notes and rules. Where they disagree, fix the definition or rule, not the request.

**Sorting test, 7 December 2026 (version 0.1).** 44 requests were written by an agent that had not seen the taxonomy: 26 plain and 18 written to sit on a border. Five fresh agents (Claude Sonnet), each working alone from the definitions, scope notes and rules only, placed every request in one class.

| | Requests | All five agreed | Fleiss' kappa |
|---|---|---|---|
| Plain | 26 | 26 | 1.00 |
| Border | 18 | 16 | 0.93 |
| All | 44 | 42 | 0.97 |

What this shows and what it does not:

- The five sorters are the same model reading the same text, so they share habits. Their agreement is an upper bound on what people would reach, not a measure of it.
- Agreement on the outcome was higher than the text deserved. On 18 requests at least three of the five sorters said the definitions and rules did not fully decide, and then chose the same class anyway. Those shared choices come from the model, not from the taxonomy.
- The test says nothing about validity: whether the placements are the ones the owner wants. One request (onboarding emails for trial users) was placed in NONE by all five; whether that is right is the owner's call.

The two requests the sorters split on:

- "Build the settings screen; there are no mockups, so group the toggles sensibly": Engineering 3, Design 2. Rule B3 does not say which wins when one request asks for both the design and its implementation.
- "Write the deprecation notice and propose the shutdown timeline for an API retiring on a fixed date": Moments 4, Writing 1. Rule B0 gives no test for when a dated event counts as an occasion.

Where the written text failed to decide, as the sorters reported it:

- A request with two outputs of equal weight (a pricing limit and how it is enforced; a migration plan and a banner message). B0 says "main output" and gives no tie-break.
- A build pipeline that only builds and tests, against a deployment pipeline: Engineering lists "builds", Operations lists "deployment pipelines".
- Feature flags, analytics instrumentation and design tokens are named in no class.
- Whether a technology choice "binds more than one part" cannot be told from a request that does not say.
- Whether a deadline alone makes an occasion, and whether work after the occasion (a post-release review) belongs to it.
- A message users read but do not act on (a maintenance banner) fits neither side of B4.
- Emails that teach the product while pushing an action: marketing (NONE) or Writing.

**Extending.** Add a discipline when requests keep landing in NONE or splitting across two disciplines, and the candidate owns a kind of decision no discipline owns. It takes the next unused ID (DIS-07 onward); its neighbours gain a "does not cover" line pointing to it. Nothing else moves.

**Governance.** IDs are stable and separate from labels; labels may change. Classes are deprecated, never deleted, and keep their ID with a pointer to the successor. Each change gets a dated note with its reason and evidence.

| Date | Change | Reason |
|---|---|---|
| 2026-12-07 | 0.1 created | First draft from three evidence reports |

**Points to weigh.** Design is built first but inherits from Product, which does not exist yet; without a Product record, Design's first phase may start deciding whom to serve, in the wrong home. A minimal product brief in shared records, owned by DIS-01, would prevent that. Separately, the label "Engineering" collides with "software engineering"; a label such as "Code" would avoid it, and the ID would not change.

## 9. Sources

None of the ISO, IEC or IEEE standards was read in full.

| Source | Opened | Not opened |
|---|---|---|
| SWEBOK v4.0 (university copy) | Introduction; chapters 1 to 4 in part; other headings; Appendix B | Official v4.0a; most later body text |
| SEVOCAB | Entries from 12207, 15288, 24765, 42010, 42020, 14764, 25010, 2382 | The standards themselves |
| 12207:2026 and :2017 | Contents, introduction, scope (preview) | Process purposes |
| 42020:2019; 42010:2022 | Contents and front matter (preview); 42010 companion site | 42020 cl. 5.6 "Relationship of architecture to design"; process purposes |
| ISO 9241-210, -110 | Contents, scope, definitions, principles (preview) | 9241-210 clause 7 body (Design phases rest on headings) |
| ISO 9241-11, -220 | Contents lists | All text |
| 29148:2018 | Contents, scope, terms (preview) | Clause 5 onward |
| 26511 to 26515; 82079-1:2019; 24495-1 | Contents, scope, early terms (preview) | Bodies (Writing phases rest on headings) |
| ISPMA Syllabus V.2.1 and Glossary; SFIA 9; e-CF preview; WCAG 2.2; WCAG2ICT; Design Council; Scrum Guide 2020 | Relevant text | ISPMA figure; e-CF competence texts |
| ACM CCS 2012; BABOK v3 | SECONDARY only | Originals |
| ITIL 4; ISO/IEC 20000; 15289 | Not opened | n/a |
