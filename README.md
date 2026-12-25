# 🚀 BizBoost AI — बोल के बेचो

> **Voice-first AI platform for Indian small businesses**  
> Speak in Hindi → Get a professional WhatsApp catalog post instantly!

🌐 **Live Demo:** [https://main.d2ffe75oiuyqgr.amplifyapp.com](https://main.d2ffe75oiuyqgr.amplifyapp.com)

---

## 🏆 Hackathon

Built for **AI For Bharat Hackathon** by team **Context Coders**

---

## 🤔 What is BizBoost AI?

India has 60 million+ small business owners. Most of them:
- Don't know English well
- Can't afford a social media manager
- Struggle to create professional product posts

**BizBoost AI solves this.** A chai wala, a saree shop owner, a street food vendor — anyone can just **speak in Hindi** and get a beautiful, ready-to-share WhatsApp catalog post in seconds. No typing. No English. No tech skills needed.

---

## ✨ Features (Version 1: Speak, Check, Post)

- 🎤 **Voice Input** — Speak in Hindi with one large mic button
- 📸 **Photo + Ad Image** — Snap a product photo; browser `<canvas>` renders a 1080×1080 ad JPEG
- 🤖 **AI Content Generation** — Amazon Nova Lite generates structured product name, price, and bilingual (Hindi + English) captions without inventing prices or claims
- ✅ **Seller Approval** — Review and edit name, price, and captions before sharing
- 📱 **WhatsApp Share Sheet** — Share the ad image + caption directly via the phone's share sheet (`navigator.share`, with `wa.me` fallback)
- 📷 **Instagram Publishing** — Upload approved JPEG to S3 and publish via Instagram Graph API
- 🔐 **Google Sign-In** — Amazon Cognito auth so each seller sees only their own post history

---

## 🛠️ Tech Stack — 100% AWS Native

```
Voice + Photo (Next.js / Browser Canvas)
         ↓
API Gateway + Cognito (Google Sign-In)
         ↓
Lambda API (app.py) → Amazon Bedrock (Nova Lite) → Amazon DynamoDB
         ↓
Approved Ad JPEG → S3 → Instagram Graph API
                 → Phone Share Sheet (WhatsApp)
```

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js (React), HTML5 Canvas |
| Backend | Python 3.12 (AWS Lambda via SAM) |
| AI Model | Amazon Bedrock (`amazon.nova-lite-v1:0`) |
| Auth | Amazon Cognito (Google Sign-In) |
| Database | Amazon DynamoDB |
| Storage | Amazon S3 (ad JPEGs + audio) |
| Hosting | AWS Amplify |

---

## 🚀 How to Run Locally

### Prerequisites
- Python 3.13+
- AWS account with Bedrock, DynamoDB access
- AWS CLI configured (`aws configure`)

### Step 1 — Clone the repo
```bash
git clone https://github.com/git791/BizBoost-AI.git
cd BizBoost-AI
```

### Step 2 — Create virtual environment
```bash
python -m venv venv
venv\Scripts\activate        # Windows
source venv/bin/activate     # Mac/Linux
```

### Step 3 — Install dependencies
```bash
pip install -r requirements-dev.txt
```

### Step 4 — Deploy Backend (AWS SAM)
```bash
sam validate
sam build --use-container
sam deploy --guided
```

### Step 5 — Run the frontend
```bash
cd bizboost-ui
npm install
npm run dev
```

### Step 6 — Test it!
1. Sign in with Google
2. Tap the 🎤 microphone button and speak in Hindi — e.g. *"पनीर टिक्का 200 रुपीस, बहुत टेस्टी है"*
3. Add a product photo
4. Review & edit the generated name, price, and bilingual captions
5. Share to WhatsApp via your phone's share sheet or publish to Instagram!

---

## ☁️ Deploying to AWS (What We Did)

### Backend — AWS SAM + Lambda
```bash
# Install AWS SAM CLI from:
# https://github.com/aws/aws-sam-cli/releases/latest/download/AWS_SAM_CLI_64_PY3.msi

sam build --use-container
sam deploy --guided
```
SAM automatically creates:
- ✅ Lambda function
- ✅ API Gateway
- ✅ CloudFormation stack

### Frontend — AWS Amplify
1. Push code to GitHub
2. Go to AWS Amplify Console
3. Connect GitHub repo
4. Select `main` branch
5. Deploy — done! Live URL in 3 minutes ✅

---

### Example Output (from `POST /generate`)

**Spoken Hindi Input:** *"पनीर टिक्का 200 रुपये प्लेट, ताज़ा और टेस्टी"*

```json
{
  "name": "पनीर टिक्का",
  "price": "₹200",
  "hindi": "🔥 गरमा-गरम ताज़ा पनीर टिक्का — सिर्फ ₹200 प्रति प्लेट! अभी ऑर्डर करें।",
  "english": "🔥 Fresh & Tasty Paneer Tikka — just ₹200 per plate! Order yours today."
}
```

> **Note:** Instagram publishing is built into the backend and dashboard and stays optional until you connect a Meta Developer App. WhatsApp sharing works out-of-the-box via the phone's share sheet.

---

## 📁 Project Structure

```
BizBoost-AI/
├── backend/
│   ├── app.py          # AWS Lambda backend (Nova Lite + DynamoDB + S3 + IG)
│   └── requirements.txt# Lambda runtime dependencies (boto3)
├── bizboost-ui/        # Next.js frontend (voice, photo canvas, WhatsApp share)
├── template.yaml       # AWS SAM deployment template
├── ARCHITECTURE.md     # Version 1 architecture & API contract
├── CLAUDE.md           # V1 project rules for AI coding tools
├── docs/vision/        # Future exploratory specs (NOT BUILT)
├── tests/              # Pytest suite
├── requirements-dev.txt# Local dev & test dependencies
└── README.md           # This file!
```

---

## 🗺️ Roadmap

### Version 1 — Speak, Check, Post (Active Build)
- Hindi voice input + product photo capture
- Nova Lite structured JSON generation (no invented prices/claims)
- Client-side 1080×1080 `<canvas>` ad image export
- Seller review/edit/approval before sharing
- WhatsApp Web Share sheet (`navigator.share`)
- Instagram Graph API publishing
- Cognito Google Sign-In + post history
- **Validation Gate:** 10-shop, 2-week test (continue as a startup if ≥6 shops post 3+ times unassisted)

### Deferred Until V1 Validation Passes
- Payment plans / subscriptions
- Automated WhatsApp bots / scheduling / analytics dashboards
- Native mobile apps

---

## 👥 Team — Context Coders

| Name | GitHub | LinkedIn |
|------|--------|----------|
| Mohammed Ayaan Adil Ahmed | [@git791](https://github.com/git791) | [LinkedIn](https://www.linkedin.com/in/mohammed-ayaan-adil-ahmed-540868311/) |
| Bibi Sufiya Shariff | [@Suf78](https://github.com/Suf78) | [LinkedIn](https://www.linkedin.com/in/sufiya-shariff-b8a398337/) |

---

## 📄 License

MIT License — feel free to build on this for Indian small businesses! 🇮🇳

---

<div align="center">
  Made with ❤️ for India's 60 million small business owners<br>
  <b>बोल के बेचो — Speak it. Sell it.</b>
</div>
