import { RuleTester } from "eslint";
import rule from "./no-test-timeout-override.mjs";

const ruleTester = new RuleTester();
const filename = "/repo/src/x.test.ts";
const raised = (timeout, max = "5000") => [
  { messageId: "raised", data: { timeout, max } },
];

ruleTester.run("no-test-timeout-override", rule, {
  valid: [
    `it("adds", () => {});`,
    `it("adds", async () => {}, 5000);`,
    `it("adds", async () => {}, 5_000);`,
    `it("adds", async () => {}, 200);`,
    `it("adds", { timeout: 5000 }, async () => {});`,
    `it("adds", { retry: 2 }, async () => {});`,
    `it.each([1, 2])("adds %i", async () => {}, 1000);`,
    `describe("sum", { timeout: 1000 }, () => {});`,
    `beforeEach(async () => {}, 1000);`,
    `vi.setConfig({ testTimeout: 5000 });`,
    `vi.setConfig({ clearMocks: true });`,
    `setTimeout(() => {}, 60_000);`,
    `server.listen(0, () => {}, 60000);`,
    `wait("adds", async () => {}, 60_000);`,
    `it.todo("adds");`,
  ].map((code) => ({ filename, code })),
  invalid: [
    [`it("adds", async () => {}, 60_000);`, "60000"],
    [`test("adds", async () => {}, 5001);`, "5001"],
    [`it.only("adds", async () => {}, 15000);`, "15000"],
    [`it.skip("adds", async () => {}, 15000);`, "15000"],
    [`it.concurrent("adds", async () => {}, 15000);`, "15000"],
    [`it.each([1, 2])("adds %i", async () => {}, 30_000);`, "30000"],
    [`it.extend({ spec: ["a"] })("adds", async () => {}, 30_000);`, "30000"],
    [`it("adds", { timeout: 60_000 }, async () => {});`, "60000"],
    [`it("adds", { retry: 1, timeout: 20000 }, async () => {});`, "20000"],
    [`describe("sum", { timeout: 60_000 }, () => {});`, "60000"],
    [`describe.each([1])("sum %i", () => {}, 60_000);`, "60000"],
    [`beforeEach(async () => {}, 30_000);`, "30000"],
    [`beforeAll(async () => {}, 30_000);`, "30000"],
    [`afterEach(async () => {}, 30_000);`, "30000"],
    [`afterAll(async () => {}, 30_000);`, "30000"],
    [`vi.setConfig({ testTimeout: 60_000 });`, "60000"],
    [`vi.setConfig({ hookTimeout: 60_000 });`, "60000"],
    [`jest.setTimeout(60_000);`, "60000"],
  ].map(([code, timeout]) => ({ filename, code, errors: raised(timeout) })),
});

ruleTester.run("no-test-timeout-override reads a constant of the file", rule, {
  valid: [
    `const QUICK_MS = 2000; it("adds", async () => {}, QUICK_MS);`,
    `const QUICK_MS = 5_000; it("adds", { timeout: QUICK_MS }, async () => {});`,
    `const QUICK_MS = 1000; describe("sum", () => { beforeEach(async () => {}, QUICK_MS); });`,
  ].map((code) => ({ filename, code })),
  invalid: [
    [`const SLOW_MS = 15000; it("adds", async () => {}, SLOW_MS);`, "15000"],
    [
      `const SLOW_MS = 60_000; describe("sum", () => { it("adds", async () => {}, SLOW_MS); });`,
      "60000",
    ],
    [
      `const SLOW_MS = 20000; it("adds", { timeout: SLOW_MS }, async () => {});`,
      "20000",
    ],
    [`const SLOW_MS = 20000; vi.setConfig({ testTimeout: SLOW_MS });`, "20000"],
    [
      `const BASE_MS = 4000; const SLOW_MS = BASE_MS; it("adds", async () => {}, SLOW_MS);`,
      null,
    ],
  ].map(([code, timeout]) => ({
    filename,
    code,
    errors: timeout
      ? raised(timeout)
      : [{ messageId: "unreadable", data: { max: "5000" } }],
  })),
});

ruleTester.run("no-test-timeout-override on a value it cannot read", rule, {
  valid: [],
  invalid: [
    `it("adds", async () => {}, SLOW);`,
    `it("adds", async () => {}, 60 * 1000);`,
    `it("adds", { timeout: SLOW }, async () => {});`,
    `vi.setConfig({ testTimeout: SLOW });`,
    `let SLOW = 1000; it("adds", async () => {}, SLOW);`,
    `import { SLOW } from "./limits.js"; it("adds", async () => {}, SLOW);`,
    `const SLOW = 60 * 1000; it("adds", async () => {}, SLOW);`,
    `const { SLOW } = limits; it("adds", async () => {}, SLOW);`,
  ].map((code) => ({
    filename,
    code,
    errors: [{ messageId: "unreadable", data: { max: "5000" } }],
  })),
});

ruleTester.run("no-test-timeout-override with max", rule, {
  valid: [
    {
      filename,
      code: `it("adds", async () => {}, 30_000);`,
      options: [{ max: 30000 }],
    },
  ],
  invalid: [
    {
      filename,
      code: `it("adds", async () => {}, 30_001);`,
      options: [{ max: 30000 }],
      errors: raised("30001", "30000"),
    },
    {
      filename,
      code: `it("adds", async () => {}, 1);`,
      options: [{ max: 0 }],
      errors: raised("1", "0"),
    },
  ],
});

ruleTester.run("no-test-timeout-override outside a test file", rule, {
  valid: [
    {
      filename: "/repo/src/x.ts",
      code: `it("adds", async () => {}, 60_000);`,
    },
  ],
  invalid: [
    {
      filename: "/repo/src/x.acceptance.test.tsx",
      code: `it("adds", async () => {}, 60_000);`,
      errors: raised("60000"),
    },
    {
      filename: "/repo/src/x.spec.mjs",
      code: `it("adds", async () => {}, 60_000);`,
      errors: raised("60000"),
    },
  ],
});
