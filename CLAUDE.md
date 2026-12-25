# BizBoost AI

Seller speaks in Hindi and adds a photo. We make an ad; the seller approves it.
Instagram publishes by API. WhatsApp goes through the phone share sheet.
Backend: `backend/app.py` (Lambda, not Flask), `template.yaml` (SAM).
Frontend: `bizboost-ui/` (Next.js App Router, React).

## Rules
- Never post without the seller's explicit approval.
- Never invent prices or product claims.
- No secrets in the repo.
- No unofficial WhatsApp automation (use `navigator.share` / `wa.me` share sheet).
- Leave out chatbots, scheduling, analytics, payment plans, and native apps until the 10-shop, 2-week validation test passes.
- `docs/vision/` describes ideas that are **not built**.
