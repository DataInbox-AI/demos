// Change one fact at a time. These are local test cases, not template instances.
const first = { domain: "shop.example", postcode: "1000AA", id: "A" };
const second = { ...first, id: "B" };
const invoice = { id: "1042", open: 124000 };
const payment = { reference: "1042", amount: 120000 };
const credit = { invoice: "1042", amount: 4000, approved: false };

export const cases = {
  webchat: [
    { intent: "collection", publicHours: "Sat 10:00–16:00" },
    { intent: "order_status" },
    { intent: "third_party_collection" },
  ],
  contact: [
    { domain: first.domain, postcode: first.postcode, branches: [first, { ...second, postcode: "2000BB" }] },
    { domain: first.domain, postcode: first.postcode, branches: [first, second] },
  ],
  webhook: [
    { invoice, payment, credit },
    { invoice, payment, credit: { ...credit, approved: true } },
  ],
  feedback: [{ labels: ["delivery"] }, { labels: ["delivery", "billing"] }],
  consent: [{ expected: false, observed: false }, { expected: false, observed: true }],
};
