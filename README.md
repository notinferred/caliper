# caliper

caliper is a library of skills for making software products, packaged as a Claude Code plugin. A skill is a set of instructions the agent loads when a task needs it. The library is organised by discipline, each owning one kind of decision about the product.

**It is early and not ready for use.** One discipline, Design, exists as a skeleton. Its framework of principles is ratified, but its gate has not been tried in real sessions, most of its skills were carried over from an earlier design and still need rework, and nothing has been run end to end on a real project. There are no install instructions because the install has not been tried.

## What a discipline consists of

- Four phases with names of their own, and a folder per phase holding that phase's skills.
- A named framework: a few general principles, each with its reason, one per phase.
- One gate: an audit skill that judges the work by applying each principle and its reason to the case, and gives one verdict: SHIP, FIX, BLOCK or UNDECIDED.
- One entry command.

## Disciplines

| Discipline | Owns the decision | Status |
|---|---|---|
| Product | What to build, for whom and why; the others inherit it | Not built; next after Design |
| Design | How people experience and use the product, for any interface a person operates | Skeleton; framework ratified |
| Architecture | How the system is divided into parts and connected | Not built |
| Engineering | How the code inside each part is written, tested and kept healthy | Not built |
| Writing | How the product is explained to the people who use it | Not built |
| Operations | How the product is delivered to where it runs and kept running | Not built |

A moments level, for ordering several disciplines' work towards one dated occasion, is planned and not built.

## Commands

- `/caliper:auto <request>` decides which discipline owns a request and hands it on, or says that the discipline is not built yet.
- `/caliper:design [phase] <request>` picks one Design skill, in the phase named or the one the request implies.

## Read more

- [TAXONOMY.md](TAXONOMY.md): the disciplines and the borders between them.
- [ARCHITECTURE.md](ARCHITECTURE.md): how the library is built.
- [DECISIONS.md](DECISIONS.md): what the owner has decided, and what he did not choose.
- [ROADMAP.md](ROADMAP.md): what is open and what comes next.
- [CONTRIBUTING.md](CONTRIBUTING.md): how to add to the library and what the check enforces.

## Credit and licence

The structure follows the pattern of [aaron-he-zhu/aaron-marketing-skills](https://github.com/aaron-he-zhu/aaron-marketing-skills) (Apache-2.0). No text or code was taken from it.

Apache-2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE).
