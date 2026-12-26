import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy | BizBoost AI',
  description: 'Privacy Policy for BizBoost AI',
};

export default function Privacy() {
  return (
    <>
      <header style={{ padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="logo">
          <Link href="/" style={{ color: 'white', textDecoration: 'none' }}>
            <span className="mark">🎙️</span>BizBoost AI
          </Link>
        </div>
      </header>
      
      <main className="premium-text-layout">
        <h1>Privacy Policy</h1>
        <p style={{ color: '#9791b8' }}><strong>Last Updated:</strong> December 25, 2026</p>
        
        <div className="tldr-box">
          <p style={{ margin: 0 }}><strong>TL;DR:</strong> We only record your voice when you tap the mic to generate a post. Browser speech recognition may send audio to your browser maker (e.g., Google Chrome). We do NOT use your voice or photos to train AI models, and we respect your rights under the DPDP Act 2023. (हम आपकी आवाज़ तभी रिकॉर्ड करते हैं जब आप पोस्ट बनाने के लिए माइक पर टैप करते हैं।)</p>
        </div>
        
        <p>BizBoost AI ("we", "us", or "our") respects your privacy. This policy outlines how we collect, use, and protect your personal data in accordance with the Digital Personal Data Protection (DPDP) Act 2023.</p>

        <details>
            <summary>1. Data We Collect</summary>
            <ul>
                <li><strong>Identity & Contact Data:</strong> Email address (via Google Sign-In / Amazon Cognito) and your Instagram Business account ID/tokens (only if you connect Instagram).</li>
                <li><strong>Voice & Text Data:</strong> Spoken product descriptions and generated bilingual captions. Note: When browser speech recognition is used, audio may be processed by your browser provider.</li>
                <li><strong>Product Photos & Ad Images:</strong> Photos you select to render your 1080×1080 ad image (uploaded to S3 only when publishing to Instagram).</li>
            </ul>
        </details>

        <details>
            <summary>2. Explicit Consent for Voice Recording</summary>
            <p>By tapping the microphone button to use our core feature, you provide <strong>explicit, affirmative consent</strong> for BizBoost AI to record your voice and transmit it securely to our cloud providers (such as Amazon Web Services) for the sole purpose of transcribing and generating your marketing content. Your voice data is not used to train our foundational AI models.</p>
        </details>

        <details>
            <summary>3. How We Use Your Data</summary>
            <ul>
                <li>To provide, maintain, and improve the BizBoost AI service.</li>
                <li>To process transcriptions and generate bilingual text via AI.</li>
                <li>To troubleshoot issues and provide customer support.</li>
                <li>To detect fraud and enforce our Terms of Service.</li>
            </ul>
        </details>

        <details>
            <summary>4. Third-Party Disclosures</summary>
            <p>We share your data strictly with trusted service providers who are bound by confidentiality agreements:</p>
            <ul>
                <li><strong>Cloud & AI Providers:</strong> AWS (Amazon Bedrock/Nova, Amazon Transcribe) for hosting and AI processing.</li>
                <li><strong>Communication Partners:</strong> Meta / Instagram Graph API (only if you authorize Instagram Business publishing). WhatsApp sharing uses your device's native share sheet directly.</li>
            </ul>
        </details>

        <details>
            <summary>5. Your Rights Under DPDP Act 2023</summary>
            <p>You have the right to:</p>
            <ul>
                <li><strong>Access & Correction:</strong> Request a copy of your data or correct inaccuracies.</li>
                <li><strong>Withdraw Consent:</strong> You can withdraw your consent for future voice processing at any time.</li>
                <li><strong>Right to Erasure:</strong> Request the deletion of your account and associated data. Upon request, we will delete your data within 30 days, except where retention is legally required.</li>
                <li><strong>Grievance Redressal:</strong> Contact the Context Coders team via our <a href="https://github.com/git791/BizBoost-AI/issues" target="_blank" rel="noopener noreferrer" style={{ color: '#a78bfa' }}>GitHub repository</a> for any data or privacy requests.</li>
            </ul>
        </details>
      </main>
    </>
  );
}
