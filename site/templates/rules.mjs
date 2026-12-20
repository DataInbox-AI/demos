// Standalone examples for synthetic, normalised inputs. No external actions.
export function webchat({ intent, publicHours }) {
  if (intent === "collection" && publicHours) return { route: "public_answer", hours: publicHours };
  if (intent === "order_status") return { route: "sign_in" };
  return { route: "staff_review" };
}

export function contact({ domain, postcode, branches }) {
  const matches = branches.filter(b => domain && postcode && b.domain === domain && b.postcode === postcode);
  return matches.length === 1 && matches[0].id
    ? { route: "propose_branch", branch: matches[0].id }
    : { route: "ask_for_branch_id" };
}

export function webhook({ invoice, payment, credit }) {
  // All amounts are non-negative EUR cents. Only compare the same invoice.
  if (!invoice.id || payment.reference !== invoice.id ||
      ![invoice.open, payment.amount, credit.amount].every(n => Number.isSafeInteger(n) && n >= 0)) {
    return { route: "finance_review" };
  }
  const eligible = credit.approved === true && credit.invoice === invoice.id;
  const difference = invoice.open - payment.amount - (eligible ? credit.amount : 0);
  return { route: difference === 0 && payment.amount > 0 ? "propose_match" : "finance_review",
    differenceCents: difference };
}

export function feedback({ labels }) {
  return labels.length === 1 && ["delivery", "billing"].includes(labels[0])
    ? { route: "internal_queue", queue: labels[0] }
    : { route: "manual_triage" };
}

export function consent({ expected, observed }) {
  if (typeof observed !== "boolean" || typeof expected !== "boolean") return { route: "check_measurement" };
  return { route: observed === expected ? "record_observation" : "review_change" };
}
