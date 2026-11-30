// MPLT Lab 3 - 01 INTERPRETER: write evaluate() and run()      (35 min)
//
// You get the Lab 2 parser, extended with let (Lecture 6), and the type checker with T-Let (Lecture 4). Both work.
// Your job: the second operation on the same tree. check() answers "what type, for every run".
// evaluate() answers "what value, for this run". Then run() = parse, check, evaluate.
//
// Run it: Playground: press Run. Local: npm test (or npm run lab3).
// The tests at the bottom print one line per step. You are done when the last line is: DONE
//
//   Step 1  Literals, variables, arithmetic, comparison: E-Int, E-Str, E-Var, E-Add, E-Sub, E-Mul, E-Gt.
//           A wrong tag at run time is not a CheckError: it is Stuck (no rule applies). asInt and asBool
//           are given and throw Stuck. Never let the host language decide ("1" + 1 is "11" in JavaScript,
//           it is Stuck in MiniLang).
//   Step 2  if: E-IfTrue and E-IfFalse. Exactly one branch is evaluated; the other stays in the tree untouched.
//   Step 3  let: E-Let. The initializer runs in the outer E, the body in a fresh copy { ...env, [name]: v }.
//           E itself must not change.
//   Step 4  run(src): parse, then check, then evaluate. Each stage has its own error class, and a failure
//           stops the pipeline: evaluate never starts for a rejected program.
//
// Rules: do not edit anything below the INSTRUCTOR ZONE line. Do not use any, as, ! or @ts-ignore.

// =====================================================================================
// STUDENT ZONE
// =====================================================================================

// ---------- Grammar (EBNF). Lab 2, plus let ----------
//   expr    = "let" IDENT "=" expr "in" expr
//           | "if" expr "then" expr "else" expr
//           | compare ;
//   compare = sum [ ">" sum ] ;
//   sum     = term { ("+" | "-") term } ;
//   term    = primary { "*" primary } ;
//   primary = INT | STRING | IDENT | "(" expr ")" ;
//
// Pipeline:  source text --tokenize--> Token[] --parse--> Expr --check--> Type
//                                                               \--evaluate--> Value      (today)

// ---------- AST: the Lab 2 Expr type, plus let ----------
type Expr =
  | { kind: "int"; value: number }
  | { kind: "str"; value: string }
  | { kind: "var"; name: string }
  | { kind: "add"; left: Expr; right: Expr }
  | { kind: "sub"; left: Expr; right: Expr }
  | { kind: "mul"; left: Expr; right: Expr }
  | { kind: "gt"; left: Expr; right: Expr }
  | { kind: "if"; cond: Expr; then: Expr; else: Expr }
  | { kind: "let"; name: string; value: Expr; body: Expr };

// ---------- Lexer (Lab 2, plus "=" and the keywords let, in) ----------
type Token = { kind: string; text: string; pos: number };

const RULES: [string, RegExp][] = [
  ["ws",    /\s+/y],
  ["int",   /[0-9]+/y],
  ["ident", /[A-Za-z_]\w*/y],
  ["str",   /"[^"]*"/y],
  ["+",     /\+/y],
  ["-",     /-/y],
  ["*",     /\*/y],
  [">",     />/y],
  ["=",     /=/y],
  ["(",     /\(/y],
  [")",     /\)/y],
];
const KW = new Set(["if", "then", "else", "let", "in"]);

function tokenize(src: string): Token[] {
  const out: Token[] = [];
  let pos = 0;
  while (pos < src.length) {
    const t = matchAt(src, pos);
    if (t.kind !== "ws") out.push(t);
    pos += t.text.length;
  }
  out.push({ kind: "eof", text: "", pos });
  return out;
}

function matchAt(src: string, pos: number): Token {
  for (const [kind, re] of RULES) {
    re.lastIndex = pos; // sticky: match at pos
    const m = re.exec(src);
    if (m === null) continue;
    const k = kind === "ident" && KW.has(m[0]) ? m[0] : kind;
    return { kind: k, text: m[0], pos };
  }
  throw new Error(`bad character '${src[pos]}' at ${pos}`);
}

// ---------- Parser (Lab 2 solution, plus let) ----------
class Parser {
  private i = 0;
  private tokens: Token[];
  constructor(tokens: Token[]) { this.tokens = tokens; }

  peek(): Token { return this.tokens[this.i]; }
  next(): Token { return this.tokens[this.i++]; }

  expect(kind: string): Token {
    const t = this.next();
    if (t.kind !== kind)
      throw new Error(`expected ${kind} at ${t.pos}`);
    return t;
  }
}

function parse(src: string): Expr {
  const p = new Parser(tokenize(src));
  const e = parseExpr(p);
  p.expect("eof");
  return e;
}

// expr = "let" IDENT "=" expr "in" expr | "if" expr "then" expr "else" expr | compare ;
function parseExpr(p: Parser): Expr {
  if (p.peek().kind === "let") {
    p.next();
    const name = p.expect("ident").text;
    p.expect("=");
    const value = parseExpr(p);
    p.expect("in");
    return { kind: "let", name, value, body: parseExpr(p) };
  }
  if (p.peek().kind !== "if") return parseCompare(p);
  p.next();
  const cond = parseExpr(p);
  p.expect("then");
  const thenE = parseExpr(p);
  p.expect("else");
  return { kind: "if", cond, then: thenE, else: parseExpr(p) };
}

// compare = sum [ ">" sum ] ;
function parseCompare(p: Parser): Expr {
  const left = parseSum(p);
  if (p.peek().kind !== ">") return left;
  p.next();
  return { kind: "gt", left, right: parseSum(p) };
}

// sum = term { ("+" | "-") term } ;
function parseSum(p: Parser): Expr {
  let left = parseTerm(p);
  while (p.peek().kind === "+" || p.peek().kind === "-") {
    const op = p.next().kind;
    const right = parseTerm(p);
    left = op === "+" ? { kind: "add", left, right } : { kind: "sub", left, right };
  }
  return left;
}

// term = primary { "*" primary } ;
function parseTerm(p: Parser): Expr {
  let left = parsePrimary(p);
  while (p.peek().kind === "*") {
    p.next();
    left = { kind: "mul", left, right: parsePrimary(p) };
  }
  return left;
}

// primary = INT | STRING | IDENT | "(" expr ")" ;
function parsePrimary(p: Parser): Expr {
  const t = p.next();
  switch (t.kind) {
    case "int":   return { kind: "int", value: Number(t.text) };
    case "str":   return { kind: "str", value: t.text.slice(1, -1) };
    case "ident": return { kind: "var", name: t.text };
    case "(": { const e = parseExpr(p); p.expect(")"); return e; }
    default: throw new Error(`unexpected ${t.kind} at ${t.pos}`);
  }
}

// ---------- Static semantics:  Γ ⊢ e : T   (Lab 1 and Lab 2 rules, plus T-Let) ----------
type Type = "int" | "string" | "bool";
type Env = { [variable: string]: Type | undefined };   // Γ: name → type
class CheckError extends Error {}

function assertNever(x: never): never {
  throw new Error("no case for: " + JSON.stringify(x));
}

function check(e: Expr, env: Env): Type {
  switch (e.kind) {
    case "int": // T-Int
      return "int";
    case "str": // T-Str
      return "string";
    case "var": { // T-Var
      const t = env[e.name];
      if (t === undefined) throw new CheckError(`unbound variable '${e.name}'`);
      return t;
    }
    case "add": { // T-Add-Int and T-Add-Str
      const l = check(e.left, env);
      const r = check(e.right, env);
      if (l === "int" && r === "int") return "int";
      if (l === "string" && r === "string") return "string";
      throw new CheckError(`'+' needs int + int or string + string, got ${l} + ${r}`);
    }
    case "sub":
    case "mul": { // T-Sub and T-Mul
      const l = check(e.left, env);
      const r = check(e.right, env);
      if (l !== "int" || r !== "int") throw new CheckError(`'${e.kind}' needs int, int, got ${l}, ${r}`);
      return "int";
    }
    case "gt": { // T-Gt
      const l = check(e.left, env);
      const r = check(e.right, env);
      if (l !== "int" || r !== "int") throw new CheckError(`'>' needs int > int, got ${l} > ${r}`);
      return "bool";
    }
    case "if": { // T-If: both branches, one common type
      const c = check(e.cond, env);
      if (c !== "bool") throw new CheckError(`if condition must be bool, got ${c}`);
      const t1 = check(e.then, env);
      const t2 = check(e.else, env);
      if (t1 !== t2) throw new CheckError(`if branches differ: then is ${t1}, else is ${t2}`);
      return t1;
    }
    case "let": { // T-Let: initializer in Γ, body in Γ, x : T1
      const t1 = check(e.value, env);
      return check(e.body, { ...env, [e.name]: t1 });
    }
    default:
      return assertNever(e);
  }
}

// ---------- Dynamic semantics:  E ⊢ e ⇓ v   (Lecture 6) ----------
type Value = number | string | boolean;                 // int, string, bool at run time
type VEnv = { [variable: string]: Value | undefined };  // E: name → value
class Stuck extends Error {}                            // no evaluation rule applies

// The tag of a value, in MiniLang's words. Useful in Stuck messages.
function tag(v: Value): Type {
  return typeof v === "number" ? "int" : typeof v === "string" ? "string" : "bool";
}

// Dynamic tag checks. They keep JavaScript's own rules ("1" + 1, if (0)) out of MiniLang.
function asInt(v: Value): number {
  if (typeof v !== "number") throw new Stuck(`expected int, got ${tag(v)} ${JSON.stringify(v)}`);
  return v;
}
function asBool(v: Value): boolean {
  if (typeof v !== "boolean") throw new Stuck(`expected bool, got ${tag(v)} ${JSON.stringify(v)}`);
  return v;
}

// Marks a step you have not written yet. Replace every todo(...) with real code.
function todo(step: string): never {
  throw new Error(`TODO ${step}`);
}

// One evaluation rule is one case. Two cases are given; the rest are yours.
function evaluate(e: Expr, env: VEnv): Value {
  switch (e.kind) {
    case "int": // E-Int: a literal evaluates to itself
      return e.value;
    case "str": // E-Str
      return todo("Step 1: E-Str");
    case "var": { // E-Var: look the name up in E
      const v = env[e.name];
      if (v === undefined) throw new Stuck(`unbound variable '${e.name}'`);
      return v;
    }
    case "add": // E-Add: int + int, or string + string. Anything else: throw new Stuck(...)
      return todo("Step 1: E-Add");
    case "sub": // E-Sub: asInt(...) - asInt(...)
      return todo("Step 1: E-Sub");
    case "mul": // E-Mul
      return todo("Step 1: E-Mul");
    case "gt": // E-Gt: the result is a boolean value
      return todo("Step 1: E-Gt");
    case "if": // E-IfTrue / E-IfFalse: evaluate the condition, then exactly one branch
      return todo("Step 2: E-IfTrue / E-IfFalse");
    case "let": // E-Let: initializer in env, body in a fresh copy of env
      return todo("Step 3: E-Let");
    default:
      return assertNever(e);
  }
}

// Step 4. The three stages, each with its own empty environment: {} for Γ, {} for E.
function run(src: string): Value {
  return todo("Step 4: run = parse, check, evaluate");
}

// ---------- Try it (edit freely) ----------
const tryIt = 'let age = 20 in let name = "Ada" in if age > 18 then name else "minor"';
console.log("tree:  ", show(parse(tryIt)));
console.log("type:  ", describe(() => check(parse(tryIt), {})));
console.log("value: ", describe(() => evaluate(parse(tryIt), {})));
console.log("");

// =====================================================================================
// INSTRUCTOR ZONE: DO NOT EDIT BELOW THIS LINE. These tests decide when a step is done.
// =====================================================================================

// show() prints a tree with full parentheses, for example ((1 + 2) > 3).
type ShowNode = {
  kind: string;
  value?: unknown;
  name?: unknown;
  left?: ShowNode;
  right?: ShowNode;
  cond?: ShowNode;
  then?: ShowNode;
  else?: ShowNode;
  body?: ShowNode;
};

function opSymbol(kind: string): string {
  switch (kind) {
    case "add": return "+";
    case "sub": return "-";
    case "mul": return "*";
    case "gt": return ">";
    default: return "?" + kind;
  }
}

function isNode(x: unknown): x is ShowNode {
  return typeof x === "object" && x !== null && "kind" in x;
}

function show(n: ShowNode): string {
  if (n.kind === "str") return JSON.stringify(n.value);
  if (n.kind === "int") return String(n.value);
  if (n.kind === "var") return String(n.name);
  if (n.kind === "if" && n.cond !== undefined && n.then !== undefined && n.else !== undefined)
    return `(if ${show(n.cond)} then ${show(n.then)} else ${show(n.else)})`;
  if (n.kind === "let" && isNode(n.value) && n.body !== undefined)
    return `(let ${String(n.name)} = ${show(n.value)} in ${show(n.body)})`;
  if (n.left !== undefined && n.right !== undefined)
    return `(${show(n.left)} ${opSymbol(n.kind)} ${show(n.right)})`;
  return `<unknown node ${JSON.stringify(n)}>`;
}

function messageOf(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

// Names an outcome: the value, or the class of the error. Used by "Try it" and by the tests.
function describe(f: () => Value): string {
  try {
    return JSON.stringify(f());
  } catch (err) {
    if (err instanceof CheckError) return "CheckError: " + err.message;
    if (err instanceof Stuck) return "Stuck: " + err.message;
    return "Error: " + messageOf(err);
  }
}

type Group = "STEP 1" | "STEP 2" | "STEP 3" | "STEP 4";
type Row =
  | { group: Group; src: string; value: Value }                                  // evaluate(parse(src), RHO) gives this value
  | { group: Group; src: string; stuck: true }                                   // evaluate(parse(src), RHO) throws Stuck
  | { group: Group; src: string; run: Value }                                    // run(src) gives this value
  | { group: Group; src: string; runFails: string };                             // run(src) fails, and the message starts like this. Never Stuck.

// E for the evaluate tests. Lab 2 checked under Γ = { x: int, age: int, name: string };
// the same names now carry values instead of types.
const RHO: VEnv = { x: 10, age: 20, name: "Ada" };

const TESTS: Row[] = [
  // Step 1: literals, variables, arithmetic, comparison. Evaluated directly, no checker in front.
  { group: "STEP 1", src: "42", value: 42 },
  { group: "STEP 1", src: "\"hi\"", value: "hi" },
  { group: "STEP 1", src: "x", value: 10 },
  { group: "STEP 1", src: "x + 5", value: 15 },
  { group: "STEP 1", src: "name + \"!\"", value: "Ada!" },
  { group: "STEP 1", src: "8 - 3 - 2", value: 3 },
  { group: "STEP 1", src: "1 + 2 * 3", value: 7 },
  { group: "STEP 1", src: "age > 18", value: true },
  { group: "STEP 1", src: "2 * 3 > 7", value: false },
  { group: "STEP 1", src: "y + 1", stuck: true },
  { group: "STEP 1", src: "name + 1", stuck: true },     // JavaScript would say "Ada1"
  { group: "STEP 1", src: "\"3\" * 2", stuck: true },    // JavaScript would say 6
  { group: "STEP 1", src: "name > 1", stuck: true },
  { group: "STEP 1", src: "1 - (2 > 1)", stuck: true },  // JavaScript would say 0

  // Step 2: if evaluates the condition and exactly one branch.
  { group: "STEP 2", src: "if age > 18 then name else \"minor\"", value: "Ada" },
  { group: "STEP 2", src: "if age > 30 then name else \"minor\"", value: "minor" },
  { group: "STEP 2", src: "if 2 > 1 then 1 else \"a\" * 2", value: 1 },          // the else branch has no rule, and is never visited
  { group: "STEP 2", src: "if 1 > 2 then \"a\" * 2 else 0", value: 0 },
  { group: "STEP 2", src: "if 1 > 2 then 1 else \"a\" * 2", stuck: true },       // now it is visited
  { group: "STEP 2", src: "if 1 then 2 else 3", stuck: true },                   // JavaScript would say 2
  { group: "STEP 2", src: "if age > 18 then 1 else \"one\"", value: 1 },          // ill-typed, but the evaluator does not care

  // Step 3: let binds in a fresh copy of E. The outer E is unchanged.
  { group: "STEP 3", src: "let y = 5 in y * 2", value: 10 },
  { group: "STEP 3", src: "let y = 5 in y + x", value: 15 },
  { group: "STEP 3", src: "let x = 1 in x", value: 1 },                          // shadows x = 10
  { group: "STEP 3", src: "let x = 1 in let x = \"s\" in x + \"!\"", value: "s!" },  // the newest binding wins
  { group: "STEP 3", src: "let x = x * 2 in x", value: 20 },                     // the initializer sees the OUTER x
  { group: "STEP 3", src: "let x = 10 in (let x = x + 1 in x) + x", value: 21 }, // the trace from Lecture 6
  { group: "STEP 3", src: "(let k = 2 in k) + k", stuck: true },                 // k must not leak out of its let
  { group: "STEP 3", src: "let k = 2 in (let k = k + 1 in k) + (let k = k * 10 in k)", value: 23 },
  { group: "STEP 3", src: "let y = y in y", stuck: true },

  // Step 4: run = parse, check, evaluate. Empty environments. Each failure has its own class.
  { group: "STEP 4", src: "let age = 20 in let name = \"Ada\" in if age > 18 then name else \"minor\"", run: "Ada" },
  { group: "STEP 4", src: "let age = 17 in let name = \"Ada\" in if age > 18 then name else \"minor\"", run: "minor" },
  { group: "STEP 4", src: "let x = 10 in (let x = x + 1 in x) + x", run: 21 },
  { group: "STEP 4", src: "if 1 >", runFails: "Error: unexpected eof at 6" },     // a parse error stops everything
  { group: "STEP 4", src: "if 2 > 1 then 10 else \"minor\"", runFails: "CheckError: if branches differ" },        // would evaluate to 10; rejected anyway
  { group: "STEP 4", src: "(if 2 > 1 then 10 else \"minor\") + 1", runFails: "CheckError: if branches differ" },  // never reaches evaluate
  { group: "STEP 4", src: "x + 1", runFails: "CheckError: unbound variable 'x'" },  // run starts from {}: unbound is a CheckError here, not Stuck
  { group: "STEP 4", src: "1 + \"a\"", runFails: "CheckError: '+' needs" },       // the checker gets there first
];

function isStuck(f: () => Value): { ok: boolean; got: string } {
  try {
    return { ok: false, got: "no error, value " + JSON.stringify(f()) };
  } catch (err) {
    if (err instanceof Stuck) return { ok: true, got: "Stuck: " + err.message };
    if (err instanceof CheckError) return { ok: false, got: "CheckError: " + err.message };
    return { ok: false, got: "Error: " + messageOf(err) };
  }
}

// Runs one row and reports what was expected and what the code produced.
function runRow(row: Row): { ok: boolean; expected: string; got: string } {
  if ("value" in row) {
    const got = describe(() => evaluate(parse(row.src), RHO));
    return { ok: got === JSON.stringify(row.value), expected: JSON.stringify(row.value), got };
  }
  if ("stuck" in row) {
    const r = isStuck(() => evaluate(parse(row.src), RHO));
    return { ok: r.ok, expected: "Stuck", got: r.got };
  }
  if ("run" in row) {
    const got = describe(() => run(row.src));
    return { ok: got === JSON.stringify(row.run), expected: JSON.stringify(row.run), got };
  }
  const got = describe(() => run(row.src));
  return { ok: got.startsWith(row.runFails), expected: row.runFails + " ...", got };
}

const groups: Group[] = ["STEP 1", "STEP 2", "STEP 3", "STEP 4"];
let missing = 0;
for (const g of groups) {
  const rows = TESTS.filter((r) => r.group === g);
  const failing = rows.map((r) => ({ row: r, res: runRow(r) })).filter((x) => !x.res.ok);
  const passed = rows.length - failing.length;
  console.log(`${failing.length === 0 ? "PASS" : "FAIL"}  ${g.padEnd(8)} ${passed}/${rows.length}`);
  missing += failing.length;
  for (const { row, res } of failing.slice(0, 3)) {
    const src = row.src.length > 44 ? row.src.slice(0, 41) + "..." : row.src;
    console.log(`      ${JSON.stringify(src).padEnd(46)} expected ${res.expected}`);
    console.log(`      ${"".padEnd(46)} got      ${res.got}`);
  }
  if (failing.length > 3) console.log(`      ... and ${failing.length - 3} more`);
}
console.log("");
console.log(missing === 0 ? "DONE" : `not yet (${missing} test(s) to go)`);
