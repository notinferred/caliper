I could open most of the primary sources, but only partly, and three gaps matter. ISO's Online Browsing Platform, dl.acm.org and computer.org all refused automated access (HTTP 403). So the ISO, IEC and IEEE text below comes from the publishers' free previews on iTeh (cover, contents, foreword, scope and early definitions, usually 11 to 15 pages). SWEBOK comes from the chapter and section headings of a university-hosted copy of v4.0, not the official v4.0a. ACM CCS comes from copies on GitHub. OPENED means I read the text. SECONDARY means I am relying on another page, which I name.

## A. Terms and definitions

- **Documentation** (two definitions that disagree):
  - ISO/IEC/IEEE 26514:2022, 3.1.21: "collection of documents related to a given subject [SOURCE: IEC/IEEE 82079-1:2019, 3.11]". OPENED in 26514; SECONDARY for 82079-1.
  - ISO/IEC/IEEE 26512:2018, 3.11: "information that explains how to use a product". Note 1 adds that "information for users" is "synonymous with the terms 'documentation' and 'software user documentation'". OPENED.
- **Information for users**, 26514:2022, 3.1.29: "information provided by the supplier that provides the target audience with concepts, procedures and reference material for the safe, effective, and efficient use of a supported product during its life cycle". Note 2: "It can be provided separately or embedded in the product or both." It is adapted from 82079-1:2019, 3.17, "information for use". OPENED.
- **Document**, 26514, 3.1.19: "uniquely identified unit of information for human use", from ISO/IEC/IEEE 15289:2019, 3.1.10. OPENED in 26514; I did not open 15289 itself.
- **Plain language**, ISO 24495-1:2023, 3.1: "communication in which wording, structure and design are so clear that intended readers can easily find what they need, understand what they find, and use that information". OPENED.
- **Technical communication**: I found no definition in any source I opened.
- **Release**, ISO/IEC/IEEE 12207:2017, 3.1.43: "particular version of a configuration item that is made available for a specific purpose", with the example "Test release." OPENED. The 2026 preview ends before this term.
- **Deployment**, SFIA 9 skill DEPL: "Transitioning software from development to live usage, managing risks and ensuring it works as intended." OPENED.
- **Release management**, SFIA 9 skill RELM: "Managing the release of new and updated services into production". OPENED. My fetch tool returned this quote in fragments, so check the exact wording before reusing it.
- I could not open the ITIL 4 or ISO/IEC 20000 definitions of release. The 20000-1:2018 preview shows only the heading "8.5.3 Release and deployment management".

## B. How each scheme divides the whole field

**SFIA 9: 6 categories and their subcategories (OPENED)**
- Strategy and architecture: Strategy and planning; Financial and value management; Security and privacy; Governance, risk and compliance; Advice and guidance.
- Change and transformation: Change implementation; Change analysis; Change planning.
- Development and implementation: Systems development; Data and analytics; User centred design; Content management; Computational science.
- Delivery and operation: Technology management; Service management; Security services; Data and records operations.
- People and skills: People management; Skills management.
- Relationships and engagement: Stakeholder management; Sales and bid management; Marketing.

Where the named skills sit:
- **Strategy and planning:** Solution architecture (ARCH); Enterprise and business architecture (STPL).
- **Systems development:** Product management (PROD); Systems design; Software design (SWDN); Programming/software development (PROG); Systems integration and build; Functional testing; Non-functional testing; and 12 more.
- **User centred design:** User research (URCH); Customer experience; Accessibility and inclusion; User experience analysis; User experience design (HCEV); User experience evaluation.
- **Content management:** Content design and authoring (INCA); Content publishing; Knowledge management; Graphic design.
- **Change analysis:** Requirements definition and management (REQM).
- **Technology management:** Release management (RELM); Deployment (DEPL).

**e-CF, EN 16234-1:2016: 5 areas, 40 competences (OPENED in the preview)**
- A. PLAN: A.1–A.9, including A.4 Product/Service Planning, A.5 Architecture Design, A.6 Application Design.
- B. BUILD: B.1 Application Development, B.2 Component Integration, B.3 Testing, B.4 Solution Deployment, B.5 Documentation Production, B.6 Systems Engineering.
- C. RUN: C.1–C.4.
- D. ENABLE: D.1–D.12, including D.10 Information and Knowledge Management, D.11 Needs Identification.
- E. MANAGE: E.1–E.9.
- A 2019 edition with 41 competences exists. SECONDARY: search snippet of DIN's contents listing.

**ISO/IEC/IEEE 12207:2026: 4 process groups (OPENED, contents page)**
- Agreement (Acquisition, Supply).
- Organizational project-enabling (6 processes, including Knowledge management).
- Technical management (8 processes, including Configuration management and Information management).
- Technical (14 processes): Business or mission analysis; Stakeholder needs and requirements definition; System requirements definition; System architecture definition; Design definition; System analysis; Implementation; Integration; Verification; Transition; Validation; Operation; Maintenance; Disposal.
- The 2017 edition names "System/Software requirements definition" and "Architecture definition" instead. There is no documentation process and no release process. This 2026 edition replaces the 2017 one.

**SWEBOK v4.0: 18 knowledge areas (OPENED, chapter and section headings only)**
- Requirements; Architecture; Design; Construction; Testing; Operations; Maintenance; Configuration Management; Engineering Management; Process; Models and Methods; Quality; Security; Professional Practice; Economics; Computing Foundations; Mathematical Foundations; Engineering Foundations.

**ACM CCS 2012: 13 top-level classes (SECONDARY, from GitHub copies of ACM's published file)**
- General and reference; Hardware; Computer systems organization; Networks; Software and its engineering; Theory of computation; Mathematics of computing; Information systems; Security and privacy; Human-centered computing; Computing methodologies; Applied computing; Social and professional topics.
- Software and its engineering: Software organization and properties; Software notations and tools; Software creation and management.
- Human-centered computing: Human computer interaction (HCI); Interaction design; Collaborative and social computing; Ubiquitous and mobile computing; Visualization; Accessibility.
- **Documentation** sits under Software and its engineering → Software creation and management → Software post-development issues → Documentation, alongside Software version control, Maintaining software and System administration.

## C. Comparison

| Hypothesis | SFIA 9 | e-CF | 12207:2026 | SWEBOK v4 | ACM CCS |
|---|---|---|---|---|---|
| Product | split: PROD (Systems development), REQM (Change analysis), Strategic planning (Strategy and planning) | split: A.4, A.1, A.3 (PLAN); D.11 (ENABLE) | split: Business or mission analysis; Stakeholder needs and requirements definition | Requirements (Ch 1); Economics (Ch 15); no product knowledge area | none found |
| Design | User centred design subcategory; Graphic design sits in Content management | none dedicated; A.6 Application Design by name only | none dedicated | inside Design 5.5 "User-Centered Design"; Computing Foundations 8.1 "User Human Factors" | Human-centered computing (top level) |
| Architecture | ARCH, STPL (Strategy and architecture); SWDN, Systems design (Development) | A.5 (PLAN) | System architecture definition | Architecture (Ch 2) | Software organization and properties (not checked deeper) |
| Engineering | Systems development | B.1, B.2, B.3, B.6 | Design definition, Implementation, Integration, Verification, Maintenance | Construction, Design, Testing, Maintenance, Configuration Management | Software creation and management; Software notations and tools |
| Writing | Content management (INCA, Content publishing, Knowledge management) | B.5 (BUILD); D.10 (ENABLE) | no technical process; nearest is Information management (I did not read its purpose) | none; Professional Practice "1.8. Documentation", "3.2. Writing"; Testing "5.1.4. Test Documentation" | 4th-level leaf under post-development issues |
| Release/moment | RELM, DEPL (Delivery and operation) | B.4 (BUILD) | Transition process | Operations "3.2. Deployment/Release Engineering"; Configuration Management "6. Software Release Management and Delivery" | none found; Software version control is a sibling of Documentation |

Classes with no home in the hypothesis:
- **SFIA:** Service management; Security services; Data and records operations; Data and analytics; Computational science; Security and privacy; Governance, risk and compliance; Financial and value management; all of Change and transformation, People and skills, and Relationships and engagement. Testing is a skill grouped with programming.
- **e-CF:** all of RUN, MANAGE and most of ENABLE (security, quality, purchasing, sales, personnel).
- **12207:** Agreement and Organizational project-enabling groups; most of Technical management (planning, risk, measurement, quality assurance); Verification, Validation, Operation, Disposal.
- **SWEBOK:** Testing; Operations; Maintenance; Configuration Management; Engineering Management; Process; Models and Methods; Quality; Security; Economics; the three Foundations.
- **ACM:** Security and privacy; Information systems; Networks; Hardware; and others.

## D. On what basis each scheme splits

- **SFIA** says its own groups are not a basis. Categories and subcategories "do not have definitions themselves, they are just a navigation aid", and "do not equate to jobs, roles, organisational teams or areas of personal responsibility". OPENED: sfia-online.org/en/about-sfia/sfia-professional-skills.
- **e-CF** splits by business process. The areas "were derived from the ICT main business processes PLAN – BUILD – RUN – ENABLE – MANAGE"; assigning a competence "is not an exact science"; the main function is "a navigation and entry point". Its competences are "presented from the organizational perspective". EN 16234-1:2016, 5.2 and Introduction. OPENED.
- **12207** splits by kind of process (agreement, enabling, management, technical), described as "a comprehensive set from which an organization can construct software life cycle models" (Introduction, OPENED). I could not read the clause that defines the process groups (5.6).
- **The 2651x family** splits by stakeholder viewpoint. 26514 says the other parts cover "the viewpoints of managers, acquirers and suppliers, reviewers and testers, participants in agile development work, and content managers" (Introduction, OPENED).
- **SWEBOK** (by subject) and **ACM CCS** (described as a "poly-hierarchical ontology", SECONDARY via an archived ACM page snippet): I could not open either one's statement of its basis.
- None of these schemes states that it splits by "kind of decision". e-CF's PLAN area ("conceiving, designing, deciding") comes closest in wording.

## E. Lifecycle evidence

- **26514:2022 contents (OPENED):** 5 Information management process (planning; managing) → 6.1 requirements, objectives, constraints → 6.2 audience and task analysis → 6.3 development (information gathering; developing) → 6.4 review → 6.5 prototypes and drafts → 6.6 content management → 6.7 translation → 6.8 final assembly and review → 6.9 packaging → 6.10 release → 6.11 updating and maintenance → 6.12 version and change control. The standard also says "The order of clauses in this document does not imply that the information for users should be developed in this order."
- **26515:2018, clause 5 (OPENED):** "The basic process phases as described in ISO/IEC 26514, such as analysis, design, development, and review, still apply", but "agile practices eliminate the distinct separation of phases".
- **82079-1:2019 contents (OPENED):** 6.2 Analysis and planning → 6.3 Design and development, including review, editing, and testing → 6.4 Production and distribution → 6.5 Sustainment, maintenance and improvement.
- **26511:2018 scope (OPENED):** strategy; assessing user needs; planning and managing; staffing; review and testing; translation; publishing and delivering; evaluating satisfaction and quality; measuring; maturity.
- **ISO 24495-1, clause 4 (OPENED):** four principles (relevant, findable, understandable, usable). It "does not describe a sequential process, because the four principles are interdependent".
- **Release:**
  - SFIA RELM: "the release lifecycle, including build, testing, deployment and post-implementation review".
  - 12207 orders its technical processes Integration → Verification → Transition → Validation → Operation.

## F. Where interface words belong

- **26514:2022 scope** says it "can be applied" to "information for users incorporated into the user interface itself, although it does not cover all aspects of them". It names "user interface designers and ergonomics experts working together to design the presentation of the information on the screen" among its users.
- **26514:2022, other clauses:**
  - 3.1.22 embedded information for users: example "Pop-up help and help text on a screen".
  - 3.1.46: "software" "does not include onscreen information for users".
  - Contents include 8.10 "Structure of error messages" and 9.3.3 "Relationship of information displays to the application's displays".
- **26512:2018** scope makes the same partial claim for "information for users incorporated into the user interface". OPENED.
- **SFIA INCA** guidance lists "user interface text" and "chatbot scripts" as content types. INCA sits in Content management, not User centred design.
- **ISO 24495-1:2023:** its examples of a "document" (3.3) include "error message", and its examples of an "author" (3.4) include "UX (user experience) writers".
- **ISO 9241-110:2020, 3.4:** an interactive system includes "user documentation, online and human help". I opened only the preview of 9241-112:2025 (presentation of information), which showed contents only; its scope is not visible.
- **Border with engineering:** 26514 covers APIs (8.15). The note to 3.1.6 says API information is "reference information… and developer guide". 26513 evaluates "end-user content only, and not… the software it supports". I found no source that places code comments.

## G. Evidence against the hypothesis

- Fields that every scheme treats as first-class and the hypothesis lacks:
  - testing, verification and validation;
  - operations and service management;
  - security;
  - quality;
  - project or portfolio management;
  - people and skills;
  - data;
  - agreement (acquisition and supply).
- Product and strategy are not placed above the others:
  - SFIA puts Product management inside Development and implementation, with Strategy and architecture a peer category.
  - e-CF's PLAN area mixes strategy (A.1) with architecture and design (A.5, A.6).
  - In 12207, Business or mission analysis is the first technical process, not a separate level.
- Architecture and design are merged or relocated:
  - SFIA puts solution architecture under Strategy and architecture but software design under Development.
  - e-CF puts architecture and application design in PLAN, not BUILD.
- Writing is folded into other fields:
  - e-CF B.5 is inside BUILD.
  - SWEBOK has no writing or documentation knowledge area.
  - ACM files documentation under post-development issues.
  - SFIA's Software Engineering view omits INCA. That is an alternative grouping on the SFIA site, not the main framework.
- Writing as its own field is supported by the 2651x family and 82079-1, each with its own process, and by SFIA's Content management subcategory.
- Release:
  - SFIA files RELM and DEPL under operations.
  - e-CF files B.4 under BUILD.
  - 12207 makes Transition a technical process.
  - None treats release as a cross-cutting level.

## H. Sources

**OPENED**
- SFIA 9, sfia-online.org:
  - category and subcategory pages: /en/sfia-9/sfia-views/full-framework-view/…;
  - A–Z list /en/sfia-9/skills;
  - skill pages /en/shortcode/9/INCA, /RELM, /DEPL, /PROD;
  - the Software Engineering view /en/sfia-9/sfia-views/sfia-9-multi-view/sfia-swebok-en-summary-chart;
  - /en/about-sfia/sfia-professional-skills.
  - I did not check whether a later SFIA version exists.
- EN 16234-1:2016 preview, pages 1–15: cdn.standards.iteh.ai/samples/41798/36f53fc8dd33419f90dea276469dff0d/SIST-EN-16234-1-2016.pdf. Competence descriptions are not in the preview.
- iTeh previews, all at cdn.standards.iteh.ai/samples/…:
  - 26514:2022 (contents, introduction, scope, 3.1.1–3.1.49): /77451/e161501288fd44f88c6fdd0f6e46b017/ISO-IEC-IEEE-26514-2022.pdf
  - 26511:2018 (contents, scope): /70879/04bb78cdf082449a83535830bc899255/ISO-IEC-IEEE-26511-2018.pdf
  - 26512:2018 (scope, terms to 3.13): /72088/2fabc4293b0f46628716805f70fabbe9/ISO-IEC-IEEE-26512-2018.pdf. A 2026 edition is listed on iTeh; I did not open it.
  - 26513:2017 (contents, scope): /67417/403cc2e7a8744c76bf40ed12f118e624/ISO-IEC-IEEE-26513-2017.pdf
  - 26515:2018 (scope, terms, clauses 5–6.2): /70880/1d67e3a097bf410a9a4ce292aa8b0c8b/ISO-IEC-IEEE-26515-2018.pdf
  - 82079-1:2019 (contents, scope; its definitions are not in the preview): /71620/e0a8e0ada9594bba841030864ed5de30/IEC-IEEE-82079-1-2019.pdf
  - 24495-1:2023 (scope, terms, principles, start of guidelines): /78907/d194fac21d6a45f38bfcfec9657f7498/ISO-24495-1-2023.pdf
  - 12207:2026 (contents, introduction, scope): /iso/iso-iec-ieee-12207-2026/422278b89dc34c5582cfcb36e5dabac1/iso-iec-ieee-12207-2026.pdf
  - 12207:2017 (contents, terms): /63712/0bc6d9107eeb46d88dbc7b628b12cf4b/ISO-IEC-IEEE-12207-2017.pdf
  - 9241-110:2020 (scope, terms): /75258/83c8cf072187487686645aad04eff40e/ISO-9241-110-2020.pdf
  - 9241-112:2025 (contents only): /iso/iso-9241-112-2025/68591a764aad403ca16aefb74ea62b0c/iso-9241-112-2025.pdf
  - 20000-1:2018 (contents only): /70636/8a24bdb065a44c6285221f7ea8c88dda/ISO-IEC-20000-1-2018.pdf
- SWEBOK v4.0, chapter and section headings only, from a copy on a university course site: mycourses.aalto.fi/pluginfile.php/2367766/mod_resource/content/3/swebok-v4.pdf.

**SECONDARY**
- ACM CCS top two levels: github.com/EdeysonUFBA/IC, file src/acm_ccs2012_s.xml.
- ACM CCS deeper levels: github.com/RajeshThallam/job-fiction, file analyze/KeywordExtraction/ACMTaxonomyFlat.txt.
- The 2019 e-CF contents: DIN search snippet.

**NOT OPENED**
- ISO OBP (iso.org/obp), dl.acm.org/ccs, computer.org SWEBOK pages, and iso.org/standard/77451 (all 403).
- ITIL 4.
- ISO/IEC/IEEE 15289.
- The release definition in ISO/IEC 20000-10.
- The SWEBOK body text and the official v4.0a.

During the work I used temporary files and have deleted them. The fetch tool also saved the preview PDFs in its own session folder; they are not kept here.
