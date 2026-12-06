# Building a token proposal

A token is a value with a name. The name says what the value is for, so code that uses it keeps working when the value changes. The Design Tokens Format Module (W3C Design Tokens Community Group, https://www.designtokens.org/tr/2025.10/format/) defines a JSON format for tokens; use it only if the project already does or asks for it, and otherwise write tokens in the format the project already uses.

## Start from what exists

- Every proposed value comes from the inventory or from an existing token, unless a check below forces a change. A token set invented from nothing leaves every existing value as drift.
- Merge near-duplicates: colours that a person cannot tell apart side by side, and lengths one or two pixels apart. Keep the value used most, unless it fails a contrast check. List each merge so the user sees what changes on screen.
- A value used once may be a mistake rather than a need. Ask before giving it a token.

## Name by role

- Two levels work for most projects: base values named by what they are (`blue-600`, `space-4`) and role tokens named by what they do (`color-text`, `color-surface`, `color-border-field`, `space-gap-related`) that point to the base values. Code uses role tokens. A theme, such as dark mode, then changes only the role tokens.
- A project too small for two levels can use role tokens alone. Say which you chose and why.
- Keep the project's existing naming pattern (case, separators, prefixes) even where you would choose another.
- Give spacing tokens names containing `space`, `spacing`, `gap` or `gutter`. The gate rule INF-013 recognises spacing tokens by those words; under other names it cannot tell them apart from other lengths and reports itself not applicable.

## Spacing and type scales

Use the steps the project already uses most. No standard sets the number of steps or the ratio between them, so do not cite one; state the steps you chose and which literals map to each. Within a component, related items take a smaller step than the gap between groups (rule INF-015).

## Contrast checks

Every pair below must meet its ratio in each theme. These numbers are WCAG 2.2's:

| Pair | Required | Rule |
|---|---|---|
| Body text role on each surface role it is used on | 4.5:1 | INF-001 (WCAG 1.4.3) |
| Large text (18 point, which is 24 CSS px, or 14 point bold, about 18.7 CSS px) on its surface | 3:1 | INF-001 |
| Link colour against the body text colour, when links are not underlined | 3:1 | INF-007 (WCAG 1.4.1, technique G183) |
| Field border or fill against the surface behind it | 3:1 | INF-009 (WCAG 1.4.11) |
| Icon colours and state indicators against their surface | 3:1 | INF-010 (WCAG 1.4.11) |

Compute ratios rather than estimating them. With Node, for two hex colours:

```
node -e 'const L=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4);return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]};const [a,b]=process.argv.slice(1).map(L).sort((x,y)=>y-x);console.log(((a+0.05)/(b+0.05)).toFixed(2))' '#767676' '#ffffff'
```

Write six-digit hex values; convert other formats first.

## The proposal

For each category, a table: token name, value, what it is for, the literals it replaces (value and count), and any merge. Then the exact text to add to the token file, then the open questions. Record in `decisions.md` what was decided, the reason, and the alternatives rejected.
