'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Authenticator } from '@aws-amplify/ui-react';
import { fetchAuthSession, deleteUser } from 'aws-amplify/auth';
import '@aws-amplify/ui-react/styles.css';
import '../amplify-config';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/Prod';
const IG_APP_ID = process.env.NEXT_PUBLIC_INSTAGRAM_APP_ID || '';

async function getIdToken() {
  try {
    const session = await fetchAuthSession();
    return session.tokens?.idToken?.toString() || 'mock-token-for-dev';
  } catch {
    return 'mock-token-for-dev';
  }
}

function drawAdCanvas(canvas, img, name, price) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = 1080;
  canvas.width = size;
  canvas.height = size;

  // Background
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#1a1033');
  grad.addColorStop(1, '#2d1b54');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Photo area (cover crop)
  if (img) {
    const targetH = 780;
    const scale = Math.max(size / img.width, targetH / img.height);
    const w = img.width * scale;
    const h = img.height * scale;
    const x = (size - w) / 2;
    const y = (targetH - h) / 2;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, size, targetH);
    ctx.clip();
    ctx.drawImage(img, x, y, w, h);
    ctx.restore();
  } else {
    ctx.fillStyle = '#261847';
    ctx.fillRect(0, 0, size, 780);
    ctx.fillStyle = '#9791b8';
    ctx.font = 'bold 42px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('प्रोडक्ट फ़ोटो जोड़ें / Add Product Photo', size / 2, 390);
  }

  // Bottom banner
  ctx.fillStyle = 'rgba(15, 10, 30, 0.94)';
  ctx.fillRect(0, 780, size, 300);

  // Product Name
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'left';
  ctx.font = 'bold 54px sans-serif';
  const title = (name || 'आपका प्रोडक्ट').slice(0, 30);
  ctx.fillText(title, 56, 875);

  // Price Badge
  if (price && price.trim()) {
    const priceText = price.trim();
    ctx.font = 'bold 48px sans-serif';
    const textW = ctx.measureText(priceText).width;
    const badgeW = Math.min(textW + 64, 420);
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.roundRect(56, 920, badgeW, 88, 20);
    ctx.fill();
    ctx.fillStyle = '#111827';
    ctx.fillText(priceText, 88, 980);
  }

  // Subtle brand mark
  ctx.fillStyle = '#a78bfa';
  ctx.textAlign = 'right';
  ctx.font = '600 28px sans-serif';
  ctx.fillText('BizBoost AI', size - 48, 1028);
}

function DashboardContent({ user, signOut }) {
  const [step, setStep] = useState(1); // 1: Speak, 2: Photo & Check, 3: Post
  const [isListening, setIsListening] = useState(false);
  const [micCaption, setMicCaption] = useState('माइक दबाएं और हिंदी में बोलें / Tap mic & speak in Hindi');
  const [spokenText, setSpokenText] = useState('');
  const [waveHeights, setWaveHeights] = useState(Array(22).fill(6));

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [hindi, setHindi] = useState('');
  const [english, setEnglish] = useState('');

  const [photoImg, setPhotoImg] = useState(null);
  const [adBlob, setAdBlob] = useState(null);
  const [captionLang, setCaptionLang] = useState('hindi');
  const [copyStatus, setCopyStatus] = useState('');

  const [igConnected, setIgConnected] = useState(false);
  const [igUsername, setIgUsername] = useState('');
  const [igStatus, setIgStatus] = useState('');

  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const canvasRef = useRef(null);
  const timerRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const recognitionRef = useRef(null);

  const loadHistory = useCallback(async () => {
    try {
      const token = await getIdToken();
      const res = await fetch(`${API_URL}/posts`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setHistory(data.posts || []);
      }
    } catch (e) {
      console.error('History load failed:', e);
    }
  }, []);

  const checkInstagramStatus = useCallback(async () => {
    try {
      const token = await getIdToken();
      const res = await fetch(`${API_URL}/instagram/status`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setIgConnected(Boolean(data.connected));
        setIgUsername(data.username || '');
      }
    } catch (e) {
      console.error('Instagram status failed:', e);
    }
  }, []);

  useEffect(() => {
    loadHistory();
    checkInstagramStatus();

    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const code = params.get('code');
      const state = params.get('state');
      const expectedState = sessionStorage.getItem('ig_oauth_state');
      if (code && state && expectedState && state === expectedState) {
        sessionStorage.removeItem('ig_oauth_state');
        (async () => {
          try {
            const token = await getIdToken();
            const redirectUri = `${window.location.origin}/dashboard`;
            const res = await fetch(`${API_URL}/instagram/callback`, {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ code, redirect_uri: redirectUri }),
            });
            const data = await res.json();
            if (res.ok) {
              setIgConnected(true);
              setIgUsername(data.username || '');
              setIgStatus('✅ Instagram connected!');
            } else {
              alert(data.error || 'Could not connect Instagram.');
            }
          } catch (err) {
            console.error(err);
          } finally {
            window.history.replaceState({}, '', '/dashboard');
          }
        })();
      }
    }
  }, [loadHistory, checkInstagramStatus]);

  useEffect(() => {
    if (step >= 2 && canvasRef.current) {
      drawAdCanvas(canvasRef.current, photoImg, name, price);
      canvasRef.current.toBlob((blob) => {
        if (blob) setAdBlob(blob);
      }, 'image/jpeg', 0.9);
    }
  }, [step, photoImg, name, price]);

  const generateFromText = async (text) => {
    const clean = (text || '').trim();
    if (!clean) {
      setMicCaption('❌ कुछ बोलें या लिखें / Please speak or type something');
      return;
    }

    setMicCaption('⏳ विज्ञापन बन रहा है... / Creating your ad...');
    try {
      const token = await getIdToken();
      const response = await fetch(`${API_URL}/generate`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: clean }),
      });

      const data = await response.json();
      if (!response.ok) {
        alert(data.error || 'Please try again.');
        setMicCaption('माइक दबाएं और हिंदी में बोलें / Tap mic & speak in Hindi');
        return;
      }

      setName(data.name || '');
      setPrice(data.price || '');
      setHindi(data.hindi || '');
      setEnglish(data.english || '');
      setPhotoImg(null);
      setAdBlob(null);
      setMicCaption('✅ विज्ञापन तैयार है! / Ad ready!');
      setStep(2);
      loadHistory();
    } catch (err) {
      console.error(err);
      alert('Network error. Please try again.');
      setMicCaption('माइक दबाएं और हिंदी में बोलें / Tap mic & speak in Hindi');
    }
  };

  const handleMicClick = async () => {
    if (isListening) {
      setIsListening(false);
      clearInterval(timerRef.current);
      setWaveHeights(Array(22).fill(6));
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        return;
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.stop();
      }
      return;
    }

    // Fast path: Browser SpeechRecognition (Hindi)
    const SpeechRec =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);

    if (SpeechRec) {
      try {
        const rec = new SpeechRec();
        rec.lang = 'hi-IN';
        rec.interimResults = false;
        rec.maxAlternatives = 1;
        recognitionRef.current = rec;

        rec.onresult = async (e) => {
          const transcript = e.results?.[0]?.[0]?.transcript || '';
          setSpokenText(transcript);
          setIsListening(false);
          clearInterval(timerRef.current);
          setWaveHeights(Array(22).fill(6));
          await generateFromText(transcript);
        };

        rec.onerror = () => {
          setIsListening(false);
          clearInterval(timerRef.current);
          setWaveHeights(Array(22).fill(6));
          setMicCaption('❌ माइक से आवाज़ नहीं मिली / Could not hear clearly');
        };

        rec.start();
        setIsListening(true);
        setMicCaption('🔴 बोलिए... (हिंदी में) / Listening...');
        timerRef.current = setInterval(() => {
          setWaveHeights(Array.from({ length: 22 }, () => 6 + Math.random() * 46));
        }, 110);
        return;
      } catch {
        recognitionRef.current = null;
      }
    }

    // Fallback: Record audio + Amazon Transcribe
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream, { mimeType: 'audio/webm' });
      audioChunksRef.current = [];
      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };
      mediaRecorderRef.current.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        await processAudioFallback();
      };
      mediaRecorderRef.current.start();
      setIsListening(true);
      setMicCaption('🔴 रिकॉर्ड हो रहा है... / Recording...');
      timerRef.current = setInterval(() => {
        setWaveHeights(Array.from({ length: 22 }, () => 6 + Math.random() * 46));
      }, 110);
    } catch {
      setMicCaption('❌ माइक की अनुमति नहीं मिली / Microphone permission denied');
    }
  };

  const processAudioFallback = async () => {
    try {
      const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
      const token = await getIdToken();

      setMicCaption('⏳ अपलोड हो रहा है... / Uploading audio...');
      const uploadUrlRes = await fetch(`${API_URL}/upload-url`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ content_type: 'audio/webm' }),
      });
      const { upload_url, fields, file_key } = await uploadUrlRes.json();

      const formData = new FormData();
      Object.entries(fields).forEach(([k, v]) => formData.append(k, v));
      formData.append('file', audioBlob);
      await fetch(upload_url, { method: 'POST', body: formData });

      setMicCaption('⏳ आवाज़ पढ़ी जा रही है... / Transcribing...');
      const startRes = await fetch(`${API_URL}/transcribe-start`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ file_key }),
      });
      const { job_name } = await startRes.json();

      let transcriptText = '';
      for (let i = 0; i < 20; i++) {
        await new Promise((r) => setTimeout(r, 2500));
        const statusRes = await fetch(`${API_URL}/transcribe-status`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ job_name }),
        });
        const statusData = await statusRes.json();
        if (statusData.status === 'COMPLETED') {
          transcriptText = statusData.transcript;
          break;
        }
        if (statusData.status === 'FAILED') throw new Error('Transcription failed');
      }
      setSpokenText(transcriptText);
      await generateFromText(transcriptText);
    } catch (err) {
      console.error(err);
      alert(err.message || 'Audio processing failed.');
      setMicCaption('माइक दबाएं और हिंदी में बोलें / Tap mic & speak in Hindi');
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => setPhotoImg(img);
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const activeCaption = captionLang === 'hindi' ? hindi : english;

  async function shareAd() {
    const caption = activeCaption;
    if (adBlob) {
      const file = new File([adBlob], 'ad.jpg', { type: 'image/jpeg' });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text: caption });
        return;
      }
    }
    window.open('https://wa.me/?text=' + encodeURIComponent(caption));
  }

  const copyCaption = async () => {
    try {
      await navigator.clipboard.writeText(activeCaption);
      setCopyStatus('✅ कॉपी हो गया! / Copied!');
      setTimeout(() => setCopyStatus(''), 2500);
    } catch {
      alert('Copy failed — please select and copy manually.');
    }
  };

  const connectInstagram = () => {
    if (!IG_APP_ID) {
      alert('Instagram App ID is not configured yet.');
      return;
    }
    const state =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : Math.random().toString(36).slice(2) + Date.now().toString(36);
    sessionStorage.setItem('ig_oauth_state', state);
    const redirectUri = encodeURIComponent(`${window.location.origin}/dashboard`);
    const scope = encodeURIComponent('instagram_business_basic,instagram_business_content_publish');
    window.location.href = `https://www.instagram.com/oauth/authorize?enable_fb_login=0&force_authentication=1&client_id=${IG_APP_ID}&redirect_uri=${redirectUri}&response_type=code&scope=${scope}&state=${encodeURIComponent(state)}`;
  };

  const publishToInstagram = async () => {
    if (!adBlob) {
      alert('Ad image is not ready yet.');
      return;
    }
    setIgStatus('⏳ इंस्टाग्राम पर पोस्ट हो रहा है... / Publishing...');
    try {
      const token = await getIdToken();
      const uploadRes = await fetch(`${API_URL}/upload-url`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ content_type: 'image/jpeg' }),
      });
      const uploadData = await uploadRes.json();
      if (!uploadRes.ok) {
        alert(uploadData.error || 'Could not prepare image upload.');
        setIgStatus('');
        return;
      }

      const formData = new FormData();
      Object.entries(uploadData.fields).forEach(([k, v]) => formData.append(k, v));
      formData.append('file', adBlob, 'ad.jpg');
      await fetch(uploadData.upload_url, { method: 'POST', body: formData });

      const pubRes = await fetch(`${API_URL}/instagram/publish`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          file_key: uploadData.file_key,
          caption: activeCaption,
        }),
      });
      const pubData = await pubRes.json();
      if (!pubRes.ok) {
        alert(pubData.error || 'Could not publish to Instagram.');
        setIgStatus('');
        return;
      }
      setIgStatus('✅ Instagram पर पोस्ट हो गया! / Published!');
    } catch (err) {
      console.error(err);
      alert('Publish failed. Please try again.');
      setIgStatus('');
    }
  };

  const repostFromHistory = (item) => {
    setName(item.name || '');
    setPrice(item.price || '');
    setHindi(item.hindi || '');
    setEnglish(item.english || '');
    setPhotoImg(null);
    setAdBlob(null);
    setShowHistory(false);
    setStep(2);
  };

  const deletePostFromHistory = async (postId) => {
    if (!confirm('इस विज्ञापन को हटाएं? / Delete this ad?')) return;
    try {
      const token = await getIdToken();
      const res = await fetch(`${API_URL}/posts/delete`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ post_id: postId }),
      });
      if (res.ok) {
        setHistory((prev) => prev.filter((p) => p.post_id !== postId));
      } else {
        alert('Could not delete post.');
      }
    } catch {
      alert('Network error.');
    }
  };

  const deleteMyAccount = async () => {
    if (!confirm('क्या आप अपना अकाउंट और सभी विज्ञापन हमेशा के लिए हटाना चाहते हैं? / Permanently delete your account and all saved ads?')) return;
    try {
      const token = await getIdToken();
      const res = await fetch(`${API_URL}/account/delete`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        alert('Could not delete account data.');
        return;
      }
      await deleteUser();
    } catch (err) {
      console.error(err);
      alert('Could not complete account deletion. Please sign in again and retry.');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0e0a1a', color: '#f5f3ff', paddingBottom: '60px' }}>
      <header style={{ padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <Link href="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: 700, fontSize: '1.15rem' }}>
          🎙️ BizBoost AI
        </Link>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button
            onClick={() => setShowHistory((v) => !v)}
            style={{ background: '#1e1635', color: '#ddd6fe', border: '1px solid #4c1d95', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer' }}
          >
            {showHistory ? '← वापस / Back' : `📜 पुराने विज्ञापन (${history.length})`}
          </button>
          <button
            onClick={signOut}
            style={{ background: 'transparent', color: '#c4b5fd', border: '1px solid rgba(255,255,255,0.18)', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer' }}
          >
            Sign out
          </button>
        </div>
      </header>

      <main style={{ maxWidth: '720px', margin: '0 auto', padding: '24px 16px' }}>
        {showHistory ? (
          <section>
            <h1 style={{ fontSize: '1.4rem', marginBottom: '16px' }}>पुराने विज्ञापन / Past Ads</h1>
            {history.length === 0 ? (
              <p style={{ color: '#a78bfa' }}>अभी कोई विज्ञापन नहीं है। / No saved ads yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {history.map((item) => (
                  <div key={item.post_id} style={{ background: '#18122b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', gap: '8px' }}>
                      <strong>{item.name || 'प्रोडक्ट'} {item.price ? `— ${item.price}` : ''}</strong>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => repostFromHistory(item)}
                          style={{ background: '#7c3aed', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '8px', cursor: 'pointer' }}
                        >
                          फिर से शेयर करें / Repost
                        </button>
                        <button
                          onClick={() => deletePostFromHistory(item.post_id)}
                          style={{ background: 'transparent', color: '#f87171', border: '1px solid #ef4444', padding: '6px 10px', borderRadius: '8px', cursor: 'pointer' }}
                        >
                          हटाएं / Delete
                        </button>
                      </div>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.92rem', color: '#ddd6fe', whiteSpace: 'pre-wrap' }}>{item.hindi}</p>
                  </div>
                ))}
              </div>
            )}
            <div style={{ marginTop: '32px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.1)', textAlign: 'right' }}>
              <button
                onClick={deleteMyAccount}
                style={{ background: 'transparent', color: '#f87171', border: '1px solid #ef4444', padding: '8px 14px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem' }}
              >
                अकाउंट और डेटा हटाएं / Delete Account &amp; Data
              </button>
            </div>
          </section>
        ) : (
          <>
            {/* Step Progress */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', fontSize: '0.9rem', color: '#a78bfa' }}>
              <span style={{ fontWeight: step === 1 ? 700 : 400, color: step === 1 ? '#fff' : '#9791b8' }}>1. बोलें / Speak</span>
              <span style={{ fontWeight: step === 2 ? 700 : 400, color: step === 2 ? '#fff' : '#9791b8' }}>2. फ़ोटो और जांच / Photo & Check</span>
              <span style={{ fontWeight: step === 3 ? 700 : 400, color: step === 3 ? '#fff' : '#9791b8' }}>3. शेयर करें / Post</span>
            </div>

            {step === 1 && (
              <section style={{ textAlign: 'center', padding: '32px 16px', background: '#18122b', borderRadius: '18px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <h1 style={{ fontSize: '1.6rem', marginBottom: '8px' }}>बोल के बेचो</h1>
                <p style={{ color: '#c4b5fd', marginBottom: '28px' }}>अपने प्रोडक्ट का नाम और कीमत हिंदी में बोलें</p>

                <button
                  onClick={handleMicClick}
                  aria-label="Record Hindi voice note"
                  style={{
                    width: '132px',
                    height: '132px',
                    borderRadius: '50%',
                    border: 'none',
                    background: isListening ? '#ef4444' : 'linear-gradient(135deg, #7c3aed, #ec4899)',
                    color: '#fff',
                    fontSize: '3rem',
                    cursor: 'pointer',
                    boxShadow: '0 10px 30px rgba(124, 58, 237, 0.4)',
                  }}
                >
                  {isListening ? '⏹️' : '🎤'}
                </button>

                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '4px', height: '56px', marginTop: '20px' }}>
                  {waveHeights.map((h, i) => (
                    <div key={i} style={{ width: '4px', height: `${h}px`, background: isListening ? '#f472b6' : '#4c1d95', borderRadius: '2px', transition: 'height 0.1s' }} />
                  ))}
                </div>

                <p style={{ marginTop: '12px', fontWeight: 500 }}>{micCaption}</p>

                <div style={{ marginTop: '24px', textAlign: 'left' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: '#a78bfa', marginBottom: '6px' }}>
                    या यहाँ लिखें / Or type product details (1–500 chars):
                  </label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                      type="text"
                      value={spokenText}
                      onChange={(e) => setSpokenText(e.target.value)}
                      placeholder="जैसे: पनीर टिक्का 200 रुपये प्लेट, ताज़ा और टेस्टी"
                      maxLength={500}
                      style={{ flex: 1, padding: '10px 12px', borderRadius: '8px', border: '1px solid #4c1d95', background: '#0e0a1a', color: '#fff' }}
                    />
                    <button
                      onClick={() => generateFromText(spokenText)}
                      style={{ background: '#7c3aed', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}
                    >
                      आगे बढ़ें →
                    </button>
                  </div>
                </div>
              </section>
            )}

            {step === 2 && (
              <section style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div style={{ background: '#18122b', padding: '18px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <label style={{ display: 'block', fontWeight: 600, marginBottom: '8px' }}>
                    📸 प्रोडक्ट की फ़ोटो जोड़ें / Add Product Photo
                  </label>
                  <input type="file" accept="image/*" capture="environment" onChange={handlePhotoChange} />
                </div>

                <div style={{ background: '#18122b', padding: '18px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.08)', textAlign: 'center' }}>
                  <canvas
                    ref={canvasRef}
                    style={{ width: '100%', maxWidth: '360px', height: 'auto', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.12)' }}
                  />
                </div>

                <div style={{ background: '#18122b', padding: '18px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', color: '#a78bfa' }}>प्रोडक्ट का नाम / Product Name</label>
                    <input value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #4c1d95', background: '#0e0a1a', color: '#fff' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', color: '#a78bfa' }}>कीमत / Price</label>
                    <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="जैसे ₹200" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #4c1d95', background: '#0e0a1a', color: '#fff' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', color: '#a78bfa' }}>हिंदी कैप्शन / Hindi Caption</label>
                    <textarea rows={3} value={hindi} onChange={(e) => setHindi(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #4c1d95', background: '#0e0a1a', color: '#fff' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', color: '#a78bfa' }}>इंग्लिश कैप्शन / English Caption</label>
                    <textarea rows={3} value={english} onChange={(e) => setEnglish(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #4c1d95', background: '#0e0a1a', color: '#fff' }} />
                  </div>
                </div>

                {/* Chat-bubble preview */}
                <div style={{ background: '#075e54', color: '#fff', padding: '14px 16px', borderRadius: '14px', maxWidth: '88%', alignSelf: 'flex-start', whiteSpace: 'pre-wrap' }}>
                  <div style={{ fontSize: '0.75rem', opacity: 0.8, marginBottom: '4px' }}>WhatsApp Preview ({captionLang === 'hindi' ? 'हिंदी' : 'English'})</div>
                  {activeCaption}
                </div>

                <div style={{ display: 'flex', gap: '10px', justifyContent: 'space-between' }}>
                  <button onClick={() => setStep(1)} style={{ background: '#1e1635', color: '#fff', border: '1px solid #4c1d95', padding: '12px 18px', borderRadius: '10px', cursor: 'pointer' }}>
                    ← फिर से बोलें
                  </button>
                  <button onClick={() => setStep(3)} style={{ background: '#10b981', color: '#fff', border: 'none', padding: '12px 22px', borderRadius: '10px', cursor: 'pointer', fontWeight: 700 }}>
                    मंज़ूर है, शेयर करें / Approve & Post →
                  </button>
                </div>
              </section>
            )}

            {step === 3 && (
              <section style={{ background: '#18122b', padding: '24px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <h2 style={{ margin: 0 }}>शेयर और पोस्ट करें / Share & Publish</h2>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => setCaptionLang('hindi')}
                    style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #4c1d95', background: captionLang === 'hindi' ? '#7c3aed' : '#0e0a1a', color: '#fff', cursor: 'pointer' }}
                  >
                    हिंदी कैप्शन
                  </button>
                  <button
                    onClick={() => setCaptionLang('english')}
                    style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #4c1d95', background: captionLang === 'english' ? '#7c3aed' : '#0e0a1a', color: '#fff', cursor: 'pointer' }}
                  >
                    English Caption
                  </button>
                </div>

                <button
                  onClick={shareAd}
                  style={{ background: '#25D366', color: '#0b141a', border: 'none', padding: '14px', borderRadius: '10px', fontWeight: 700, fontSize: '1rem', cursor: 'pointer' }}
                >
                  📲 WhatsApp पर भेजें / Share to WhatsApp
                </button>

                <button
                  onClick={copyCaption}
                  style={{ background: '#1e1635', color: '#fff', border: '1px solid #4c1d95', padding: '12px', borderRadius: '10px', cursor: 'pointer' }}
                >
                  {copyStatus || '📋 कैप्शन कॉपी करें / Copy Caption'}
                </button>

                <hr style={{ borderColor: 'rgba(255,255,255,0.1)', width: '100%' }} />

                {igConnected ? (
                  <button
                    onClick={publishToInstagram}
                    style={{ background: 'linear-gradient(135deg, #f59e0b, #ec4899, #8b5cf6)', color: '#fff', border: 'none', padding: '14px', borderRadius: '10px', fontWeight: 700, fontSize: '1rem', cursor: 'pointer' }}
                  >
                    📷 Instagram पर पोस्ट करें {igUsername ? `(@${igUsername})` : ''}
                  </button>
                ) : (
                  <button
                    onClick={connectInstagram}
                    style={{ background: '#1e1635', color: '#f9a8d4', border: '1px solid #ec4899', padding: '12px', borderRadius: '10px', cursor: 'pointer' }}
                  >
                    🔗 Instagram Business जोड़ें / Connect Instagram
                  </button>
                )}

                {igStatus && <p style={{ margin: 0, textAlign: 'center' }}>{igStatus}</p>}

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
                  <button onClick={() => setStep(2)} style={{ background: 'transparent', color: '#a78bfa', border: 'none', cursor: 'pointer' }}>
                    ← एडिट करें / Edit
                  </button>
                  <button onClick={() => { setStep(1); setSpokenText(''); setPhotoImg(null); setAdBlob(null); }} style={{ background: 'transparent', color: '#10b981', border: 'none', cursor: 'pointer', fontWeight: 600 }}>
                    + नया विज्ञापन बनाएं / New Ad
                  </button>
                </div>
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default function Dashboard() {
  return (
    <Authenticator socialProviders={['google']} loginMechanisms={['email']}>
      {({ signOut, user }) => <DashboardContent user={user} signOut={signOut} />}
    </Authenticator>
  );
}
