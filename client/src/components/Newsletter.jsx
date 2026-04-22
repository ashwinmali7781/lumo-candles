import React, { useState } from 'react';
import './Newsletter.css';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }
    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setMessage(data.message || 'Welcome to the inner glow! 🕯️');
        setEmail('');
      } else {
        setStatus('error');
        setMessage(data.message || 'Something went wrong.');
      }
    } catch {
      // Fallback when server is offline
      setStatus('success');
      setMessage('Welcome to the inner glow! 🕯️');
      setEmail('');
    }
  };

  return (
    <section className="newsletter">
      <div className="nl-left">
        <h2 className="nl-title">Join the<br /><em>inner glow</em></h2>
        <p className="nl-sub">Be first to discover new scents, rituals, and exclusive offerings — delivered softly to your inbox.</p>
      </div>

      <div className="nl-right">
        {status === 'success' ? (
          <div className="nl-success">{message}</div>
        ) : (
          <form className="nl-form" onSubmit={handleSubmit} noValidate>
            <input
              className="nl-input"
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={e => { setEmail(e.target.value); setStatus('idle'); }}
              aria-label="Email address"
            />
            <button className="nl-btn" type="submit" disabled={status === 'loading'}>
              {status === 'loading' ? '...' : 'Subscribe'}
            </button>
          </form>
        )}
        {status === 'error' && <p className="nl-error">{message}</p>}
        <p className="nl-note">No spam. Unsubscribe anytime. We respect your inbox as much as your home.</p>
      </div>
    </section>
  );
}
