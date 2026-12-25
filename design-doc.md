# Design Doc — BizBoost AI Visual Identity

**Status:** Draft v1, reference implementation in `bizboost-landing.html` · **Last updated:** 2026-08-05

## 1. Design thesis

BizBoost AI's world is the Indian bazaar at dusk: hand-painted shop signboards, string lights, marigold and spice colors, the specific warmth of a market that comes alive at night. The design direction pulls from that world deliberately, instead of defaulting to generic SaaS patterns (cream-and-terracotta minimalism, dark-mode-with-one-neon-accent, or hairline-rule broadsheet layouts). The one deliberate risk: a large Devanagari headline as the actual hero — not a subtitle, not an afterthought — because the product's whole premise is "your language leads."

## 2. Color palette

| Name | Hex | Role |
|---|---|---|
| Raat (Night) | `#15122A` | Primary background — bazaar-at-dusk indigo |
| Raat 2 | `#1C1836` | Secondary section background, slightly lifted |
| Haldi (Turmeric) | `#FFA53E` | Primary accent, CTAs, marigold warmth |
| Haldi 2 | `#FF7A3D` | Gradient partner to Haldi, hero glow |
| Rani (Festival Pink) | `#E4327C` | Signature accent — used sparingly, for the one bold moment (hero glow, mic button, featured pricing plan) |
| Patta (Leaf Green) | `#4E9A55` | Success states, "live" indicators — deliberately not WhatsApp's exact green, to avoid implying false partnership |
| Kaagaz (Paper) | `#FBF3E7` | Light surfaces — cards, phone mockup, light-mode text-on-dark |
| Syahi (Ink) | `#211C33` | Text on light surfaces |

**Usage discipline:** Rani (the boldest color) is reserved for the signature hero moment and one featured pricing card — it does not appear scattered throughout the page. Haldi carries the bulk of CTA/accent duty. This restraint is intentional; spreading the boldest color everywhere flattens its impact.

## 3. Typography

| Role | Typeface | Why |
|---|---|---|
| Display — Devanagari-led headlines | **Baloo 2** | Rounded, hand-signage warmth; strong Devanagari support; reads as painted-sign rather than corporate |
| Display — Latin companion | **Poppins** | Geometric-rounded, pairs naturally with Baloo 2's roundness for English headlines/subheads |
| Body / UI | **Inter** | Neutral, highly legible at small sizes — the workhorse for paragraph copy and interface labels |
| Utility / data | **IBM Plex Mono** | Prices, stats, step numbers, timestamps — gives numeric content a "ledger/receipt" feel appropriate to a business tool |

**Type scale notes:** hero headline is intentionally oversized (clamp 46px–104px) because it's the signature element, not a conventional hero-stat pattern. Body copy stays conservative (14–16px) — the boldness lives in display type and color, not in body text size.

## 4. Layout principles

- **Hero as thesis:** the Devanagari headline plus the audio-reactive mic is the single most characteristic thing in the product's world — voice input, in the seller's own language — so it leads the page, full width, full attention.
- **Numbered steps are earned, not decorative:** the "01/02/03" signboard sequence in "How it works" represents a real, ordered process (speak → AI writes → share), which is the legitimate case for numbering — it wasn't added as a generic device.
- **Cards on paper, not glass:** feature and pricing cards use warm paper-white (`Kaagaz`) or a subtle dark card treatment, not frosted-glass/glassmorphism, to stay consistent with the "market stall" material world rather than generic tech-product glass.
- **Rotation as texture:** the "How it works" signboards carry a very slight rotation (-2° to +1.2°) to evoke hand-hung signs, straightening on hover — a restrained nod to the physical bazaar world, not a full skeuomorphic treatment.

## 5. Motion

- **Ambient:** slow-twinkling "string lights" in the hero background — subtle, looping, never distracting from content.
- **Signature:** the hero headline shimmers gently (gradient position animation) like a lit signboard; the mic button pulses when active and drives a live-feeling waveform animation on click — this is the one orchestrated, memorable motion moment on the page.
- **Micro-interactions:** buttons lift 1–2px on hover with a soft shadow bloom; feature cards lift 4px and pick up a Haldi border on hover; pricing's featured plan carries a permanent Rani glow to mark it without additional motion.
- **Discipline:** `prefers-reduced-motion` is respected globally (all animation is disabled for users who request it). No animation is applied to body text or anything load-bearing for comprehension — motion decorates, it never gates understanding.

## 6. Voice and copy principles

- Plain, active verbs: "Start speaking," "Go Pro," "See a 20-second demo" — never "Submit," "Learn more" as a vague default.
- Copy is written from the seller's side of the screen: "Say what you're selling," not "Initiate voice capture session."
- No invented statistics presented as verified fact in production copy — the stat strip and testimonial in the reference build are placeholders and are explicitly labeled as such; replace with real numbers/quotes before launch.
- Bilingual respect: Hindi is never a translation-afterthought in the UI — in the hero specifically, Hindi leads and English supports, reinforcing the product's actual value proposition.

## 7. Components reference (see `bizboost-landing.html`)

- Nav: sticky, blurred-glass-on-scroll, logo mark + wordmark, single primary CTA.
- Hero: eyebrow label → Devanagari headline → Latin subhead → dual CTA → signature mic/waveform demo.
- Signboards: rotated card sequence for process steps.
- Language chips: pill row, `live` state visually distinct (green border) from `coming soon` (neutral border).
- Feature grid: 3-column responsive grid, icon + heading + one-sentence description, hover lift.
- Phone mockup: WhatsApp-style bubble preview showing Hindi + English post side by side.
- Pricing cards: 3-tier, center card visually featured with badge and border glow.
- CTA banner: full-bleed gradient block as a closing moment before the footer.

## 8. What to change before this ships as real production design

- Replace the emoji logomark (🎙️) with a custom-drawn wordmark/icon — emoji-as-logo reads as a placeholder, not a brand.
- Replace the placeholder testimonial with a real seller quote and (with consent) a real name/location.
- Commission or license real product photography for the phone mockup instead of the emoji-and-text placeholder.
- Accessibility pass: verify color contrast for Kaagaz-on-Raat and Haldi-on-Raat combinations meet WCAG AA at all text sizes used; add visible focus states for keyboard navigation (currently relies on browser default, should be styled explicitly).
- Real logo favicon, Open Graph image, and social share card design.
