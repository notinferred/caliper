# Voice and telephone interfaces

What presentation and operation must say for interfaces that speak or listen, such as a phone line, a voice assistant or spoken output from a kiosk, and why. Load with `presentation.md`.

**Evidence.** ISO 9241-112:2017 applies to the auditory modality as well as the visual and tactile (scope, preview, OPENED), and WCAG2ICT says WCAG's first three principles apply to non-web software "directly as written" (OPENED in `taxonomy/evidence/evidence-design-product.md`). No source read for this library gives guidance particular to voice interfaces; what follows is this library's reasoning from the principles, and should be revised when such a source is read.

## Presentation

- **Order of what is said, most needed first.** Speech is heard once, in sequence, and cannot be scanned; whatever comes first gets the attention.
- **Pace, pauses and the length of each prompt suited to the people concerned**, and a way to hear it again. People who cannot hold a long list in mind, or are listening in noise, otherwise lose the options.
- **Each state is audible**: that the system is working (not silence, which callers take for a dropped line), that something succeeded, that something failed. A state that is only implied is missed.
- **Distinguishable sounds and voices**, if more than one are used, each with one meaning.
- **For people who cannot hear**: whether a text or relay alternative exists, as the context of use requires.

## Operation

- **The means of reply the context names**: speech, keypad tones, or both. People in noise, with speech differences, or on a keypad-only line need the other.
- **Time to respond, and what happens on silence**: how long the system waits, whether it repeats, and that a slow reply is not treated as a failure. People who need more time are otherwise cut off.
- **Interrupting, repeating, going back and reaching a person** can be done at any point, by a stated key or phrase.

## Sources

ISO 9241-112:2017, scope (preview, OPENED). WCAG2ICT, as quoted (OPENED in the earlier evidence report; not reopened). The rest is this library's own reasoning.
