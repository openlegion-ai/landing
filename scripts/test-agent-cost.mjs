// Run: npm run test:tools  (Node's built-in runner with type stripping)
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  taskCost,
  totalInput,
  stepInput,
  perCustomer,
  monthlyCost,
  parseState,
  serializeState,
  defaultState,
  costCurve,
} from "../src/lib/tools/agent-cost.ts";

/** @type {import('../src/lib/tools/agent-cost.ts').ModelPrice} */
const plain = {
  id: "plain", provider: "Test", name: "Plain", input: 1, output: 10,
  cache_read: null, cache_write: null, batch_discount: null, long_context: null,
  context_window: 100_000, tier: "mid", source: "https://example.com",
};
const cached = { ...plain, id: "cached", cache_read: 0.1, cache_write: 1.25, batch_discount: 0.5 };
const tiered = { ...plain, id: "tiered", long_context: { threshold_tokens: 10_000, input: 2, output: 15 } };

const shape = (over = {}) => ({
  steps: 3, start: 1000, added: 500, output: 100, retries: 0, caching: false, cacheHit: 0, batch: false, ...over,
});
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ≈ ${b}`);

test("input grows by the added context each step", () => {
  assert.equal(stepInput(shape(), 1), 1000);
  assert.equal(stepInput(shape(), 3), 2000);
  // 1000 + 1500 + 2000
  assert.equal(totalInput(shape()), 4500);
});

test("no caching: input and output at list price", () => {
  // input 4500 × $1/M + output 300 × $10/M
  const c = taskCost(plain, shape());
  close(c.total, 4500e-6 + 3000e-6);
  assert.equal(c.tokens.output, 300);
  assert.equal(c.cachingUnsupported, false);
});

test("retries scale the whole task", () => {
  close(taskCost(plain, shape({ retries: 10 })).total, (4500e-6 + 3000e-6) * 1.1);
});

test("caching reads the repeated prefix and writes the rest", () => {
  // step1: 1000 fresh. step2: 1500, repeated 1000 × 100% cached, 500 fresh. step3: 2000, 1500 cached, 500 fresh.
  const c = taskCost(cached, shape({ caching: true, cacheHit: 100 }));
  const fresh = 1000 + 500 + 500;
  const hit = 1000 + 1500;
  close(c.total, (fresh * 1.25 + hit * 0.1 + 300 * 10) / 1e6);
  assert.equal(c.tokens.cached, 2500);
});

test("caching on a model without cache prices bills as input and says so", () => {
  const c = taskCost(plain, shape({ caching: true, cacheHit: 70 }));
  close(c.total, taskCost(plain, shape()).total);
  assert.equal(c.cachingUnsupported, true);
});

test("batch discount applies only where offered", () => {
  close(taskCost(cached, shape({ batch: true })).total, taskCost(cached, shape()).total * 0.5);
  assert.equal(taskCost(plain, shape({ batch: true })).batchApplied, false);
});

test("long-context price applies per step above the threshold", () => {
  // steps of 9000, 10000, 11000: only the third is above 10,000
  const s = shape({ start: 9000, added: 1000 });
  const c = taskCost(tiered, s);
  close(c.total, (9000 * 1 + 100 * 10 + 10000 * 1 + 100 * 10 + 11000 * 2 + 100 * 15) / 1e6);
  assert.equal(c.longContext, true);
});

test("context overflow is flagged", () => {
  assert.equal(taskCost(plain, shape({ start: 99_000, added: 1000, steps: 3 })).overflows, true);
  assert.equal(taskCost(plain, shape()).overflows, false);
});

test("the cost curve grows faster than linearly", () => {
  const curve = costCurve(plain, shape(), 20);
  assert.equal(curve.length, 20);
  assert.ok(curve[19] - curve[18] > curve[1] - curve[0]);
});

test("monthly and per-customer maths", () => {
  close(monthlyCost(0.5, { tasksPerDay: 10, daysPerMonth: 20 }), 100);
  const pc = perCustomer(0.1, { customers: 10, tasksPerCustomer: 100, margin: 75 });
  close(pc.cost, 10);
  close(pc.cap, 15);
  close(pc.priceFloor, 40);
  close(pc.total, 100);
});

test("URL state round-trips and rejects junk", () => {
  const known = ["a", "b", "c", "d", "e"];
  const d = defaultState(["a", "b"]);
  const s = { ...d, preset: "custom", shape: { ...d.shape, steps: 33, caching: false, batch: true }, models: ["c", "e"], tab: "customer" };
  const back = parseState(serializeState(s, "2026-12-04"), known, d);
  assert.deepEqual(back, s);

  const junk = parseState("p=evil&s=9999&m=zzz,a,a&k=1&c=-5&tab=x&bt=1", known, d);
  assert.equal(junk.preset, d.preset);
  assert.equal(junk.shape.steps, 60);
  assert.deepEqual(junk.models, ["a"]);
  assert.equal(junk.shape.cacheHit, 0);
  assert.equal(junk.tab, "task");
});

test("batch cannot be switched on for an interactive preset by URL", () => {
  const d = defaultState(["a"]);
  assert.equal(parseState("p=support&bt=1", ["a"], d).shape.batch, false);
  assert.equal(parseState("p=research&bt=1", ["a"], d).shape.batch, true);
});
