<!-- Generated from catalog/benchmarks/ACT.json by scripts/generate.mjs. Edit the catalog, then run npm run generate. -->

# Interaction benchmark (ACT)

Every rule the Interaction layer is audited against. A measured rule is decided by a script; a judged rule is decided by the model following the steps given, with evidence. See references/verdict-rule.md for how states become a verdict.

| ID | Statement | Method | Severity | Quality | Source |
|---|---|---|---|---|---|
| ACT-001 | Every interactive element on the page can be reached by pressing Tab. | measured | major | accessibility | [WCAG 2.2, Success Criterion 2.1.1 Keyboard, Level A](https://www.w3.org/TR/WCAG22/#keyboard) |
| ACT-002 | Keyboard focus never gets stuck: from every element that Tab reaches, Tab, Shift+Tab or Escape moves focus somewhere else. | measured | veto | accessibility | [WCAG 2.2, Success Criterion 2.1.2 No Keyboard Trap, Level A](https://www.w3.org/TR/WCAG22/#no-keyboard-trap) |
| ACT-003 | Every element that Tab reaches looks different while it has keyboard focus. | measured | major | accessibility | [WCAG 2.2, Success Criterion 2.4.7 Focus Visible, Level AA](https://www.w3.org/TR/WCAG22/#focus-visible) |
| ACT-004 | No element that receives keyboard focus is entirely hidden by other content of the page. | measured | major | accessibility | [WCAG 2.2, Success Criterion 2.4.11 Focus Not Obscured (Minimum), Level AA](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum) |
| ACT-005 | Moving keyboard focus onto an element never opens a new page, a new window or a modal dialog. | measured | major | accessibility | [WCAG 2.2, Success Criterion 3.2.1 On Focus, Level A](https://www.w3.org/TR/WCAG22/#on-focus) |
| ACT-006 | Everything that can be done with a pointer can also be done with the keyboard alone. | judged | major | accessibility | [WCAG 2.2, Success Criterion 2.1.1 Keyboard, Level A](https://www.w3.org/TR/WCAG22/#keyboard) |
| ACT-007 | Tab moves through the page in an order that keeps its meaning and lets each task be done in sequence. | judged | major | accessibility | [WCAG 2.2, Success Criterion 2.4.3 Focus Order, Level A](https://www.w3.org/TR/WCAG22/#focus-order) |
| ACT-008 | Every keyboard shortcut that uses only a letter, number, punctuation or symbol key can be turned off or remapped, or works only while its control has focus. | judged | major | accessibility | [WCAG 2.2, Success Criterion 2.1.4 Character Key Shortcuts, Level A](https://www.w3.org/TR/WCAG22/#character-key-shortcuts) |
| ACT-009 | Every pointer target is at least 24 by 24 CSS pixels, or is spaced so that a 24 CSS pixel circle centred on it touches no other target. | measured | major | accessibility | [WCAG 2.2, Success Criterion 2.5.8 Target Size (Minimum), Level AA](https://www.w3.org/TR/WCAG22/#target-size-minimum) |
| ACT-010 | Every action done by a multi-finger gesture, a path-based gesture such as a swipe, or a drag can also be done with single taps or clicks. | judged | major | accessibility | [WCAG 2.2, Success Criteria 2.5.1 Pointer Gestures, Level A, and 2.5.7 Dragging Movements, Level AA](https://www.w3.org/TR/WCAG22/#pointer-gestures) |
| ACT-011 | No function runs on the press of a pointer alone: it completes on release and can be abandoned by moving away first, or its result is undone on release or can be undone afterwards. | judged | major | accessibility | [WCAG 2.2, Success Criterion 2.5.2 Pointer Cancellation, Level A](https://www.w3.org/TR/WCAG22/#pointer-cancellation) |
| ACT-012 | Anything done by moving or tilting the device, or by gesturing at a camera, can also be done with a control, and responding to the motion can be turned off. | judged | major | accessibility | [WCAG 2.2, Success Criterion 2.5.4 Motion Actuation, Level A](https://www.w3.org/TR/WCAG22/#motion-actuation) |
| ACT-013 | Every form field has an accessible name, and every group of radio buttons has a group label. | measured | major | accessibility | [WCAG 2.2, Success Criteria 1.3.1 Info and Relationships and 4.1.2 Name, Role, Value, Level A](https://www.w3.org/TR/WCAG22/#info-and-relationships) |
| ACT-014 | Every custom control has an accessible name and a valid role, and every ARIA state and property is allowed for its element and valid. | measured | major | accessibility | [WCAG 2.2, Success Criterion 4.1.2 Name, Role, Value, Level A](https://www.w3.org/TR/WCAG22/#name-role-value) |
| ACT-015 | Every form field shows a visible label or instruction, which stays visible while the user types, saying what to enter. | judged | major | accessibility | [WCAG 2.2, Success Criterion 3.3.2 Labels or Instructions, Level A](https://www.w3.org/TR/WCAG22/#labels-or-instructions) |
| ACT-016 | Every autocomplete attribute on the page holds a value that is valid for its field. | measured | major | accessibility | [WCAG 2.2, Success Criterion 1.3.5 Identify Input Purpose, Level AA](https://www.w3.org/TR/WCAG22/#identify-input-purpose) |
| ACT-017 | Every field that asks for information about the user carries the autocomplete value for its purpose. | judged | major | accessibility | [WCAG 2.2, Success Criterion 1.3.5 Identify Input Purpose, Level AA](https://www.w3.org/TR/WCAG22/#identify-input-purpose) |
| ACT-018 | When an input error is detected automatically, the field in error is identified and the error is described in text. | judged | major | accessibility | [WCAG 2.2, Success Criterion 3.3.1 Error Identification, Level A](https://www.w3.org/TR/WCAG22/#error-identification) |
| ACT-019 | A submission that commits the user legally or financially, changes or deletes their stored data, or submits test answers can be reversed, is checked for errors with a chance to correct them, or can be reviewed and corrected before it is final. | judged | major | accessibility | [WCAG 2.2, Success Criterion 3.3.4 Error Prevention (Legal, Financial, Data), Level AA](https://www.w3.org/TR/WCAG22/#error-prevention-legal-financial-data) |
| ACT-020 | Information the user already gave earlier in the same process is filled in for them, or offered for them to select, when it is needed again. | judged | major | accessibility | [WCAG 2.2, Success Criterion 3.3.7 Redundant Entry, Level A](https://www.w3.org/TR/WCAG22/#redundant-entry) |
| ACT-021 | Password, username and one-time-code fields accept pasted text. | measured | major | accessibility | [WCAG 2.2, Success Criterion 3.3.8 Accessible Authentication (Minimum), Level AA](https://www.w3.org/TR/WCAG22/#accessible-authentication-minimum) |
| ACT-022 | No step of signing in requires remembering, transcribing or solving something, unless that step also offers another method or a mechanism that helps, or asks only to recognise objects or the user's own content. | judged | veto | accessibility | [WCAG 2.2, Success Criterion 3.3.8 Accessible Authentication (Minimum), Level AA](https://www.w3.org/TR/WCAG22/#accessible-authentication-minimum) |
| ACT-023 | Content that appears on hover or focus can be dismissed without moving the pointer or focus, can be hovered over without disappearing, and stays until the user moves away or dismisses it. | judged | major | accessibility | [WCAG 2.2, Success Criterion 1.4.13 Content on Hover or Focus, Level AA](https://www.w3.org/TR/WCAG22/#content-on-hover-or-focus) |
| ACT-024 | Changing the value of a field never opens a new page or window, submits a form, or moves focus, unless the user was told beforehand that it would. | judged | major | accessibility | [WCAG 2.2, Success Criterion 3.2.2 On Input, Level A](https://www.w3.org/TR/WCAG22/#on-input) |
| ACT-025 | Every status message is exposed to assistive technology without taking focus, through a status, alert, log or progressbar role or an aria-live region. | judged | major | accessibility | [WCAG 2.2, Success Criterion 4.1.3 Status Messages, Level AA](https://www.w3.org/TR/WCAG22/#status-messages) |
| ACT-026 | Every time limit the page sets can be turned off or adjusted to at least ten times its length beforehand, or extended at least ten times with at least 20 seconds to respond to a warning. | judged | major | accessibility | [WCAG 2.2, Success Criterion 2.2.1 Timing Adjustable, Level A](https://www.w3.org/TR/WCAG22/#timing-adjustable) |
| ACT-027 | Anything that moves, blinks or scrolls on its own for more than five seconds alongside other content, and anything that updates on its own, can be paused, stopped or hidden. | judged | major | accessibility | [WCAG 2.2, Success Criterion 2.2.2 Pause, Stop, Hide, Level A](https://www.w3.org/TR/WCAG22/#pause-stop-hide) |
| ACT-028 | Audio that plays automatically for more than 3 seconds can be paused or stopped, or its volume set separately from the system volume. | judged | major | accessibility | [WCAG 2.2, Success Criterion 1.4.2 Audio Control, Level A](https://www.w3.org/TR/WCAG22/#audio-control) |
| ACT-029 | Nothing on the page flashes more than three times in any one second, unless the flashing stays below the general flash and red flash thresholds. | judged | veto | accessibility | [WCAG 2.2, Success Criterion 2.3.1 Three Flashes or Below Threshold, Level A](https://www.w3.org/TR/WCAG22/#three-flashes-or-below-threshold) |
| ACT-030 | While the page waits for data or for an action to finish it shows that it is waiting, and afterwards it shows whether the result was a success, empty or a failure. | judged | major | — | [Nielsen Norman Group, 10 Usability Heuristics for User Interface Design, Heuristic 1: Visibility of System Status](https://www.nngroup.com/articles/ten-usability-heuristics/) |
| ACT-031 | When an action or a load fails, the page says so where the user is working, keeps what the user entered, and offers a way to try again or another way forward. | judged | major | — | [Nielsen Norman Group, 10 Usability Heuristics for User Interface Design, Heuristic 9: Help Users Recognize, Diagnose, and Recover from Errors](https://www.nngroup.com/articles/ten-usability-heuristics/) |
| ACT-032 | Every destructive action can be undone or asks for confirmation first, and every dialog, overlay or multi-step flow can be left without finishing it. | judged | major | — | [Nielsen Norman Group, 10 Usability Heuristics for User Interface Design, Heuristic 3: User Control and Freedom, and Heuristic 5: Error Prevention](https://www.nngroup.com/articles/ten-usability-heuristics/) |

## ACT-001

Every interactive element on the page can be reached by pressing Tab.

- **Method:** measured, by the check `keyboard-walk`
- **Threshold:** At a viewport of 1280 by 800 CSS pixels, Tab is pressed from the freshly loaded page until focus has passed the end of the document and come back to a stop it has already visited. Interactive elements are native controls (links with href, buttons, inputs other than hidden ones, selects, text areas, summary elements, editable regions, media with controls), elements with an ARIA widget role or a tabindex of 0 or more, and elements that set a pointer cursor themselves, contain no focusable element and have their own click, mouse or pointer handler (handlers delegated to an ancestor, as some frameworks do, are not seen). Disabled, inert, not-rendered and fully transparent elements and elements placed entirely off the page are left out; a transparent form control with a label is kept. A radio button, or a member of a composite widget (listbox, menu, menubar, tablist, tree, treegrid, grid, radiogroup, toolbar), counts as reached when Tab reaches its container or any member of its group, since such groups take one Tab stop and move inside with arrow keys; whether those keys work is judged by ACT-006. A link whose address equals that of a reached link counts as reached. Each other element no Tab press reaches fails. Where focus cannot move on (a trap, or an element whose focus opens another page), the walk focuses the next element directly and carries on, so later elements are still checked. If an open modal dialog keeps focus and Escape does not close it, the page behind it is not walked and the rule is unknown.
- **Evidence:** measurement pointer. For each unreached element: its selector, the page URL and why it counts as interactive.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 2.1.1 Keyboard, Level A](https://www.w3.org/TR/WCAG22/#keyboard)
- **Applies:** always; this rule is never n/a

## ACT-002

Keyboard focus never gets stuck: from every element that Tab reaches, Tab, Shift+Tab or Escape moves focus somewhere else.

- **Method:** measured, by the check `keyboard-walk`
- **Threshold:** During the Tab walk of ACT-001, an element traps focus when pressing Tab leaves focus on it, or when focus circles through a set of elements without reaching the end of the document, and then neither Shift+Tab nor Escape followed by Tab moves focus outside it. Focus circling inside an open modal dialog that contains a button or link is not counted, since WCAG's Understanding document describes a dialog closed by its own buttons as not trapping focus; the script does not press those buttons. A trap whose only exit is another key that the page explains in text is not recognised and is reported. If focus stays inside an embedded frame for 50 Tab presses, the rule is unknown.
- **Evidence:** measurement pointer. The selector of the element, or each element of the circle, that holds focus, the page URL and the keys tried.
- **Severity:** veto
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 2.1.2 No Keyboard Trap, Level A](https://www.w3.org/TR/WCAG22/#no-keyboard-trap). WCAG accepts a trap whose exit uses another key if the user is told how; the script cannot read such advice, so a page relying on it fails here and should change to a standard exit.
- **Applies:** always; this rule is never n/a

## ACT-003

Every element that Tab reaches looks different while it has keyboard focus.

- **Method:** measured, by the check `keyboard-walk`
- **Threshold:** For each element Tab reaches, in tab order, until 300 elements or the check's time runs out, two screenshots of the area within 12 CSS pixels of its box (for a control smaller than 4 CSS pixels in either direction, such as a visually hidden check box, the box of its label too) are compared: one with nothing focused and one after Tab has moved focus to it from the element before. The first element, and any element after one whose focus opens another page, is focused directly after a key press instead. The text caret is hidden and CSS animations and transitions are run to their end for both screenshots. The element passes when at least one pixel differs by 8 or more levels (of 255) in a colour channel, when it appears or moves on focus, and fails when nothing changes or when it lies outside the viewport while focused. The check decides only that the rendering changes, not whether the change has enough contrast. If the page scrolls between the two screenshots, or elements are left unmeasured, the rule is unknown unless another element failed.
- **Evidence:** measurement pointer. For each element with no visible change: its selector, the page URL and the number of pixels that changed.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 2.4.7 Focus Visible, Level AA](https://www.w3.org/TR/WCAG22/#focus-visible)
- **Applies:** always; this rule is never n/a

## ACT-004

No element that receives keyboard focus is entirely hidden by other content of the page.

- **Method:** measured, by the check `keyboard-walk`
- **Threshold:** After each Tab press of the walk, at a viewport of 1280 by 800 CSS pixels and after the browser has scrolled the element into view, 25 points spread evenly over the focused element's box (and its label, for a control smaller than 4 CSS pixels) are tested for the topmost element. The element is entirely hidden when, at every point inside the viewport, the topmost element is neither the focused element, nor inside or around it, nor its label, and that element or an ancestor it does not share with the focused element paints a background or is an image, video, canvas, SVG or frame. Covering elements that ignore pointer events are not seen by this test.
- **Evidence:** measurement pointer. For each hidden element: its selector, the page URL and the selector of the content covering it.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 2.4.11 Focus Not Obscured (Minimum), Level AA](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum)
- **Applies:** always; this rule is never n/a

## ACT-005

Moving keyboard focus onto an element never opens a new page, a new window or a modal dialog.

- **Method:** measured, by the check `keyboard-walk`
- **Threshold:** During the Tab walk, after each Tab press and the next animation frame, the focused element fails if the main frame started loading another document, a new window or tab opened, or the number of open modal dialogs (modal dialog elements, and visible elements with aria-modal="true") went up. Other changes of context WCAG names, such as moving focus elsewhere or rearranging the page, are not detected.
- **Evidence:** measurement pointer. For each element: its selector, the page URL and what happened when it received focus.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 3.2.1 On Focus, Level A](https://www.w3.org/TR/WCAG22/#on-focus)
- **Applies:** always; this rule is never n/a

## ACT-006

Everything that can be done with a pointer can also be done with the keyboard alone.

- **Method:** judged, in these steps:
  1. In the source of the page, list every place that responds to pointer input: click, double-click, context-menu, hover (mouseenter, mouseover, CSS :hover that reveals controls), pointer-down and drag handlers, and every custom widget (an element with an ARIA widget role, or a non-native element styled as a control).
  2. For each, find the keyboard route: a native control that the browser makes keyboard-operable, or a focusable element whose key handler performs the same function (Enter and Space for button-like controls; for composite widgets, the keys their pattern in the WAI-ARIA Authoring Practices Guide lists), or another control on the page that performs the same function.
  3. Functions whose input depends on the path of movement, such as freehand drawing, are exempt; reaching them is still required.
  4. Pass when every listed function has a keyboard route. Fail when any function has none, naming the function and the file and line of its pointer handler.
- **Evidence:** file or selector pointer. The file and line of the pointer handler, or the selector of the control, whose function has no keyboard route.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 2.1.1 Keyboard, Level A](https://www.w3.org/TR/WCAG22/#keyboard). ACT-001 measures whether Tab reaches each control; this rule judges whether the function itself can be carried out from the keyboard. The key bindings come from https://www.w3.org/WAI/ARIA/apg/, which is guidance, not a requirement; any working keyboard route passes.
- **Applies:** always; this rule is never n/a

## ACT-007

Tab moves through the page in an order that keeps its meaning and lets each task be done in sequence.

- **Method:** judged, in these steps:
  1. Read the tab order recorded by the measuring run: the tabOrder list in the values of the ACT-001 finding in measured.json.
  2. Take a screenshot of the page at 1280 CSS pixels wide and note the reading order of the controls: top to bottom, and in the reading direction of the page's language within a row.
  3. Compare the two. Fail when focus moves to a control before one that must be used first in the same task (a submit button before the fields it submits, a later form step before an earlier one), when focus enters a part of the page that is hidden or behind an open dialog, or when focus leaves an open dialog or menu for content behind it. Differences that do not change meaning or operation, such as visiting a sidebar before the main content, are not failures.
  4. Pass when no such jump exists.
- **Evidence:** selector or screenshot pointer. The selectors of the two controls whose order is wrong, or the screenshot region where focus goes somewhere hidden or behind a dialog.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 2.4.3 Focus Order, Level A](https://www.w3.org/TR/WCAG22/#focus-order)
- **Applies:** always, except it is n/a when: Tab reaches fewer than two elements on the page.

## ACT-008

Every keyboard shortcut that uses only a letter, number, punctuation or symbol key can be turned off or remapped, or works only while its control has focus.

- **Method:** judged, in these steps:
  1. Search the page's source for keydown, keyup and keypress handlers, and for shortcut libraries or accesskey attributes, and list each shortcut that acts on a single printable key with no Ctrl, Alt or Meta modifier.
  2. For each, check whether the page offers a setting to turn it off, a setting to remap it to include a non-printable key, or whether the handler is attached to one control and acts only while that control has focus.
  3. Pass when every listed shortcut meets one of the three. Fail when any does not.
- **Evidence:** file pointer. The file and line where the single-key shortcut is handled.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 2.1.4 Character Key Shortcuts, Level A](https://www.w3.org/TR/WCAG22/#character-key-shortcuts)
- **Applies:** always, except it is n/a when: The page defines no keyboard shortcut that uses a single printable key without a modifier.

## ACT-009

Every pointer target is at least 24 by 24 CSS pixels, or is spaced so that a 24 CSS pixel circle centred on it touches no other target.

- **Method:** measured, by the check `target-size`
- **Threshold:** axe-core's target-size rule at a viewport of 1280 by 800 CSS pixels: each focusable or widget element outside running text must have an unobscured area of at least 24 by 24 CSS pixels, or a 24 CSS pixel circle centred on it must not intersect another target or the circle of another undersized target. Links inside a sentence are left out (the Inline exception). The Equivalent, User Agent Control and Essential exceptions are not recognised; a failure one of them covers needs an entry in exceptions.md. Targets axe cannot decide (for example ones partly covered by other targets that are not in the tab order) leave the rule unknown.
- **Evidence:** measurement pointer. For each failing target: its selector, the page URL, its measured size or spacing, and 24 CSS pixels as the threshold.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 2.5.8 Target Size (Minimum), Level AA](https://www.w3.org/TR/WCAG22/#target-size-minimum)
- **Applies:** always; this rule is never n/a

## ACT-010

Every action done by a multi-finger gesture, a path-based gesture such as a swipe, or a drag can also be done with single taps or clicks.

- **Method:** judged, in these steps:
  1. Search the source for gesture and drag handling: touch and pointer move handlers, swipe, pinch and rotate handling, the HTML drag-and-drop API, and drag libraries. List each function they operate, such as reordering, resizing, panning, zooming or moving to the next slide.
  2. For each, find a way to do the same with single taps or clicks and no dragging: buttons (next, previous, move up, zoom in), a menu, or an input.
  3. Gestures and drags handled by the browser itself (scrolling a page, a native range input) are exempt, as are ones that are essential, such as freehand signing.
  4. Pass when every listed function has a single-pointer alternative. Fail when any has none.
- **Evidence:** file or selector pointer. The file and line of the gesture or drag handler, or the selector of the element it applies to.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criteria 2.5.1 Pointer Gestures, Level A, and 2.5.7 Dragging Movements, Level AA](https://www.w3.org/TR/WCAG22/#pointer-gestures). One set of steps decides both criteria, so they share a rule. 2.5.7 is at https://www.w3.org/TR/WCAG22/#dragging-movements.
- **Applies:** always, except it is n/a when: The page's own code handles no multi-finger, path-based or dragging gesture.

## ACT-011

No function runs on the press of a pointer alone: it completes on release and can be abandoned by moving away first, or its result is undone on release or can be undone afterwards.

- **Method:** judged, in these steps:
  1. Search the source for handlers on pointerdown, mousedown and touchstart events.
  2. For each, decide whether the handler carries out a function (submits, deletes, navigates, toggles, sends) rather than only starting a press effect, a drag or focus.
  3. A function that carries out on the down event passes only when the up event reverses it, when it can be undone afterwards, or when acting on the down event is essential (for example a piano key, or an on-screen keyboard key).
  4. Pass when every handler meets this. Fail when any function completes on the down event without one of these.
- **Evidence:** file pointer. The file and line of the down-event handler that completes a function.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 2.5.2 Pointer Cancellation, Level A](https://www.w3.org/TR/WCAG22/#pointer-cancellation)
- **Applies:** always, except it is n/a when: The page's own code attaches no handler to pointerdown, mousedown or touchstart events.

## ACT-012

Anything done by moving or tilting the device, or by gesturing at a camera, can also be done with a control, and responding to the motion can be turned off.

- **Method:** judged, in these steps:
  1. Search the source for devicemotion and deviceorientation listeners, the Generic Sensor API (Accelerometer, Gyroscope), and camera-based gesture input, and list the function each operates, such as shake to undo or tilt to scroll.
  2. For each, find a control that does the same, and a setting that stops the page responding to the motion.
  3. Motion used through an accessibility-supported interface, or motion essential to the function (such as a step counter), is exempt.
  4. Pass when every listed function has both. Fail when either is missing.
- **Evidence:** file pointer. The file and line of the motion listener whose function lacks a control or a way to turn it off.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 2.5.4 Motion Actuation, Level A](https://www.w3.org/TR/WCAG22/#motion-actuation)
- **Applies:** always, except it is n/a when: The page's own code does not respond to device motion, device orientation or user motion seen by a camera.

## ACT-013

Every form field has an accessible name, and every group of radio buttons has a group label.

- **Method:** measured, by the check `name-role-value`
- **Threshold:** axe-core's label, select-name, aria-input-field-name and aria-toggle-field-name rules find no violation: each input, text area, select and ARIA field has a name from a label element, aria-label, aria-labelledby, title or placeholder. And each set of two or more radio buttons sharing a name sits inside a fieldset with a non-empty legend, or inside an element with role radiogroup or group that has an aria-label or aria-labelledby naming text. Results axe marks as needing review leave the rule unknown.
- **Evidence:** measurement pointer. For each failing field or radio group: its selector, the page URL and the axe rule or group test it failed.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criteria 1.3.1 Info and Relationships and 4.1.2 Name, Role, Value, Level A](https://www.w3.org/TR/WCAG22/#info-and-relationships). Covers only the form part of 1.3.1: the relationship between a field and its label, and between grouped fields and their group label. Headings, lists and landmarks belong to the Structure layer. 4.1.2 is at https://www.w3.org/TR/WCAG22/#name-role-value. Whether the visible label says the right thing is judged by ACT-015 and by the Content layer.
- **Applies:** always; this rule is never n/a

## ACT-014

Every custom control has an accessible name and a valid role, and every ARIA state and property is allowed for its element and valid.

- **Method:** measured, by the check `name-role-value`
- **Threshold:** axe-core finds no violation of these rules: summary-name, aria-command-name, aria-tooltip-name, aria-roles, aria-deprecated-role, aria-allowed-attr, aria-prohibited-attr, aria-conditional-attr, aria-required-attr, aria-valid-attr, aria-valid-attr-value, aria-required-children, aria-required-parent, aria-hidden-focus, nested-interactive and duplicate-id-aria. Results axe marks as needing review leave the rule unknown.
- **Evidence:** measurement pointer. For each failing element: its selector, the page URL and the axe rule it failed.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 4.1.2 Name, Role, Value, Level A](https://www.w3.org/TR/WCAG22/#name-role-value). Link and button names also fall under 4.1.2, but they are CON-003 and CON-004 (axe-core's link-name, button-name and input-button-name rules), so a nameless link or button fails one rule, not two.
- **Applies:** always; this rule is never n/a

## ACT-015

Every form field shows a visible label or instruction, which stays visible while the user types, saying what to enter.

- **Method:** judged, in these steps:
  1. Take a screenshot of the page at 1280 CSS pixels wide, with each form visible.
  2. For each field, find visible text that says what to enter: a label, a legend for a group, or an instruction next to the field. Placeholder text counts only when the field's purpose stays clear once the placeholder disappears, as with a lone search box beside a visible Search button.
  3. Pass when every field has such text. Fail when a field's purpose is clear only from text that disappears while typing, from an icon with no visible text, or not at all.
- **Evidence:** screenshot or selector pointer. The screenshot region of the field with no visible label, and its selector.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 3.3.2 Labels or Instructions, Level A](https://www.w3.org/TR/WCAG22/#labels-or-instructions). This rule checks that labels and instructions are present. Whether their wording is clear belongs to the Content layer. Saying that a placeholder alone does not count, except where the purpose stays clear from context, is caliper's reading of the criterion; WCAG's Understanding document accepts a field whose purpose is clear from context without a visible label.
- **Applies:** always, except it is n/a when: The page has no form field.

## ACT-016

Every autocomplete attribute on the page holds a value that is valid for its field.

- **Method:** measured, by the check `autocomplete-valid`
- **Threshold:** axe-core's autocomplete-valid rule finds no violation: each autocomplete value is a token the HTML autofill specification defines (in a valid order, with optional section and shipping or billing prefixes), or on or off, and suits the field's input type. The rule is n/a when no rendered field has an autocomplete attribute. Whether a field that should carry a token does is judged by ACT-017.
- **Evidence:** measurement pointer. For each failing field: its selector, the page URL and its autocomplete value.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.3.5 Identify Input Purpose, Level AA](https://www.w3.org/TR/WCAG22/#identify-input-purpose)
- **Applies:** always, except it is n/a when: No rendered form field on the page has an autocomplete attribute.

## ACT-017

Every field that asks for information about the user carries the autocomplete value for its purpose.

- **Method:** judged, in these steps:
  1. List the form fields that collect information about the person using the page (not about someone else, such as a gift recipient or a new team member).
  2. For each, match its purpose to the list in WCAG 2.2 section 7, Input Purposes for User Interface Components (https://www.w3.org/TR/WCAG22/#input-purposes), such as name, email, tel, street-address, postal-code, username, current-password, new-password, bday or cc-number.
  3. Pass when every field whose purpose is on that list has an autocomplete attribute containing that token. Fail when any such field has no autocomplete attribute, has a different token, or has autocomplete="off".
- **Evidence:** selector or file pointer. The selector of the field, or the file and line where it is defined, with the purpose it collects.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.3.5 Identify Input Purpose, Level AA](https://www.w3.org/TR/WCAG22/#identify-input-purpose)
- **Applies:** always, except it is n/a when: No field on the page collects information about the user that matches a purpose in WCAG 2.2 section 7.

## ACT-018

When an input error is detected automatically, the field in error is identified and the error is described in text.

- **Method:** judged, in these steps:
  1. Decide from the page's markup and the source alone whether any input is checked automatically. It is when a field in a form without `novalidate` has `required`, `pattern`, `min`, `max`, `minlength` or a `type` the browser checks (such as `email`, `url`, `number` or `date`); when a script tests a field's value or validity before or after sending (an empty-value test, a regular expression, `checkValidity()`, `validity`); or when the source holds error text about a field's value, including text shown for an error the server returns about a field. A `maxlength` alone stops typing at the limit and reports no error, so it does not count. A message for a failure that is not about the input, such as the network or the server being unavailable, is not an input error and does not count. Server code counts only when it is in the source given; do not assume checks you cannot see. If nothing shows input being checked, the rule is n/a: WCAG 3.3.1 applies only if an input error is automatically detected.
  2. For each check found, find what the user sees when it fails: render the error state if a screenshot can be taken of it, otherwise read the code that renders it.
  3. Pass when every detected error is shown as text that names or sits with the field in error and says what is wrong. Fail when an error is shown only by colour, an icon or a border, when a general message does not say which field is wrong, or when the input is rejected with no message.
- **Evidence:** file or screenshot or selector pointer. The file and line where the error is shown, or a screenshot region of the error state, or the selector of the field.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 3.3.1 Error Identification, Level A](https://www.w3.org/TR/WCAG22/#error-identification). The wording of error messages is judged by the Content layer; this rule checks that the field is identified and a text description exists.
- **Applies:** always, except it is n/a when: Neither the page's markup, its scripts nor any error text in its source shows user input being checked: no constraint the browser enforces with an error (`required`, `pattern`, `min`, `max`, `minlength`, a checked `type`) outside a `novalidate` form, no script that tests a field's value, and no message about a field's value. A message for a failure that is not about the input, such as a network or server error, does not count.

## ACT-019

A submission that commits the user legally or financially, changes or deletes their stored data, or submits test answers can be reversed, is checked for errors with a chance to correct them, or can be reviewed and corrected before it is final.

- **Method:** judged, in these steps:
  1. From the page's markup and scripts, list every action that sends data to be stored or acted on, and put each in one group. Legal or financial: it places an order, pays, books, signs, subscribes or otherwise binds the user. Deletes stored data: it deletes a record, file, account or saved item the user can view and change, or replaces or clears many items at once. Test: it submits answers to a test or exam. Simple creation or editing: it saves a new item, or saves changes to one item, and deletes nothing. The last group is outside WCAG 3.3.4: its Understanding document says the intent is to prevent mass loss of data, not to require a confirmation for each save or for the simple creation or editing of documents and records. If every action is in the last group, or there is none, the rule is n/a.
  2. For each action in the other groups, look for at least one of the three ways the criterion can be met, using what the page and its source show. Reversible: a control or a stated means to undo, cancel or restore after submission, such as an Undo control in the code, a link to a deleted-items view, or text on the page giving a period in which an order can be cancelled. Checked: the code checks the entered data for input errors before it is accepted and leaves the entries in place to correct. Confirmed: before the submission is final, the code shows what will be submitted and lets the user confirm or go back and correct it, such as a review step, a confirmation dialog that runs before the request is sent, or a checkbox that must be ticked before the submit button works.
  3. If the page shows none of the three for an action, it has none; do not assume a server or another page provides one. Only when the page's own text or code says the action can be undone or is confirmed somewhere that is not in the source (for example 'You can restore it from Trash', with no Trash page given), leave the rule unknown and ask the user for that page, or how the action is undone.
  4. Pass when every action in the other groups has at least one. Fail when any has none, pointing to its control and the code that sends it.
- **Evidence:** file or selector or screenshot pointer. The action's control (selector or file and line) and what happens when it is used.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 3.3.4 Error Prevention (Legal, Financial, Data), Level AA](https://www.w3.org/TR/WCAG22/#error-prevention-legal-financial-data)
- **Applies:** always, except it is n/a when: The page has no action that causes a legal commitment or financial transaction, deletes stored data the user controls or replaces many items at once, or submits test responses; an action that only saves a new item or saves changes to one item counts as none of these.

## ACT-020

Information the user already gave earlier in the same process is filled in for them, or offered for them to select, when it is needed again.

- **Method:** judged, in these steps:
  1. Identify the process the page belongs to (a checkout, a sign-up, an application) and the earlier steps, from the source or the user flow in the design folder.
  2. List each field on this page that asks again for information entered or provided in an earlier step of the same process, such as a billing address after a delivery address.
  3. Pass when each such field is pre-filled or offers the earlier value to select (for example a 'same as delivery address' option). Re-entry is allowed when it is essential, needed for security (such as confirming a new password), or when the earlier information is no longer valid. Fail otherwise. If the earlier steps cannot be inspected, the rule is unknown.
- **Evidence:** selector or file pointer. The selector or file and line of the field that asks again, and the earlier step where the information was given.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 3.3.7 Redundant Entry, Level A](https://www.w3.org/TR/WCAG22/#redundant-entry)
- **Applies:** always, except it is n/a when: The page is not a later step of a multi-step process, or asks for nothing given earlier in it.

## ACT-021

Password, username and one-time-code fields accept pasted text.

- **Method:** measured, by the check `credential-paste`
- **Threshold:** For each rendered input of type password, or with an autocomplete value containing current-password, new-password, one-time-code or username, the script focuses it and dispatches a cancellable paste event carrying text, then a cancellable beforeinput event of type insertFromPaste. The field fails when the page cancels either. The rule is n/a when there is no such field.
- **Evidence:** measurement pointer. For each field that refuses paste: its selector, the page URL and which event was cancelled.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 3.3.8 Accessible Authentication (Minimum), Level AA](https://www.w3.org/TR/WCAG22/#accessible-authentication-minimum). The criterion names copy and paste as a mechanism that removes the need to transcribe; WCAG's Understanding document says that preventing paste fails the criterion unless an alternative is provided. The check does not look for such an alternative.
- **Applies:** always, except it is n/a when: The page has no rendered password, username or one-time-code field.

## ACT-022

No step of signing in requires remembering, transcribing or solving something, unless that step also offers another method or a mechanism that helps, or asks only to recognise objects or the user's own content.

- **Method:** judged, in these steps:
  1. List every step of the authentication process this page takes part in: sign-in, second factors, CAPTCHAs, recovery.
  2. For each step, decide whether it is a cognitive function test: remembering a password or code, transcribing characters (including typing a code sent elsewhere), spelling, calculating or solving a puzzle. Entering one's name, email address or phone number is not.
  3. A step that is such a test passes only when it also offers another method that is not a test (an emailed link, a passkey, a device prompt), or a mechanism that helps (password-manager autofill and paste work, which ACT-021 measures; a code that can be pasted), or the test is only to recognise common objects or content the user supplied.
  4. Pass when every step meets this. Fail when any step requires a cognitive function test with none of these.
- **Evidence:** file or selector or screenshot pointer. The step's control or challenge (selector, file and line, or screenshot region) and the test it requires.
- **Severity:** veto
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 3.3.8 Accessible Authentication (Minimum), Level AA](https://www.w3.org/TR/WCAG22/#accessible-authentication-minimum)
- **Applies:** always, except it is n/a when: The page takes no part in an authentication process.

## ACT-023

Content that appears on hover or focus can be dismissed without moving the pointer or focus, can be hovered over without disappearing, and stays until the user moves away or dismisses it.

- **Method:** judged, in these steps:
  1. In the source, find each element the page shows when a trigger receives hover or keyboard focus and hides when it loses them: custom tooltips, hover cards, sub-menus and other non-modal popups. Browser tooltips from the title attribute are exempt.
  2. For each, check three things in the code: Escape (or another way that does not move pointer or focus) hides it, unless it reports an input error or covers no other content; it stays visible while the pointer moves from the trigger onto it; and it is not hidden by a timer while the trigger keeps hover or focus.
  3. Pass when every such element meets all three that apply. Fail when any does not.
- **Evidence:** file or selector pointer. The file and line of the code that shows or hides the content, or the trigger's selector, and which of the three is missing.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.4.13 Content on Hover or Focus, Level AA](https://www.w3.org/TR/WCAG22/#content-on-hover-or-focus)
- **Applies:** always, except it is n/a when: The page shows no additional content, other than browser tooltips, when an element receives hover or focus.

## ACT-024

Changing the value of a field never opens a new page or window, submits a form, or moves focus, unless the user was told beforehand that it would.

- **Method:** judged, in these steps:
  1. In the source, find the change and input handlers on selects, check boxes, radio buttons, text fields and other controls that hold a value.
  2. For each, decide whether it navigates, opens a window or dialog, submits a form, moves focus to another control, or rearranges the page so much that it reads as a new page.
  3. Pass when none does, or when text before the control tells the user what will happen. Fail when any does without such text. Updating results or showing more fields in place is not a change of context.
- **Evidence:** file or selector pointer. The file and line of the handler that changes context, or the selector of the control.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 3.2.2 On Input, Level A](https://www.w3.org/TR/WCAG22/#on-input)
- **Applies:** always, except it is n/a when: The page has no control whose value the user can change.

## ACT-025

Every status message is exposed to assistive technology without taking focus, through a status, alert, log or progressbar role or an aria-live region.

- **Method:** judged, in these steps:
  1. List the status messages the page can show: text that reports the result of an action (saved, added to basket, 3 results), a waiting state (loading, sending), progress, or errors, and that appears without focus moving to it.
  2. For each, find the container it is written into and check that the container is in the page before the message is written, and has role status, alert, log or progressbar, or an aria-live attribute of polite or assertive (an output element also counts).
  3. Pass when every listed message has one. Fail when any appears in a container with none of these. A message that receives focus when it appears is not a status message and is not checked here.
- **Evidence:** file or selector pointer. The file and line, or selector, of the container the message is written into.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 4.1.3 Status Messages, Level AA](https://www.w3.org/TR/WCAG22/#status-messages). That the container must carry its role before the message is written follows the test procedure of WCAG technique ARIA22 (https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA22), not the criterion's text.
- **Applies:** always, except it is n/a when: The page shows no status message: no result, waiting, progress or error text appears without a change of focus or page.

## ACT-026

Every time limit the page sets can be turned off or adjusted to at least ten times its length beforehand, or extended at least ten times with at least 20 seconds to respond to a warning.

- **Method:** judged, in these steps:
  1. List each time limit the page sets: session time-outs, timed forms or quizzes, content that advances or redirects on a timer (including a meta refresh element), and reservations that expire.
  2. For each, check whether the user can turn it off before meeting it; or adjust it before meeting it to at least ten times the default; or is warned before it ends and given at least 20 seconds to extend it with a simple action, at least ten times.
  3. Limits that are part of a real-time event such as an auction, that are essential, or that are longer than 20 hours are exempt.
  4. Pass when every listed limit meets one option or exemption. Fail when any does not.
- **Evidence:** file pointer. The file and line where the time limit is set.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 2.2.1 Timing Adjustable, Level A](https://www.w3.org/TR/WCAG22/#timing-adjustable)
- **Applies:** always, except it is n/a when: The page sets no time limit.

## ACT-027

Anything that moves, blinks or scrolls on its own for more than five seconds alongside other content, and anything that updates on its own, can be paused, stopped or hidden.

- **Method:** judged, in these steps:
  1. List what starts moving, blinking, scrolling or updating without the user asking: carousels, tickers, animations, auto-playing video, live feeds and counters.
  2. For each moving, blinking or scrolling item that lasts more than five seconds and is shown alongside other content, and for each auto-updating item shown alongside other content, find a control that pauses, stops or hides it (for auto-updating content, a control over how often it updates also counts).
  3. Movement that is essential to the activity, and an animation shown only while the page loads and cannot be used, are exempt.
  4. Pass when every listed item has such a control. Fail when any does not.
- **Evidence:** selector or file or screenshot pointer. The selector, file and line, or screenshot region of the moving or updating content.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 2.2.2 Pause, Stop, Hide, Level A](https://www.w3.org/TR/WCAG22/#pause-stop-hide)
- **Applies:** always, except it is n/a when: Nothing on the page moves, blinks, scrolls or updates on its own.

## ACT-028

Audio that plays automatically for more than 3 seconds can be paused or stopped, or its volume set separately from the system volume.

- **Method:** judged, in these steps:
  1. Find audio and video elements with the autoplay attribute that are not muted, and scripts that start sound when the page loads (play() calls, Web Audio).
  2. For each that plays sound for more than 3 seconds, find a control on the page that pauses or stops it, or sets its volume apart from the system volume (the browser's own media controls count).
  3. Pass when each has such a control. Fail when any has none.
- **Evidence:** selector or file pointer. The selector of the media element, or the file and line that starts the sound.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.4.2 Audio Control, Level A](https://www.w3.org/TR/WCAG22/#audio-control). axe-core's no-autoplay-audio rule reports this only for review, since a page may provide its own controls, so the rule is judged.
- **Applies:** always, except it is n/a when: Nothing on the page plays sound automatically: no unmuted media element has autoplay and no script starts sound when the page loads.

## ACT-029

Nothing on the page flashes more than three times in any one second, unless the flashing stays below the general flash and red flash thresholds.

- **Method:** judged, in these steps:
  1. List what can flash: CSS animations and transitions that repeat, scripts that toggle visibility, colour or brightness on a timer, animated images, video and canvas animation.
  2. For each CSS or script animation, read its timing: a flash is a pair of opposite changes in brightness (light to dark and back, or a saturated red transition). Fail when it produces more than three flashes in any one second over an area larger than WCAG's threshold (for typical web content, a 341 by 256 pixel rectangle at 1024 by 768 approximates the 10 degree field, and the threshold is 25% of it).
  3. For video, animated images and canvas, the frames cannot be read from code: unless the source or its provider states that it has been checked against the thresholds, leave the rule unknown and say which item needs checking.
  4. Pass when no listed item can exceed three flashes in a second over that area.
- **Evidence:** file or selector pointer. The file and line of the animation, or the selector of the flashing element, with its flash rate.
- **Severity:** veto
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 2.3.1 Three Flashes or Below Threshold, Level A](https://www.w3.org/TR/WCAG22/#three-flashes-or-below-threshold). The thresholds are defined at https://www.w3.org/TR/WCAG22/#dfn-general-flash-and-red-flash-thresholds. Flashing can trigger seizures, which is why this rule is a veto.
- **Applies:** always, except it is n/a when: Nothing on the page flashes: no repeating animation that changes brightness or colour, no animated image, no video and no canvas animation.

## ACT-030

While the page waits for data or for an action to finish it shows that it is waiting, and afterwards it shows whether the result was a success, empty or a failure.

- **Method:** judged, in these steps:
  1. In the source, list each operation that waits: data loaded from a server, form submissions, uploads, and other actions that call the network or run in the background.
  2. For each, check that the page shows a waiting state from the start of the operation until it ends (a spinner, progress bar, skeleton, or the triggering control showing that it is busy).
  3. Then check that each possible outcome has its own visible state: success (the result, or a confirmation), empty (for loads that can return nothing, a message that there is nothing, distinct from the waiting state), and failure (a message, distinct from empty).
  4. Pass when every listed operation has the waiting state and a distinct state for each outcome. Fail when an operation shows nothing while waiting, or when two outcomes look the same (an empty list on failure, a spinner that never ends).
- **Evidence:** file or screenshot or selector pointer. The file and line of the operation whose state is missing, or a screenshot region showing the confusing state.
- **Severity:** major
- **Quality:** none
- **Source:** [Nielsen Norman Group, 10 Usability Heuristics for User Interface Design, Heuristic 1: Visibility of System Status](https://www.nngroup.com/articles/ten-usability-heuristics/). The heuristic asks that users are always kept informed through feedback within a reasonable time; it states no duration. Splitting outcomes into success, empty and failure is caliper's reading of it.
- **Applies:** always, except it is n/a when: The page never waits for data or for an action to finish.

## ACT-031

When an action or a load fails, the page says so where the user is working, keeps what the user entered, and offers a way to try again or another way forward.

- **Method:** judged, in these steps:
  1. For each operation listed for ACT-030, find the failure path in the code: network errors, server errors and rejected submissions.
  2. Check three things: the failure is shown next to the part of the page that failed, or in a message that names it; any input the user typed or selected is still there afterwards; and there is a retry control or a stated next step (such as contact support, or go back).
  3. Pass when every failure path meets all three. Fail when any failure is silent, clears the user's input, or leaves no way forward.
- **Evidence:** file or screenshot or selector pointer. The file and line of the failure path, or a screenshot region of the failure state, and which of the three is missing.
- **Severity:** major
- **Quality:** none
- **Source:** [Nielsen Norman Group, 10 Usability Heuristics for User Interface Design, Heuristic 9: Help Users Recognize, Diagnose, and Recover from Errors](https://www.nngroup.com/articles/ten-usability-heuristics/). The heuristic asks that errors precisely indicate the problem and constructively suggest a solution. Keeping the user's input after a failure is caliper's reading of recovery; the heuristic does not state it. The wording of the message belongs to the Content layer.
- **Applies:** always, except it is n/a when: The page has no operation that can fail: it loads nothing after the first render and sends nothing.

## ACT-032

Every destructive action can be undone or asks for confirmation first, and every dialog, overlay or multi-step flow can be left without finishing it.

- **Method:** judged, in these steps:
  1. List the destructive actions on the page: deleting, discarding unsaved work, overwriting, cancelling a subscription or an order, removing someone's access.
  2. For each, check that it can be undone afterwards (an undo control, a restorable bin) or that it asks for confirmation that names what will be lost before it happens.
  3. List the dialogs, overlays, drawers and multi-step flows the page can open, and check that each has a visible control to leave it without completing it (close, cancel, back).
  4. Pass when every destructive action and every dialog, overlay or flow meets its check. Fail when any does not.
- **Evidence:** file or selector or screenshot pointer. The control of the destructive action, or the dialog or flow with no way out, as a selector, file and line, or screenshot region.
- **Severity:** major
- **Quality:** none
- **Source:** [Nielsen Norman Group, 10 Usability Heuristics for User Interface Design, Heuristic 3: User Control and Freedom, and Heuristic 5: Error Prevention](https://www.nngroup.com/articles/ten-usability-heuristics/). Heuristic 3 asks for a clearly marked way to leave an unwanted action and support for undo; heuristic 5 asks for a confirmation option before users commit to an action. Neither states thresholds.
- **Applies:** always, except it is n/a when: The page has no destructive action and opens no dialog, overlay or multi-step flow.
