I've gathered the evidence, with one caveat up front: most ISO texts are paywalled. For ISO 9241-210, 9241-110 and 29148 I could read only the free preview (front matter, scope and definitions; about 13 to 14 pages each), and for 9241-11 and 9241-220 only their contents lists. The clause 7 text of 9241-210 (only its headings), the definitions in the body of 9241-11, and every clause from 29148 clause 5 onward (including its process text) stayed closed.

Labels: **OPENED** means I read the text myself. **SECONDARY** means another page reported it, and that page is named.

## A. Terms and definitions

- **Human-centred design**: "approach to systems design and development that aims to make interactive systems more usable by focusing on the use of the system and applying human factors/ergonomics and usability knowledge and techniques". Note 1: the term is used "rather than 'user-centred design'" to cover "a number of stakeholders, not just those typically considered as users". (ISO 9241-210:2019, 3.7. OPENED, standards.iteh.ai preview.)
- **Interactive system**: "combination of hardware and/or software and/or services and/or people that users interact with in order to achieve specific goals". Note 1 says this "includes, where appropriate, packaging, user documentation, on-line and human help, support and training". (9241-210, 3.8, citing 9241-11:2018, 3.1.5. Also 9241-110:2020, 3.4. OPENED.)
- **Usability**: "extent to which a system, product or service can be used by specified users to achieve specified goals with effectiveness, efficiency and satisfaction in a specified context of use". (9241-210, 3.13, citing 9241-11:2018, 3.1.1. OPENED, quoted through 9241-210.)
  - The components, from the same clause:
    - effectiveness is "accuracy and completeness with which users achieve specified goals" (3.3)
    - efficiency is "resources used in relation to the results achieved" (3.4)
    - satisfaction is the "extent to which the user's physical, cognitive and emotional responses ... meet the user's needs and expectations" (3.10)
  - The 9241-11 contents list (OPENED, DIN contents PDF) confirms clauses 6.2 Effectiveness, 6.3 Efficiency and 6.4 Satisfaction. It also lists, under "6.6 Other outcomes of use": Accessibility, User experience, and Avoidance of harm from use.
- **User experience**:
  - 9241-210, 3.15 reads "user's perceptions and responses that result from the use and/or anticipated use of a system, product or service".
  - 9241-110, 3.9 cites the same source (9241-11, 3.2.3) but reads "**combination of** user's perceptions and responses…".
  - So the two previews do not match. My text extraction of the 210 page was slightly out of order, so verify the wording against a copy.
  - 9241-110 adds Note 3: the term can refer to "user experience design, user experience method… user experience research". It also adds Note 4: "Human-centred design can only manage those aspects of user experience that result from designed aspects of the interactive system." (OPENED.)
- **Context of use** (two standards define it differently):
  - ISO 9241: "combination of users, goals and tasks, resources, and environment" (9241-210, 3.2, citing 9241-11, 3.1.15. OPENED).
  - ISO/IEC/IEEE 29148:2018, 3.1.8: "users, tasks, equipment (hardware, software and materials), and the physical and social environments in which a product is used", citing ISO/IEC 25000. (OPENED.)
- **Accessibility**: "extent to which products, systems, services, environments and facilities can be used by people from a population with the widest range of user needs, characteristics and capabilities to achieve identified goals in identified contexts of use". (9241-210, 3.1, citing 9241-112:2017. OPENED.)
- **Requirement**: "statement which translates or expresses a need and its associated constraints and conditions". (29148:2018, 3.1.19. OPENED, iteh preview.)
- **Stakeholder requirement**: neither the 29148 preview nor ISPMA defines the bare term as ISO uses it.
  - 29148 defines only the *stakeholder requirements specification*: "structured collection of the requirements [characteristics, context, concepts, constraints and priorities] of the stakeholder and the relationship to the external environment" (3.1.29).
  - It also defines *requirements engineering* as an "interdisciplinary function that mediates between the domains of the acquirer and supplier" (3.1.21).
  - ISPMA uses the term differently: "Stakeholder requirements express individual stakeholder's needs", in contrast to "product requirements", which "address no individual customer, but rather one or many markets". (ISPMA SPM Foundation Syllabus V.2.1, p. 25. OPENED.)
- **Software requirement** (SWEBOK v4.0, 1.1): "a condition or capability needed by a user to solve a problem or achieve an objective", plus two further clauses. (OPENED.)
- **Software product management**: "The management of a software product or the software components of a software-intensive product over its life cycle with the objective of generating the biggest possible value to the business." (ISPMA SPM Glossary 2022. OPENED.)
- **Product vision**:
  - ISPMA Glossary: "Conceptual description of what the future product will be at the end of the strategic timeframe, i.e. high-level descriptions of a product concept and a corresponding business model." (OPENED.)
- **Product, Product Goal, Product Owner** (Scrum Guide 2020, OPENED):
  - "The Product Goal describes a future state of the product which can serve as a target for the Scrum Team to plan against."
  - "A product is a vehicle to deliver value."
  - "The Product Owner is accountable for maximizing the value of the product resulting from the work of the Scrum Team."
- **Business analysis**: "The practice of enabling change in the context of an enterprise by defining needs..." This is IIBA's own BABOK page quoting the Guide; I did not open the Guide itself, so treat it as SECONDARY.

## B. How each source divides its field

- **ISO 9241-210, 5.1 (principles, OPENED)**:
  - "a) the design is based upon an explicit understanding of users, tasks and environments"
  - "b) users are involved throughout design and development"
  - "c) the design is driven and refined by user-centred evaluation"
  - "d) the process is iterative"
  - "e) the design addresses the whole user experience"
  - "f) the design team includes multidisciplinary skills and perspectives"
- **ISO 9241-210, clause 7 (activities; contents page OPENED, body not)**:
  - 7.1 General
  - 7.2 Understanding and specifying the context of use
  - 7.3 Specifying the user requirements
  - 7.4 Producing design solutions
  - 7.5 Evaluating the design
- **ISO 9241-110:2020, 4.1 (OPENED)**. It says "Seven principles", and "The order… does not imply any priority":
  1. Suitability for the user's tasks
  2. Self-descriptiveness
  3. Conformity with user expectations
  4. Learnability
  5. Controllability
  6. Use error robustness
  7. User engagement

  Short definitions from the same clause:
  - Conformity with user expectations: "The interactive system's behaviour is predictable based on the context of use and commonly accepted conventions in this context."
  - User engagement: "presents functions and information in an inviting and motivating manner supporting continued interaction with the system."
- **ISO 9241-220:2019 processes (contents only, OPENED, DIN PDF)**:
  - HCP.1 Ensure enterprise focus on human-centred quality
  - HCP.2 Enable human-centred design across projects and systems
  - HCP.3 Execute human-centred design within a project, with sub-processes:
    - 3.1 Plan and manage
    - 3.2 Identify the context of use
    - 3.3 Establish the user requirements
    - 3.4 Design solutions that meet user requirements
    - 3.5 User-centred evaluation
  - HCP.4 Introduction, operation and end of life of a system
- **WCAG 2.2 principles (OPENED)**:
  - Perceivable: "Information and user interface components must be presentable to users in ways they can perceive."
  - Operable: "User interface components and navigation must be operable."
  - Understandable: "Information and the operation of the user interface must be understandable."
  - Robust: "Content must be robust enough that it can be interpreted by a wide variety of user agents, including assistive technologies."
- **Design Council Double Diamond (OPENED)**:
  - Discover: "helps people understand, rather than simply assume, what the problem is"
  - Define: "The insight gathered from the discovery phase can help you to define the challenge in a different way"
  - Develop: "encourages people to give different answers to the clearly defined problem"
  - Deliver: "involves testing out different solutions at small-scale"
  - It also lists four design principles: "Put people first", "Communicate visually and inclusively", "Collaborate and co-create", "Iterate, iterate, iterate".
- **ISPMA SPM Framework V.2.0 (syllabus text, p. 7–8, OPENED; the figure itself was an image)**:
  - Columns are "based on the functional areas": Strategic Management, Product Strategy, Product Planning, Development, Marketing, Sales and Distribution, Service and Support.
  - An overlay marks activities as "Core SPM", "Participation" and "Orchestration".
  - Product Strategy items: Positioning and Product Definition; Delivery model and Service Strategy; Sourcing; Pricing; Financial Management; Ecosystem Management; Legal and IPR Management; Performance and Risk Management.
  - Product Planning sections: Customer Insight, Product Requirements Engineering, Release Planning, Roadmapping, Product Life Cycle Management.
- **29148:2018 processes (contents, OPENED)**:
  - 6.2 Business or mission analysis process
  - 6.3 Stakeholder needs and requirements definition process
  - 6.4 System [System/Software] Requirements definition process
  - 6.5 Requirements engineering activities in other technical processes
  - 6.6 Requirements management
- **SWEBOK v4 Software Requirements KA (OPENED)**: Fundamentals; Elicitation; Analysis; Specification; Validation; Management Activities; Practical Considerations; Tools.
- **BABOK v3 knowledge areas (SECONDARY, IIBA Business Analysis Standard page)**: Business Analysis Planning and Monitoring; Elicitation and Collaboration; Requirements Life Cycle Management; Strategy Analysis; Requirements Analysis and Design Definition; Solution Evaluation.

## C. The border between product and design

Each source claims "who the users are and what they need" for itself:

- **Human-centred design claims it.** 9241-210, 5.2: "all relevant user and stakeholder groups should be identified". The context of use is "a major source of information for establishing requirements (see 7.3)". 9241-220 contains "Identify the intended user population and differentiate groups of users (HCP.3.2.1)" and "Negotiate and prioritize the user requirements in the context of a project (HCP.3.3.3)".
- **But it presents itself as complementary, not as the owner.** 9241-210, 5.1: it "does not assume any particular design process" and applies "Whatever the design process and allocation of responsibilities and roles adopted". Its scope says it "does not address all aspects of project management". Clause 4 says HCD contributes "by improving the identification and definition of functional requirements".
- **Requirements engineering claims it.** 29148 defines elicitation as identifying "customer and end user needs" (3.1.20) and has a whole "Stakeholder needs and requirements definition process" (6.3). Its stakeholder requirements specification outline includes "9.4.15 User requirements", and its system requirements specification includes "Usability requirements" (9.5.6). SWEBOK lists "users" among the stakeholders requirements are elicited from (2.1).
- **Product management claims it, and places UX design under its own direction.**
  - ISPMA's product definition must define "Intended use and users" and "User experience (UX) design scope" (p. 12).
  - "Product RE is part of the software product manager's responsibilities" (p. 25).
  - UX design itself sits under the Development column (p. 34), and the syllabus says: "The UX design scope and expectation for a product is described in the Product Strategy under Product Definition." It names "standards such as ISO 9241".
  - "Detailed Requirements Engineering is part of Development responsibility."
- **SWEBOK files user-centred design under Software Design (KA 3, 5.5).** It describes it as "involves gathering user requirements… prototypes… evaluating the design solution against original requirements".
- **Scrum's Product Owner owns the Product Goal and the backlog.** The guide does not mention users' needs research.

**Plain overlap:** the activity "specify user requirements" appears in 9241-210 (7.3), 9241-220 (HCP.3.3), 29148 (6.3 / 9.4.15), SWEBOK (Elicitation) and ISPMA (Product RE). No source assigns it to exactly one of these, and none refers to the others as the owner.

## D. Design across kinds of interface

- **9241-210 (OPENED).** Its scope covers "computer-based interactive systems" with "both hardware and software components". Examples include "process control systems, automated banking systems, Web sites… vending machines, mobile phones and digital television". The interactive system definition includes "services and/or people".
- **9241-110 (OPENED).** Its principles are "formulated in general terms (i.e. independent of situations of use, application, environment or technology)" and are "applicable to all types of interactive systems". It excludes "marketing, aesthetics and corporate identity".
- **WCAG2ICT (W3C Group Note, 11 Dec 2025, OPENED).**
  - It is "informative guidance", and "not a standard".
  - "Principle 1 applies directly as written", and the same is said for Principles 2 and 3.
  - For Principle 4, "user agents, including assistive technologies" becomes "assistive technologies and accessibility features of software".
  - It "does not comment on hardware aspects of products", and is "not sufficient by itself" for non-web documents and software.
  - WCAG 2.2 itself addresses "web content on any kind of device".

## E. Lifecycle evidence (as each source states it)

- **9241-210:** four design activities after 7.1 General (7.2 to 7.5). It says these are iterative and "applicable… at any stage", so it does not present them as a fixed sequence.
- **9241-220 HCP.3:** five sub-processes, starting with "Plan and manage". It also has an organizational lifecycle in HCP.4: introducing the system, operation, upgrades, end of life.
- **Double Diamond:** four phases. The page says findings "can send them back to the beginning of their diamond work".
- **ISPMA product life cycle (Table 1, p. 28):** six phases: Conception and creation; Market Introduction; Growth; Maturity; Decline; Withdrawal.
- **ISPMA Framework:** columns ordered "from strategic and long-term to operational and short-term". It states that "Product Strategy" requires an "iterative approach" and that roadmapping and release planning are "neither top-down nor bottom-up".
- **29148:** three process steps: Business or mission analysis, then Stakeholder needs and requirements definition, then System/Software requirements definition. Management and other technical activities sit alongside these.
- **SWEBOK:** requirements are "not necessarily a discrete front-end activity"; when the work happens is set by the project's life cycle.

## F. Evidence against the hypothesis

- **ISPMA does treat product as the strategy level, but UX design is not a peer discipline there.** It sits inside Development, with its scope set by product management. ISPMA also splits architecture between the product manager (offering and business architecture) and the technical architect (Table 2, p. 33). That cuts across the Product/Architecture line in the hypothesis.
- **ISO 9241 does not place HCD under a product level.** It addresses itself to "those managing design processes" and claims requirements activities.
- **29148 puts a "Business or mission analysis" process ahead of stakeholder needs.** That is a strategy-like step owned by requirements engineering. BABOK's "Strategy Analysis" similarly gives strategy to business analysis.
- **SWEBOK files user-centred design inside Software Design**, which is engineering in its terms. It points to BABOK as "broader than just requirements".
- **Candidate missing fields.** ISO's UX Note 3 names "user experience research" as a field. ISPMA lists "graphic design, information architecture, Human-Computer-Interface (HCI) design, interaction design and usability engineering" as disciplines UX design covers or interacts with. 9241-220 has an organizational level (HCP.1–2) and an operation level (HCP.4) beyond the project level.
- **I found no ISO or professional-body definition of "interaction design", "information architecture" or "service design" as a field.** The searches I made were limited.

## G. Sources

| Source | URL | Opened | Not opened |
|---|---|---|---|
| ISO 9241-210:2019 preview (iTeh) | cdn.standards.iteh.ai/samples/77520/8cac787a9e1549e1a7ffa0171dfa33e0/ISO-9241-210-2019.pdf | Pages 1–13: contents, introduction, scope, clause 3, clause 4, 5.1 to 5.6 (partial) | The body of clause 7; ISO OBP and ANSI returned 403 |
| ISO 9241-110:2020 preview (iTeh) | cdn.standards.iteh.ai/samples/75258/83c8cf072187487686645aad04eff40e/ISO-9241-110-2020.pdf | Contents, scope, clause 3, 4.1, Table 1 | Clause 5 body |
| ISO 9241-11:2018 contents (DIN) | din.de/…/wdc-beuth:din21:289050599/toc-2849406/download | Contents list | All text; ISO page 403 |
| ISO 9241-220:2019 contents (DIN) | din.de/…/wdc-beuth:din21:306244573/toc-3055376/download | Contents list | All text |
| ISO/IEC/IEEE 29148:2018 preview (iTeh) | cdn.standards.iteh.ai/samples/72089/62bb2ea1ef8b4f33a80d984f826267c1/ISO-IEC-IEEE-29148-2018.pdf | Contents, scope, 3.1.1–3.1.34 | Clause 5 onward, including the 6.3 text |
| WCAG 2.2 | w3.org/TR/WCAG22/ | Principles | — |
| WCAG2ICT | w3.org/TR/wcag2ict-22/ | Status, principle guidance, exclusions | — |
| Design Council | designcouncil.org.uk/our-resources/framework-for-innovation/ and …/the-double-diamond/ | Phase texts, principles | Systemic Design Framework |
| ISPMA Foundation Syllabus V.2.1 | ispma.org/wp-content/uploads/2022/11/ISPMA-SPM-Foundation-Syllabus-V.2.1_Student.pdf | All text pages | Figure 1 image; ispma.org/framework returned 404 |
| ISPMA Glossary | ispma.org/wp-content/uploads/2022/11/ISPMA_Glossary.pdf | Selected entries | — |
| SWEBOK v4.0 | mycourses.aalto.fi/pluginfile.php/2367766/mod_resource/content/3/swebok-v4.pdf | Requirements KA intro, 1.1, 1.3, 2.1; Design 5.5 | This is a university-hosted copy, not computer.org (which returned 403); v4.0a not checked |
| Scrum Guide 2020 | scrumguides.org/scrum-guide.html | Product Owner, Product Goal, Product | — |
| BABOK (IIBA pages) | iiba.org/career-resources/…/babok/ and iiba.org/knowledgehub/the-business-analysis-standard/5-applying-business-analysis-tasks/5-3-business-analysis-knowledge-areas/ | Knowledge area names and the definition opening, as IIBA pages report them (SECONDARY) | The BABOK Guide itself (login required) |

I wrote nothing lasting to disk. I made temporary text extracts of two PDFs (ISPMA and SWEBOK) in the session scratchpad and deleted them. The tool harness keeps its own copies of the downloaded PDFs in its session folder.
