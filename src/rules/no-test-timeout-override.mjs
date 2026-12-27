/**
 * no-test-timeout-override — a test may not buy itself more time than the
 * suite allows. The runner's timeout is the fence that fails a slow test the
 * first time it is run; a test that passes `60_000` as its last argument has
 * climbed it, and stays slow for every run after. The cause is nearly always
 * a real wait the test did not mean to take (a client's rate-limit pause, a
 * retry backoff, a poll interval), and the fix is to remove the wait, not to
 * outlast it.
 *
 * What counts, in a test file:
 * - `it` / `test` / `describe` and every chained form (`.only`, `.each(...)`,
 *   `.extend(...)`, `.skipIf(...)`): a timeout as the last argument or as the
 *   `timeout` of an options object;
 * - `beforeEach` / `beforeAll` / `afterEach` / `afterAll`: the second argument;
 * - `vi.setConfig({ testTimeout, hookTimeout })` and `jest.setTimeout(n)`.
 *
 * A number at or under `max` (default 5000, vitest's own default) is allowed:
 * lowering the limit is no escape. A timeout named by a `const NAME = 15000`
 * of the same file is read as that number. Any other value (an import, a
 * `let`, a computed number) is reported too, since nothing can hold it to
 * the limit.
 *
 * Opt-in and detect-only. Scope it with `files:` to the suites that must stay
 * fast; a suite that does real waits (a database, a container) keeps its own
 * limit in its runner config and is left out, or given a higher `max`.
 */

const TEST_FILE = /\.(test|spec)\.[cm]?[jt]sx?$/;
const DEFAULT_MAX_MS = 5000;
const SUITE_ROOTS = new Set(["it", "test", "describe"]);
const HOOKS = new Set(["beforeEach", "beforeAll", "afterEach", "afterAll"]);
const CONFIG_OWNERS = new Set(["vi", "vitest"]);
const CONFIG_TIMEOUTS = new Set(["testTimeout", "hookTimeout"]);
const FUNCTIONS = new Set(["ArrowFunctionExpression", "FunctionExpression"]);

const INNER = {
  MemberExpression: (node) => (node.computed ? null : node.object),
  CallExpression: (node) => node.callee,
};

/** The identifier a chained callee starts from: `it` in `it.each(table)`. */
function rootNameOf(callee) {
  let node = callee;

  while (INNER[node.type]) {
    node = INNER[node.type](node);
    if (!node) {
      return null;
    }
  }

  return node.type === "Identifier" ? node.name : null;
}

function propertyNamed(object, names) {
  return object.properties.filter(
    (property) =>
      property.type === "Property" &&
      !property.computed &&
      names.has(property.key.name ?? property.key.value),
  );
}

const TIMEOUT_KEY = new Set(["timeout"]);

/** The nodes that set a timeout in one argument: itself, or the `timeout` of an options object. */
function timeoutsIn(argument, keys = TIMEOUT_KEY) {
  if (!argument || FUNCTIONS.has(argument.type)) {
    return [];
  }
  if (argument.type === "ObjectExpression") {
    return propertyNamed(argument, keys).map((property) => property.value);
  }

  return [argument];
}

function isMethodCall(callee, owners, method) {
  return (
    callee.type === "MemberExpression" &&
    !callee.computed &&
    callee.object.type === "Identifier" &&
    owners.has(callee.object.name) &&
    callee.property.name === method
  );
}

const JEST = new Set(["jest"]);

/** Each place a timeout can be set: which call it is, and which of its arguments carry the timeout. */
const TIMEOUT_SITES = [
  {
    matches: (callee) => isMethodCall(callee, CONFIG_OWNERS, "setConfig"),
    read: ([config]) =>
      config?.type === "ObjectExpression"
        ? timeoutsIn(config, CONFIG_TIMEOUTS)
        : [],
  },
  {
    matches: (callee) => isMethodCall(callee, JEST, "setTimeout"),
    read: ([timeout]) => timeoutsIn(timeout),
  },
  {
    matches: (callee) => callee.type === "Identifier" && HOOKS.has(callee.name),
    read: ([, timeout]) => timeoutsIn(timeout),
  },
  {
    matches: (callee) => SUITE_ROOTS.has(rootNameOf(callee)),
    read: ([, second, third]) => [...timeoutsIn(second), ...timeoutsIn(third)],
  },
];

function timeoutsOf(node) {
  const site = TIMEOUT_SITES.find(({ matches }) => matches(node.callee));

  return site ? site.read(node.arguments) : [];
}

function isNumber(node) {
  return node?.type === "Literal" && typeof node.value === "number";
}

function variableNamed(scope, name) {
  for (let current = scope; current; current = current.upper) {
    const variable = current.set.get(name);
    if (variable) {
      return variable;
    }
  }

  return null;
}

function isPlainConst(definition) {
  return (
    definition.type === "Variable" &&
    definition.parent.kind === "const" &&
    definition.node.id.type === "Identifier"
  );
}

/** The one declaration behind a name, when it is a plain `const NAME = ...`; a `let`, an import, a destructured name or a redeclared one is null. */
function constDeclarationOf(identifier, scope) {
  const definitions = variableNamed(scope, identifier.name)?.defs ?? [];
  const [definition] = definitions;

  return definitions.length === 1 && isPlainConst(definition)
    ? definition.node
    : null;
}

/** The number a `const NAME = 15000` of the file stands for; anything else is null. */
function constantNumber(identifier, scope) {
  const init = constDeclarationOf(identifier, scope)?.init;

  return isNumber(init) ? init : null;
}

/** The number literal a timeout is, written in place or as a constant of the file. */
function numberOf(timeout, sourceCode) {
  if (timeout.type !== "Identifier") {
    return isNumber(timeout) ? timeout : null;
  }

  return constantNumber(timeout, sourceCode.getScope(timeout));
}

export default {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Disallow a test, hook or suite raising its own timeout above the limit (default 5000 ms)",
    },
    schema: [
      {
        type: "object",
        properties: {
          max: { type: "integer", minimum: 0 },
        },
        additionalProperties: false,
      },
    ],
    messages: {
      raised:
        "Timeout of {{timeout}} ms is above the {{max}} ms limit; remove the wait the test sits in (a client's pause, a retry, a poll) instead of outlasting it",
      unreadable:
        "Timeout is neither a number nor a constant of this file set to one, so nothing holds it to the {{max}} ms limit; write the number or drop the override",
    },
  },
  create(context) {
    if (!TEST_FILE.test(context.filename)) {
      return {};
    }
    const max = context.options[0]?.max ?? DEFAULT_MAX_MS;

    function check(timeout) {
      const number = numberOf(timeout, context.sourceCode);

      if (!number) {
        context.report({
          node: timeout,
          messageId: "unreadable",
          data: { max: String(max) },
        });
        return;
      }
      if (number.value > max) {
        context.report({
          node: timeout,
          messageId: "raised",
          data: { timeout: String(number.value), max: String(max) },
        });
      }
    }

    return {
      CallExpression: (node) => timeoutsOf(node).forEach(check),
    };
  },
};
