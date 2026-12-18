# DataInbox demos and templates

Explore how a company-owned service can turn a business request into a reviewable decision. The public examples use synthetic data and make their limits visible.

**[Open the demos](https://datainbox-ai.github.io/demos/)** · [Nederlandse versie](https://datainbox-ai.github.io/demos/nl/) · [DataInbox](https://datainbox.ai/) · [Developer start](https://datainbox.ai/developers)

## Start here

| Resource | What you can do | Status |
| --- | --- | --- |
| [Quote to delivery promise](https://datainbox-ai.github.io/demos/quote-demo/) | Change order quantity, stock and discount; see which colleague must review the proposal. | Interactive browser simulation; no live AI or Inbox |
| [Quote decision contract](site/templates/quote-decision.schema.json) and [fixture](site/templates/quote-decision.example.json) | Adapt a small input and decision contract for your own service. | Public design example; **not** a DataInbox configuration |
| [Template guide](https://datainbox-ai.github.io/demos/templates/) | See how public examples relate to Sales Workspace, Service Triage and the server-side Inbox template catalog. | Product overviews; access and availability must be checked |

The demo illustrates a common pattern: keep the rules and current facts with the business service, prepare a proposal, and route exceptions to the person with authority. DataInbox can connect state, rules, permissions and evidence when a real implementation is configured and verified. This browser example does not prove that such an integration has been deployed.

## What actually runs

- The site is static GitHub Pages content. The demo calculates locally with deterministic rules and fictitious values.
- There is no AI model call, DataInbox API call, customer data, payment or production action in the demo.
- The JSON contract and fixture are public examples. They cannot be applied with the DataInbox CLI as an Inbox template.
- A real pilot needs approved sources, identity, permissions, review points, cost boundaries and evidence for the specific organisation.

## Try it locally

Run `python3 -m http.server 8000 --directory site` from this repository and open `http://localhost:8000/`. Run `node --test` to check the decision branches, fixture and local links. No account or API key is needed.

## Help shape the next example

[Suggest a demo](https://github.com/DataInbox-AI/demos/issues/new?template=demo-request.yml), [request a template example](https://github.com/DataInbox-AI/demos/issues/new?template=template-request.yml), [ask a public question](https://github.com/DataInbox-AI/demos/discussions), or [report a problem](https://github.com/DataInbox-AI/demos/issues/new?template=demo-feedback.yml). Describe the business decision and the process owner; do not post customer records, credentials or private configuration. For an organisation-specific pilot, [contact DataInbox](https://datainbox.ai/contact).

Contributions to these synthetic examples are welcome; see [CONTRIBUTING.md](CONTRIBUTING.md). The example code is MIT licensed. The DataInbox name and brand are not licensed for third-party endorsement.
