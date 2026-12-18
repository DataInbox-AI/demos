import { evaluateDecision } from "./decision.mjs";

const form = document.querySelector("#quote-form");
const result = document.querySelector("#result");
const defaults = { requested: 40, available: 32, discount: 8 };
const isDutch = document.documentElement.lang === "nl";

function renderDecision() {
  if (!form.reportValidity()) return;
  const quantity = Number(form.elements.requested.value);
  const availableNow = Number(form.elements.available.value);
  const discountPercent = Number(form.elements.discount.value);
  const decision = evaluateDecision({ quantity, availableNow, discountPercent });

  const heading = document.createElement("h2");
  heading.id = "result-title";
  heading.textContent = decision.status === "review_required"
    ? (isDutch ? "Een collega moet meekijken" : "A colleague needs to review")
    : (isDutch ? "Concept klaar voor controle" : "Proposal ready for final check");

  const actions = [isDutch
    ? "Bereid een conceptofferte voor op basis van de afgesproken prijslijst."
    : "Prepare a draft quote using the agreed price list."];
  if (decision.needsPlanning) {
    actions.push(isDutch
      ? `Vraag planning wanneer de overige ${decision.missing} stoelen beschikbaar zijn. Beloof nog geen leverdatum.`
      : `Ask planning when the remaining ${decision.missing} chairs will be available. Do not promise a delivery date yet.`);
  } else {
    actions.push(isDutch
      ? "De gevraagde hoeveelheid is beschikbaar. Controleer de leverdatum vóór bevestiging."
      : "The requested quantity is available. Check the delivery date before confirming it.");
  }
  actions.push(decision.needsSalesApproval
    ? (isDutch ? "Vraag de verkoopmanager om de voorgestelde korting te beoordelen." : "Ask the sales manager to review the proposed discount.")
    : (isDutch ? "De korting blijft binnen de fictieve grens van 10%." : "The discount is within the fictional 10% limit."));
  actions.push(isDutch
    ? "Leg het besluit en de goedgekeurde voorwaarden vast bij de aanvraag."
    : "Record the decision and approved terms with the request.");

  const list = document.createElement("ol");
  for (const action of actions) {
    const item = document.createElement("li");
    item.textContent = action;
    list.append(item);
  }
  const evidence = document.createElement("p");
  evidence.className = "evidence muted small";
  evidence.textContent = isDutch
    ? `Gebruikte feiten: ${quantity} gevraagd, ${availableNow} op voorraad, ${discountPercent}% korting. Fictieve regel: boven 10% volgt verkoopcontrole. Er is geen echte leverdatum berekend.`
    : `Facts used: ${quantity} requested, ${availableNow} in stock, ${discountPercent}% discount. Fictional rule: above 10% requires sales review. No real delivery date was calculated.`;
  result.replaceChildren(heading, list, evidence);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  renderDecision();
});

document.querySelector("#reset").addEventListener("click", () => {
  for (const [name, value] of Object.entries(defaults)) form.elements[name].value = value;
  renderDecision();
});

renderDecision();
