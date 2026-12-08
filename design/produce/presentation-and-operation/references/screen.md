# Screens

What presentation and operation must say for screens, web or app, and why. Load with `presentation.md`. The WCAG 2.2 figures below are the web's; WCAG2ICT explains how they apply to other software.

## Arrangement

- **At the narrowest width the product supports and the widest**, the order of regions, the columns, and what moves or wraps between them, with the same content at both and in both orientations. People zoom, use small screens and lock orientation. WCAG 2.2 1.4.10 Reflow asks that content reflow at a width of 320 CSS pixels without scrolling in two directions, except content that needs two dimensions, such as a data table or a map; 1.3.4 Orientation asks that content not be restricted to one orientation unless that is essential.
- **Text survives zoom and wider spacing.** No box that holds text has a fixed height, or a fixed width with hidden overflow, unless the full text can be revealed (WCAG 2.2 1.4.12 Text Spacing).
- **Spacing within a group is a smaller step than the gap to its neighbours**, so the grouping can be seen. No standard sets the number of steps or the ratio of a spacing or type scale; state the steps chosen.
- **Headings and labels are real text, not images**, so they can be enlarged, read aloud and translated.

## Values

- **Contrast enough for people with lower vision to read text and see controls.** WCAG 2.2's figures: text against its background at least 4.5:1, large text at least 3:1 (1.4.3 Contrast (Minimum)); the boundary of a control, a control shown only by an icon, and every state indicator at least 3:1 against what is next to it (1.4.11 Non-text Contrast). State the ratio each pair of values must meet, in each theme, and why. A ratio met is evidence the gate may use that something can be read; whether the design holds is judged by the principle.
- **Two levels of names work for most projects**: base values named by what they are (`blue-600`, `space-4`) and role values named by what they are for (`color-text`, `space-gap-related`), which point to the base values; a theme changes only the role values. A small project can use role names alone. The Design Tokens Format Module (W3C Design Tokens Community Group, https://www.designtokens.org/tr/2025.10/format/, cited by the skill this one replaced; not reopened) defines a file format; follow it only if the project already does.

## Elements

- **One primary action per group of actions**, and no other action in the group shares its emphasis, so people can tell which one moves the task on (this library's convention).
- **How each state looks at rest**: default, hover, focus, pressed, selected, unavailable, busy, error, as they apply. A focus state differs from hover, so keyboard users can tell where they are.

## Operation

- **Everything a pointer can do can be done from the keyboard**, including anything done by dragging or a gesture, which also has a single-pointer alternative (WCAG 2.2 2.1.1 Keyboard). People who cannot use a pointer otherwise cannot reach it.
- **The tab order follows the reading order and the task's order** (2.4.3 Focus Order); a group such as a set of tabs or a menu takes one stop and is moved through with the arrow keys. Jumping about makes people miss fields or act out of order. How the code sets the order is Engineering's.
- **Nothing traps the keyboard**: from every element, Tab, Shift+Tab or Escape moves on, and a dialog can be closed from the keyboard (2.1.2 No Keyboard Trap).
- **Focus is always visible** and never entirely hidden by a sticky header, footer or banner (2.4.7 Focus Visible, 2.4.11 Focus Not Obscured (Minimum)). People who cannot see where focus is cannot use the keyboard at all.
- **Content shown on hover or focus can be dismissed with Escape, can be hovered itself, and stays until dismissed**, so it does not block what is beneath or vanish before it is read.
- **A shortcut on a single printable key can be turned off or remapped, or works only while its control has focus** (2.1.4 Character Key Shortcuts); speech-input users trigger such shortcuts by accident.
- **Targets for pointer input are at least 24 by 24 CSS pixels, or meet one of the exceptions WCAG lists, such as enough spacing from other targets** (2.5.8 Target Size (Minimum); the exceptions were not read in detail for this file); small, crowded targets are hard to hit, especially with tremor or on the move. Use larger targets where the context of use says so (gloves, walking).
- **Inputs about the person filling them in carry their purpose** in a form software can read (1.3.5 Identify Input Purpose, with the purposes listed in WCAG 2.2 section 7), so browsers and assistive tools can fill and label them; and sign-in fields accept paste and password managers, with no step that requires remembering or transcribing without an alternative (3.3.8 Accessible Authentication (Minimum)).
- **For a widget with no native equivalent, the WAI-ARIA Authoring Practices pattern** (https://www.w3.org/WAI/ARIA/apg/patterns/) gives the keys people expect; name the pattern and any departure with its reason. Choosing the element that builds it is Engineering's.

## Sources

WCAG 2.2 success criteria 1.3.4, 1.3.5, 1.4.3, 1.4.10, 1.4.11, 1.4.12, 2.1.1, 2.1.2, 2.1.4, 2.4.3, 2.4.7, 2.4.11, 2.5.8 and 3.3.8, with their figures: opened on 7 December 2026 at https://www.w3.org/TR/WCAG22/ (each criterion's title, level and opening sentence; for 2.5.8, its exceptions not read). WCAG 2.2 section 7, the list of input purposes: not reopened; carried over. The WAI-ARIA Authoring Practices and the Design Tokens Format Module: not reopened; carried over from the skills this one replaced. The rest is carried over from those skills as this library's guidance.
