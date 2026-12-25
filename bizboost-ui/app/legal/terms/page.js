import Link from 'next/link';

export const metadata = {
  title: 'Terms of Service | BizBoost AI',
  description: 'Terms of Service for BizBoost AI',
};

export default function Terms() {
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
        <h1>Terms of Service</h1>
        <p style={{ color: '#9791b8' }}><strong>Last Updated:</strong> August 5, 2026</p>
        
        <div className="tldr-box">
          <p style={{ margin: 0 }}><strong>TL;DR:</strong> We provide an AI tool to help you write marketing posts. You are responsible for making sure the posts are accurate and don't make false claims before you send them to your customers. (हम आपको मार्केटिंग पोस्ट लिखने में मदद करने के लिए एक AI टूल देते हैं। ग्राहकों को भेजने से पहले यह सुनिश्चित करना आपकी ज़िम्मेदारी है कि पोस्ट सही हैं और झूठे दावे नहीं करते हैं।)</p>
        </div>
        
        <p>Welcome to BizBoost AI. By accessing or using our application, WhatsApp bot, or website ("Services"), you agree to be bound by these Terms of Service.</p>

        <details>
            <summary>1. Description of Service</summary>
            <p>BizBoost AI provides a voice-to-text and AI-powered catalog generation tool designed to help micro, small, and medium enterprises (MSMEs) create bilingual (Hindi and English) product marketing posts for WhatsApp and other platforms.</p>
        </details>

        <details>
            <summary>2. User Accounts and Access</summary>
            <p>To use BizBoost AI, you must register using a valid Indian mobile number and OTP authentication. You are responsible for all activities occurring under your account.</p>
        </details>

        <details>
            <summary>3. AI-Generated Content Disclaimer</summary>
            <ul>
                <li><strong>Tool, Not an Agent:</strong> BizBoost AI uses artificial intelligence (powered by Amazon Nova on AWS Bedrock) to generate marketing copy based on your voice inputs. We provide a tool to assist you; we do not guarantee the accuracy, completeness, or market performance of the generated text.</li>
                <li><strong>Mandatory Review:</strong> You must review all generated content before sharing it with your customers. The AI may occasionally misinterpret price, product details, or intent.</li>
            </ul>
        </details>

        <details>
            <summary>4. Content Liability & False Claims</summary>
            <ul>
                <li><strong>Your Responsibility:</strong> You are solely responsible for the content you generate, approve, and share. BizBoost AI strictly prohibits using the Services to fabricate product claims, health certifications, unauthorized guarantees, or any deceptive marketing.</li>
                <li><strong>Dispute Resolution:</strong> In the event of a customer dispute over pricing, product features, or claims made in a post generated through BizBoost AI, you (the seller) bear all legal and financial liability. BizBoost AI retains exact copies of your voice inputs, generated outputs, and timestamps for dispute resolution and compliance purposes.</li>
            </ul>
        </details>

        <details>
            <summary>5. Acceptable Use</summary>
            <p>You agree not to use BizBoost AI to:</p>
            <ul>
                <li>Sell illegal, regulated, or prohibited goods.</li>
                <li>Violate the WhatsApp Business Platform Commerce & Messaging Policies.</li>
                <li>Harass, deceive, or defraud customers.</li>
            </ul>
        </details>

        <details>
            <summary>6. Subscriptions and Payments</summary>
            <p>BizBoost AI offers Free, Pro, and Premium tiers. Paid tiers are billed via UPI or applicable payment gateways and are inclusive of GST. Refunds are subject to our cancellation policy.</p>
        </details>
      </main>
    </>
  );
}
