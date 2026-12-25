# Architecture — BizBoost AI (Version 1: Speak, Check, Post)

**Status:** Version 1 (Active) · **Updated:** 2026-12-25

## 1. Version 1 Flow

The seller approves every ad before anything is shared or published:

1. **Speak & Add Photo** (`bizboost-ui/`):
   - Seller taps a single large Hindi-labeled mic button (Browser Speech API / audio capture) and optionally captures/selects a product photo (`<input type="file" accept="image/*" capture="environment">`).
2. **API Writes the Ad** (`API Gateway` → `Lambda: app.py` → `Amazon Bedrock Nova Lite` → `DynamoDB`):
   - `app.py` wraps the seller's spoken text in `<seller>...</seller>` tags and asks `amazon.nova-lite-v1:0` for structured JSON (`name`, `price`, `hindi`, `english`) without inventing prices or claims.
   - Saves the generated post scoped by `user_id` / `seller_id` in DynamoDB.
3. **Seller Checks, Edits, Approves** (`bizboost-ui/`):
   - Seller reviews and edits `name`, `price`, `hindi`, and `english` captions.
   - Browser draws a 1080×1080 ad image on `<canvas>` (product photo + name + price) and exports JPEG (`canvas.toBlob(..., 'image/jpeg', 0.9)`).
4. **WhatsApp: Seller Sends** (Phone Share Sheet):
   - `navigator.share({ files: [file], text: caption })` opens the native share sheet so the seller picks their WhatsApp group/contact.
   - Fallback when file share is unavailable: `https://wa.me/?text=...` + Copy Caption button.
5. **Instagram: Automatic** (S3 + Meta Instagram Graph API):
   - Approved JPEG uploads to S3 via presigned URL so Meta can fetch it.
   - Backend calls `POST https://graph.instagram.com/<IG_ID>/media` (`image_url`, `caption`, `is_ai_generated=true`) and `POST /<IG_ID>/media_publish` (`creation_id`).

## 2. API Contract (V1)

### `POST /generate`
Requires Cognito Authorization (`Authorization: Bearer <id_token>`).

**Request:**
```json
{
  "text": "पनीर टिक्का 200 रुपये प्लेट, ताज़ा और टेस्टी"
}
```
- Validation: `1 <= len(text.strip()) <= 500`, else `400 Bad Request`.

**Response (`200 OK`):**
```json
{
  "post_id": "uuid",
  "name": "पनीर टिक्का",
  "price": "₹200",
  "hindi": "...",
  "english": "..."
}
```
- Empty string `""` for `price` if the seller did not mention one.
- Error responses (`400`, `401`, `502`) always return `{ "error": "..." }`.

### `POST /instagram/callback` & `POST /instagram/publish`
- OAuth callback exchanges code for Instagram Business token (stored encrypted server-side, never in client JS).
- Publish endpoint receives `s3_key` + `caption`, creates media container with `is_ai_generated=true`, and publishes once container is ready.

## 3. Security & Guardrails
- **Auth:** Amazon Cognito User Pool with Google Sign-In (`DefaultAuthorizer: CognitoAuthorizer` on API Gateway).
- **Least Privilege:** SAM function uses scoped DynamoDB/Bedrock/S3 policies (no wildcard admin roles).
- **Throttling:** API Gateway `ThrottlingRateLimit: 2`, `ThrottlingBurstLimit: 5`.
- **Prompt Injection:** Seller text isolated in `<seller>...</seller>` XML tags; strict JSON extraction.

## 4. Explicitly Out of Scope for V1
- Payment plans / Razorpay billing
- WhatsApp Business API automated bots
- Scheduling, analytics dashboards, native mobile apps
