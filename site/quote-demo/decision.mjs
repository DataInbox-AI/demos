/** A fictional rule for a browser-only example, not a DataInbox runtime policy. */
export function evaluateDecision({ quantity, availableNow, discountPercent }) {
  if (!Number.isInteger(quantity) || quantity < 1 || !Number.isInteger(availableNow) || availableNow < 0 || !Number.isFinite(discountPercent) || discountPercent < 0 || discountPercent > 100) {
    throw new RangeError("Enter a positive quantity, non-negative stock and a discount from 0 to 100.");
  }

  const missing = Math.max(0, quantity - availableNow);
  const needsPlanning = missing > 0;
  const needsSalesApproval = discountPercent > 10;

  return {
    status: needsPlanning || needsSalesApproval ? "review_required" : "ready_for_final_check",
    needsPlanning,
    needsSalesApproval,
    customerPromiseReady: false,
    missing,
  };
}
