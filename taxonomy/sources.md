# Sources behind the taxonomy

The evidence for each discipline and phase in [`TAXONOMY.md`](../TAXONOMY.md), with the quotations, and the list of what was and was not read. TAXONOMY.md keeps the marks and names the sources; this page holds the detail. The three evidence reports it draws on are in [`evidence/`](evidence/).

Evidence marks: **OPENED** means the text was read; **SEVOCAB** means a verbatim definition was read in the IEEE/ISO vocabulary database, not the standard itself; **SECONDARY** means another page reported it; **preview** means only the front matter (contents, scope, definitions) of a paywalled standard was readable.

## Evidence for each discipline

**DIS-01 Product.** ISPMA's product definition states "Intended use and users" and "User experience (UX) design scope"; "Product RE is part of the software product manager's responsibilities" (OPENED). Scrum: the Product Owner "is accountable for maximizing the value of the product" (OPENED). SWEBOK puts business analysis and project management outside software engineering (OPENED).

**DIS-02 Design.** ISO 9241-210 defines human-centred design as an "approach to systems design and development that aims to make interactive systems more usable" and covers systems from "Web sites" to "vending machines, mobile phones and digital television" (preview, OPENED). SFIA has a User centred design subcategory (OPENED); ACM CCS has Human-centered computing at top level (SECONDARY). Against: SWEBOK has no UX knowledge area and files user-centred design under Software Design (OPENED).

**DIS-03 Architecture.** 42010:2022 defines architecture as "fundamental concepts or properties of an entity in its environment and governing principles for the realization and evolution of this entity" (SEVOCAB). 12207:2026 has "System architecture definition" as a process separate from "Design definition" (preview). SWEBOK v4 made Architecture its own knowledge area (OPENED). Against: SWEBOK also says architecture "is also considered part of Software Design" (OPENED).

**DIS-04 Engineering.** 24765 defines construction as "activity in software development consisting of detailed design, coding, unit testing, and debugging" (SEVOCAB). SWEBOK has Construction, Testing, Maintenance and Configuration Management knowledge areas; SFIA groups programming, software design and testing in Systems development (OPENED).

**DIS-05 Writing.** 26514:2022 defines information for users as giving "concepts, procedures and reference material for the safe, effective, and efficient use of a supported product", "provided separately or embedded in the product or both" (preview, OPENED). The 2651x family and 82079-1 each define a process; SFIA has Content management; e-CF has B.5 Documentation Production (OPENED). Against: SWEBOK has no documentation knowledge area; ACM files it as a fourth-level leaf (SECONDARY).

**DIS-06 Operations.** SWEBOK v4 added an Operations knowledge area; SFIA has Delivery and operation; e-CF has RUN (OPENED). 12207 has Transition, Operation and Disposal processes (preview).

## Evidence for the strategy level and the borders

**B1 Users and their needs.** *For Product:* ISPMA puts "Intended use and users" in the product definition (OPENED). *For Design:* 9241-210 claims context of use and user requirements (7.2, 7.3) and says "all relevant user and stakeholder groups should be identified"; but it applies "Whatever the design process and allocation of responsibilities and roles adopted", which leaves room for this split (preview, OPENED). Requirements engineering claims the same ground (29148 6.3; SWEBOK elicitation). No source gives "specify user requirements" to one owner.

**B2 Architecture / Engineering.** *Reason:* SWEBOK: "In architectural design, fundamentals of the system are decided, but other aspects, such as the internal details of major components are deferred" (OPENED). *Against:* SWEBOK calls architecture "part of Software Design" and says "Design and architecture are often blurred"; 24765 puts detailed design inside construction (SEVOCAB). SWEBOK's sorting algorithm that "could be architecturally significant" in one system is why the rule tests the reach of a decision, not its topic.

**B4 Words in and around the product.** 26514 claims interface text only partly ("although it does not cover all aspects of them") and names "user interface designers… working together to design the presentation of the information on the screen" (preview, OPENED). *Against:* 26514 has a clause on "Structure of error messages"; SFIA's content skill lists "user interface text"; 24495-1 names "UX (user experience) writers" (OPENED).

**Strategy level.** ISPMA: "The UX design scope and expectation for a product is described in the Product Strategy under Product Definition" (OPENED). Against: SFIA puts product management inside development; 12207 makes business or mission analysis the first technical process, not a level above; ISO 9241 places human-centred design under no product level.

## Sources of the phases

| Discipline | Phase | Source |
|---|---|---|
| Product | P1 Understand the market | ISPMA "Customer Insight" (OPENED); 12207 and 29148 "Business or mission analysis" (preview) |
| Product | P2 Define the product | ISPMA "Positioning and Product Definition", "Product Requirements Engineering" (OPENED) |
| Product | P3 Plan delivery | ISPMA "Roadmapping", "Release Planning" (OPENED) |
| Product | P4 Measure and steer | ISPMA "Performance and Risk Management", "Product Life Cycle Management" (OPENED) |
| Design | P1 to P4 | ISO 9241-210, clauses 7.2 to 7.5 (headings only, preview) |
| Architecture | P1 Conceptualise | 42020 cl. 8 (title only, preview); SWEBOK analysis, synthesis (OPENED) |
| Architecture | P2 Evaluate | 42020 cl. 9 (title only); SWEBOK evaluation (OPENED) |
| Architecture | P3 Elaborate | 42020 cl. 10 (title only); 42010 "expressing, documenting" (SEVOCAB) |
| Architecture | P4 Govern | 42020 cl. 6 to 7 (titles only); 42010 "certifying proper implementation of, maintaining and improving" (SEVOCAB) |
| Engineering | P1 Detailed design | 24765 construction (SEVOCAB); SWEBOK detailed design (OPENED) |
| Engineering | P2 Build | 24765 "coding"; SWEBOK construction (OPENED) |
| Engineering | P3 Verify | 24765 "unit testing, and debugging"; SWEBOK Testing (OPENED) |
| Engineering | P4 Maintain | 14764 "perform maintenance" (via SWEBOK, OPENED); 25010 maintainability (SEVOCAB) |
| Writing | P1 to P4 | 82079-1, clauses 6.2 to 6.5 (contents, preview) |
| Operations | P1 Plan operations | SWEBOK ch. 6 "Planning" (headings, OPENED) |
| Operations | P2 Deliver | SWEBOK ch. 6 "Delivery", 3.2 "Deployment/Release Engineering" |
| Operations | P3 Control | SWEBOK ch. 6 "Control" |
| Operations | P4 Retire | 12207 6.4.14 Disposal (preview) |

How each grouping was made:

- **Product.** No source states four phases of product work. ISPMA's six-phase life cycle (conception to withdrawal) describes the product's life in the market, not the work. The grouping is the taxonomy's.
- **Design.** The source states these four, as iterative and "applicable… at any stage". 9241-220 HCP.3 has the same four plus "Plan and manage" (contents only). The Double Diamond also has four (OPENED), but its first diamond frames the problem, which the taxonomy gives to Product.
- **Architecture.** 42020 has six processes; SWEBOK has three activities. The grouping is the taxonomy's: Governance and Management merge into P4; Enablement (cl. 11, building an organisation's capacity for architecture) is left out. Meanings are inferred from titles; the process purposes were not opened.
- **Engineering.** 24765 lists four activities (detailed design, coding, unit testing, debugging) but no maintenance; SWEBOK's construction has no stage sequence. The grouping is the taxonomy's: testing and debugging merge, and maintenance is added to cover "kept healthy". SWEBOK warns that "much design work is performed during construction".
- **Writing.** The source states these four. 26515 names a different four ("analysis, design, development, and review", OPENED). 26514 says its clause order "does not imply" a development order.
- **Operations.** SWEBOK states three groupings; the fourth comes from 12207. The grouping is the taxonomy's.

## What was read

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
