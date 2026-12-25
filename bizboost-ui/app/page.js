'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';

export default function Home() {
  const [isListening, setIsListening] = useState(false);
  const [micCaption, setMicCaption] = useState('tap the mic — try how it feels');
  const [waveHeights, setWaveHeights] = useState(Array(22).fill(6));
  const timerRef = useRef(null);

  useEffect(() => {
    // String lights
    const lightsContainer = document.getElementById('lights');
    if (lightsContainer && lightsContainer.children.length === 0) {
      for (let i = 0; i < 26; i++) {
        const dot = document.createElement('i');
        dot.style.left = Math.random() * 100 + '%';
        dot.style.top = Math.random() * 90 + '%';
        dot.style.animationDelay = (Math.random() * 3) + 's';
        lightsContainer.appendChild(dot);
      }
    }
  }, []);

  const handleMicClick = () => {
    if (isListening) {
      // Stop listening
      clearInterval(timerRef.current);
      setIsListening(false);
      setWaveHeights(Array(22).fill(6));
      setMicCaption('tap the mic — try how it feels');
    } else {
      // Start listening
      setIsListening(true);
      setMicCaption('🔴 listening — say "पनीर टिक्का, 200 रुपीस"');
      
      timerRef.current = setInterval(() => {
        setWaveHeights(Array.from({ length: 22 }, () => 6 + Math.random() * 46));
      }, 110);

      // Simulate completion
      setTimeout(() => {
        setIsListening((prev) => {
          if (prev) {
            clearInterval(timerRef.current);
            setWaveHeights(Array(22).fill(6));
            setMicCaption('✅ got it — post generated in the app');
            setTimeout(() => setMicCaption('tap the mic — try how it feels'), 2600);
            return false;
          }
          return prev;
        });
      }, 3200);
    }
  };

  return (
    <>
      <nav>
        <div className="wrap">
          <div className="logo"><span className="mark">🎙️</span>BizBoost AI</div>
          <div className="navlinks">
            <a href="#how">How it works</a>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#lang">Languages</a>
          </div>
          <Link href="/dashboard" className="nav-cta">Try it free</Link>
        </div>
      </nav>

      <section className="hero">
        <div className="stringlights" id="lights"></div>
        <div className="wrap">
          <div className="eyebrow">Voice-first · Built for India's 60M sellers</div>
          <h1>बोल के बेचो</h1>
          <h2>Speak it. Sell it.</h2>
          <p className="sub">Say your product out loud in Hindi. Get a ready-to-post, bilingual WhatsApp catalog card in seconds — no typing, no English, no designer.</p>
          <div className="cta-row">
            <Link href="/dashboard" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center' }}>Start speaking — it's free</Link>
            <a href="#demo" className="btn btn-ghost">See a 20-second demo</a>
          </div>

          <div className="mic-demo" id="demo">
            <div className="mic-ring">
              <button 
                className={`mic-btn ${isListening ? 'active' : ''}`} 
                onClick={handleMicClick}
              >
                🎤
              </button>
            </div>
            <div className="wave">
              {waveHeights.map((height, idx) => (
                <i key={idx} style={{ height: `${height}px` }}></i>
              ))}
            </div>
            <div className="mic-caption">{micCaption}</div>
          </div>
        </div>
      </section>

      <div className="stats">
        <div className="wrap">
          <div className="stat"><b>60M+</b><span>small sellers in India</span></div>
          <div className="stat"><b>&lt;15s</b><span>voice to catalog post</span></div>
          <div className="stat"><b>5</b><span>Indian languages on the roadmap</span></div>
          <div className="stat"><b>100%</b><span>serverless, AWS-native</span></div>
        </div>
      </div>

      <section className="section" id="how">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">How it works</div>
            <h3>Three steps. Zero typing.</h3>
            <p>Built for someone standing behind a counter, not sitting at a laptop.</p>
          </div>
          <div className="signboards">
            <div className="signboard">
              <div className="num">01 / SPEAK</div>
              <h4>Say what you're selling</h4>
              <p>Hold the mic and describe your product like you would to a customer — price, quality, whatever matters.</p>
            </div>
            <div className="signboard">
              <div className="num">02 / AI WRITES</div>
              <h4>Nova writes the post</h4>
              <p>Amazon Nova turns your words into a clean, bilingual catalog post with emojis and formatting done right.</p>
            </div>
            <div className="signboard">
              <div className="num">03 / SHARE</div>
              <h4>Send it on WhatsApp</h4>
              <p>Copy in one tap, or let BizBoost post straight to your WhatsApp Business catalog and status.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="lang" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head" style={{ marginBottom: '32px' }}>
            <div className="eyebrow">Speak your language</div>
            <h3 style={{ fontSize: '28px' }}>More languages, every quarter</h3>
          </div>
          <div className="langs">
            <span className="chip live">हिंदी — live</span>
            <span className="chip">தமிழ் — coming soon</span>
            <span className="chip">తెలుగు — coming soon</span>
            <span className="chip">বাংলা — coming soon</span>
            <span className="chip">मराठी — coming soon</span>
          </div>
        </div>
      </section>

      <section className="features section" id="features">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">What you get</div>
            <h3>Everything except the typing</h3>
          </div>
          <div className="grid">
            <div className="feature"><div className="ico">🎤</div><h5>Speak, don't type</h5><p>Full Hindi voice input — no keyboard, no English required.</p></div>
            <div className="feature"><div className="ico">🌐</div><h5>Bilingual by default</h5><p>Every post ships in Hindi and English, ready for any customer.</p></div>
            <div className="feature"><div className="ico">💬</div><h5>WhatsApp-ready formatting</h5><p>Emojis, line breaks and structure tuned for how people actually read on WhatsApp.</p></div>
            <div className="feature"><div className="ico">💾</div><h5>Your posts, saved</h5><p>Every catalog post is stored so you can reuse, edit, or resend it later.</p></div>
            <div className="feature"><div className="ico">📊</div><h5>See what's working</h5><p>Track which posts get copied and sent the most (Pro).</p></div>
            <div className="feature"><div className="ico">🎉</div><h5>Festival-ready content</h5><p>Auto-suggested posts timed for Diwali, Eid, Holi and other big selling days.</p></div>
          </div>
        </div>
      </section>

      <section className="section preview">
        <div className="wrap">
          <div className="preview-copy">
            <div className="eyebrow">From voice note to storefront</div>
            <h3 style={{ fontFamily: 'var(--font-baloo)', fontSize: '32px', marginTop: '14px' }}>Looks like it was made by a designer. Took fifteen seconds.</h3>
            <p>BizBoost formats every post the way a professional social media manager would — clear price, appealing description, the right emojis, and a call to action — automatically, every time.</p>
          </div>
          <div className="phone">
            <div className="bubble">🧵 <b>बनारसी सिल्क साड़ी</b><br/>शुद्ध बनारसी सिल्क, हाथ से बुनी हुई ✨<br/>कीमत: ₹2,499 केवल<br/>आज ही ऑर्डर करें! 📞 9876543210</div>
            <div className="bubble en">🧵 <b>Banarasi Silk Saree</b><br/>Pure handwoven Banarasi silk ✨<br/>Price: ₹2,499 only<br/>Order today! 📞 9876543210</div>
            <div className="meta">generated in 12s · saved to catalog</div>
          </div>
        </div>
      </section>

      <section className="section" id="pricing">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">Pricing</div>
            <h3>Priced like a chai, not a subscription trap</h3>
          </div>
          <div className="price-grid">
            <div className="plan">
              <h6>FREE</h6>
              <div className="price">₹0</div>
              <ul>
                <li>5 catalog posts / month</li>
                <li>Hindi voice input</li>
                <li>Copy to WhatsApp</li>
              </ul>
              <button className="btn btn-ghost">Get started</button>
            </div>
            <div className="plan featured">
              <h6>PRO</h6>
              <div className="price">₹249 <span>/ month</span></div>
              <ul>
                <li>Unlimited catalog posts</li>
                <li>All supported languages</li>
                <li>Direct send to WhatsApp</li>
                <li>Post history & reuse</li>
              </ul>
              <button className="btn btn-primary">Go Pro</button>
            </div>
            <div className="plan">
              <h6>PREMIUM</h6>
              <div className="price">₹599 <span>/ month</span></div>
              <ul>
                <li>Everything in Pro</li>
                <li>Festival auto-scheduler</li>
                <li>Photo enhancer</li>
                <li>Basic analytics</li>
              </ul>
              <button className="btn btn-ghost">Go Premium</button>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap quote-wrap">
          <p>"मैं अंग्रेजी नहीं जानती, लेकिन अब मेरी दुकान की पोस्ट किसी बड़े ब्रांड जैसी दिखती है।"</p>
          <div className="attrib">— illustrative example, saree shop owner, Lucknow</div>
          <div className="note">Placeholder quote for design purposes — replace with a real customer testimonial before launch.</div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta-banner">
            <h3>Your shop deserves a post this good.</h3>
            <p>No credit card. No English. Just speak.</p>
            <Link href="/dashboard" className="btn btn-primary" style={{ display: 'inline-block' }}>Start speaking — it's free</Link>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div>
            <div className="logo"><span className="mark">🎙️</span>BizBoost AI</div>
            <p style={{ color: '#6f6a89', fontSize: '13px', marginTop: '14px', maxWidth: '220px' }}>Made for India's 60 million small business owners.</p>
          </div>
          <div className="cols">
            <div><h6>Product</h6><a href="#how">How it works</a><a href="#features">Features</a><a href="#pricing">Pricing</a></div>
            <div><h6>Company</h6><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/careers">Careers</Link></div>
            <div><h6>Legal</h6><Link href="/legal/terms">Terms of Service</Link><Link href="/legal/privacy">Privacy Policy</Link><Link href="/legal/data">Data Policy</Link></div>
          </div>
        </div>
        <div className="bottom-line">
          <span>© 2026 BizBoost AI · Context Coders</span>
          <span>बोल के बेचो — Speak it. Sell it.</span>
        </div>
      </footer>
    </>
  );
}