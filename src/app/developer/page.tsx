'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { FaCode, FaKey, FaTrash, FaPlus, FaCopy, FaCheckCircle, FaSpinner, FaLock, FaRocket } from 'react-icons/fa';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface ApiKey {
  _id: string;
  key: string;
  name: string;
  tier: string;
  requestsPerDay: number;
  requestsUsed: number;
  isActive: boolean;
  createdAt: string;
  expiresAt: string;
}

export default function DeveloperPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [keys, setKeys] = useState<ApiKey[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [keyName, setKeyName] = useState('');
  const [keyTier, setKeyTier] = useState('free');
  const [newKey, setNewKey] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated') { router.push('/login'); return; }
    if (status === 'authenticated') {
      fetch('/api/developer/keys').then(r => r.json()).then(data => {
        setKeys(data.keys || []);
        setLoading(false);
      }).catch(() => setLoading(false));
    }
  }, [status, router]);

  const handleCreate = async () => {
    if (!keyName) { alert('Enter a key name'); return; }
    const res = await fetch('/api/developer/keys', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: keyName, tier: keyTier }),
    });
    const data = await res.json();
    if (res.ok) {
      setNewKey(data.key);
      setShowCreate(false);
      setKeyName('');
    } else {
      alert(data.message || 'Error creating key');
    }
  };

  const handleRevoke = async (id: string) => {
    if (!confirm('Revoke this API key? This cannot be undone.')) return;
    await fetch(`/api/developer/keys?id=${id}`, { method: 'DELETE' });
    setKeys(prev => prev.filter(k => k._id !== id));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(newKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'pro': return 'text-purple-600 bg-purple-100';
      case 'enterprise': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-blue-600 bg-blue-100';
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-b from-gray-50 to-white">
        <FaSpinner className="animate-spin text-4xl text-primary" />
      </div>
    );
  }
  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="text-center max-w-md mx-auto p-8">
          <Image src="/logo.png" alt="" width={64} height={64} className="mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Sign in required</h2>
          <p className="text-gray-500 mb-6">Please sign in to manage your API keys.</p>
          <Link href="/login" className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-secondary text-white px-8 py-3 rounded-full font-bold hover:shadow-lg transition">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <Image src="/logo.png" alt="ScamShield" width={64} height={64} className="mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-800">Developer API</h1>
          <p className="text-gray-600">Integrate ScamShield&apos;s risk analysis into your applications</p>
        </div>

        {/* API Overview */}
        <div className="bg-white rounded-3xl p-8 shadow-xl mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">API Overview</h2>
          <div className="bg-gray-900 text-green-400 rounded-xl p-6 font-mono text-sm mb-4 overflow-x-auto">
            <p className="mb-2">{'// Check account risk score'}</p>
            <p className="mb-2">POST https://scamshield.vercel.app/api/developer/analyze</p>
            <p className="mb-4">Headers: x-api-key: YOUR_API_KEY</p>
            <p className="mb-2">{'{'}</p>
            <p className="ml-4 mb-1">&quot;platform&quot;: &quot;instagram&quot;,</p>
            <p className="ml-4 mb-1">&quot;username&quot;: &quot;@suspicious_account&quot;,</p>
            <p className="ml-4 mb-1">&quot;followerCount&quot;: 12,</p>
            <p className="ml-4 mb-1">&quot;followingCount&quot;: 5432,</p>
            <p className="ml-4">&quot;hasProfilePhoto&quot;: false</p>
            <p>{'}'}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-xl p-4">
              <h3 className="font-bold text-blue-800 mb-2"><FaRocket className="inline mr-1" /> Endpoint</h3>
              <p className="text-sm text-blue-700">POST /api/developer/analyze</p>
            </div>
            <div className="bg-green-50 rounded-xl p-4">
              <h3 className="font-bold text-green-800 mb-2"><FaLock className="inline mr-1" /> Authentication</h3>
              <p className="text-sm text-green-700">x-api-key header required</p>
            </div>
          </div>
        </div>

        {/* API Keys */}
        <div className="bg-white rounded-3xl p-8 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800 flex items-center">
              <FaKey className="mr-2" /> Your API Keys
            </h2>
            <button onClick={() => setShowCreate(true)}
              className="bg-primary text-white px-6 py-2 rounded-full font-bold hover:bg-blue-600 transition flex items-center">
              <FaPlus className="mr-2" /> New Key
            </button>
          </div>

          {showCreate && (
            <div className="bg-gray-50 rounded-xl p-6 mb-4">
              <h3 className="font-bold text-gray-800 mb-4">Create API Key</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Key Name</label>
                  <input type="text" value={keyName} onChange={e => setKeyName(e.target.value)}
                    placeholder="e.g., Production App"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:outline-none text-gray-800" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Tier</label>
                  <select value={keyTier} onChange={e => setKeyTier(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:outline-none text-gray-800">
                    <option value="free">Free - 100 requests/day</option>
                    <option value="pro">Pro - 10,000 requests/day</option>
                    <option value="enterprise">Enterprise - 100,000 requests/day</option>
                  </select>
                </div>
                <div className="flex space-x-4">
                  <button onClick={handleCreate}
                    className="bg-primary text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-600 transition">
                    Generate Key
                  </button>
                  <button onClick={() => setShowCreate(false)}
                    className="text-gray-500 px-6 py-2 rounded-xl hover:bg-gray-200 transition">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          {newKey && (
            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6 mb-4">
              <FaCheckCircle className="text-success mb-2" />
              <h3 className="font-bold text-gray-800 mb-2">API Key Generated</h3>
              <p className="text-sm text-gray-600 mb-4">Save this key securely. It will not be shown again.</p>
              <div className="bg-white rounded-xl p-3 border-2 border-gray-200 flex items-center justify-between">
                <code className="text-sm text-gray-800 truncate">{newKey}</code>
                <button onClick={handleCopy}
                  className="ml-2 text-primary hover:text-blue-700 transition">
                  {copied ? <FaCheckCircle /> : <FaCopy />}
                </button>
              </div>
              <button onClick={() => setNewKey('')}
                className="mt-4 bg-primary text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-600 transition">
                I&apos;ve Saved My Key
              </button>
            </div>
          )}

          {keys.length === 0 && !showCreate ? (
            <div className="text-center py-8 text-gray-400">
              <FaKey className="text-4xl mx-auto mb-2" />
              <p>No API keys yet. Create one to get started.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {keys.filter(k => k.key !== newKey).map(key => (
                <div key={key._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-bold text-gray-800">{key.name}</h4>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${getTierColor(key.tier)}`}>
                        {key.tier}
                      </span>
                    </div>
                    <code className="text-sm text-gray-500">{key.key.substring(0, 8)}...{key.key.substring(key.key.length - 4)}</code>
                    <div className="text-xs text-gray-400 mt-1">
                      {key.requestsUsed}/{key.requestsPerDay} requests today | Expires {new Date(key.expiresAt).toLocaleDateString()}
                    </div>
                  </div>
                  <button onClick={() => handleRevoke(key._id)}
                    className="text-gray-400 hover:text-danger transition p-2">
                    <FaTrash />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 bg-gradient-to-r from-primary to-secondary rounded-3xl p-8 text-white text-center">
          <Image src="/logo.png" alt="" width={48} height={48} className="mx-auto mb-4 brightness-0 invert" />
          <h2 className="text-2xl font-bold mb-2">Ready to Scale?</h2>
          <p className="mb-4">Contact us for enterprise pricing and dedicated support.</p>
          <a href="mailto:api@scamshield.com" className="bg-white text-primary px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition inline-block">
            Contact Sales
          </a>
        </div>
      </div>
    </div>
  );
}
