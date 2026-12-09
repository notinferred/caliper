# The Product framework (working title; name open, D92)

**Status: version 1.0, 8 December 2026. Ratified by the owner (DECISIONS.md, D92), following the recommendation on every question in section 9; the framework's name is left open.**

A principle is applied to the case in front of you, and its reason decides how. Measurements, figures and checklists may be evidence for a judgement; they are never the judgement.

**How it was derived** (D88). From the nature of a product decision and from primary sources, read for this draft: the ISPMA Software Product Management Foundation syllabus and its glossary, and the free preview of ISO/IEC/IEEE 29148. Three peer-reviewed empirical studies were then read, at the owner's request, to test the draft before ratification (question 10); where they bear on it, the change is in the text and marked with the study's name. The product brief template was read only to know what Design relies on today (section 6). The first design's `product-context` skill (tag `v0.1-web-audit`) was not opened.

**Evidence marks**, as in `design/TAXONOMY.md`. **OPENED**: the text was read. **preview**: only the front matter of a paywalled standard was readable (contents, introduction, scope, definitions). **heading only**: a clause is known only by its title in a contents list. **SECONDARY**: another page reported it. **Library's reasoning**: no source read states it.

Sources, as cited below:

- **ISPMA syllabus**: International Software Product Management Association, *Syllabus "SPM – The Foundation"*, version 2.1, student edition, 2022. The text of pages 1 to 38 was read (OPENED); its framework figure is an image and was not readable, and pages 39 to 45 (the rest of section 5.4 and the bibliography) were not read.
- **ISPMA glossary**: ISPMA, *Glossary*, 2022. Selected entries (OPENED).
- **29148**: ISO/IEC/IEEE 29148:2018, *Requirements engineering*. Contents, introduction and clause 3 (terms) read (preview); everything from clause 4 on, including 5.2.5 "Characteristics of individual requirements", 5.2.6 "Characteristics of a set of requirements", 6.2 "Business or mission analysis process" and 9.3 "Business requirements specification (BRS) content", is known by heading only.
- **Ros et al.**: R. Ros, E. Bjarnason and P. Runeson, "A Theory of Factors Affecting Continuous Experimentation (FACE)", arXiv:2210.05192, 2022, a multi-case study of 12 companies with 27 interviews. Abstract, introduction, the definitions of its constructs (section 4) and its section on problem complexity (5.3) read in the arXiv version (OPENED). It appears to have been published in *Empirical Software Engineering* in 2023; the published version was not checked. All twelve companies are commercial. (Its acronym FACE is unrelated to Design's framework.)
- **Fabijan et al.**: A. Fabijan, H. Holmström Olsson and J. Bosch, "The Lack of Sharing of Customer Data in Large Software Organizations: Challenges and Implications", *XP 2016*, LNBIP 251, pp. 39–52, Springer, open access; a case study of three large companies with workshops and 22 interviews. Read from the Chalmers repository copy of the published paper: abstract, sections 1 to 4.3 (OPENED); the rest of the implications, the discussion and the conclusions were not read.
- **Svahnberg et al.**: M. Svahnberg, T. Gorschek, R. Feldt, R. Torkar, S. B. Saleem and M. U. Shafique, "A Systematic Review on Strategic Release Planning Models", *Information and Software Technology* 52(3), 2010, pp. 237–248; a review of 24 models. Read in the authors' preprint of November 2009: abstract, introduction, the taxonomy of requirements selection factors and the conclusions (OPENED); the published version was not checked.
- Looked for and not opened: O. Springer and J. Miler, "A comprehensive overview of software product management challenges", *Empirical Software Engineering* 27, 2022 (open access, but the publisher's site and the university repository refused automated download). No peer-reviewed study of product decisions in open-source, public-sector or internal products was found in the time agreed.
- Read by the earlier evidence report (`taxonomy/evidence/evidence-design-product.md`) and not reopened here: the Scrum Guide 2020, ISO 9241-210 (preview), SWEBOK v4.

## 1. What Product judges

Product judges the decisions that every other discipline builds on: which people the product is for, which of their problems it takes on, why it is worth making for them and for whoever makes it, what is in and out of scope, in what order it is delivered, and how anyone will know whether it is working. Its outputs are the product brief and the records behind it (section 6).

**The question its gate answers.** *Is this product direction sound enough for the other disciplines to build on, and is it being checked against what it set out to achieve?* The gate judges the direction as written, at whatever point it is asked: before anything is built, before a release, or after one. It does not judge the interface, the system or the code; those have their own gates.

**Why the question has this shape.** A product decision is a commitment of other people's work on the strength of a belief about people the makers are not. ISPMA describes the vision as two questions: "How can the product satisfy the needs of potential customers better than competition?" and "How can the product be built, sold and supported in a profitable way?" (syllabus, 2.1; OPENED). Ros et al. describe the risk that experimentation exists to reduce: "wasting development resources on requirements of little or no value to the users" (OPENED). The gate asks whether the commitment rests on something firmer than belief, and whether it will be corrected when it turns out wrong.

## 2. The principles

### Why four

A product decision has to answer four questions, and each can fail while the others hold:

1. **Whom and what problem?** A product can have a sound business model and a well-ordered plan and still serve a need nobody has.
2. **Why is it worth making?** A need can be real and well understood, and the product still offer nothing better than what people already use, or cost more than its makers can sustain.
3. **What, and in what order?** The right people and a worthwhile offer can still be lost to a scope that does not hold together, or a first release that does not solve the problem it was for.
4. **How will we know?** All three can be sound on paper and wrong in use; without measures set in advance nobody finds out, or success is declared after the fact.

ISPMA's two core areas, Product Strategy and Product Planning (syllabus, 1.2; OPENED), contain these four questions between them: customer insight and market analysis (the first), positioning, product definition, pricing and financial management (the second), product requirements engineering, release planning and roadmapping (the third), and performance management and product life cycle management (the fourth). Three principles would merge two that fail independently; the obvious merge, need with worth, would let a strong business case hide an assumed need. Five would split items ISPMA says must be worked out together: its strategy items are "highly interdependent" and are written up together "to emphasize the need for full consistency" (2.1; OPENED). That there are four, and that they fall into these four, is library's reasoning; no source states them. That the number matches the four phases is not the reason, and the owner should check it was not the cause (section 9, question 1).

Each principle is named here by its working label; a framework name is section 9, question 2.

### 2.1 Grounded (understand)

**Principle.** The product names the groups of people it is for and the problems of theirs it takes on, ranked, and rests that choice on contact with those people and their situation; every claim about them says whether it was observed or assumed, and where it came from.

**Reason.** Everything the other disciplines do serves the people and problems Product chose. If the choice rests on imagined people, all of that work is wasted however well it is done, and nobody finds out until the product is in use. Writing down what was observed and what was assumed is what lets anyone check the choice, and lets an assumption be tested before much is built on it.

**What makes it hold or fail.** It holds when the groups are named narrowly enough to tell who is not in them, the problems are stated as the people's own rather than as features, the ranking is stated, and the basis of each claim is given. It fails when the groups are "everyone" or "users", when the problems are feature names, when guesses are written as facts, or when the evidence contradicts the description. An assumption is not a failure; an unmarked one is. How much contact is enough depends on what is at stake: a weekend tool for the maker's own use needs less than a product people will pay for or rely on.

**Rests on.** ISPMA, Customer Insight: "Creating and evolving products that meet the ever changing needs of customers requires an excellent understanding of the problems and the environment in which customers operate", and "it is important to spend a significant amount of time in direct contact with customers" (3.2; OPENED). ISPMA, product definition: "Intended use and users" (2.2; OPENED); target market and segmentation (2.2; OPENED). ISPMA, Market Analysis: "the product manager needs reliable information" (4.7; OPENED). 29148 places "Business or mission analysis" before "Stakeholder needs and requirements definition" (6.2, 6.3, heading only), and defines elicitation as identifying "customer and end user needs" (3.1.20; preview). Ros et al.: assumptions "about product features and requirements are continuously tested with users" (OPENED). Fabijan et al. found in three large companies that "qualitative data such as user stories, feature purpose, or the intention of a certain requirement typically stay with the people that collected that feedback", so that companies "run the risk of using fragmented data sets that misrepresent the customer", and that the lack of sharing "drives inaccurate assumptions of what constitutes customer value" (OPENED). That is direct evidence for the reason above: an understanding that is not written where others can read it does not reach the people who build on it. *Relation:* restates ISPMA's customer insight as a test on the written choice, and adds the observed-or-assumed marking, which is library's reasoning (it is the same rule as Design's Fit).

**Does not cover.** How the chosen people do their tasks, with what equipment and in what conditions: Design's context of use (B1, D40). Research done to inform that is Design's even when it is about the same people.

### 2.2 Worthwhile (define)

**Principle.** For the chosen people and problems, the product offers something they cannot get as well from what they use today, and its makers have a way to provide and sustain it within their means, their obligations and the risks they accept; the assumptions this rests on are stated.

**Reason.** A real need is not enough: people keep what they already use unless the new thing is better for them, and a product its makers cannot afford, cannot legally offer or cannot keep running fails the people who came to rely on it. Stating the assumptions shows which ones the whole case hangs on, so they can be checked first.

**What makes it hold or fail.** It holds when the value is stated from the chosen people's side and against their real alternatives (including doing nothing, or a spreadsheet), the way the product will be provided and paid for or otherwise sustained is stated, the known obligations (legal, contractual, regulatory, the organisation's own policies) are named, and the assumptions behind all of it are explicit. It fails when there is no stated alternative, when the value is described only as features, when the way of sustaining it is missing or contradicts the means available, or when an obligation that applies is ignored. "Sustain" is not only profit: ISPMA notes exceptions "in open source-based products or in the public sector" (1.1; OPENED), and an internal tool is sustained by the time its owner can give it.

**Rests on.** ISPMA, product vision: "How can the product satisfy the needs of potential customers better than competition?" and "How can the product be built, sold and supported in a profitable way?" (2.1; OPENED). Positioning: "Value Proposition: value definition from a customer perspective for the target market segments" (2.2; OPENED). Business model: "the rationale of how an organization creates, delivers and captures value" (2.6; OPENED). Business case: "credible when it is complete, balanced with important scenarios elaborated, based on best practice methodology, and when the underlying assumptions are made explicit and accepted by all stakeholders" (2.6; OPENED). Legal risks and compliance "have to be considered in software product definition" (2.8, 4.6; OPENED). Glossary, "Constraint": "decisions taken in advance to ensure the solution fits business, managerial and contextual concerns" (OPENED). 29148, 9.3.7 "Mission, goals and objectives" and 9.3.8 "Business model" in the business requirements specification (heading only). *Relation:* combines ISPMA's positioning, business model, business case and legal items into one test: is this worth making, for them and for its makers?

**Does not cover.** Marketing and sales: winning people who are not yet users is outside the library (NONE). How the system enforces an edition or a limit: Architecture (B6). The contract text itself: outside the library, with product commitments inside it going to their discipline.

### 2.3 Coherent (plan)

**Principle.** What is in and out of scope, and the order it is delivered in, follow from the chosen problems and the offer, agree with each other, and fit the means and constraints; each release delivers something of value to the chosen people on its own, and what is most valuable or most uncertain comes early.

**Reason.** Scope and order are where the strategy turns into work for every other discipline. A scope that wanders from the problem spends effort on things nobody chose; a plan that exceeds the means fails partway; a first release that does not solve any problem in full cannot show whether the product is worth continuing. Putting the most uncertain parts early is what lets a wrong bet be found while it is still cheap.

**What makes it hold or fail.** It holds when each item in scope can be traced to a chosen problem or obligation, what is out of scope is stated, the order and its reason are stated, and the next release is something the chosen people could use to get value. It fails when items have no traceable reason, when two commitments contradict each other, when the plan plainly exceeds what the makers have, or when the next release solves nothing whole. A long-range roadmap need not be detailed; ISPMA treats roadmapping and release planning as an iterative pair, "neither top-down nor bottom-up" (3.5; OPENED).

**Rests on.** ISPMA, product definition: "Functional scope", "Quality scope" (2.2; OPENED). Release planning: "defining the detailed contents of a forthcoming product release in order to maximize the value of the release in relation to the product's success over its life cycle"; it balances "business objectives and real customer needs" against "the capabilities and capacity of the product organization … time and budget constraints and architectural considerations" (3.4; OPENED). Roadmapping "translates the long-term product strategy into a series of releases" (3.5; OPENED). Product requirements engineering exists "to continuously identify and manage requirements needed to implement the product strategy and address stakeholder needs"; traceability "allows to follow the path from the original requirement to the software implementation and back" (3.3; OPENED). Consistency of the strategy items (2.1; OPENED). 29148: requirements validation is "confirmation that requirements (individually and as a set) define the right system as intended by the stakeholders" (3.1.25; preview); 5.2.6 "Characteristics of a set of requirements" (heading only). Svahnberg et al. define strategic release planning as "selection and assignment of requirements in sequences of releases such that important technical and resource constraints are fulfilled", whose purpose is "to balance between competing stakeholders' demands and benefits for the developing organisation according to available resources" (OPENED). Across the 24 models they reviewed, every one handles hard constraints, 87.5% technical constraints, but only 37.5% use value factors and 12.5% risk factors, and they conclude that "many methods fail to address factors such as stakeholder value or internal value" (OPENED). Fabijan et al.: "We get feature which is broken down and then this value somehow got lost when it was broken down, then it is harder to understand what they really need it for" (a software engineer; OPENED), which supports tracing each item in scope to the problem it serves. That each release should deliver value on its own and that the most uncertain parts should come early is library's reasoning, from ISPMA's release value and Ros et al.'s risk of wasted development; no source read states it, and Svahnberg et al. show that the published planning models rarely consider risk at all. It is the least supported clause in this principle.

**Does not cover.** Scheduling and staffing the work: outside the library (NONE). The detailed requirements for one release, refined for building: ISPMA gives them to Development (3.3, 5.1; OPENED); here they go to the discipline whose decision they record (Design's task requirements, Architecture's drivers). Deploying the release: Operations (B7).

### 2.4 Measured (measure)

**Principle.** What counts as success is stated in advance as observable measures tied to the chosen problems and the offer, how each will be found out is stated, and once the product is in use the results are read and the direction is kept, changed or ended because of them.

**Reason.** Whether the product meets its purpose is only known in use. Without measures set before the results arrive, any result can be read as success. Without reading them and acting, the other three principles are never corrected, and a product can go on absorbing effort long after it stopped being worth it.

**What makes it hold or fail.** Before release, it holds when the measures, the level or direction that would count as success or failure, and the means of finding out are stated. After release, it holds only if the results have also been read and a decision recorded. It fails when there are no measures, when the measures cannot be observed, when they measure activity rather than the outcome for the chosen people or the makers, or when results that contradict the direction have been left unanswered. A measure that stands in for the outcome (time spent, clicks, sign-ups standing in for problems solved) holds only if what it stands in for is stated and the link is checked from time to time, because a stand-in can rise while the outcome falls. Where use cannot be counted in a meaningful way (few users, long or open-ended work, products installed at the customer's site), a measure can be qualitative, such as watching a few people from the chosen groups and comparing with earlier results; it still has to be stated before the results arrive. How much measuring is enough depends on what is at stake.

**Rests on.** ISPMA, performance management: "continuous tracking and analysis of selected relevant measures and taking timely action if needed"; product managers "need to establish clarity over which business measures are really important" (2.9; OPENED). Product life cycle management: "Continuous measurement of a product's performance is a prerequisite to drive corrective actions if needed" (3.6; OPENED). Launch: Product agrees "target effects of the launch", including "desired effects on user adoption, user behaviour" (5.2; OPENED). Glossary, "Performance Management": "Continuous tracking and analysis of selected KPIs relevant for business success, plus timely action taking if needed" (OPENED). Ros et al.: only changes "with a positive effect on usage are permanently released" in continuous experimentation; when a stand-in measure is chosen, "the assumptions made when choosing a proxy metric should be continuously verified"; interviewees called clicks "a 'terrible metric'" and said "good user experience metrics should measure whether the user is able to accomplish their goals"; and where the user's problem is complex, "user observations … can be used even when the user experience cannot be quantified into meaningful sessions nor specified as an adequate metric" (OPENED). Fabijan et al.: in their cases, data from products in use was collected mostly by release and service managers and sales, not by those who decide the product (Table 4), and, summarising earlier research, "although increasing amounts of data are being collected, very little is actually being used" (OPENED), which is why reading the results is part of the principle and not assumed. 29148, 6.6.3 "Measurement for requirements" (heading only). *Relation:* restates ISPMA's performance management, and adds that the measures are set before the results, which is library's reasoning.

**Does not cover.** Adding the code that records the measures: Engineering (TAXONOMY.md, section 6, Data). Monitoring the running system's health: Operations. Whether people can use the interface: Design's Evidenced. The gate itself is a review of what is written; it cannot make this principle hold by its own judgement.

## 3. Phases

The provisional phases in `TAXONOMY.md` are understand the market, define the product, plan delivery, measure and steer. Tested against the sources and the principles, the proposal keeps four phases in that order, shortens the names, and narrows two meanings.

| Phase | Meaning | Answers mainly for | Sources | Change from the provisional phase |
|---|---|---|---|---|
| P1 Understand | Find out who has which problem, in what situation, and what they use today; choose and rank the groups and problems | Grounded | ISPMA Customer Insight, Market Analysis (3.2, 4.7; OPENED); 29148 6.2 (heading only) | "the market" dropped: ISPMA uses "customer" for "all types of customer-side stakeholder, like user, buyer, IT manager, owner, operator" (3.2), and not every product has a market (1.1) |
| P2 Define | Set the vision, the offer against alternatives, the way it is sustained, the obligations, and the product's scope | Worthwhile | ISPMA Positioning and Product Definition, Pricing, Financial Management, Legal (2.1 to 2.8; OPENED) | none in meaning |
| P3 Plan | Order the scope into a roadmap and decide each release's content | Coherent | ISPMA Product Requirements Engineering, Release Planning, Roadmapping (3.3 to 3.5; OPENED) | "delivery" dropped: it invites scheduling and staffing, which are outside the library (NONE), and deploying, which is Operations' (B7) |
| P4 Measure | Set the measures, read the results, and keep, change, grow or end the direction; holds the gate | Measured | ISPMA Performance and Risk Management, Product Life Cycle Management (2.9, 3.6; OPENED) | "and steer" moved into the meaning; the name says what the phase makes true |

**Why these and not a source's own.** No source states phases of product work. ISPMA's six life cycle phases, "Conception and creation" to "Withdrawal" (3.6, Table 1; OPENED), describe the product's life in the market, not the work done on it; they are read inside P4, which decides to grow, revitalise or withdraw. ISPMA's two core columns, strategy and planning (1.2; OPENED), would make two phases, with no place for understanding the customer before deciding or for checking afterwards, both of which ISPMA treats as product management's own (3.2, 2.9). 29148's three steps, business or mission analysis, stakeholder needs and requirements, system or software requirements (6.2 to 6.4, heading only), stop where the system is specified, which here belongs to Design and Architecture. The grouping is therefore library's reasoning, as `TAXONOMY.md` already says. It has the same shape as Design's (find out, decide, make concrete, check), which follows from both being decisions under uncertainty rather than from copying.

**The order is not a sequence.** ISPMA says the strategy items need an "iterative approach … between most elements before a product manager gets to a consistent strategy" (1.2; OPENED), and roadmapping and release planning are combined "through an iterative process" (3.5; OPENED). Work can start in any phase and return to an earlier one; results read in P4 send the work back to P1 or P2. Ros et al. draw the same line from practice: experiments suit changes to the solution, while a change to the problem the product takes on is a "pivot, i.e., a change of direction in the business model that affects the value proposition" (OPENED), which here is P4 sending the work back to Understand and Define rather than adjusting the plan. Where measures are set is a choice: they are part of the strategy in ISPMA (2.9), so P2 may state them, but P4 answers for them.

## 4. The gate

**What it reads.** The product brief, the records behind it (section 6), and anything the brief points to: research notes, the business case, the roadmap, results after release. It also reads what the other disciplines have recorded that bears on the direction, such as a Design evaluation showing the chosen people do not have the problem the brief says they have; the gate does not judge that work, it reads it as evidence about the direction.

**How each principle is judged.** As in Design: **holds**, **does not hold**, or **cannot decide** (no evidence either way). A principle is judged as a whole: it does not hold if any part of it fails, and it holds only when every part that matters in this case has been judged and holds. A single defect can fail two principles (an assumed need written as fact fails Grounded, and a business case built on it fails Worthwhile); it is reported under both, and the verdict does not count failures.

**When a failure is blocking.** D52 and D63 word blocking for Design, around people completing a core task. The proposal carries over the same three kinds of failure, worded for product decisions (section 9, question 5):

- **Nothing whole for anyone:** as scoped, the product or its next release cannot solve the core problem of the main group at all, so building it cannot show whether it is worth making.
- **Harm:** going ahead would breach a legal or contractual obligation that applies, or expose the people served or the makers to harm (loss of money, data or private information, injury) that nobody has accepted.
- **Rests on something false:** the direction depends on a claim that did not happen or that the evidence contradicts (an interview series that was never run, a market described one way while the research says another).

Any other failure is fixable. A failure is blocking for the group the brief names as primary, so naming a group too narrowly can turn a real exclusion into a fixable failure; this is the same downside D63 (b) accepted for Design.

**The verdict** (D62's order, unchanged):

1. **BLOCK** if any principle fails in a blocking way.
2. Otherwise **FIX** if any principle does not hold. The principles that could not be decided are listed with it.
3. Otherwise **UNDECIDED** if any principle cannot be decided.
4. Otherwise **SHIP**: all four hold, and the direction is sound enough to build on.

**Reason.** The same as Design's, and no source read gives a reason to differ: the principles are not interchangeable, so a strong business case cannot buy off an assumed need; a known failure can be acted on now, so it comes before a gap in evidence; only a blocking failure stops work, which keeps BLOCK rare. ISPMA's own advice points the same way: the business case is credible only when its assumptions are explicit (2.6), not when its numbers are high.

**Evidence rule** (D64, unchanged). Every conclusion points to evidence the reader can repeat: a file and line, a research note, a recording or transcript, a figure with its source, or a stated observation. With no evidence, the conclusion is "cannot decide"; the gate does not guess. An absence counts once the places searched are named: "no product brief in `caliper/product/`, and no statement of who the product is for in the README" supports "Grounded does not hold". Evidence about customers may be confidential; the gate points to it and need not quote it.

**Two consequences, by analogy with Design's decisions** (section 9, question 6):

- With no written statement of whom the product is for and which problems it takes on, Grounded does not hold (a fixable failure), as with no context of use Fit does not hold (D65): the principle asks for a written choice, so its absence is the failure itself. Most projects today will get FIX for this reason, as they do from Design.
- Before anything is released, Measured is judged on the measures and the means of finding out alone; no results can be asked for yet.

**What the gate is not.** It is a review of written decisions by an evaluator. It cannot find out whether the people exist or whether the product works for them in use; only contact with them and results can. It never judges the interface, the system structure or the code.

## 5. Where the work goes, by phase

Not a list of skills: each kind of decision in the phases becomes a skill only once a taxonomy of Product's decisions is derived and ratified, as Design's was (D89, D90). This section says only what each phase produces, so that the brief in section 6 can be read against it.

- **Understand** produces the chosen groups and problems, ranked, with their basis, and the alternatives people use today.
- **Define** produces the vision in a few lines, the offer against those alternatives, the way the product is provided and sustained (including pricing and editions where there are any), the obligations and accepted risks, and the scope.
- **Plan** produces the order of the scope into releases, each release's content, and what is out of scope.
- **Measure** produces the success measures with the means of finding out, the results once there are any, the decisions taken on them, and the gate's verdict.

## 6. What Product hands Design, and the border

**What Design reads today.** The brief template (`protocol/templates/product/brief.md`) has four sections: what it is, audience, key tasks, and constraints. Design's skills read it first (D72); Design's taxonomy says task requirements are written "for each task the brief puts in scope" and that "choosing, adding or ordering tasks is Product (B1)".

**What the principles say the brief must carry for Design.** Derived from the principles, not from the template:

- **The groups the product is for, ranked**, each narrow enough to tell who is outside it, with the basis of each claim (Grounded). Design reads this to know whose context of use to describe.
- **The problems taken on, ranked, and the tasks in scope that follow from them**, written as what people do, not feature names, with whose task each is and which problem it serves (Grounded, Coherent). Design specifies each of these and adds none. The link to the problem travels with the task because, as Fabijan et al. found, the purpose of a requirement is what gets lost when work passes from those who learnt it to those who build it (section 2.3).
- **What is out of scope**, so Design does not design for it (Coherent).
- **The next release's content**, so Design knows which tasks to work on first (Coherent).
- **Obligations and commitments the design must meet**: legal, contractual, regulatory, and any standard the organisation has adopted (Worthwhile). Design's guidance skill takes these as inputs; choosing further guidance is Design's.
- **The success measures**, where they bear on use (Measured), so Design's evaluation can look at the same outcomes.

The offer against alternatives and the way the product is sustained are Product's own records; Design does not need them to do its work, though it may read them.

How the current template maps onto this (keep, change, add) is the mapping stage that comes after this framework is ratified (D88); it is not done here.

**The border with Design's context of use and task requirements** (B1, D40). The split is by the decision the work informs:

| Product decides | Design decides |
|---|---|
| Which groups of people the product is for, and their order | How those people work: their tasks as done today, equipment, environment, range of abilities (context of use) |
| Which problems it takes on, and which tasks are therefore in scope, in order | For each task in scope, what the interface must let people achieve and under what conditions (task requirements) |
| What is out of scope; what each release contains | How the interface makes each task possible (Design's produce phase) |
| Whether the product is meeting its purpose | Whether people can use the design (evaluation with people) |

The test for a piece of research: would its findings change *whom to serve or what to take on* (Product), or *how the chosen people do what they came to do* (Design)? Interviewing shop owners about whether they would pay for stock tracking is Product's; watching warehouse staff scan parcels in gloves is Design's (TAXONOMY.md, B1).

**When the border is crossed in practice.** Design will often learn something that bears on Product's choice: the chosen people do not have the problem, or a group nobody named turns out to be the main one. Under the strategy level, Design does not re-decide; it records the finding and the question goes back to Product, which changes the brief or does not. The Product gate reads such findings as evidence (section 4).

**Where the sources disagree with the border.** ISPMA puts "Intended use and users" and "User experience (UX) design scope" in the product definition and says "The UX design scope and expectation for a product is described in the Product Strategy under Product Definition" (2.2, 5.1; OPENED), which supports the Product side. ISO 9241-210 claims identifying user groups for design (5.2, through the earlier evidence report), and 29148 claims stakeholder needs for requirements engineering (6.3, heading only). No source gives the split to one owner; it is the owner's decision (D40). ISPMA's "UX design scope" raises a question the border does not settle: section 9, question 8.

## 7. Gap check and overlap check

### Against the sources

| Source requirement | Where it lands |
|---|---|
| ISPMA vision: product concept and business model (2.1) | Worthwhile |
| ISPMA positioning: value proposition, target segments, channels, partnerships (2.2) | Value proposition and segments: Grounded and Worthwhile. Channels and partnerships: **left out**, as marketing and sales (NONE); a product decision that depends on a channel is recorded as an obligation or constraint under Worthwhile |
| ISPMA product definition: functional scope, quality scope, intended use and users, UX design scope (2.2) | Functional scope: Coherent. Intended use and users: Grounded. Quality scope and UX design scope: **open**, section 9, question 8 |
| ISPMA product definition: offering architecture (2.2, 5.1) | Worthwhile (editions and packages as sold), with B6 |
| ISPMA product definition: business architecture, "logical data model, process model, business object model" (2.2, 5.1) | **Not placed.** `TAXONOMY.md` gives data stores and their ownership to Architecture and does not mention a business architecture; section 9, question 9 |
| ISPMA delivery model and service strategy (2.3) | Worthwhile (how the product is provided). The technical delivery is Operations' (B7) |
| ISPMA sourcing (2.4) | Make or buy of components: **not placed**, section 9, question 9. Human resources: outside the library (NONE) |
| ISPMA pricing; financial management, business case, business plan (2.5, 2.6) | Worthwhile. Budgets and their execution: outside the library (NONE, as project management) |
| ISPMA ecosystem management (2.7) | Worthwhile where the product depends on a platform or partners; ISPMA says the company's role in an ecosystem is usually decided by executive management, which is outside the library |
| ISPMA legal and IP management; compliance (2.8, 4.6) | Worthwhile (obligations and accepted risk; `TAXONOMY.md` gives accepted risk and privacy to Product) |
| ISPMA performance and risk management (2.9) | Performance: Measured. Risk: Worthwhile (accepted risks) and Measured (tracking) |
| ISPMA product planning approaches: requirements-driven, data-analysis-driven, data-input-driven (3.1) | Not a principle: these are ways of working that serve Grounded and Measured; any of them can make the principles hold |
| ISPMA customer insight (3.2) | Grounded |
| ISPMA product requirements engineering, traceability (3.3) | Coherent. Detailed requirements go to the discipline whose decision they record |
| ISPMA release planning, roadmapping (3.4, 3.5) | Coherent |
| ISPMA product life cycle management (3.6) | Measured (keep, grow, revitalise, withdraw). Knowledge management for the product: **left out**, as organisational |
| ISPMA strategic management: corporate strategy, portfolio, innovation, resources (4.1 to 4.5) | **Left out.** ISPMA says product managers "are typically not responsible for any of these activities" (4.1); the library serves one product. Market and product analysis (4.7, 4.8): Grounded and Measured |
| ISPMA orchestration of development, marketing, sales, services and support (5.1 to 5.5) | **Left out** as a principle. Ordering several disciplines' work for an occasion is the moments level's; marketing, sales and support are outside the library (NONE). ISPMA calls orchestration "a core responsibility of SPM" (1.2), so this is a real difference from the source, made by the owner's borders |
| 29148 business or mission analysis; stakeholder needs (6.2, 6.3, heading only) | Grounded and Worthwhile, read only by heading |
| 29148 requirements validation: the requirements "define the right system as intended by the stakeholders" (3.1.25) | Coherent, with Grounded |
| Scrum Guide: the Product Owner "is accountable for maximizing the value of the product"; the Product Goal (earlier report) | Worthwhile and Measured; the Product Goal is a form of the vision. Scrum's events and roles are ways of working, not principles |

### Against the other disciplines

- **Design (B1).** No overlap if section 6's split holds. The weak point is "tasks in scope": Product chooses them, Design specifies them, and the word "task" is used by both. The test is whether a statement chooses or orders (Product) or says what one task needs (Design).
- **Architecture (B6).** Editions as sold are Product's; how the system enforces them is Architecture's. ISPMA's business architecture and technical constraints ("IT stack constraints", 5.1, Table 2) would put some structural decisions in Product; the proposal leaves the structure to Architecture and has Product state only obligations and constraints it imposes for business reasons (section 9, question 9).
- **Engineering.** Product chooses what to measure; adding the code that records it is Engineering's (`TAXONOMY.md`, section 6). No other contact.
- **Writing (B4).** Release notes and messages to existing users are Writing's; Product decides what the release contains, which they explain. Messages to win new users are outside the library.
- **Operations (B7).** What goes into a release, and who gets a feature, are Product's; packaging, deploying, rolling out and rolling back are Operations'. The delivery model (licensed, hosted, both) is Product's as a business decision; running it is Operations'.
- **Moments.** A launch orders the work of several disciplines; deciding a launch's target effects (ISPMA 5.2) is Product's, under Measured.

## 8. What this does not establish

- **No source states these principles.** ISPMA's syllabus is a training syllabus for certification, not a standard; it lists what a product manager should address, with no principles and no way of judging the result. The four principles are this library's wording drawn from it.
- **The peer-reviewed evidence is still thin.** Three studies were read (Ros et al., Fabijan et al., Svahnberg et al.), none in full. They support parts of three principles: that an understanding of customers not written down misrepresents them by the time it reaches the builders (Grounded, Coherent), that release planning is selection under constraints with value and risk the least modelled factors (Coherent), and that stand-in measures must be checked and that qualitative measures serve where use cannot be counted (Measured). None of them bears on Worthwhile. Two are case studies of a few large commercial companies; the review concerns planning models, most validated only in case studies, and "validation on full scale industry projects is scarce". A peer-reviewed overview of product management problems (Springer and Miler, *Empirical Software Engineering*, 2022) could not be downloaded. No research read shows that products whose direction meets these principles do better than those that do not.
- **29148 was read in preview only.** Its clauses on the characteristics of a set of requirements (5.2.6), business or mission analysis (6.2) and the business requirements specification (9.3) are cited by heading. They may say more about what a sound business-level statement is than this draft uses.
- **ISO/IEC 25010 was not opened.** ISPMA cites it for quality requirements (3.3). It bears on "quality scope" (section 9, question 8) and on nothing else here.
- **The sources lean commercial.** ISPMA's objective is "sustainable success … economic success, which is ultimately reflected by the profits generated" (1.1, 2.6). The principles are worded so that they hold for open-source, public-sector and internal products as well; that wording is library's reasoning, with only ISPMA's own mention of exceptions (1.1) behind it. All the studies read concern commercial companies, and a search for a peer-reviewed study of product decisions outside them found none in the time agreed.
- **The phases are the library's grouping.** No source states them, and they have not been checked against real work.
- **Nothing has been tried** (D79). The gate has not been run, even by hand.

## 9. Decided

The owner ratified this framework on 8 December 2026 (DECISIONS.md, D92), after the extra reading he chose (question 10, option c), and followed the recommendation on every question:

1. Four principles as drafted, including "the most uncertain comes early". Not chosen: cutting that clause; three principles; five.
2. The name waits until later; the working title stands. Not chosen: renaming principles to make an acronym.
3. Phases understand, define, plan, measure, with the meanings in section 3. Not chosen: the provisional long names; strategy and planning as two phases.
4. Worthwhile says "provide and sustain", for any product. Not chosen: "profitably".
5. BLOCK covers the three kinds in section 4. Not chosen: only a false basis and harm.
6. With no written statement of whom the product is for, Grounded does not hold (FIX); before release, Measured is judged on stated measures. Not chosen: UNDECIDED.
7. SHIP means the direction is sound enough for the other disciplines to build on. Not chosen: approval for a release to go out.
8. Product states which qualities matter and the level expected, as commitments in the brief; how each is achieved stays with the discipline that owns it. Not chosen: each discipline setting its own levels.
9. Business architecture and make-or-buy decisions go to Architecture when it is built, with Product supplying business rules and reasons as constraints. Not chosen: Product; leaving them unplaced.
10. Free peer-reviewed studies were read before ratifying. Not chosen: ratifying on the first reading; buying ISO/IEC/IEEE 29148.

