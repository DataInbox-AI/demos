import { cases } from "./cases.mjs";
import * as rules from "./rules.mjs";

const nl = document.documentElement.lang === "nl";
const labels = nl ? {
  webchat: ["Afhalen", "Orderstatus", "Uitzondering"],
  contact: ["Eén vestiging", "Twee matches"],
  webhook: ["Creditnota in behandeling", "Goedgekeurd"],
  feedback: ["Levering", "Levering en factuur"],
  consent: ["Zoals verwacht", "Afwijking"],
} : {
  webchat: ["Collection", "Order status", "Exception"],
  contact: ["One branch", "Two matches"],
  webhook: ["Credit pending", "Approved"],
  feedback: ["Delivery", "Delivery and billing"],
  consent: ["As expected", "Unexpected change"],
};

const outcomes = {
  public_answer: ["Share the approved Saturday opening hours.", "Geef de goedgekeurde openingstijden voor zaterdag."],
  sign_in: ["Ask the customer to sign in before checking an order.", "Laat de klant eerst inloggen om een bestelling te bekijken."],
  staff_review: ["Ask staff to review the collection request.", "Laat een medewerker de afhaalvraag beoordelen."],
  propose_branch: ["Propose the matching branch for review.", "Leg de gevonden vestiging voor ter controle."],
  ask_for_branch_id: ["Ask for a branch ID before linking the record.", "Vraag het vestigingsnummer voordat u de gegevens koppelt."],
  finance_review: ["Keep the invoice open for Finance.", "Laat de factuur open voor Finance."],
  propose_match: ["Propose a match for Finance to approve.", "Leg het aflettervoorstel voor aan Finance."],
  internal_queue: ["Route the message to the selected team.", "Leg het bericht bij het gekozen team."],
  manual_triage: ["Ask a colleague to assign the case.", "Laat een collega het juiste team kiezen."],
  record_observation: ["Record the expected tag behaviour.", "Leg vast dat de tag zich gedraagt zoals verwacht."],
  review_change: ["Ask the site owner to investigate.", "Laat de sitebeheerder de afwijking onderzoeken."],
  check_measurement: ["Check the missing measurement.", "Controleer de ontbrekende meting."],
};

for (const panel of document.querySelectorAll("[data-example]")) {
  const id = panel.dataset.example;
  const choices = panel.querySelector("[role=group]");
  const output = panel.querySelector("pre");
  // Show the exact local function used below so the example and its source stay in sync.
  panel.querySelector(".source").textContent = rules[id].toString();
  function run(index) {
    Array.from(choices.children).forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
    const input = cases[id][index];
    const result = rules[id](input);
    panel.querySelector("output").textContent = outcomes[result.route][nl ? 1 : 0];
    output.textContent = JSON.stringify({ result, input }, null, 2);
  }
  labels[id].forEach((label, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", () => run(index));
    choices.append(button);
  });
  run(0);
  panel.hidden = false;
}
