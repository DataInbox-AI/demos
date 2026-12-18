<p align="center">
  <a href="https://datainbox.ai/"><img src="site/assets/datainbox-logo.png" alt="DataInbox" width="112"></a>
</p>

# DataInbox demos and templates

Build business services around your team's knowledge, rules and decisions. Explore how a company-owned service can turn a request into a reviewable outcome. These public examples use synthetic data and make their limits visible.

**[Open the demos](https://datainbox-ai.github.io/demos/)** · [Nederlandse versie](https://datainbox-ai.github.io/demos/nl/) · [Agent Runtime](https://datainbox.ai/agent-runtime) · [Developer start](https://datainbox.ai/developers) · [DataInbox](https://datainbox.ai/)

## Start here

| Resource | What you can do | Status |
| --- | --- | --- |
| [Quote to delivery promise](https://datainbox-ai.github.io/demos/quote-demo/) | Change order quantity, stock and discount; see which colleague must review the proposal. | Interactive browser simulation; no live AI or Inbox |
| [Quote decision contract](site/templates/quote-decision.schema.json) and [fixture](site/templates/quote-decision.example.json) | Adapt a small input and decision contract for your own service. | Public design example; **not** a DataInbox configuration |
| [Template gallery](https://datainbox-ai.github.io/demos/templates/) | Explore six DataInbox product templates by business task, plus the public contract above. | Product templates were Experimental in app-staging on 18 December 2026; access and availability must be checked |
| [Company Workspace](https://datainbox.ai/solutions/company-workspace/) | See how Sales and Service Workspace are configured with an organisation. | Product overview; no workspace download in this repository |

The demo illustrates a common pattern: keep the rules and current facts with the business service, prepare a proposal, and route exceptions to the person with authority. Your service code, rules and test cases can remain assets your team can adapt as providers change. In a real implementation, DataInbox can connect state, rules, permissions and evidence once the integration is configured and verified. This browser example does not prove that such an integration has been deployed.

## What actually runs

- The site is static GitHub Pages content. The demo calculates locally with deterministic rules and fictitious values.
- There is no AI model call, DataInbox API call, customer data, payment or production action in the demo.
- The JSON contract and fixture are public examples. They cannot be applied with the DataInbox CLI as an Inbox template.
- The six product-template descriptions reflect the DataInbox staging library checked on 18 December 2026. They are not downloadable from this repository or proof of availability in a production Inbox.
- A real pilot needs approved sources, identity, permissions, review points, cost boundaries and evidence for the specific organisation.

## Try it locally

Run `python3 -m http.server 8000 --directory site` from this repository and open `http://localhost:8000/`. Run `node --test` to check the decision branches, fixture and local links. No account or API key is needed.

## Help shape the next example

[Suggest a demo](https://github.com/DataInbox-AI/demos/issues/new?template=demo-request.yml), [request a template example](https://github.com/DataInbox-AI/demos/issues/new?template=template-request.yml), [ask a public question](https://github.com/DataInbox-AI/demos/discussions), or [report a problem](https://github.com/DataInbox-AI/demos/issues/new?template=demo-feedback.yml). Describe the business decision and the process owner; do not post customer records, credentials or private configuration. For an organisation-specific pilot, [contact DataInbox](https://datainbox.ai/contact).

Contributions to these synthetic examples are welcome; see [CONTRIBUTING.md](CONTRIBUTING.md). The example code is MIT licensed. The DataInbox name and brand are not licensed for third-party endorsement.
