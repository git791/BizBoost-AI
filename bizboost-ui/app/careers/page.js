import Link from 'next/link';

export const metadata = {
  title: 'Careers | BizBoost AI',
  description: 'Join BizBoost AI and build for the Indian Bazaar.',
};

export default function Careers() {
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
        <h1>Careers</h1>
        <h2>Build for the Indian Bazaar</h2>

        <div className="tldr-box">
          <p style={{ margin: 0 }}><strong>Why Join BizBoost AI?</strong><br/>
          At BizBoost AI (Context Coders), we are not building another generic SaaS tool for D2C brands. We are building for the kirana store owner, the local tailor, and the neighborhood salon. Our work requires deep empathy for the offline-first user, a passion for breaking language barriers, and a commitment to keeping things simple.</p>
        </div>
        
        <p>If you are excited by the challenge of making cutting-edge AI (like Amazon Nova and Bedrock) work flawlessly on a low-end Android phone over a 3G network, you belong here.</p>

        <h2 style={{ marginTop: '3rem' }}>Open Roles</h2>

        <details open>
            <summary>1. AI Engineer</summary>
            <div style={{ marginTop: '1rem' }}>
                <ul>
                    <li><strong>The Role:</strong> Build and optimize our voice-to-text and generative AI pipelines using Amazon Nova on Bedrock.</li>
                    <li><strong>What You'll Do:</strong> Work on prompt engineering for bilingual marketing generation, implement robust content moderation, and fine-tune latency for voice processing.</li>
                    <li><strong>Requirements:</strong> Experience with LLMs, Python (FastAPI/Lambda), and a strong understanding of handling Indian regional languages in NLP.</li>
                </ul>
                <a href="mailto:careers@bizboost.ai?subject=AI%20Engineer%20Application" className="btn btn-ghost" style={{ display: 'inline-block', textDecoration: 'none', marginTop: '10px' }}>Apply via Email</a>
            </div>
        </details>

        <details>
            <summary>2. Growth Marketer</summary>
            <div style={{ marginTop: '1rem' }}>
                <ul>
                    <li><strong>The Role:</strong> Lead our grassroots distribution strategy and user acquisition.</li>
                    <li><strong>What You'll Do:</strong> Since our audience doesn't respond to typical paid SaaS ads, you will drive growth through community channels, NGO/MSME association partnerships, and local outreach.</li>
                    <li><strong>Requirements:</strong> Deep understanding of the Indian SMB ecosystem, experience in B2B/B2B2C marketing, and a hustle-first approach to non-traditional distribution.</li>
                </ul>
                <a href="mailto:careers@bizboost.ai?subject=Growth%20Marketer%20Application" className="btn btn-ghost" style={{ display: 'inline-block', textDecoration: 'none', marginTop: '10px' }}>Apply via Email</a>
            </div>
        </details>

      </main>
    </>
  );
}
