'use client';

import { useState, useEffect } from 'react';
import { Authenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css';
import '../../amplify-config';
import Link from 'next/link';

export default function Analytics() {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showPaywall, setShowPaywall] = useState(false);

  useEffect(() => {
    // Only attempt to fetch if user is likely loaded by Authenticator
    // The inner component handled by Authenticator passes `user`
  }, []);

  const fetchAnalytics = async (user) => {
    if (!loading) return; // Prevent loop if already fetched

    try {
      const token = (await user.signInUserSession?.idToken?.jwtToken) || "mock-token-for-dev";
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/Prod';
      
      const res = await fetch(`${apiUrl}/analytics`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (res.status === 402) {
        setShowPaywall(true);
        setLoading(false);
        return;
      }

      if (!res.ok) {
        throw new Error('Failed to fetch analytics');
      }

      const data = await res.json();
      setAnalyticsData(data);
    } catch (err) {
      console.error(err);
      setError('Could not load analytics. Please try again.');
    }
    setLoading(false);
  };

  const handleCheckout = async (user) => {
    const token = (await user.signInUserSession?.idToken?.jwtToken) || "mock-token-for-dev";
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/Prod';
    
    try {
      const res = await fetch(`${apiUrl}/billing/checkout`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      alert(`Razorpay checkout mock. Order ID: ${data.order_id}`);
      setShowPaywall(false);
      // Wait a moment for webhook, then retry
      setLoading(true);
      setTimeout(() => fetchAnalytics(user), 2000);
    } catch (error) {
      console.error("Checkout failed", error);
    }
  };

  return (
    <Authenticator loginMechanisms={['phone_number']} signUpAttributes={['phone_number']}>
      {({ signOut, user }) => {
        // Fetch on first render with user
        if (loading && !showPaywall) fetchAnalytics(user);

        return (
          <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
            
            {/* Paywall Overlay */}
            {showPaywall && (
              <div style={{
                position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', 
                backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 100, display: 'flex', 
                justifyContent: 'center', alignItems: 'center'
              }}>
                <div style={{ background: '#1c1b22', padding: '40px', borderRadius: '16px', maxWidth: '400px', textAlign: 'center', border: '1px solid #36324d' }}>
                  <h3>Premium Feature!</h3>
                  <p style={{ margin: '20px 0', color: '#9791b8' }}>To see your store's performance metrics and analytics, upgrade to the Premium plan.</p>
                  <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                    <Link href="/dashboard" className="btn btn-ghost" style={{textDecoration: 'none'}}>Go Back</Link>
                    <button className="btn btn-primary" onClick={() => handleCheckout(user)}>Upgrade for ₹599/mo</button>
                  </div>
                </div>
              </div>
            )}

            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
              <div className="logo"><span className="mark">🎙️</span>BizBoost AI Dashboard</div>
              <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <Link href="/dashboard" className="btn btn-ghost" style={{textDecoration: 'none'}}>← Back to Mic</Link>
                <button className="btn btn-ghost" onClick={signOut}>Sign out</button>
              </div>
            </header>

            <main style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
              <h2 style={{ fontFamily: 'var(--font-baloo)', fontSize: '32px', marginBottom: '20px' }}>
                Your Store Analytics
              </h2>
              <p style={{ color: '#9791b8', marginBottom: '40px' }}>See how your AI catalog posts are performing this month.</p>

              {loading && !showPaywall && <div>Loading your data...</div>}
              {error && <div style={{ color: '#ff5c5c' }}>{error}</div>}

              {analyticsData && (
                <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                  <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #36324d', padding: '30px', borderRadius: '16px', width: '200px' }}>
                    <h1 style={{ fontSize: '48px', margin: 0, fontFamily: 'var(--font-baloo)' }}>{analyticsData.funnel.generated}</h1>
                    <p style={{ color: '#9791b8', margin: '10px 0 0 0' }}>Posts Generated</p>
                  </div>
                  
                  <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #36324d', padding: '30px', borderRadius: '16px', width: '200px' }}>
                    <h1 style={{ fontSize: '48px', margin: 0, fontFamily: 'var(--font-baloo)', color: '#4ade80' }}>{analyticsData.funnel.sent}</h1>
                    <p style={{ color: '#9791b8', margin: '10px 0 0 0' }}>Posts Sent</p>
                  </div>

                  <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #36324d', padding: '30px', borderRadius: '16px', width: '200px' }}>
                    <h1 style={{ fontSize: '48px', margin: 0, fontFamily: 'var(--font-baloo)', color: '#a78bfa' }}>{analyticsData.conversion_rate}%</h1>
                    <p style={{ color: '#9791b8', margin: '10px 0 0 0' }}>Sent / Generated</p>
                  </div>
                </div>
              )}
            </main>
          </div>
        );
      }}
    </Authenticator>
  );
}
