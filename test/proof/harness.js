// Predicates that drive the generated parser, for Kibi rule certificates.
// Kibi calls each predicate on every member of its domain and records what
// the parser decides, so each one parses a real sample and inspects the tree.

import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodeGypBuild from 'node-gyp-build';
import Parser from 'tree-sitter';
import { Language as WasmLanguage, Parser as WasmParser } from 'web-tree-sitter';
import {
  INFIX_HIGH, INFIX_LOW, PREFIX_HIGH, PREFIX_LOW, NECKS, OPERATOR_NAMES,
} from '../../grammar/operators.js';

// Load the native parser directly: bindings/node/index.js looks for a
// prebuilt binary under Bun, and Kibi may evaluate this module with Bun.
const root = fileURLToPath(new URL('../..', import.meta.url));
export const language = nodeGypBuild(root);

const parser = new Parser();
parser.setLanguage(language);

/** Parses Prolog source and returns the syntax tree. */
export function parse(source) {
  return parser.parse(source);
}

function* descendants(node) {
  yield node;
  for (const child of node.namedChildren) yield* descendants(child);
}

// The source parses without errors and has a `type` node whose `field`
// child is exactly `text`.
function hasNodeWith(source, type, field, text) {
  const tree = parse(source);
  if (tree.rootNode.hasError) return false;
  for (const node of descendants(tree.rootNode)) {
    if (node.type === type && node.childForFieldName(field)?.text === text) return true;
  }
  return false;
}

const declaredIn = (table, op) => table.some(([, , ops]) => ops.includes(op));

/**
 * Whether the parser reads `op` as an operator in every role the grammar's
 * operator table gives it: the neck of a clause, an infix operator between
 * two operands, or a prefix operator before its argument.
 */
export function parsesAsOperator(op) {
  const checks = [];
  if (NECKS.includes(op)) {
    checks.push(hasNodeWith(`a ${op} b.`, 'clause', 'neck', op));
  }
  if (op === '?-') {
    checks.push(parse('?- a.').rootNode.namedChildren[0]?.type === 'query');
  }
  if (declaredIn([...INFIX_HIGH, ...INFIX_LOW], op)) {
    checks.push(hasNodeWith(`x :- (a ${op} b).`, 'binary_operation', 'operator', op));
  }
  if (declaredIn([...PREFIX_HIGH, ...PREFIX_LOW], op)) {
    checks.push(hasNodeWith(`x :- (${op} a).`, 'prefix_operation', 'operator', op));
  }
  return checks.length > 0 && checks.every(Boolean);
}

// The README's examples of each syntax form, by the node type the parser
// gives them. Each entry is [source, text]: `source` is a whole program and
// `text` the exact text of the node it must contain.
const value = text => [`x :- X = ${text}.`, text];
const leading = text => [`${text}\nx.`, text];

export const EXAMPLES = {
  // Literals (README: strings, back-quoted strings, 0'c character codes,
  // radix integers, digit groups, rationals and special floats).
  string: [value('"a string"'), value('"multi\nline"')],
  back_quoted_string: [value('`back quoted`')],
  char_code: [value("0'c")],
  integer: [value('42'), value("16'FF"), value('1 000 000')],
  rational: [value('1r3')],
  float: [value('1.5'), value('1.0Inf')],
  // Dicts and functional notation on dicts.
  dict: [value('_{name: "x"}'), value('Tag{a: 1, b: 2}')],
  dict_call: [value('D.key'), value('D.put(k, V)')],
  // Lexical syntax: Unicode names, multi-line quoted text, comments, #!.
  atom: [value('größe'), value("'multi\nline'")],
  variable: [value('X'), value('Ünïcode')],
  comment: [leading('% a line comment'), leading('/* a block\n   comment */')],
  shebang: [leading('#!/usr/bin/env swipl')],
};

/**
 * Whether every README example of node type `type` parses without errors to
 * a node of that type spanning exactly the example. False for a type with
 * no examples.
 */
export function parsesExamples(type) {
  const examples = EXAMPLES[type] ?? [];
  return examples.length > 0 && examples.every(([source, text]) => {
    const tree = parse(source);
    if (tree.rootNode.hasError) return false;
    return [...descendants(tree.rootNode)].some(n => n.type === type && n.text === text);
  });
}

// The README's syntax forms, each with samples. Each sample is
// [source, text, type]: `source` is a whole program, and it must contain one
// node of type `type` whose text is exactly `text`.
const valueAs = (text, type) => [`x :- X = ${text}.`, text, type];
const leadingAs = (text, type) => [`${text}\nx.`, text, type];

export const SYNTAX_FORMS = {
  // Literals.
  string: [valueAs('"a string"', 'string')],
  back_quoted_string: [valueAs('`back quoted`', 'back_quoted_string')],
  char_code: [valueAs("0'c", 'char_code')],
  radix_integer: [valueAs("16'FF", 'integer')],
  digit_groups: [valueAs('1 000 000', 'integer')],
  rational: [valueAs('1r3', 'rational')],
  special_float: [valueAs('1.0Inf', 'float')],
  // Lexical syntax.
  unicode_atom: [valueAs('größe', 'atom')],
  unicode_variable: [valueAs('Ünïcode', 'variable')],
  multi_line_quoted_atom: [valueAs("'multi\nline'", 'atom')],
  multi_line_string: [valueAs('"multi\nline"', 'string')],
  line_comment: [leadingAs('% a line comment', 'comment')],
  block_comment: [leadingAs('/* a block\n   comment */', 'comment')],
  shebang: [leadingAs('#!/usr/bin/env swipl', 'shebang')],
  // library(wasm): `#Value` and `Expr[Index]`.
  wasm_value: [valueAs('#Value', 'prefix_operation')],
  index_term: [valueAs('Expr[Index]', 'index_term')],
};

/** The names of the syntax forms. */
export const SYNTAX_FORM_NAMES = Object.keys(SYNTAX_FORMS);

/**
 * Whether every sample of syntax form `form` parses without errors to one
 * node of its type spanning exactly the sample. False for an unknown form.
 */
export function parsesAsOneNode(form) {
  const samples = SYNTAX_FORMS[form] ?? [];
  return samples.length > 0 && samples.every(([source, text, type]) => {
    const tree = parse(source);
    if (tree.rootNode.hasError) return false;
    return [...descendants(tree.rootNode)].some(n => n.type === type && n.text === text);
  });
}

/**
 * Whether every example of number type `type`, written with a leading `-`,
 * parses as the prefix operator `-` applied to that number. False for a
 * type that is not a number.
 */
export function negatesAsPrefixMinus(type) {
  if (!['integer', 'float', 'rational'].includes(type)) return false;
  return EXAMPLES[type].every(([, text]) => {
    const tree = parse(`x :- X = -${text}.`);
    if (tree.rootNode.hasError) return false;
    const negated = tree.rootNode.namedChildren[0]
      ?.childForFieldName('body')?.childForFieldName('right');
    const argument = negated?.childForFieldName('argument');
    return negated?.type === 'prefix_operation'
      && negated.childForFieldName('operator')?.text === '-'
      && argument?.type === type
      && argument.text === text;
  });
}

// Operators of each unknown-infix kind that no operator table declares.
export const UNKNOWN_INFIX_SAMPLES = {
  symbolic: ['===>', '<~>'],
  alphanumeric: ['cis', 'likes'],
};

/**
 * Whether the parser reads every sample operator of `kind` (symbolic or
 * alphanumeric) between two operands as an infix operator at priority 700:
 * the clause parses without errors and, in `a, b OP c + d`, the operator sits
 * below `,` (1000) and above `+` (500), so it takes `b` and `c + d`. False for
 * a kind with no samples or a sample the operator tables already declare.
 */
export function readsAsUnknownInfix(kind) {
  const samples = UNKNOWN_INFIX_SAMPLES[kind] ?? [];
  return samples.length > 0 && samples.every((op) => {
    if (OPERATOR_NAMES.includes(op)) return false;
    const tree = parse(`x :- a, b ${op} c + d.`);
    if (tree.rootNode.hasError) return false;
    const body = tree.rootNode.namedChildren[0]?.childForFieldName('body');
    const unknown = body?.childForFieldName('right');
    return body?.childForFieldName('operator')?.text === ','
      && unknown?.type === 'binary_operation'
      && unknown.childForFieldName('operator')?.text === op
      && unknown.childForFieldName('left')?.text === 'b'
      && unknown.childForFieldName('right')?.text === 'c + d';
  });
}

// Clauses that use an operator no table declares (`fy`, `xf`, `@@`) as a
// prefix or a postfix operator. SWI-Prolog reads them only after an op/3
// declaration the parser cannot see.
export const UNKNOWN_OPERATOR_SAMPLES = {
  prefix: ['p :- fy q.', 'p :- a, fy q, b.', 'p :- @@ x.', 'p :- f(fy q).'],
  postfix: ['t(X) :- X xf.', 't(X) :- a, X xf, b.', 'x(A) :- A @@ .'],
};

/** The operator positions the parser cannot read without a declaration. */
export const UNKNOWN_OPERATOR_POSITIONS = Object.keys(UNKNOWN_OPERATOR_SAMPLES);

// The program each sample is parsed in: the sample between two clean
// clauses. Returns its three top-level terms, or null if it has another number.
function betweenCleanClauses(sample) {
  const terms = parse(`a :- b.\n${sample}\nr :- s.\n`).rootNode.namedChildren;
  return terms.length === 3 ? terms : null;
}

/**
 * Whether every sample clause with an unknown operator in `position`
 * (prefix or postfix), placed between two clean clauses, has an ERROR inside
 * the clause that uses it and in no other clause.
 */
export function errorStaysInClause(position) {
  const samples = UNKNOWN_OPERATOR_SAMPLES[position] ?? [];
  return samples.length > 0 && samples.every((sample) => {
    const terms = betweenCleanClauses(sample);
    if (!terms) return false;
    const [before, clause, after] = terms;
    return clause.hasError && !before.hasError && !after.hasError;
  });
}

/**
 * Whether parsing recovers after the ERROR of every sample clause with an
 * unknown operator in `position`: that clause still ends at its own `.` (it
 * spans exactly the sample) and the next clause parses without errors.
 */
export function recoversAtNextClause(position) {
  const samples = UNKNOWN_OPERATOR_SAMPLES[position] ?? [];
  return samples.length > 0 && samples.every((sample) => {
    const [, clause, after] = betweenCleanClauses(sample) ?? [];
    return clause?.type === 'clause' && clause.text === sample
      && after.type === 'clause' && !after.hasError && after.text === 'r :- s.';
  });
}

// The kinds of clause: a fact (a head alone) and a rule (head, neck, body),
// with a sample of a rule for each neck.
export const CLAUSE_SAMPLES = {
  fact: [['fact(a).', null]],
  rule: [['max(X, Y, X) :- X >= Y, !.', ':-'], ['greeting --> [hello].', '-->'], ['p(X), X > 0 => q.', '=>']],
};

/** The kinds of clause. */
export const CLAUSE_KINDS = Object.keys(CLAUSE_SAMPLES);

// The first top-level term of `sample`, if the sample parses cleanly to a
// clause.
function cleanClause(sample) {
  const tree = parse(sample);
  const [clause] = tree.rootNode.namedChildren;
  return !tree.rootNode.hasError && clause?.type === 'clause' ? clause : null;
}

/**
 * Whether every sample clause of `kind` has a `head` field, and has `neck`
 * (the neck it was written with) and `body` fields when it is a rule and
 * neither when it is a fact.
 */
export function hasClauseFields(kind) {
  const samples = CLAUSE_SAMPLES[kind] ?? [];
  return samples.length > 0 && samples.every(([sample, neck]) => {
    const clause = cleanClause(sample);
    return clause !== null && clause.childForFieldName('head') !== null
      && (clause.childForFieldName('neck')?.text ?? null) === neck
      && (clause.childForFieldName('body') !== null) === (neck !== null);
  });
}

/**
 * Whether the Wasm parser in `file` (relative to the repository root) loads
 * in web-tree-sitter and parses a clause without errors.
 */
export async function loadsInWebTreeSitter(file) {
  await WasmParser.init();
  const wasmParser = new WasmParser();
  wasmParser.setLanguage(await WasmLanguage.load(path.join(root, file)));
  const tree = wasmParser.parse('max(X, Y, X) :- X >= Y, !.');
  const clause = tree.rootNode.namedChildren[0];
  return !tree.rootNode.hasError && clause?.type === 'clause'
    && clause.childForFieldName('neck')?.text === ':-';
}

// The program endsClauseBefore parses: `clause.`, then the follower and a
// second clause, `b.`.
function terminatedBy(clause, follower) {
  if (follower === 'end_of_input') return `${clause}.`;
  if (follower === 'line_comment') return `${clause}.% comment\nb.\n`;
  const match = /^U\+([0-9A-F]{4,6})$/.exec(follower);
  if (!match) throw new Error(`unknown follower ${follower}`);
  return `${clause}.${String.fromCodePoint(parseInt(match[1], 16))}b.\n`;
}

/**
 * Whether a `.` followed by `follower` (a code point written `U+XXXX`,
 * `line_comment` or `end_of_input`) ends the clause, both after a fact and
 * after a rule body: the first clause ends with an `end` token that is
 * exactly that `.`.
 */
export function endsClauseBefore(follower) {
  return ['a', 'x :- y'].every((clause) => {
    const first = parse(terminatedBy(clause, follower)).rootNode.namedChildren[0];
    const end = first?.namedChildren.at(-1);
    return first?.type === 'clause' && end?.type === 'end'
      && end.startIndex === clause.length && end.endIndex === clause.length + 1;
  });
}

// A module with each case the README names for queries/tags.scm: a plain
// clause, a module-qualified head, a single-sided-unification head with a
// guard, a fact, a module declaration and calls.
export const TAG_SOURCE = [
  ':- module(shapes, [area/2]).',
  '% Area of a shape.',
  'area(square(S), A) :- A is S * S.',
  'shapes:perimeter(square(S), P) :- P is 4 * S.',
  'grow(X, Y), X > 0 => Y = "bigger".',
  'unit.',
].join('\n');

// The names tags.scm must tag in TAG_SOURCE, by tag kind.
export const TAG_EXPECTATIONS = {
  'definition.function': ['area', 'perimeter', 'grow', 'unit'],
  'definition.module': ['shapes'],
  'reference.call': ['square'],
};

/** The tags queries/tags.scm gives TAG_SOURCE, each as `kind name`. */
export function tagsOf(source = TAG_SOURCE) {
  const query = new Parser.Query(language,
    readFileSync(path.join(root, 'queries/tags.scm'), 'utf8'));
  return query.matches(parse(source).rootNode).map((m) => {
    const kind = m.captures.find(c => c.name.startsWith('definition.') || c.name.startsWith('reference.'));
    const name = m.captures.find(c => c.name === 'name');
    return `${kind.name} ${name.node.text}`;
  });
}

/**
 * Whether queries/tags.scm tags every name TAG_EXPECTATIONS lists for tag
 * kind `kind` in TAG_SOURCE. False for a kind with no expectations.
 */
export function tagsExpectedNames(kind) {
  const expected = TAG_EXPECTATIONS[kind] ?? [];
  const tags = tagsOf();
  return expected.length > 0 && expected.every(name => tags.includes(`${kind} ${name}`));
}
