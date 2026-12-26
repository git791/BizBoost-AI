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
            <a href="mailto:m.ayaan.a.ahmed@gmail.com?subject=BizBoost%20AI%20Support" className="btn btn-primary" style={{ display: 'inline-block', padding: '16px 32px', fontSize: '18px', textDecoration: 'none' }}>
                ✉️ Email Support
            </a>
        </div>

        <h2>Support Channels</h2>
        <ul>
          <li><strong>Email Support:</strong> <a href="mailto:m.ayaan.a.ahmed@gmail.com" style={{ color: '#a78bfa' }}>m.ayaan.a.ahmed@gmail.com</a></li>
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
