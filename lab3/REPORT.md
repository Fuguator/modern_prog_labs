# Lab 3 report

Name: Fuad Abbasov

## 1. Test output

Paste what your file (`.ts` or `.py`) printed, from the `STEP 1` line to the last line.

```
PASS  STEP 1   15/15
PASS  STEP 2   7/7
PASS  STEP 3   9/9
PASS  STEP 4   8/8

DONE
```

## 2. if

`if 2 > 1 then 1 else "a" * 2` gives `1`, although `"a" * 2` has no rule.

Which line of your `if` case keeps the else branch from running? Write the rule E-IfTrue and show that the else expression is in none of its premises.

In `evaluate` (`lab3/01_minilang_interpreter.py`, lines 372–374):

```python
if as_bool(evaluate(cond, env)):
    return evaluate(then, env)
return evaluate(else_, env)
```

Line 373 (`return evaluate(then, env)`) returns immediately when the condition evaluates to `True`, so line 374 (`return evaluate(else_, env)`) is never executed.

Rule **E-IfTrue**:

```
E ⊢ e1 ⇓ true    E ⊢ e2 ⇓ v
─────────────────────────────  (E-IfTrue)
E ⊢ if e1 then e2 else e3 ⇓ v
```

The premises only evaluate `e1` (the condition) and `e2` (the `then` branch). The `else` expression `e3` does not appear in any premise—only in the conclusion—so it is never evaluated when `e1` evaluates to `true`.

## 3. let

`let x = 10 in (let x = x + 1 in x) + x` reads `x` three times. For each read: the environment at that moment, and the value.

|read|E|value|
|---|---|---|
|`x + 1`|`{x: 10}`|`10`|
|inner body `x`|`{x: 11}`|`11`|
|last `+ x`|`{x: 10}`|`10`|

Value of the whole program: `21`

Which line of your `let` case keeps `x = 10` alive for the last read?

Line 377: `return evaluate(body, {**env, name: v})`. Creating a fresh copy `{**env, name: v}` instead of mutating `env` in place leaves the outer `env` (`{x: 10}`) unchanged when evaluation returns to the outer `+ x`.

## 4. run

`run("x + 1")` throws `CheckError`. `evaluate(parse("x + 1"), {})` throws `Stuck`. Why not the same class?

They represent failures from two different stages of the pipeline:

- `CheckError` is a static (type-checking) error raised by `check()` before execution starts. In `run("x + 1")`, `check(e, {})` runs first and rejects the program because `x` is unbound in `Γ = {}`, so `evaluate` is never called.
- `Stuck` is a dynamic (run-time) error raised by `evaluate()` when no evaluation rule applies. Calling `evaluate(parse("x + 1"), {})` skips `check()`, so evaluation runs and gets stuck trying to look up `x` in `E = {}`.

Keeping them as separate exception classes distinguishes static rejection from a run-time stuck state.

Why can `run` never throw `Stuck`, as long as `check` is sound?

Type soundness guarantees that any expression well-typed under `Γ = {}` will not get stuck when evaluated under `E = {}` (every variable read is bound in `E`, every operator receives values of the expected tags, and every `if` condition evaluates to a `bool`). Because `run` always runs `check(e, {})` first and only proceeds to `evaluate(e, {})` if type checking succeeds, `evaluate` can never reach a state where no rule applies, so `Stuck` can never be raised.