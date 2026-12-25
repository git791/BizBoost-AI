import Link from 'next/link';

export const metadata = {
  title: 'Contact Us | BizBoost AI',
  description: 'Contact BizBoost AI for support and partnerships.',
};

export default function Contact() {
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
        <h1>Contact Us</h1>
        <p><strong>We're Here to Help Your Business Grow</strong></p>
        <p>Whether you have a question about our plans, need technical support, or want to partner with us, our team at Context Coders is just a message away.</p>
        
        <div style={{ marginTop: '40px', marginBottom: '40px' }}>
            <a href="https://wa.me/910000000000?text=Hi%20BizBoost%20team,%20I%20need%20help" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ display: 'inline-block', padding: '16px 32px', fontSize: '18px', textDecoration: 'none' }}>
                💬 Contact us on WhatsApp
            </a>
        </div>

        <h2>Support Channels</h2>
        <ul>
          <li><strong>WhatsApp Support:</strong> +91-XXXXXXXXXX (Available 9 AM - 6 PM IST)</li>
          <li><strong>Email:</strong> support@bizboost.ai</li>
          <li><strong>Partnerships:</strong> partners@bizboost.ai (For NGOs, MSME associations, and SHGs)</li>
        </ul>

        <h2>Office Location</h2>
        <p>
          <strong>Context Coders</strong><br/>
          HSR Layout, Bengaluru, Karnataka, India
        </p>
      </main>
    </>
  );
}
