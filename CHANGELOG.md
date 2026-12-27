# Changelog

## 1.16.1

- `no-test-timeout-override` reads a timeout named by a `const NAME = 15000` of the same file as that number, so a repository whose lint forbids a bare number in a test is judged by the value and not reported wholesale. An import, a `let` and a computed value are still reported as unreadable.

## 1.16.0

- New rule `no-test-timeout-override`, opt-in: a test may not raise its own timeout above the limit. It reports a timeout over `max` ms (default 5000) given as the last argument or the `timeout` option of `it`, `test` or `describe` in any chained form (`.only`, `.each(...)`, `.extend(...)`), as the second argument of `beforeEach`, `beforeAll`, `afterEach` or `afterAll`, in `vi.setConfig({ testTimeout, hookTimeout })` or in `jest.setTimeout`. A value that is not a number literal is reported as well. It is built from tests that took 24 seconds each because the client under test paused a second between writes, and passed because each carried `60_000` as its last argument. Scope it with `files:` to the suites that must stay fast.

## 1.15.1

- The vendored spec grounding reads bare `deploy/` and `tools/` paths too, as Lore's own grounding does.

## 1.15.0

- Six opt-in rules about tests that push toward negative tests and exact assertions. Each is built from a shape of test that passed while the code under it was wrong.
  - `no-weak-assertion`: a matcher that checks the shape and not the value (`toHaveLength(2)` passes with the wrong two rows), unless the same test pins the subject by value, the result is empty, or the subject is an element query.
  - `no-vague-refusal-assertion`: a refusal any failure satisfies (`toThrow()`, `not.toBe(200)`, a status `>= 400`), which a crash or a 400 for a bad parameter also passes.
  - `no-guard-mock-always-allows`: a file that mocks an access guard and never makes it say no, so a route that stops calling it goes unnoticed. Option `guards` names the modules.
  - `require-refusal-test`: a test file of an entry point with no refusal test at all.
  - `refusal-asserts-no-side-effect`: a refusal test that never shows the write did not happen.
  - `no-stub-answers-everything`: a file that stubs `fetch` and never makes it fail, so a reader that fails soft is never caught. Meant as a warning.

## 1.14.0

- New rule `no-credential-env`, opt-in: a layer that holds no credential of its
  own must not read one from the environment. It reports a read of an
  environment variable whose name carries `TOKEN`, `SECRET`, `PASSWORD`,
  `PRIVATE_KEY`, `API_KEY` or `CREDENTIAL`, written as `process.env.NAME`,
  `process.env["NAME"]` or `const { NAME } = process.env`. A write or a
  `delete` is not a read, so a test may arrange its environment. `names` lists
  exact names that count as well (an app id is half of a credential). Like
  `no-forbidden-imports` it has no path gate: scope it with `files:` to the
  layer in question and turn it off for the one module that owns the
  credential.

## 1.13.0

- The vendored spec classifier takes re-cinq/lore#4218's rules, so three kinds
  of line no longer count as testable statements: a bullet under a heading that
  is just Sources or References, every sentence of a paragraph that opens with
  spec-kit's bold Why this priority or Independent Test label, and a line that
  is only a bold label such as `**Acceptance Scenarios:**`. A bold line that
  ends a sentence or names an RFC 2119 keyword is a requirement written in bold
  and stays testable. `require-statement-links` stops asking for links on those
  lines, and the coverage `require-status-matches-coverage` compares a spec's
  Status against no longer counts them, so a spec whose remaining statements
  are all linked can move up a tier on `eslint --fix`.

## 1.12.2

- Under `scope: "authored"`, a link on a spec line the branch wrote is fixed
  even when the test file it cites did not change: it gets its content hash.
  Before, a link written to an unchanged test stayed without one until a later
  pass.

## 1.12.1

- `require-statement-links` and `require-status-matches-coverage` read a hashed
  link at the line of the test file that carries its hash, as
  `require-spec-link` does. A branch that moved a test used to turn the links
  to it into non-evidence until they were repointed, and `eslint --fix` then
  flipped a fully linked spec's Status from Shipped to In Progress.

## 1.12.0

- A spec link can carry the content hash of the line it cites:
  ``[`maths.test.ts@1e7912b3`](tests/maths.test.ts#L42)`` or
  `[validated by adds numbers @1e7912b3](…#L42)`. The hash is the first 8 hex
  characters of the sha256 of the line lowercased with everything but `a-z0-9`
  removed, so it is the same in any language and through reformatting. A hashed
  link follows its hash when lines move; follows a test renamed in place
  through the diff; and follows a test renamed and moved, also into a file git
  says was renamed, by how much of the old line it keeps. Only a link none of
  these find is reported.
- `no-stale-spec-links` adds the hash to every link it touches that lacks one.
  This is a new report, with a fix, on any branch that changes a cited file.
  `hashAll: true` hashes links into unchanged files too, for a one-time sweep.
  `scope: "authored"` touches only links on document lines the branch wrote, so
  a pull request carries no link churn it did not write. `scope` replaces
  `all`, which still works as `scope: "all"`.
- New rule `no-rotten-spec-links`: the links nothing can repoint, without a
  fix. The `specs` preset now runs `no-stale-spec-links` as a warning with
  `reportUnhealable: false` and this rule as an error, so a branch fails only
  on a link a person must repoint.
- `require-spec-link` reads a hashed link at the line of the test file that
  carries its hash, so a branch that moves a test keeps its link counting while
  the `#L` waits for a later repointing pass.
- `re-lint-reanchor` takes `--hash`, `--hash-all` and `--authored`, the same
  three choices. Its summary line ends with `hashed` (`unhashed` under
  `--check`) and `renamed` counts. `--check` without `--hash` behaves as before.
- `ReanchorRepository` gains `baseFile(path)` and `renamedTo(path)`, and a
  `Hunk` carries `newStart`. A caller that drives `createReanchorer` with its
  own repository must add the two methods.

## 1.11.0

- A `validated by` or `implemented by` title that only a `test.describe()`,
  `test.suite()` or `test.step()` carries now reads as a title no test carries.
  Such a link used to pass, though a suite only groups tests and a step runs only
  inside one. `re-lint-reanchor` and `no-stale-spec-links` report it, which is a
  new error on a spec that cites one; cite an `it()`/`test()` the suite groups,
  or the one the step runs in, instead.
  A bare label naming one is mapped through the diff hunks like any other link.
- `require-spec-link` no longer asks for a link on a `test.describe()`,
  `test.suite()` or `test.step()`, in any modifier chain. It still does on every
  `it()` and `test()` inside them.

## 1.10.0

- `no-stale-spec-links` reports a link it cannot repoint (`unhealableLink`),
  on the spec line with the reason, and no longer stays silent about it: a
  title no test carries or several carry, a cited line the branch rewrote, an
  anchor on a blank or closing line in a file the branch changed. A rotten
  anchor into a file the branch did not change is not reported. Before, such a
  link surfaced only as `require-spec-link` on the test, with a hint to run
  `eslint --fix` that could not help. A new error on specs that carried such
  links unnoticed. `reportUnhealable: false` turns the report off, for a
  repository that is still draining a queue of them.
- A label of the form `validated by name:23`, with or without backticks, and a
  label that opens with a stray bracket name no test, so the link is mapped
  through the diff hunks and is never reported as a missing title.
- `require-spec-link`'s `misanchoredLink` says to run `eslint --fix` on the
  spec and to repoint by hand when `no-stale-spec-links` reports the link
  unhealable.
- A test declaration whose title sits below its opening line is read: a title
  prettier wrapped onto the next line (`it(\n  "title",`) and an `it.each`
  whose table spans several lines. The declaration stays at its opening line,
  where `require-spec-link` counts the test from. Before, a titled link into
  such a test matched no declaration and was left alone, so it went stale
  without a word.

## 1.9.0

- Every trailing parenthetical of a statement is read for its test links, not
  only the last. `Done. ([validated by X](a.test.ts#L10)) ([from plan](https://…))`
  used to drop the validated-by link silently, so the test read as unlinked
  wherever it pointed. Parentheticals before the last count only when they
  start with a link, so a prose aside earlier in the sentence is still not
  evidence.
- `require-spec-link` matches a link whose label names a test of the cited
  file (`[validated by <title>]`, compared as `re-lint-reanchor` compares
  titles) to that test alone. Its anchor must land inside the test: one that
  drifted into a neighbour is reported on the named test (`misanchoredLink`)
  and no longer counts as linking the neighbour, so a shift reveals every
  unlinked test in one run instead of one per CI round. Labels that name no
  test of the file keep the old rule: any test the anchor lands in.
- `no-stale-spec-links` and `re-lint-reanchor` repoint such a link to the
  `it()` line of the test it names even in a file the branch did not change.
  A titled link that lands on no test there is still out of scope.

## 1.8.1

- `require-status-matches-coverage` and `require-statement-links` resolve a
  document's test links against the git work tree the document sits in, not
  against the directory ESLint was run from. Run from a subdirectory, every
  repo-relative link used to miss, a document read as having no evidence, and a
  `Draft` status passed on a corpus whose links hold.

## 1.8.0

- `eslint --fix` now resolves three more rules. `no-nested-if` merges an `if`
  whose whole body is one `if`, neither with an `else`, into `if (a && b)`,
  parenthesising an operand that binds looser than `&&` and leaving the report
  unfixed when a comment or sibling statement would be lost.
  `no-closing-brace-comments` deletes a bare `end …` marker comment and keeps
  explanatory ones (`// Debounce for 300ms`), which it still reports.
  `require-fetch-timeout` takes a new `timeoutMs` option and, when it is set,
  adds `signal: AbortSignal.timeout(timeoutMs)` to the call; without the
  option, or with options the rule cannot see into (`fetch(url, init)`), it
  only reports.

## 1.7.0

- New opt-in `no-unguarded-async-button` rule: a `<button type="submit">`, or a
  button whose `onClick` is an async function, with no `disabled` binding is
  reported, since a second click starts the request again. A handler name is
  followed in scope to `async function`, `const f = async () =>` and
  `useCallback(async () => …)`; a spread passes, as it may carry the guard, and
  `aria-disabled` does not count. `components` adds a consumer's own button
  components, and `pendingComponent` / `submitComponent` name the house
  replacement in the message. Syntactic only, so it runs without type
  information.

## 1.6.0

- New `no-ungrounded-spec-name`: a repository path a spec or ADR names in
  backticks, or bare in a quoted passage, must exist. `no-dead-md-links` cannot
  see these — the house convention writes code paths as inline code precisely so
  they are not link-checked, which let a spec name a file deleted months before.
  It vendors the planning line's own grounding parser, keeps that parser's escape
  hatches (a line saying the change ADDS the path, or a files-touched list naming
  it), reports a retired component with the hint that says what took its work,
  and skips a rejected or retired document. Identifier findings are left to the
  planning line, which has the file contents to judge them. In the `specs` preset
  at `warn`.
- New `specs` preset: `reLint.configs.specs({ markdown })` wires the five
  document rules over `specs/**/spec.md`, `adrs/**/*.md` and every markdown
  file, plus `require-spec-link` over test files, at the severities the
  repository this package grew out of runs them. README § Keeping specs true
  gives the adoption recipe: the preset, `re-lint-reanchor` at the end of the
  `format` script, and a CI job that commits the healed anchors back or fails
  on `--check`.
- `re-lint-reanchor` reports a `[validated by <title>]` link into a test file
  when no `it()`/`test()` there carries the title, in both modes, and leaves
  the link as it was. Until now the link fell through to the hunk mapping, so
  a label left stale by a renamed test kept passing `--check` for as long as
  its line still mapped.
- `re-lint-reanchor` reads every link form a consumer's specs use, so it can
  replace a consumer's own copy of this logic: an href written from the repo root
  (`src/a.test.ts#L3`) beside the `../` form, and a bare href read beside the
  document when no file sits at the root; an `implemented by <title>` label
  and a bare `[<title>]` label follow their test like `validated by <title>`
  does, though a bare label naming no test is mapped through the hunks rather
  than reported; a `file.test.ts:NN` label names no test and is kept as
  written. The default corpus widens to `specs/**/*.md` and `adrs/**/*.md`.
  A URL is left alone.

## 1.5.0

- New `re-lint-reanchor` command heals the `#Lnn` links in spec markdown after
  a branch edits a cited file. A `[validated by <test title>]` link into a test
  file follows its `it()`/`test()` declaration. Every other link is paired with
  its merge-base copy and mapped through the cited file's `git diff -U0` hunks.
  A deleted or rewritten cited line, or an anchor on a blank line, past the end
  of its file or into a missing file, is reported. `[Lnnn]` labels follow their
  href. `--check` rewrites nothing and fails on any finding, `--all` widens the
  scope past the files the branch changed, and `--corpus` replaces the default
  `specs/**/spec.md`, `.specify/spec.md` and `adrs/*.md`.
- The pure logic ships as `spec/spec-reanchor.js`, beside the spec parsers.

## 1.4.1

- 1.4.0 reached npm without `prefer-design-tokens`: the tarball was packed from
  a `dist/` built before the rule existed, because nothing rebuilt it on publish.
  A `prepack` script now runs the build, so `npm pack` and `npm publish` always
  ship `dist/` compiled from the tagged source.

## 1.4.0

- New opt-in `prefer-design-tokens` rule for stylesheets, run under
  `language: "css/css"` from `@eslint/css` (now an optional peer). A raw color,
  spacing, font size, font weight, line height, radius, shadow, z-index or font
  family in a governed property is reported, so the value comes from a
  `var(--…)` token instead. The groups follow Bootstrap's variable scales.
  Custom property definitions, `var()` with its fallback, `0`, keywords and
  percentages pass; `groups` narrows the check and `allow` exempts exact values.

## 1.3.0

- `no-flag-params` treats a mock stub's value the same way it treats a state
  setter's: `mockResolvedValue(true)` and its siblings seed the answer a stub
  will give, rather than selecting a behaviour the callee branches on. The mock
  library owns the stub, so there is no second function to split into.

## 1.2.0

- `no-flag-params` no longer reports a boolean the callee stores rather than
  branches on: `useState(false)` and `useRef(true)` seed a value, and a
  one-argument `setX(false)` assigns one. Splitting those is not open to the
  caller, since React hands back the setter. A setter taking more than the
  value, such as `setPaused(id, true)`, is still a flag argument.

## 1.1.0

- `no-duplicate-code` no longer reports a match that is a module's shared
  dependency list. Two files importing the same things is what using a library
  looks like, and the only way to stop jscpd matching it is a barrel that hides
  where each symbol comes from. A match carrying fewer than three lines of real
  code is treated as imports plus the spillover past the last one.

## 1.0.1

- `no-flag-params` no longer reports a boolean passed to an assertion matcher. `expect(ok).toBe(true)` states what the value is; the boolean is the assertion, not a switch the callee reads. Matchers reached through `.not`, `.resolves` and `.rejects` are covered too.

## 1.0.0

First release. Extracted from re-cinq/lore `tools/eslint-plugin-lore` (commit 4536b6c6f).

- 27 house rules made repository-agnostic: layout markers became rule options or consumer `files` globs; `no-infra-sdk-in-floor` became `no-forbidden-imports`.
- The spec-traceability parsers ship inside the package (`src/vendor/spec`).
- New `no-duplicate-code` rule backed by jscpd, reporting each duplicated block with its full range.
- New Clean Code rules: `no-flag-params`, `no-commented-out-code`, `no-closing-brace-comments`, `no-negative-names`, `max-expects`, `no-nondeterministic-tests`, `prefer-polymorphism`, `max-member-chain`, `callee-below-caller`, `declare-near-use`, `no-hybrid-class`.
- `configs.recommended` preset.
