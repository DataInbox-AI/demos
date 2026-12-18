import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { evaluateDecision } from "../site/quote-demo/decision.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const site = join(root, "site");

test("the published fixture follows the same fictional rule as the demo", () => {
  const fixture = JSON.parse(readFileSync(join(site, "templates/quote-decision.example.json"), "utf8"));
  const actual = evaluateDecision({
    quantity: fixture.request.quantity,
    availableNow: fixture.facts.availableNow,
    discountPercent: fixture.proposal.discountPercent,
  });
  for (const key of ["status", "needsPlanning", "needsSalesApproval", "customerPromiseReady"]) {
    assert.equal(actual[key], fixture.decision[key]);
  }
  assert.equal(actual.missing, 8);
});

test("the approval boundary is precise", () => {
  assert.equal(evaluateDecision({ quantity: 40, availableNow: 40, discountPercent: 10 }).status, "ready_for_final_check");
  assert.equal(evaluateDecision({ quantity: 40, availableNow: 40, discountPercent: 11 }).needsSalesApproval, true);
  assert.equal(evaluateDecision({ quantity: 40, availableNow: 39, discountPercent: 8 }).needsPlanning, true);
  assert.equal(evaluateDecision({ quantity: 40, availableNow: 39, discountPercent: 11 }).status, "review_required");
  assert.equal(evaluateDecision({ quantity: 40, availableNow: 40, discountPercent: 0 }).customerPromiseReady, false);
});

test("invalid values never produce a decision", () => {
  for (const values of [
    { quantity: 0, availableNow: 1, discountPercent: 8 },
    { quantity: 2.5, availableNow: 1, discountPercent: 8 },
    { quantity: 2, availableNow: -1, discountPercent: 8 },
    { quantity: 2, availableNow: 1, discountPercent: 101 },
  ]) assert.throws(() => evaluateDecision(values), RangeError);
});

test("public pages have working local links and exactly one main heading", () => {
  const pages = [];
  function collect(dir) {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) collect(path);
      else if (name.endsWith(".html")) pages.push(path);
    }
  }
  collect(site);
  assert.equal(pages.length, 6);
  for (const page of pages) {
    const html = readFileSync(page, "utf8");
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, page);
    assert.match(html, /<main\b/, page);
    const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
    for (const [, ref] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      if (/^(https?:|mailto:|data:)/.test(ref)) continue;
      if (ref.startsWith("#")) {
        assert.ok(ids.has(ref.slice(1)), `${page}: missing ${ref}`);
        continue;
      }
      const path = resolve(dirname(page), ref.split("#")[0]);
      assert.ok(existsSync(path), `${page}: missing ${ref}`);
      if (statSync(path).isDirectory()) assert.ok(existsSync(join(path, "index.html")), `${page}: missing index for ${ref}`);
    }
  }
});
