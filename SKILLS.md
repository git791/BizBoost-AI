# SKILLS.md — BizBoost AI

Reusable task playbooks for coding agents working on this repo. Each skill below is a recurring job with a known-good sequence of steps. Follow the relevant one instead of improvising the approach from scratch — it encodes decisions already made for this project (region, auth pattern, data model) so you don't have to re-derive them.

---

## Skill: Add a new voice input language

**When to use:** Adding Tamil, Telugu, Bengali, Marathi, or another language to the voice-to-catalog pipeline.

**Steps:**
1. Confirm Amazon Transcribe (or the browser Speech Recognition API, if still in use) supports the target language/locale code. Check current AWS Transcribe language support — don't assume.
2. Add the locale to the language selector in the frontend; do not remove Hindi as the default.
3. Update the Nova prompt template in the `generate` Lambda to explicitly instruct bilingual output in `<target language> + English`, matching the existing Hindi+English prompt pattern.
4. Add a moderation pass for the new language — don't assume the existing Hindi/English content filter covers it.
5. Add at least 5 test voice samples in the new language covering: a price, a product description, and one ambiguous/mixed-language input.
6. Update the "Languages" section of the marketing page and `PRD.md` roadmap status (move from "coming soon" to "live").

---

## Skill: Add authentication to an existing unauthenticated endpoint

**When to use:** The MVP shipped with open API Gateway routes. Use this whenever you find one.

**Steps:**
1. Add a Cognito User Pool authorizer to the route in the SAM/CDK template (do not build custom JWT validation from scratch).
2. Extract `user_id` (Cognito `sub`) from the request context in the Lambda handler — never trust a `user_id` passed in the request body.
3. Add a DynamoDB condition expression so reads/writes are scoped to that `user_id`.
4. Add a usage plan + throttling limit on the API Gateway stage to cap Bedrock spend per key.
5. Update the frontend to attach the Cognito ID token to requests.
6. Write a test that confirms an unauthenticated request is rejected (401) before merging.

---

## Skill: Deploy backend changes via AWS SAM

**When to use:** Any change under `/backend`.

**Steps:**
1. `sam build` locally first — catch template errors before touching AWS.
2. `sam deploy --guided` only for first-time environment setup; otherwise use the existing `samconfig.toml` profile for the target stage (dev/staging/prod — never deploy directly to prod from a feature branch).
3. Confirm the Bedrock model ID (Nova Lite / Nova Pro) referenced in the Lambda environment variables matches what's approved for that stage — model IDs and regional availability change; verify against current AWS Bedrock docs, don't rely on memory.
4. After deploy, hit the health-check route (add one if it doesn't exist) before considering the deploy complete.
5. Tag the deploy in the changelog with the stage and a one-line summary.

---

## Skill: Integrate with WhatsApp Business API

**When to use:** Building the "direct send to WhatsApp" feature referenced in the PRD.

**Steps:**
1. Read Meta's current WhatsApp Business Platform commerce and messaging policy before writing any code — template message rules and opt-in requirements change and are strictly enforced; a violation can get the business account suspended.
2. Use approved message templates for any business-initiated message outside a 24-hour customer-service window; free-form text only works within that window.
3. Store the seller's WhatsApp Business Account ID and access token encrypted (Secrets Manager), never in DynamoDB plaintext.
4. Build a fallback: if the direct-send API call fails, degrade gracefully to "copy to clipboard" — never leave the user with no output.
5. Add explicit opt-in UI copy before a seller connects their WhatsApp account, matching the consent language required in `PRD.md`'s legal section.

---

## Skill: Add a new pricing tier or change billing logic

**When to use:** Any change to `/backend/functions/billing` or the pricing page.

**Steps:**
1. Check `design-doc.md` for the visual pattern (card layout, "most chosen" badge) — don't introduce a new pricing UI pattern without a design-doc update.
2. Route payment through the integration named in `technical-doc.md` (Razorpay/PayU) — do not add Stripe for India-billed customers without checking current regulatory support.
3. Confirm GST handling is applied to the invoice, not just the displayed price.
4. Add a downgrade/cancellation path in the same PR as a new paid tier — never ship a way to upgrade without a way to cancel.
5. Update `PRD.md`'s monetization section to match.

---

## Skill: Write or edit AI-generated marketing copy shown to end customers

**When to use:** Any Nova prompt whose output reaches a real customer (not just the seller previewing it).

**Steps:**
1. Require the seller to review/approve before send — never auto-publish AI output without a human-in-the-loop step for the seller.
2. Ensure the prompt instructs against fabricated claims (certifications, health claims, unverifiable superlatives) — small business marketing copy has real legal exposure if it makes false claims.
3. Keep a stored copy of exactly what was generated and sent, tied to `user_id` and timestamp, for dispute resolution.
4. Run the output through the moderation filter described in `technical-doc.md` before it's eligible to send.
