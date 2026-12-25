import Link from 'next/link';

export const metadata = {
  title: 'Data Policy | BizBoost AI',
  description: 'Data Lifecycle and Security Policy for BizBoost AI',
};

export default function DataPolicy() {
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
        <h1>Data Policy (Retention & Security)</h1>
        <p style={{ color: '#9791b8' }}><strong>Last Updated:</strong> August 5, 2026</p>
        
        <div className="tldr-box">
          <p style={{ margin: 0 }}><strong>TL;DR:</strong> Your store's data is isolated and encrypted. We delete voice recordings after 7 days. If you delete your account, your data is wiped within 30 days. (आपके स्टोर का डेटा सुरक्षित है। हम 7 दिनों के बाद वॉयस रिकॉर्डिंग को हटा देते हैं।)</p>
        </div>
        
        <p>This Data Policy details how BizBoost AI handles data lifecycle, security, and retention limits to ensure compliance and data minimization.</p>

        <details>
            <summary>1. Data Security Architecture</summary>
            <ul>
                <li><strong>Multi-Tenant Isolation:</strong> All user data (post history, analytics) is strictly scoped to your unique ID. One merchant cannot access another merchant's catalog data.</li>
                <li><strong>Encryption:</strong> All data in transit is encrypted using TLS. Sensitive credentials (like your WhatsApp Business API tokens) are encrypted at rest using industry-standard key management systems.</li>
                <li><strong>Authentication:</strong> All backend operations require a valid, authenticated session token.</li>
            </ul>
        </details>

        <details>
            <summary>2. Data Retention Limits</summary>
            <p>We retain data only as long as necessary to provide the Services and comply with legal obligations:</p>
            <ul>
                <li><strong>Voice Recordings:</strong> Raw voice recordings are processed in real-time. We temporarily retain audio files for a maximum of <strong>7 days</strong> strictly for troubleshooting transcription failures, after which they are permanently deleted.</li>
                <li><strong>Generated Post History:</strong> Your text inputs and generated catalog posts are saved in your account history to allow you to reuse them. If you delete a post, it is immediately removed from active databases.</li>
                <li><strong>Account Deletion:</strong> If you delete your account, all associated post history, personal data, and profile information will be purged from our active systems within <strong>30 days</strong>.</li>
                <li><strong>Dispute & Compliance Retention:</strong> Under specific legal obligations (e.g., fraud investigations, GST requirements), certain transaction records and copies of generated text may be retained in a secure, isolated archive for up to <strong>7 years</strong>.</li>
            </ul>
        </details>

        <details>
            <summary>3. AI Data Processing Boundaries</summary>
            <ul>
                <li>We utilize automated moderation filters to scan AI-generated content before it is eligible to send, minimizing the risk of generating unsafe content.</li>
                <li>We do NOT sell your product data, voice clips, or business metrics to third-party advertisers or data brokers.</li>
            </ul>
        </details>
      </main>
    </>
  );
}
