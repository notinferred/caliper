# Verdict rule

How a gate turns rule states into one verdict. The script `scripts/lib/verdict.mjs` applies this rule; this file states it in words so that a report can explain it. Never compute a verdict by hand: run the scripts and report what they print.

## Rule states

Every rule a gate checks ends in exactly one state.

| State | Meaning |
|---|---|
| `pass` | The rule's statement is true for the target, shown by a measurement or by a judged finding that says what was inspected |
| `fail` | The statement is false, and at least one evidence pointer shows where (see `evidence.md`) |
| `unknown` | Not decided: the check could not run, nobody judged the rule, or the finding was rejected for missing or broken evidence |
| `n/a` | The rule does not apply. Allowed only when the rule has a `not_applicable_when` condition and the finding says why it holds |

There is no partial state and no score. If a rule cannot be decided as pass or fail, it is `unknown`, never a guess.

## The rule

Consider only applicable rules: drop rules that are `n/a` and rules covered by a valid exception. Then check, in this order, and stop at the first that holds:

1. **BLOCK** if any veto rule is `fail`.
2. **UNDECIDED** if any veto or major rule is `unknown`.
3. **FIX** if any major rule is `fail`.
4. **SHIP** otherwise. Minor failures are listed with a SHIP verdict; they do not stop it.

The order matters: a veto failure blocks even when other rules are unknown, since one verified veto failure is enough to stop a release. A minor rule never changes the verdict, but it is still reported.

## Exceptions

An exception is the owner's written acceptance that a rule may fail for a given target until a given date. Exceptions live in the project's `exceptions.md` (format in `shared-files.md`).

- Only major and minor rules can be excepted. An exception naming a veto rule is rejected, because a veto marks something that must not ship.
- An exception applies when its rule is in the audit, its scope matches the audit target, and its expiry date is on or after the audit date. Past its expiry date it no longer applies, so accepted failures cannot sit unnoticed.
- A rule under a valid exception is still reported, labelled `excepted`, with its real state. It does not count toward the verdict.

## Coverage line and pass rate

Every audit prints the verdict and then one coverage line, for example:

```
Verdict: FIX
Coverage: 3 of 3 rules checked (2 measured, 1 judged); none unknown; intent: no intent on file.
```

The coverage line counts rules checked (any state other than `unknown`), split into measured and judged; n/a and excepted counts when there are any; each unknown rule with the reason; and whether the Intent files were on file.

The pass rate (passed out of decided, excepted rules left out) is printed for following a trend over time. It never feeds the verdict.

## Exit codes

| Script | 0 | 1 | 2 |
|---|---|---|---|
| `scripts/measure/run.mjs` and each check | ran, no failures | ran, failures found | could not run, or could not decide a rule |
| `scripts/audit.mjs`, `scripts/verdict.mjs` | SHIP | FIX or BLOCK | UNDECIDED, or the input could not be read |
