# AGENTS.md — BizBoost AI

Instructions for AI coding agents (Claude Code, Cursor, Devin, etc.) working in this repository. Read this before making changes. If something here conflicts with a human instruction in the same session, the human instruction wins — but flag the conflict.

## What this project is

BizBoost AI turns a Hindi voice note from a small business owner into a bilingual (Hindi + English), WhatsApp-ready catalog post, using Amazon Nova on Bedrock. Target user: an offline-first Indian small merchant (kirana store, saree shop, food stall) who does not type comfortably in English and runs their business through WhatsApp.

Keep every decision anchored to that user. If a change makes the product easier for a developer but harder for a non-English-typing seller on a low-end Android phone, prefer the seller.

## Repo layout (target state — see technical-doc.md for the full migration plan)

```
/frontend          → user-facing web app (voice capture, post preview, dashboard)
/marketing          → public landing page (bizboost-landing.html is the design reference)
/backend/functions   → Lambda handlers (transcribe, generate, save, list, auth)
/backend/infra       → AWS SAM / CDK templates
/docs                → PRD.md, technical-doc.md, design-doc.md, SKILLS.md, this file
```

If the current repo doesn't match this layout yet, that's expected — it's mid-migration from the hackathon MVP. Don't restructure wholesale in one PR; move one concern at a time and keep the app deployable after every commit.

## Non-negotiable rules

1. **Never commit secrets.** No API keys, AWS credentials, or Bedrock endpoint URLs hardcoded in frontend JS. If you find one (the original `index.html` had a hardcoded API Gateway URL), flag it and move it to environment config — don't just leave it and build around it.
2. **Every backend endpoint needs auth.** No new Lambda/API Gateway route ships without a Cognito authorizer or equivalent. The original MVP had none — do not replicate that pattern.
3. **Multi-tenant by default.** Any new DynamoDB write must be scoped by `user_id` (partition key or GSI). Never write to a shared, unscoped table.
4. **Respect the language contract.** Every user-facing string must have a Hindi and English variant available, even if only English ships first for a given screen. Don't hardcode English-only copy in new UI.
5. **Content safety on AI output.** Any new code path that surfaces Nova-generated text to a real end customer (not just the seller) must pass through the moderation check described in technical-doc.md before being sent. Do not remove or bypass this check to "simplify" a PR.
6. **No breaking the offline-first assumption.** Assume patchy 2G/3G connectivity. Avoid patterns that require large payloads, long-lived open connections, or client-side ML that needs a fast device.

## Before you open a PR

- Run whatever test suite exists for the module you touched. If there isn't one yet, add a minimal one — don't ship untested Lambda logic.
- Update `technical-doc.md` if you change the architecture, add a new AWS service, or change a data model.
- Update `PRD.md` if you change scope (add/cut a feature) — don't let the PRD drift from reality.
- If you touch pricing, billing, or account deletion, check `design-doc.md` and the legal notes in `PRD.md` — these have compliance implications (DPDP Act, GST), not just code implications.

## Style

- Backend: Python 3.12 for Lambda functions, type hints required on new code.
- Frontend: match whatever framework decision is recorded in `technical-doc.md` (currently: migrating from vanilla JS to React). Don't introduce a second frontend framework.
- Commit messages: `area: what changed` (e.g. `auth: add Cognito authorizer to /generate`).

## Who to ask

If a decision affects pricing, legal compliance, or the visual identity, don't unilaterally decide — leave a `NEEDS-HUMAN-DECISION` comment in the PR description with the specific question. Architecture and code-quality decisions within an existing pattern are fine to make autonomously.
