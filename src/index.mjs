import { createRequire } from "node:module";
import { enforceTrue } from "#spec/enforce.js";
import calleeBelowCaller from "./rules/callee-below-caller.mjs";
import declareNearUse from "./rules/declare-near-use.mjs";
import defaultExportMatchesFilename from "./rules/default-export-matches-filename.mjs";
import maxBooleanOperators from "./rules/max-boolean-operators.mjs";
import maxCommentLines from "./rules/max-comment-lines.mjs";
import maxExpects from "./rules/max-expects.mjs";
import maxMemberChain from "./rules/max-member-chain.mjs";
import noCatchAsControlFlow from "./rules/no-catch-as-control-flow.mjs";
import noClosingBraceComments from "./rules/no-closing-brace-comments.mjs";
import noCommentedOutCode from "./rules/no-commented-out-code.mjs";
import noCrossLayerImport from "./rules/no-cross-layer-import.mjs";
import noDeadMdLinks from "./rules/no-dead-md-links.mjs";
import noStaleSpecLinks from "./rules/no-stale-spec-links.mjs";
import noRottenSpecLinks from "./rules/no-rotten-spec-links.mjs";
import noUngroundedSpecName from "./rules/no-ungrounded-spec-name.mjs";
import noDuplicateCode from "./rules/no-duplicate-code.mjs";
import noFlagParams from "./rules/no-flag-params.mjs";
import noCredentialEnv from "./rules/no-credential-env.mjs";
import noGuardMockAlwaysAllows from "./rules/no-guard-mock-always-allows.mjs";
import noWeakAssertion from "./rules/no-weak-assertion.mjs";
import noVagueRefusalAssertion from "./rules/no-vague-refusal-assertion.mjs";
import requireRefusalTest from "./rules/require-refusal-test.mjs";
import refusalAssertsNoSideEffect from "./rules/refusal-asserts-no-side-effect.mjs";
import noStubAnswersEverything from "./rules/no-stub-answers-everything.mjs";
import noTestTimeoutOverride from "./rules/no-test-timeout-override.mjs";
import noForbiddenImports from "./rules/no-forbidden-imports.mjs";
import noForwardingClass from "./rules/no-forwarding-class.mjs";
import noHybridClass from "./rules/no-hybrid-class.mjs";
import noInlineStyles from "./rules/no-inline-styles.mjs";
import noIoInView from "./rules/no-io-in-view.mjs";
import noNegativeNames from "./rules/no-negative-names.mjs";
import noNestedIf from "./rules/no-nested-if.mjs";
import noNestedLoop from "./rules/no-nested-loop.mjs";
import noNondeterministicTests from "./rules/no-nondeterministic-tests.mjs";
import noPropMutation from "./rules/no-prop-mutation.mjs";
import noReexportOnlyModule from "./rules/no-reexport-only-module.mjs";
import noRowTypesOutsideModels from "./rules/no-row-types-outside-models.mjs";
import noSqlInWebUi from "./rules/no-sql-in-web-ui.mjs";
import noUnguardedAsyncButton from "./rules/no-unguarded-async-button.mjs";
import noVagueNames from "./rules/no-vague-names.mjs";
import preferApiError from "./rules/prefer-api-error.mjs";
import preferDesignTokens from "./rules/prefer-design-tokens.mjs";
import preferEarlyReturn from "./rules/prefer-early-return.mjs";
import preferEnforceTrue from "./rules/prefer-enforce-true.mjs";
import preferPolymorphism from "./rules/prefer-polymorphism.mjs";
import requireColocatedTests from "./rules/require-colocated-tests.mjs";
import requireFetchTimeout from "./rules/require-fetch-timeout.mjs";
import requireIntroParagraph from "./rules/require-intro-paragraph.mjs";
import requireSpecLink from "./rules/require-spec-link.mjs";
import requireStatementLinks from "./rules/require-statement-links.mjs";
import requireStatusMatchesCoverage from "./rules/require-status-matches-coverage.mjs";
import testImportsItsSubject from "./rules/test-imports-its-subject.mjs";

const NAME = "@re-cinq/eslint-plugin-re-lint";
// The release tag stamps package.json at publish time; main carries a placeholder.
const { version: VERSION } = createRequire(import.meta.url)("../package.json");

const rules = {
  "callee-below-caller": calleeBelowCaller,
  "declare-near-use": declareNearUse,
  "default-export-matches-filename": defaultExportMatchesFilename,
  "max-boolean-operators": maxBooleanOperators,
  "max-comment-lines": maxCommentLines,
  "max-expects": maxExpects,
  "max-member-chain": maxMemberChain,
  "no-catch-as-control-flow": noCatchAsControlFlow,
  "no-closing-brace-comments": noClosingBraceComments,
  "no-commented-out-code": noCommentedOutCode,
  "no-cross-layer-import": noCrossLayerImport,
  "no-dead-md-links": noDeadMdLinks,
  "no-stale-spec-links": noStaleSpecLinks,
  "no-rotten-spec-links": noRottenSpecLinks,
  "no-ungrounded-spec-name": noUngroundedSpecName,
  "no-duplicate-code": noDuplicateCode,
  "no-flag-params": noFlagParams,
  "no-forbidden-imports": noForbiddenImports,
  "no-credential-env": noCredentialEnv,
  "no-guard-mock-always-allows": noGuardMockAlwaysAllows,
  "no-weak-assertion": noWeakAssertion,
  "no-vague-refusal-assertion": noVagueRefusalAssertion,
  "require-refusal-test": requireRefusalTest,
  "refusal-asserts-no-side-effect": refusalAssertsNoSideEffect,
  "no-stub-answers-everything": noStubAnswersEverything,
  "no-test-timeout-override": noTestTimeoutOverride,
  "no-forwarding-class": noForwardingClass,
  "no-hybrid-class": noHybridClass,
  "no-inline-styles": noInlineStyles,
  "no-io-in-view": noIoInView,
  "no-negative-names": noNegativeNames,
  "no-nested-if": noNestedIf,
  "no-nested-loop": noNestedLoop,
  "no-nondeterministic-tests": noNondeterministicTests,
  "no-prop-mutation": noPropMutation,
  "no-reexport-only-module": noReexportOnlyModule,
  "no-row-types-outside-models": noRowTypesOutsideModels,
  "no-sql-in-web-ui": noSqlInWebUi,
  "no-unguarded-async-button": noUnguardedAsyncButton,
  "no-vague-names": noVagueNames,
  "prefer-api-error": preferApiError,
  "prefer-design-tokens": preferDesignTokens,
  "prefer-early-return": preferEarlyReturn,
  "prefer-enforce-true": preferEnforceTrue,
  "prefer-polymorphism": preferPolymorphism,
  "require-colocated-tests": requireColocatedTests,
  "require-fetch-timeout": requireFetchTimeout,
  "require-intro-paragraph": requireIntroParagraph,
  "require-spec-link": requireSpecLink,
  "require-statement-links": requireStatementLinks,
  "require-status-matches-coverage": requireStatusMatchesCoverage,
  "test-imports-its-subject": testImportsItsSubject,
};

// A link its content hash can repoint is a warning `eslint --fix` heals; only one nothing can repoint fails the branch.
const SPEC_ANCHOR_RULES = {
  "re-lint/no-stale-spec-links": ["warn", { reportUnhealable: false }],
  "re-lint/no-rotten-spec-links": "error",
};

/**
 * Rules the preset leaves to the consumer: each needs repository-specific
 * options (a layout, a module specifier, a document corpus) or an extra
 * language/binary, and reports nothing or fails without them.
 */
export const OPT_IN_RULES = [
  "no-cross-layer-import",
  "no-dead-md-links",
  "no-stale-spec-links",
  "no-rotten-spec-links",
  "no-ungrounded-spec-name",
  "no-duplicate-code",
  "no-forbidden-imports",
  "no-credential-env",
  "no-guard-mock-always-allows",
  "no-weak-assertion",
  "no-vague-refusal-assertion",
  "require-refusal-test",
  "refusal-asserts-no-side-effect",
  "no-stub-answers-everything",
  "no-test-timeout-override",
  "no-io-in-view",
  "no-row-types-outside-models",
  "prefer-api-error",
  "prefer-enforce-true",
  "require-intro-paragraph",
  "require-spec-link",
  "require-statement-links",
  "require-status-matches-coverage",
  "no-inline-styles",
  "no-prop-mutation",
  "no-sql-in-web-ui",
  "no-unguarded-async-button",
  "default-export-matches-filename",
  "prefer-design-tokens",
];

const TEST_ONLY_RULES = ["max-expects", "no-nondeterministic-tests"];

const RULE_OPTIONS = {
  "max-boolean-operators": { max: 2 },
  "max-comment-lines": { max: 1 },
};

const LINE_BUDGET = { max: 30, skipBlankLines: true, skipComments: true };

const CORE_RULES = {
  complexity: ["error", 6],
  "id-length": ["error", { min: 3, exceptions: ["i", "id", "_", "to", "fs"] }],
  "max-classes-per-file": ["error", 1],
  "max-depth": ["error", 2],
  "max-lines": ["error", { ...LINE_BUDGET, max: 300 }],
  "max-lines-per-function": ["error", LINE_BUDGET],
  "max-params": ["error", { max: 3 }],
  "max-statements": ["error", 15],
  "no-else-return": "error",
  "no-lonely-if": "error",
  "no-negated-condition": "error",
  "no-param-reassign": "error",
  "no-unneeded-ternary": "error",
  "prefer-const": "error",
};

const TYPESCRIPT_RULES = {
  "@typescript-eslint/no-magic-numbers": [
    "error",
    {
      ignore: [-1, 0, 1, 2],
      ignoreEnums: true,
      ignoreReadonlyClassProperties: true,
      ignoreArrayIndexes: true,
      ignoreDefaultValues: true,
    },
  ],
  "@typescript-eslint/naming-convention": [
    "error",
    { selector: "default", format: ["camelCase"], leadingUnderscore: "forbid" },
    { selector: "variable", format: ["camelCase", "UPPER_CASE"] },
    { selector: "typeLike", format: ["PascalCase"] },
    {
      selector: "interface",
      format: ["PascalCase"],
      custom: { regex: "^I[A-Z]", match: false },
    },
    {
      selector: "typeAlias",
      format: ["PascalCase"],
      custom: { regex: "Type$", match: false },
    },
    { selector: "import", format: null },
    { selector: "objectLiteralProperty", format: null },
  ],
};

const STYLISTIC_RULES = {
  "@stylistic/padding-line-between-statements": [
    "error",
    { blankLine: "always", prev: "*", next: "return" },
    { blankLine: "always", prev: "multiline-block-like", next: "*" },
    { blankLine: "always", prev: "*", next: "multiline-block-like" },
  ],
};

function severityFor(name) {
  return name in RULE_OPTIONS ? ["error", RULE_OPTIONS[name]] : "error";
}

function presetRules(names) {
  return Object.fromEntries(
    names.map((name) => [`re-lint/${name}`, severityFor(name)]),
  );
}

const sourceRuleNames = Object.keys(rules).filter(
  (name) => !OPT_IN_RULES.includes(name) && !TEST_ONLY_RULES.includes(name),
);

/**
 * The preset. `tseslint` (typescript-eslint) and `stylistic`
 * (@stylistic/eslint-plugin) are passed in rather than imported so the package
 * depends on neither; the rules that need them are added only when given.
 */
function optionalPlugins({ tseslint, stylistic }) {
  const plugins = {};
  const extraRules = {};
  const languageOptions = {};

  if (tseslint) {
    plugins["@typescript-eslint"] = tseslint.plugin;
    languageOptions.parser = tseslint.parser;
    Object.assign(extraRules, TYPESCRIPT_RULES);
  }

  if (stylistic) {
    plugins["@stylistic"] = stylistic;
    Object.assign(extraRules, STYLISTIC_RULES);
  }

  return { plugins, extraRules, languageOptions };
}

function recommended({ tseslint, stylistic } = {}) {
  const { plugins, extraRules, languageOptions } = optionalPlugins({
    tseslint,
    stylistic,
  });

  return [
    {
      name: "re-lint/recommended",
      files: ["**/*.{ts,tsx,mts,cts,js,jsx,mjs,cjs}"],
      languageOptions,
      plugins: { "re-lint": plugin, ...plugins },
      rules: { ...CORE_RULES, ...extraRules, ...presetRules(sourceRuleNames) },
    },
    {
      name: "re-lint/recommended-tests",
      files: ["**/*.{test,spec}.{ts,tsx,mts,js,jsx,mjs}"],
      plugins: { "re-lint": plugin },
      rules: {
        ...presetRules(TEST_ONLY_RULES),
        "max-lines-per-function": "off",
        "max-statements": "off",
        "re-lint/max-comment-lines": ["error", { max: 0 }],
        ...(tseslint ? { "@typescript-eslint/no-magic-numbers": "off" } : {}),
      },
    },
  ];
}

const SPEC_DOCUMENT_RULES = {
  "re-lint/require-intro-paragraph": "error",
  "re-lint/require-statement-links": "warn",
  "re-lint/require-status-matches-coverage": "error",
  // Warns, not errors: a corpus written before the rule existed names paths that
  // have moved since, and a repository adopting this should see them before CI
  // refuses them.
  "re-lint/no-ungrounded-spec-name": "warn",
};

function markdownBlock(markdown, name, files, rules) {
  return {
    name: `re-lint/${name}`,
    files,
    language: "markdown/gfm",
    plugins: { markdown, "re-lint": plugin },
    rules,
  };
}

/**
 * The spec-traceability rules over a repository's `specs/` and `adrs/` documents, as the
 * repository this package grew out of runs them: `@eslint/markdown` is passed in rather than
 * imported, so the package does not depend on it.
 */
function specs({ markdown } = {}) {
  enforceTrue(
    markdown !== undefined,
    Error,
    'specs({ markdown }) needs @eslint/markdown: import markdown from "@eslint/markdown"',
  );

  return [
    markdownBlock(
      markdown,
      "specs",
      ["specs/**/spec.md", "adrs/**/*.md"],
      SPEC_DOCUMENT_RULES,
    ),
    markdownBlock(markdown, "specs-links", ["**/*.md"], {
      "re-lint/no-dead-md-links": "error",
    }),
    markdownBlock(
      markdown,
      "specs-anchors",
      ["specs/**/*.md", "adrs/**/*.md", ".specify/spec.md"],
      SPEC_ANCHOR_RULES,
    ),
    {
      name: "re-lint/specs-tests",
      files: ["**/*.{test,spec}.{ts,tsx,mts,js,jsx,mjs}"],
      plugins: { "re-lint": plugin },
      rules: { "re-lint/require-spec-link": "error" },
    },
  ];
}

const plugin = {
  meta: { name: NAME, version: VERSION },
  rules,
  configs: {},
};

plugin.configs.recommended = recommended;
plugin.configs.specs = specs;

export default plugin;
