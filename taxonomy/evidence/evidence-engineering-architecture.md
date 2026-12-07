# Evidence report: software engineering and software architecture, their border with each other, and their borders with requirements and design

**Note on disk use.** The PDFs would not convert to text through the web tools, so I downloaded them to the session's temporary folder and extracted the text there with a small library (pypdf). I deleted all of it afterwards. The fetch tool also saved its own copy of the SWEBOK PDF in its tool-results folder. Nothing was written to the project.

**Status labels.** OPENED means I read the text myself. SEVOCAB means I read the entry in the public IEEE/ISO vocabulary database, which republishes standards' definitions under SC 7 permission (sources N2882/N2930). That is verbatim standard wording, but I did not read the standard itself.

## A. Terms and definitions

- **software engineering**
  - "application of a systematic, disciplined, quantifiable approach to the development, operation, and maintenance of software; that is, the application of engineering to software." From ISO/IEC/IEEE 12207:2026, 3.1.52, and ISO/IEC TR 19759. SEVOCAB. SWEBOK v4 quotes the same wording (Introduction, p. xxxvii). OPENED.
  - A second sense: "systematic application of scientific and technological knowledge, methods, and experience to the design, implementation, testing, and documentation of software." From ISO/IEC 2382:2015. SEVOCAB.
- **architecture**
  - 2022 wording: "fundamental concepts or properties of an entity in its environment and governing principles for the realization and evolution of this entity and its related life cycle processes." From 42010:2022, 3.2; 42020:2019, 3.3; 12207:2026, 3.1.6. SEVOCAB.
  - Earlier wording: "fundamental concepts or properties of a system in its environment embodied in its elements, relationships, and in the principles of its design and evolution." From 42010:2011, 3.2. SWEBOK quotes this older edition (2-2, ref [23]). OPENED.
  - "Software architecture" has no exact entry in SEVOCAB. SWEBOK quotes Bass et al.: "the set of structures needed to reason about the system" (2-2). OPENED.
- **architecture description**: "work product used to express an architecture." From 42010:2022, 3.3. SEVOCAB.
- **architecting**: "conceiving, defining, expressing, documenting, communicating, certifying proper implementation of, maintaining and improving an architecture throughout the life cycle…" From 42010:2022, 3.1 (SEVOCAB) and 42020:2019, 3.2 (OPENED in the public preview).
- **concern**: "matter of relevance or importance to a stakeholder" (42010:2022, 3.10). 12207:2026 (3.1.16) and 42020 (3.8) say "matter of interest or importance to a stakeholder". SEVOCAB.
- **design**
  - "specification of system elements and their relationships, that is sufficiently complete to support a compliant implementation of the architecture." From 12207:2026, 3.1.20, and 15288:2023, 3.13. SEVOCAB.
  - Its note: "Design provides the detailed implementation-level physical structure, behavior…"
- **software design**: "use of scientific principles, technical information, and imagination in the definition of a software system to perform pre-specified functions with maximum economy and efficiency." From 24765:2017. SEVOCAB.
  - SWEBOK's life-cycle sense: "the application of software engineering discipline in which software requirements are analyzed to define the software's external characteristics and internal structure as the basis for the software's construction" (3-1). OPENED.
- **architectural design**: "definition of a collection of hardware and software components and their interfaces to establish the framework for the development of a computer system." From 24765:2017. SEVOCAB.
- **high-level design**: "defining the more significant concepts, characteristics, and functions that guide detailed design and implementation". See Also: architecture. From 24765:2017. SEVOCAB.
- **detailed design**: "refinement and expansion of the preliminary design of a system or component to the extent that the design is sufficiently complete to be implemented." From 24765:2017. SEVOCAB.
- **construction**
  - "activity in software development consisting of detailed design, coding, unit testing, and debugging" (24765:2017).
  - "process of writing, assembling, or generating assets" (24765j:2021). SEVOCAB.
  - SWEBOK: "the detailed creation and maintenance of software through coding, verification, unit testing, integration testing and debugging" (4-1). OPENED.
- **implementation**: "process of translating a design into hardware components, software components, or both" (90003:2018). 24765:2017 gives "construction" as a synonym. SEVOCAB.
- **requirement**: "statement that translates or expresses a need and its associated constraints and conditions." From 12207:2026, 4.1.31, and 15288:2023, 3.36. SEVOCAB.
  - SWEBOK adds "a property that must be exhibited to solve a real-world problem" (1-3). OPENED.
- **maintenance**
  - "software maintenance": "totality of activities required to provide support to a software system" (14764:2021, 3.1.12). SEVOCAB.
  - "maintainability": "capability of a product to be modified by the intended maintainers with effectiveness and efficiency" (25010:2023, 3.7). SEVOCAB.
- **Code quality.** None of the sources defines "code quality" as a term. SWEBOK has a "Construction Quality" topic (4.3.6): "Numerous techniques exist to ensure the quality of code as it is constructed." OPENED.

## B. How each source divides the field

**SWEBOK v4.0, Table I.1 (OPENED).** 18 knowledge areas, in order:

1. Software Requirements
2. Software Architecture
3. Software Design
4. Software Construction
5. Software Testing
6. Software Engineering Operations
7. Software Maintenance
8. Software Configuration Management
9. Software Engineering Management
10. Software Engineering Process
11. Software Engineering Models and Methods
12. Software Quality
13. Software Security
14. Software Engineering Professional Practice
15. Software Engineering Economics
16. Computing Foundations
17. Mathematical Foundations
18. Engineering Foundations

Chapters 1–15 are the software engineering knowledge areas; 16–18 are foundations. Architecture, Security and Operations are new in v4. Table I.2 lists 11 related disciplines that sit outside software engineering's scope: Business Analysis, Computer Engineering, Computer Science, Cybersecurity, Data Science, General Management, Information Systems and Technology, Mathematics, Project Management, Quality Management, Systems Engineering.

**ISO/IEC/IEEE 12207:2026, second edition, April 2026.** I opened the table of contents in the public preview.

- Process groups: Agreement; Organizational project-enabling; Technical management; Technical.
- Technical processes, 6.4.1–6.4.14 in order: Business or mission analysis; Stakeholder needs and requirements definition; **System requirements definition**; **System architecture definition**; Design definition; System analysis; Implementation; Integration; Verification; Transition; Validation; Operation; Maintenance; Disposal.
- The 2017 edition (also OPENED, table of contents only) names 6.4.3 "System/Software requirements definition" and 6.4.4 "Architecture Definition". The 2026 Foreword lists "system architecture definition" among the revised processes.

**ISO/IEC/IEEE 42020:2019 (OPENED, table of contents).** Six processes:

1. Architecture Governance (cl. 6)
2. Architecture Management (cl. 7)
3. Architecture Conceptualization (cl. 8)
4. Architecture Evaluation (cl. 9)
5. Architecture Elaboration (cl. 10)
6. Architecture Enablement (cl. 11)

Clause 5 groups them three ways: Governance and Management (5.3), Conceptualization, Evaluation and Elaboration (5.4), and Enablement (5.5).

## C. Borders as the sources draw them

**Architecture and design.**
- SWEBOK, 2-1: v4 "creates a software architecture knowledge area (KA), separate from the Software Design KA, because of the significant interest and growth of the discipline since the 1990s."
- SWEBOK, 2-9 (3.1.1): "Design and architecture are often blurred. It has been said that architecture is the set of decisions that one cannot trust to designers… design often focuses on an established set of requirements, whereas architecture often must shape the requirements through negotiation with stakeholders."
- SWEBOK, 2-9: "In architectural design, fundamentals of the system are decided, but other aspects, such as the internal details of major components are deferred."
- SWEBOK, 2-2: "Architecture is about what is fundamental… software architecture is outward-looking."
- SWEBOK, 3-5, on design stages: high-level design is "outward-facing", detailed design is "inward-facing", and "there are no strict boundaries between stages." Its example is a sorting algorithm that is usually left to programmers but "could be architecturally significant" for another system.
- 12207:2026 and 15288:2023: the definition of design ties it to "a compliant implementation of the architecture" (SEVOCAB).
- 42020, clause 5.6 is titled "Relationship of architecture to design". I could see the title only; the text is past the end of the preview.
- The 42010 website (iso-architecture.org, "Defining architecture") says: "architecture is outwardly focused on the system in its environment; whereas design is inwardly focused once the system boundaries are set." This is commentary on the 2011 edition, not the standard. OPENED.

**Where the sources disagree.**
- SWEBOK's Architecture KA says architecture "is also considered part of Software Design" (2-1), and its Design KA counts "architectural design" as the first of three design stages (3-1).
- 12207 and 15288 instead treat architecture definition and design definition as separate processes, with design downstream of architecture.

**Design and construction.**
- SWEBOK, 4-1: "Boundaries among design, construction and testing (if any) vary depending on the software life cycle processes used… much design work is performed during construction."
- SWEBOK, 4-5: "what is considered construction depends on the life cycle model used."
- 24765:2017 puts detailed design inside construction (definition above), while SWEBOK's Design KA has a separate detailed design stage. These overlap.

**Requirements and architecture.**
- SWEBOK, 2-8: "Some requirements will be architectural drivers… while other requirements are deferred to subsequent stages… such as design or construction."
- SWEBOK, 1-6, on derived requirements: an architect's pipes-and-filters choice "would be seen as a design decision from the point of view of external stakeholders, but as a requirement for the sub-teams." In other words, which side of the border a decision falls on depends on whose perspective you take.
- SWEBOK, 1-1: "each software product requirement generally leads to many design decisions. Each design decision generally leads to many code-level decisions."

## D. The word "design" and user-facing design

- **SWEBOK** OPENED:
  - Software Design KA §5.5, "User-Centered Design", is listed as one design method among nine. It says user-centered design "is more than a design method; it is a multidisciplinary approach emphasizing a deep understanding of users and their needs as the basis for designing user experiences… gathering user requirements, creating a user flow… prototypes or mockups… evaluating the design solution" (3-11).
  - "User interfaces" is an item under Detailed Design (3-6).
  - §4.5 notes that "user interface design mixes the structural layout… with the behavioral logic of sequencing screens."
  - Elsewhere: Testing §2.2.12, "Usability and Human-Computer Interaction Testing"; Requirements elicitation includes "user interface prototyping" (1-7); Computing Foundations §8.1, "User Human Factors" (16-24); Professional Practice discusses UI/UX and dark patterns (14-1, 14-8).
  - "User experience" appears in Figure 2.2 as one of many architectural concerns.
  - There is no user-interface or user-experience knowledge area.
- **Standards vocabulary (SEVOCAB):**
  - "user experience": "user's perceptions and responses that result from the use or anticipated use of a product, system or service" (ISO TR 25060:2023, 3.1.15).
  - "human-centered design": an "approach to system design and development that aims to make interactive systems more usable…" (ISO/IEC 25063:2014, 3.6). Listed synonyms include user-centred design.
  - 12207:2026's bibliography cites ISO 9241-210 and 9241-220 (human-centred design). I could not see where the body of the standard uses them.
- **The collision.** 24765 defines "design" in 26514:2022 as a "stage of information development… determining what information for users is to be provided." So "design" is also used for user documentation, which bears on a Writing discipline.

## E. Lifecycle evidence (counts as each source gives them)

- **SWEBOK Architecture KA:**
  - 4 top-level topics: Fundamentals, Description, Process, Evaluation.
  - Architectural design has 3 activities, iterative and often concurrent: analysis, synthesis, evaluation (2-9).
  - The Weinreich and Buchgeher extension adds 4 more: architecture implementation, maintenance, management, knowledge management (2-10).
- **42020:** 6 processes, as listed in section B.
- **42010:2022 architecting:** a list of 7 verbs (conceiving, defining, expressing, documenting, communicating, certifying implementation, maintaining and improving).
- **SWEBOK design stages:** 3 (architectural, high-level, detailed). It also quotes Ross et al. on design thinking as 5 steps.
- **Construction:** SWEBOK has no stage sequence. It has 5 top-level topics: Fundamentals, Managing, Practical Considerations, Technologies, Tools. It says it is "mostly coding and debugging, but… also involves construction planning, detailed design, unit testing, integration testing."
- **Testing:** 5 sub-processes (SWEBOK 5.2): planning; design and implementation; environment set-up and maintenance; execution; incident reporting.
- **Operations:** 3 groupings (SWEBOK ch. 6): Planning, Delivery, Control.
- **Maintenance:** 4 processes, citing 14764 (7-11): prepare for maintenance; perform maintenance; perform logistics support; manage results.
- **Requirements:** elicitation, analysis, specification, validation, plus management.
- **Life cycle stages, SWEBOK Appendix B (B-7/B-8):**
  - 24748-1 has 6 stages: concept, development, production, utilization, support, retirement.
  - SWEBOK says "an alternate model for software life cycle stages is more useful": concept, development, operations and maintenance, and retirement. That is 4.

## F. Evidence against the hypothesis

- **Architecture as its own discipline.**
  - It is separated from design, but SWEBOK says this is because the field grew, and it still calls architecture "part of Software Design" (2-1).
  - SWEBOK: "In agile approaches, there is not usually an architecture design stage. The only architecture description might be the code itself" (2-8).
- **Disciplines the sources keep separate.** Testing, Operations, Maintenance, Configuration Management, Security and Quality are each their own SWEBOK knowledge area. They are not sub-parts of construction.
- **Data.** SWEBOK lists Data Science as a related discipline, not a knowledge area.
- **Product.** Business Analysis and Project Management are related disciplines outside software engineering's scope. SWEBOK sets project requirements aside ("This KA does not discuss software project requirements further", 1-3).
- **How the field is split.** No source splits it by "kind of decision".
  - SWEBOK defines a knowledge area as "an identified area of software engineering… described in terms of its generally accepted knowledge, such as its component processes, practices, inputs, outputs, tools and techniques" (p. xxxvii).
  - 12207 splits by process purpose and outcomes.
  - Decisions do appear as a theme: SWEBOK §2.4 is titled "Architecture as Significant Decisions", and §1.1 of the Requirements KA describes a chain from requirement decisions to design decisions to code decisions.

## G. Sources

- **SWEBOK Guide v4.0** (title page says v4.0). Official page: https://www.computer.org/education/bodies-of-knowledge/software-engineering/v4. I read the copy at https://mycourses.aalto.fi/pluginfile.php/2367766/mod_resource/content/3/swebok-v4.pdf. OPENED: Introduction, chapters 1–4 (selected sections), the introductions and tables of contents of chapters 5–7, 10.2.1, and Appendix B. A minor-revision update dated 25 September 2025 (v4.0a, reported by the search engine, SECONDARY) was not compared.
- **SEVOCAB**, https://pascal.computer.org/sev_display/index.action. OPENED, entries quoted above.
- **IEC/VDE public previews** at assets.vde-verlag.de/iec-normen/preview-pdf/:
  - 12207:2017 and 12207:2026: table of contents, Foreword, Introduction, Scope.
  - 42020:2019: table of contents, Introduction, Scope, 3.1–3.2.
  - 42010:2022: Foreword, Introduction, Scope.
  - 15288:2023: front matter.
- **ISO Online Browsing Platform and iso.org standard pages**: returned 403. NOT OPENED.
- **iso-architecture.org/42010** (defining-architecture.html, faq.html): OPENED. This is the standard's companion website, not the standard.
- **NOT OPENED**: the purpose statements of the architecture definition and design definition processes in 12207/15288, the text of 42020 clause 5.6, and the 42020 process purposes. A search engine reported that 15288:2008 had a single "Architectural Design" process that was split in 2015, citing an INCOSE presentation (SECONDARY). I could not open that presentation (403).
