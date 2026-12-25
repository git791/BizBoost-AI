# Technical Documentation — BizBoost AI

**Status:** Version 1 Pivot · **Last updated:** 2026-12-25

> **Version 1 Note:** See [`ARCHITECTURE.md`](ARCHITECTURE.md) for the active Version 1 ("Speak, Check, Post") architecture: `bizboost-ui/` (Next.js) + `<canvas>` 1080×1080 ad generator + Web Share API (`navigator.share`) + Instagram Graph API publishing + Cognito Google Sign-In + `app.py` Lambda. Billing, analytics, and automated WhatsApp bots are deferred until the 10-shop validation test passes.

## 1. Current state (as of the hackathon MVP)

- Single-page frontend (`index.html`): vanilla HTML/CSS/JS, uses the browser `webkitSpeechRecognition` API for voice capture (Hindi locale).
- Transcribed text is sent to an API Gateway endpoint (hardcoded URL in client JS).
- API Gateway triggers a Lambda function that calls Amazon Bedrock (Nova Lite) to generate a bilingual catalog post from the transcript.
- Result is written to a DynamoDB table and returned to the client for display.
- Hosting: AWS Amplify (per README).
- Infra defined via AWS SAM template (per repo structure).

**Known issues to fix, in priority order:**
1. No authentication on the API Gateway route — anyone with the URL can invoke Bedrock at the project's expense.
2. No per-user data isolation in DynamoDB — appears to be a shared, unscoped table.
3. Browser-dependent speech recognition (`webkitSpeechRecognition`) — Chrome/Chromium only, requires an active internet connection, no fallback for unsupported browsers or offline use.
4. No content moderation on generated output before display.
5. No error handling beyond raw `alert()` calls in the client.
6. No environment separation (dev/staging/prod) — one hardcoded endpoint.

## 2. Target architecture

```
┌─────────────┐      ┌──────────────┐      ┌──────────────────┐
│  Frontend    │─────▶│ API Gateway   │─────▶│  Lambda: generate  │
│ (React/Next) │      │ + Cognito     │      │  (calls Bedrock/   │
│  or WhatsApp │      │   authorizer  │      │   Nova)            │
│  bot         │      └──────────────┘      └────────┬──────────┘
└─────────────┘                                       │
                                                        ▼
                                              ┌──────────────────┐
                                              │  DynamoDB          │
                                              │  (user_id-scoped)  │
                                              └──────────────────┘
                                                        │
                        ┌───────────────────────────────┼───────────────┐
                        ▼                                ▼                ▼
              ┌──────────────────┐          ┌──────────────────┐  ┌──────────────┐
              │ Lambda: moderate  │          │ Lambda: whatsapp   │  │ Lambda: billing│
              │ (content filter)  │          │  send (Business API)│  │ (Razorpay hooks)│
              └──────────────────┘          └──────────────────┘  └──────────────┘
```

**Voice capture path (Phase 1 fix):** move transcription server-side using Amazon Transcribe for reliability across browsers and devices, keeping the browser API as an optional fast-path where supported, not the only path.

## 3. Data model (target)

**Users table**
- `user_id` (PK, Cognito `sub`)
- `phone_number`
- `plan` (free/pro/premium)
- `created_at`

**Posts table**
- `user_id` (PK)
- `post_id` (SK, ULID for sortability)
- `transcript_raw`
- `content_hi`, `content_en`
- `language`
- `status` (draft/sent)
- `created_at`
- `moderation_result`

**Billing table**
- `user_id` (PK)
- `subscription_id`
- `provider` (razorpay/payu)
- `status`
- `renewal_date`

Use a single-table DynamoDB design if the team wants to minimize operational overhead, but keep partition keys strictly scoped to `user_id` for every item touching seller data — this is the multi-tenancy boundary, not optional hygiene.

## 4. Security requirements

- **AuthN/AuthZ:** Cognito User Pool; every API Gateway route behind an authorizer. No exceptions for "internal" or "read-only" routes.
- **Secrets:** AWS Secrets Manager for third-party tokens (WhatsApp Business API, Razorpay/PayU keys) — never in environment variables committed to the repo, never in DynamoDB plaintext.
- **Rate limiting:** API Gateway usage plans per user tier — Free tier gets a hard cap that maps to the product's 5-posts/month limit, enforced server-side (not just hidden client-side).
- **Data residency:** evaluate hosting Bedrock/Lambda/DynamoDB in an AWS region with appropriate data residency posture for DPDP Act compliance if institutional/government partners require it; confirm current Bedrock model availability by region before committing, since this changes over time.
- **Content moderation:** a dedicated Lambda step between generation and display/send that checks for policy-violating content (hate speech, false claims, PII leakage) before a post is eligible to send to a real customer.
- **Logging:** CloudWatch structured logging on every Lambda; alarm on error rate and on Bedrock throttling/cost anomalies.

## 5. Frontend

**Current:** single HTML file, no framework, no build step.

**Recommended target:** React (or Next.js if SSR/SEO matters for the marketing site) for the app itself, kept separate from a lightweight static marketing site (see `bizboost-landing.html` as the visual/interaction reference for the marketing site). Reasons: dashboard, auth state, post history, and billing UI all benefit from component structure and state management that vanilla JS makes increasingly painful as features accumulate.

**Migration approach:** don't do a big-bang rewrite. Stand up the new React app for new screens (auth, dashboard) first, keep the existing generation flow working, then port the generation UI into the new app last once it's stable.

## 6. Third-party integrations

| Integration | Purpose | Notes |
|---|---|---|
| Amazon Bedrock (Nova) | Post generation | Confirm current model ID and regional availability before each deploy — these change |
| Amazon Transcribe | Server-side voice-to-text | Confirm language/locale support for each new language before committing to a launch date |
| WhatsApp Business Platform API | Direct post send | Requires Meta business verification; strict template/opt-in policy — read current docs before building, see SKILLS.md |
| Razorpay or PayU | Payments/subscriptions | UPI-first; check current India-specific support before choosing Stripe as an alternative |
| Cognito | Auth | Phone-number OTP flow recommended for this user base over email/password |

## 7. Testing strategy

- Unit tests on all Lambda business logic (generation prompt construction, moderation logic, billing webhook handling).
- Integration test hitting a deployed dev-stage API Gateway endpoint end-to-end (voice transcript in → post out) as part of CI before merging to main.
- Manual test matrix across low-end Android devices and 3G-throttled network conditions before each release — this segment's real-world device/network profile, not a developer's device.

## 8. Deployment

- AWS SAM for infra-as-code (already in place per repo structure) — keep using it rather than introducing a second IaC tool.
- Three stages: dev, staging, prod. Feature branches deploy to dev automatically; staging and prod are gated deploys.
- See `SKILLS.md` → "Deploy backend changes via AWS SAM" for the step-by-step playbook.

## 9. Open technical decisions

- WhatsApp bot vs. web app as the primary interface (affects a large share of the architecture — decide early, see PRD.md open questions).
- Single-table vs. multi-table DynamoDB design — either works at this scale; pick based on team familiarity rather than theoretical optimality.
- Whether to self-host content moderation logic or use a managed moderation API — evaluate cost at expected volume before deciding.
