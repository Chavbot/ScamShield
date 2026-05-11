'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { FaCheckCircle, FaExclamationTriangle, FaSearch, FaLink, FaGavel } from 'react-icons/fa';
import { PLATFORMS } from '@/types';
import { parseProfileInput } from '@/utils/urlParser';

export default function AppealPage() {
  const [step, setStep] = useState<'search' | 'form' | 'success' | 'status'>('search');
  const [username, setUsername] = useState('');
  const [platform, setPlatform] = useState('');
  const [email, setEmail] = useState('');
  const [reason, setReason] = useState('');
  const [appealId, setAppealId] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [detected, setDetected] = useState<{ platform: string | null; username: string } | null>(null);

  // Auto-detect dari link
  useEffect(() => {
    if (!username.trim()) {
      setDetected(null);
      return;
    }
    const parsed = parseProfileInput(username);
    if (parsed.username) {
      setDetected({ platform: parsed.platform, username: parsed.username });
      if (parsed.platform) setPlatform(parsed.platform);
    }
  }, [username]);

  const handleSearch = () => {
    const target = detected?.username || username;
    if (!target) { alert('Enter account username or paste a profile link'); return; }
    if (detected?.username) {
      setUsername(detected.username);
    }
    setStep('form');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!platform || !email || !reason) { alert('Please fill all required fields'); return; }
    setLoading(true);
    setMessage('');
    try {
      const res = await fetch('/api/appeal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reportId: 'pending',
          accountUsername: detected?.username || username,
          platform,
          appellantEmail: email,
          reason,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setStep('success');
        setAppealId(data.appeal?._id || '');
        setMessage(data.message);
      } else {
        setMessage(data.message || 'Error submitting appeal');
      }
    } catch {
      setMessage('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 pt-24 pb-12">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-8">
          <Image src="/logo.png" alt="ScamShield" width={64} height={64} className="mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-800">Appeals & Safe Harbor</h1>
          <p className="text-gray-500">Paste a profile link or enter a username to search.</p>
        </div>

        {step === 'search' && (
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Search for Flagged Account</h2>
            <p className="text-gray-500 mb-6">Enter the username or profile URL of the account that was reported.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <FaLink className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="@username or profile link..."
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border-2 border-gray-100 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none text-gray-800 transition-all"
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              <button
                onClick={handleSearch}
                className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-4 rounded-2xl font-bold hover:shadow-lg hover:shadow-primary/25 transition-all flex items-center gap-2"
              >
                <FaSearch />
                Check
              </button>
            </div>

            {detected && (
              <div className="mt-3 flex items-center gap-2 text-sm animate-slide-down">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
                  <FaCheckCircle className="text-primary text-xs" />
                  <span className="text-primary font-semibold text-xs">Detected:</span>
                  <span className="text-gray-700 font-medium text-xs">{detected.username}</span>
                  {detected.platform && (
                    <><span className="text-gray-300">|</span><span className="text-gray-500 text-xs capitalize">{detected.platform}</span></>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {step === 'form' && (
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-gray-100">
            <div className="bg-amber-50 border-l-4 border-warning p-4 rounded-lg mb-6">
              <div className="flex items-start gap-3">
                <FaExclamationTriangle className="text-warning mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-gray-800">Safe Harbor Process</h3>
                  <p className="text-gray-600 text-sm">Our team will review your appeal within 48 hours.</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Account Username</label>
                <input type="text" value={detected?.username || username} disabled
                  className="w-full px-4 py-3.5 rounded-2xl bg-gray-50 border-2 border-gray-200 text-gray-800" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Platform</label>
                <select value={platform} onChange={e => setPlatform(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-2xl bg-gray-50 border-2 border-gray-100 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none text-gray-800 transition-all">
                  <option value="">Select Platform</option>
                  {PLATFORMS.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Your Email</label>
                <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="w-full px-4 py-3.5 rounded-2xl bg-gray-50 border-2 border-gray-100 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none text-gray-800 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Why should this report be removed?</label>
                <textarea required rows={5} value={reason} onChange={e => setReason(e.target.value)}
                  placeholder="Explain why this account was incorrectly flagged."
                  className="w-full px-4 py-3.5 rounded-2xl bg-gray-50 border-2 border-gray-100 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none text-gray-800 transition-all resize-none" />
              </div>
              <button type="submit" disabled={loading}
                className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold py-4 rounded-2xl hover:shadow-xl hover:shadow-primary/25 transition disabled:opacity-50">
                {loading ? 'Submitting Appeal...' : 'Submit Appeal'}
              </button>
              {message && <p className="text-center text-gray-600 text-sm">{message}</p>}
            </form>
            <button onClick={() => setStep('search')} className="mt-4 text-sm text-gray-500 hover:text-primary transition">&larr; Back to search</button>
          </div>
        )}

        {step === 'success' && (
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-gray-100 text-center">
            <FaCheckCircle className="text-6xl text-success mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Appeal Submitted</h2>
            <p className="text-gray-500 mb-4">{message || 'We will review your appeal within 48 hours.'}</p>
            {appealId && <p className="text-sm text-gray-400 mb-6">Appeal ID: {appealId}</p>}
            <div className="bg-blue-50 rounded-xl p-4 text-left mb-6">
              <h3 className="font-bold text-gray-800 mb-2">What happens next?</h3>
              <ol className="list-decimal list-inside text-gray-600 space-y-1 text-sm">
                <li>Your appeal enters our review queue</li>
                <li>A moderator reviews your case within 48 hours</li>
                <li>If approved, the report is removed and account is delisted</li>
                <li>If rejected, the report remains with moderator notes</li>
              </ol>
            </div>
            <button onClick={() => { setStep('search'); setUsername(''); setDetected(null); }}
              className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-3 rounded-full font-bold hover:shadow-lg hover:shadow-primary/25 transition">
              Submit Another Appeal
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
