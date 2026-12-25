# Product Requirements Document — BizBoost AI

**Status:** Version 1 Scope Updated · **Owner:** Sufiya / Ayaan · **Last updated:** 2026-12-25

> **Version 1 Pivot Note (Dec 2026):** Before committing to full platform features (billing tiers, chatbots, analytics, phone OTP with DLT, native apps), V1 focuses strictly on **Speak, Check, Post** and a **10-shop, 2-week field test** (success threshold: ≥6 shops posting 3+ times unassisted). See [`ARCHITECTURE.md`](ARCHITECTURE.md) and [`CLAUDE.md`](CLAUDE.md).

## 1. Problem

India has roughly 60+ million micro and small businesses, most of which run their customer-facing marketing entirely through WhatsApp. The owners are frequently not comfortable typing in English, and writing an appealing product post — with the right structure, price framing, and emoji use that customers respond to — is a skill most sellers don't have and can't easily hire for. Existing AI content tools (Canva, ChatGPT, Jasper) assume English fluency, keyboard-first input, and a desktop-oriented workflow. None of them are built for a seller who wants to speak a product description out loud in Hindi and get something postable back in seconds.

## 2. Vision

BizBoost AI is the fastest way for a non-English-typing Indian small business owner to turn a spoken product description into a professional, bilingual WhatsApp catalog post — with no typing, no design skill, and no English required.

## 3. Target users

**Primary:** Offline-first small retailers and service providers — kirana stores, saree/textile shops, food stalls, tailors, salons — who already use WhatsApp for business but produce plain-text or no marketing content.

**Secondary (later):** NGOs, MSME associations, and bank self-help-group (SHG) programs that want to offer this as a value-add to members they already support.

**Not the target (for v1):** English-fluent D2C brands — they're already well served by existing tools and are a much more competitive, lower-margin market for us to fight in.

## 4. Goals and non-goals

**Goals (v1–v2):**
- Voice-to-catalog-post in Hindi, in under 15 seconds, with output usable with zero edits for a majority of users.
- Multi-language expansion (Tamil, Telugu, Bengali, Marathi) by v3.
- A sustainable, low-friction revenue model appropriate to the target ARPU (₹0–600/month range).
- A product that works acceptably on a low-end Android phone over 3G.

**Non-goals (explicitly out of scope for v1–v2):**
- Full e-commerce storefront / payments / inventory management (may become a v3+ platform play, not a v1 commitment).
- English-first D2C brand tooling.
- iOS-native or desktop-native apps — mobile web / WhatsApp-native first.

## 5. Core user flow (v1)

1. Seller opens the app (or WhatsApp bot) and taps a single mic button.
2. Seller speaks a product description in Hindi (product, price, key selling point).
3. App transcribes and sends to Amazon Nova, which returns a formatted bilingual (Hindi + English) catalog post.
4. Seller reviews the post, edits if needed, and either copies it to WhatsApp manually or sends it directly (v2, pending WhatsApp Business API integration).
5. Post is saved to the seller's history for reuse.

## 6. Feature list by phase

### Phase 1 — Production-safe MVP
- User accounts (phone OTP login)
- Authenticated, rate-limited API (see AGENTS.md / SKILLS.md for implementation rules)
- Per-user post history and multi-tenant data storage
- Server-side transcription fallback (Amazon Transcribe) for browsers/devices without reliable Web Speech API support
- Basic content moderation on generated posts

### Phase 2 — Monetizable product
- Freemium tiers: Free / Pro / Premium (see section 8)
- UPI-based payments (Razorpay or PayU)
- Direct send to WhatsApp Business (template-compliant)
- Multi-language voice input (Tamil, Telugu next)

### Phase 3 — Growth & retention
- Festival-aware content suggestions (Diwali, Eid, Holi, regional festivals)
- Basic analytics: which posts got copied/sent most
- Channel partnerships (NGOs, MSME associations, telecom bundles)

### Phase 4 (exploratory, not committed)
- Photo enhancement for product images
- Lightweight storefront page per seller
- White-label API for e-commerce platforms (Meesho, ONDC-based apps)

## 7. Success metrics

- **Activation:** % of new users who generate a post within their first session.
- **Retention:** % of users who generate a second post within 14 days.
- **Conversion:** Free-to-paid conversion rate at 30/60/90 days.
- **Quality proxy:** % of generated posts sent/copied without edits.
- **Distribution efficiency:** CAC by channel (organic vs. partner-referred) — partner channels are expected to dominate given this segment's low tolerance for paid-ad-driven CAC.

## 8. Monetization

| Tier | Price | Includes |
|---|---|---|
| Free | ₹0 | 5 posts/month, Hindi only, copy-to-WhatsApp |
| Pro | ~₹249/month | Unlimited posts, all live languages, direct WhatsApp send, post history |
| Premium | ~₹599/month | Everything in Pro + festival scheduler + photo enhancer + basic analytics |

Secondary channel: partnership/white-label licensing to platforms serving this segment (see roadmap discussion in prior conversation) — likely higher long-term revenue per account than direct-to-consumer, and solves distribution/CAC.

## 9. Legal & compliance requirements (must-have, not optional)

- Terms of Service and Privacy Policy covering voice data collection, AI-generated content disclaimers, and data retention.
- DPDP Act 2023 compliance: explicit consent for voice recording, right to erasure, clear retention limits.
- WhatsApp Business Platform policy compliance before shipping direct-send (template rules, opt-in requirements).
- GST registration and invoicing once revenue crosses the applicable threshold.
- Business entity formation (Private Limited or LLP recommended if raising capital or signing partner contracts).
- Content liability: generated marketing copy must not fabricate claims (certifications, health claims) — see SKILLS.md moderation playbook.

*(This section is a starting checklist, not legal advice — confirm current requirements with a qualified lawyer/CA before launch.)*

## 10. Risks

- **Distribution risk:** the target segment is hard to reach via paid acquisition; the plan depends on partnerships working.
- **Trust risk:** AI-generated business content needs to be accurate; a bad generated post (wrong price, false claim) damages a real seller's relationship with their customers.
- **Platform risk:** dependency on WhatsApp Business API policy and on Bedrock/Nova availability and pricing in the target region.
- **Connectivity risk:** target users often have unreliable data connections; voice upload and generation latency must degrade gracefully.

## 11. Open questions

- Is the long-term wedge "content tool" or "platform for offline sellers going digital" (storefront, payments, inventory)? This materially changes Phase 4 priorities.
- Should the primary interface be a web app, or a WhatsApp-native bot (likely lower friction for this audience)?
- What's the right first partner channel to test distribution — MSME associations, bank SHG programs, or a telecom bundle?
