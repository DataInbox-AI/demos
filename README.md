<p align="center">
  <a href="https://datainbox.ai/"><img src="site/assets/datainbox-logo.png" alt="DataInbox" width="112"></a>
</p>

# DataInbox demos and templates

Build a chat in your own interface, enrich a quote request or reconcile an invoice. Change a rule in JavaScript and see which cases need human review. The examples run in a browser or Node.js with fictional inputs, without an account, AI calls or external writes.

**[Try Native Website Chat](https://datainbox-ai.github.io/demos/templates/#webchat)** · [All examples](https://datainbox-ai.github.io/demos/) · [Nederlandse versie](https://datainbox-ai.github.io/demos/nl/) · [DataInbox for developers](https://datainbox.ai/developers)

## Run the examples

Use Node.js 22. No package installation is required.

```sh
git clone https://github.com/DataInbox-AI/demos.git
cd demos
node --test
node --input-type=module -e 'import { webchat } from "./site/templates/rules.mjs"; console.log(webchat({ intent: "order_status" }))'
```

Expect `{ route: 'sign_in' }`. Change the intent to `"third_party_collection"` and the result becomes `staff_review`. To try the gallery locally, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory site` and open [the local webchat example](http://127.0.0.1:8000/templates/#webchat).

Edit [sample inputs](site/templates/cases.mjs), adapt [the rules](site/templates/rules.mjs) and add a boundary case to [the tests](test/templates.test.mjs). The browser runs those same functions. They assume normalised inputs. Validate untrusted events and enforce permissions on the server in a real service.

## Choose a starting point

| Experimental template | Starting point in an Inbox | Extension you can test here |
| --- | --- | --- |
| [Native Website Chat](https://datainbox-ai.github.io/demos/templates/#webchat) | Public answers from selected knowledge | Return opening hours, require sign-in for order status or refer exceptions to staff |
| [Contact Form Inbox](https://datainbox-ai.github.io/demos/templates/#contact) | Validate form data and recognise repeat submissions | Match a domain and postcode to one branch before proposing a CRM update |
| [Webhook Event Explorer](https://datainbox-ai.github.io/demos/templates/#webhook) | Inspect JSON events and their volume | Compare a €1,200 payment with a €1,240 invoice and check approval of the €40 credit |
| [Customer Feedback Triage](https://datainbox-ai.github.io/demos/templates/#feedback) | Classify feedback for internal review | Assign a single label or route ambiguous feedback to a colleague |
| [Website Consent Monitor](https://datainbox-ai.github.io/demos/templates/#consent) | Schedule site checks | Flag a tag observed before consent for investigation |

The public gallery features a selection from the staging library reviewed on 18 December 2026. **The examples are standalone code.** The product templates require separate access and configuration. Check availability in your target environment. The extensions illustrate custom rules, including lookups and decisions you would implement yourself.

For a separate [quote demo](https://datainbox-ai.github.io/demos/quote-demo/), change stock or discount and inspect the [schema](site/templates/quote-decision.schema.json), [fixture](site/templates/quote-decision.example.json) and [approval rule](site/quote-demo/decision.mjs). A proposal always needs a final check before promising delivery.

## Connect your own chat interface

The [DataInbox Web Chat SDK](https://datainbox.ai/developers#chat-sdk) is a headless JavaScript and TypeScript client. Your app renders the conversation. Native Website Chat uses an approved knowledge Inbox. The server determines which data and actions a visitor can access.

After following the SDK installation guide, construct a client with the configured public channel endpoint and its browser token. This snippet only creates a session object.

```js
import { DataInboxChatSession, DataInboxPublicChannelClient } from "@datainbox/chat-sdk";

export function createChat(endpoint, publicToken) {
  const client = new DataInboxPublicChannelClient({ endpoint, publicToken });
  return new DataInboxChatSession(client, { clientSessionId: crypto.randomUUID() });
}
```

Never put staff credentials, private API keys or session snapshots in public examples. A public token does not verify a customer's identity. Keep order lookups behind authenticated server checks. Define who handles exceptions and check AI usage costs before enabling replies. The [SDK package](https://www.npmjs.com/package/@datainbox/chat-sdk) has its own integration licence and notice requirements, separate from this repository's MIT licence.

## Move a rule into a service

1. **Agree on the decision.** For example, Finance approves a proposed match only when the payment and approved credit reference the same invoice. Keep the tests with your service code.
2. **Inspect the target environment.** With access to DataInbox, check the template catalogue, version and required fields. Use an actual template instance for CLI validation and expansion. Inspect the dry run in a test Inbox before applying any changes. These operations depend on the server. The files in this repo are not CLI configuration.
3. **Connect one authorised source.** Replace the sample data with a read-only API or permitted MCP tool. Map the event ID, source, timestamp and amounts. Reject duplicates and handle missing or stale data before proposing an action.
4. **Review the result.** Configure the Inbox to keep the event, supporting facts, decision and review together. Give posting rights only to the approved action. Test the same cases against the integration and measure how many exceptions Finance must investigate.

[Explore Agent Runtime](https://datainbox.ai/agent-runtime) · [Connectors and MCP](https://datainbox.ai/connectors) · [Business examples](https://datainbox.ai/inbox-examples/) · [Company Workspace](https://datainbox.ai/solutions/company-workspace/)

## Help shape the next example

[Suggest a demo](https://github.com/DataInbox-AI/demos/issues/new?template=demo-request.yml), [request a template example](https://github.com/DataInbox-AI/demos/issues/new?template=template-request.yml), [ask a public question](https://github.com/DataInbox-AI/demos/discussions), or [report a problem](https://github.com/DataInbox-AI/demos/issues/new?template=demo-feedback.yml). Describe the business decision and the process owner. Do not post customer records, credentials or private configuration. For an organisation-specific pilot, [contact DataInbox](https://datainbox.ai/contact).

Contributions to these synthetic examples are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). The example code is MIT licensed. The DataInbox name and brand are not licensed for third-party endorsement.
