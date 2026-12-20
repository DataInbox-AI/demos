import assert from "node:assert/strict";
import test from "node:test";
import { cases } from "../site/templates/cases.mjs";
import * as rules from "../site/templates/rules.mjs";

const expected = {
  webchat: ["public_answer", "sign_in", "staff_review"],
  contact: ["propose_branch", "ask_for_branch_id"],
  webhook: ["finance_review", "propose_match"],
  feedback: ["internal_queue", "manual_triage"],
  consent: ["record_observation", "review_change"],
};
for (const [id, routes] of Object.entries(expected)) {
  test(id + " routes synthetic inputs without changing them", () => {
    const before = structuredClone(cases[id]);
    assert.deepEqual(cases[id].map(input => rules[id](input).route), routes);
    assert.deepEqual(cases[id], before);
  });
}
test("public chat only returns approved opening hours", () => {
  assert.deepEqual(rules.webchat({ intent: "collection" }), { route: "staff_review" });
  assert.deepEqual(rules.webchat({ ...cases.webchat[1], order: "private" }), { route: "sign_in" });
});
test("no enrichment with a different domain or missing postcode", () => {
  for (const change of [{ domain: "other.example" }, { postcode: "" }]) {
    assert.equal(rules.contact({ ...cases.contact[0], ...change }).route, "ask_for_branch_id");
  }
});
test("reconciliation requires cleared credit for this invoice and exact integer amounts", () => {
  const input = cases.webhook[1];
  assert.equal(rules.webhook(cases.webhook[0]).differenceCents, 4000);
  assert.equal(rules.webhook(input).differenceCents, 0);
  for (const change of [{ invoice: "1043" }, { approved: "true" }, { amount: 4001 }, { amount: 3999.5 }]) {
    assert.equal(rules.webhook({ ...input, credit: { ...input.credit, ...change } }).route, "finance_review");
  }
  assert.equal(rules.webhook({ ...input, payment: { ...input.payment, reference: "1043" } }).route, "finance_review");
});
test("unknown labels and missing measurements need review", () => {
  assert.equal(rules.feedback({ labels: ["other"] }).route, "manual_triage");
  assert.equal(rules.consent({}).route, "check_measurement");
});

test("both languages expose the same working examples and SDK links", async () => {
  const { readFile } = await import("node:fs/promises");
  for (const path of ["", "templates/", "nl/", "nl/templates/"]) {
    const html = await readFile(new URL("../site/" + path + "index.html", import.meta.url), "utf8");
    const keys = [...html.matchAll(/data-example="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(keys.sort(), Object.keys(cases).sort());
    assert.match(html, /class="featured" href="[^"]*#webchat"/);
    assert.doesNotMatch(html, /chatwoot|<select/i);
    assert.ok(html.includes('href="https://datainbox.ai/' + (path.startsWith("nl/") ? "nl/" : "") + 'developers#chat-sdk"'));
    assert.equal((html.match(/class="card"/g) || []).length, keys.length);
    for (const id of keys) assert.ok(html.includes('class="detail" id="' + id + '"'));
  }
});
