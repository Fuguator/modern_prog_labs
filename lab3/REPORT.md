# Lab 3 report

Name:

## 1. Test output

Paste what your file (`.ts` or `.py`) printed, from the `STEP 1` line to the last line.

```
(paste here)
```

## 2. if

`if 2 > 1 then 1 else "a" * 2` gives `1`, although `"a" * 2` has no rule.

Which line of your `if` case keeps the else branch from running? Write the rule E-IfTrue and show that the else expression is in none of its premises.

## 3. let

`let x = 10 in (let x = x + 1 in x) + x` reads `x` three times. For each read: the environment at that moment, and the value.

| read | E | value |
| --- | --- | --- |
| `x + 1` | | |
| inner body `x` | | |
| last `+ x` | | |

Value of the whole program:

Which line of your `let` case keeps `x = 10` alive for the last read?

## 4. run

`run("x + 1")` throws `CheckError`. `evaluate(parse("x + 1"), {})` throws `Stuck`. Why not the same class?

Why can `run` never throw `Stuck`, as long as `check` is sound?
