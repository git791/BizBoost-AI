import Link from 'next/link';

export const metadata = {
  title: 'About Us | BizBoost AI',
  description: 'Empowering India\'s 60 Million Small Businesses with Voice-First AI',
};

export default function About() {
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
        <h1>About Us</h1>
        <div className="tldr-box">
          <p style={{ margin: 0 }}><strong>Our Mission:</strong> BizBoost AI (by Context Coders) is on a mission to make professional marketing accessible to every offline-first seller in India—no typing, no design skills, and no English required.</p>
        </div>

        <h2>The Story</h2>
        <p>India's vibrant bazaars, kirana stores, and street stalls are the heartbeat of our economy. Over 60 million micro and small businesses run their daily customer interactions entirely on WhatsApp. Yet, when it comes to creating compelling marketing posts, they are left behind. Existing AI tools assume English fluency, a keyboard-first approach, and a desktop workflow.</p>
        
        <p>We realized that the barrier wasn't a lack of great products to sell, but the friction of creating the right message. We built BizBoost AI so that a seller can simply speak into their phone in Hindi (and soon, Tamil, Telugu, and more) and instantly receive a professional, bilingual WhatsApp catalog post.</p>
        
        <p>Your voice, your language, your business—amplified.</p>
      </main>
    </>
  );
}
