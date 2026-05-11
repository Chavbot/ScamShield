'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { FaBell, FaPlus, FaTrash, FaSpinner, FaSearch, FaExclamationTriangle, FaCheckCircle } from 'react-icons/fa';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { PLATFORMS } from '@/types';
import { parseProfileInput } from '@/utils/urlParser';

interface WatchlistItem {
  _id: string;
  accountUsername: string;
  platform: string;
  notifyOnReport: boolean;
  notifyOnStatusChange: boolean;
  createdAt: string;
}

export default function WatchlistPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [items, setItems] = useState<WatchlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [newUsername, setNewUsername] = useState('');
  const [newPlatform, setNewPlatform] = useState('');
  const [watchDetected, setWatchDetected] = useState<{ platform: string | null; username: string } | null>(null);

  useEffect(() => {
    if (status === 'unauthenticated') { router.push('/login'); return; }
    if (status === 'authenticated') {
      fetch('/api/watchlist').then(r => r.json()).then(data => {
        setItems(data.watchlist || []);
        setLoading(false);
      }).catch(() => setLoading(false));
    }
  }, [status, router]);

  // Auto-detect link
  useEffect(() => {
    if (!newUsername.trim()) { setWatchDetected(null); return; }
    const parsed = parseProfileInput(newUsername);
    if (parsed.username) {
      setWatchDetected({ platform: parsed.platform, username: parsed.username });
      if (parsed.platform) setNewPlatform(parsed.platform);
    }
  }, [newUsername]);

  const handleAdd = async () => {
    const target = watchDetected?.username || newUsername;
    const plat = watchDetected?.platform || newPlatform;
    if (!target || !plat) { alert('Enter an account username or profile link and select a platform'); return; }
    const res = await fetch('/api/watchlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accountUsername: target, platform: plat }),
    });
    if (res.ok) {
      const data = await res.json();
      setItems(prev => [data.watchlist, ...prev]);
      setShowAdd(false);
      setNewUsername('');
      setNewPlatform('');
      setWatchDetected(null);
    }
  };

  const handleCloseAdd = () => {
    setShowAdd(false);
    setNewUsername('');
    setNewPlatform('');
    setWatchDetected(null);
  };

  const handleRemove = async (id: string) => {
    await fetch(`/api/watchlist?id=${id}`, { method: 'DELETE' });
    setItems(prev => prev.filter(i => i._id !== id));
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
          <p className="text-gray-500 mb-6">Please sign in to manage your watchlist.</p>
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
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Image src="/logo.png" alt="ScamShield" width={48} height={48} className="object-contain" />
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Watchlist</h1>
              <p className="text-gray-600">Monitor accounts for scam activity</p>
            </div>
          </div>
          <button onClick={() => setShowAdd(true)}
            className="bg-primary text-white px-6 py-3 rounded-full font-bold hover:bg-blue-600 transition flex items-center">
            <FaPlus className="mr-2" /> Add Account
          </button>
        </div>

        {showAdd && (
          <div className="bg-white rounded-2xl p-6 shadow-xl mb-6">
            <h3 className="font-bold text-gray-800 mb-4">Add to Watchlist</h3>
            <div className="flex space-x-4 mb-4">
              <div className="flex-1 relative">
                <input type="text" value={newUsername} onChange={e => setNewUsername(e.target.value)}
                  placeholder="@username or profile link..."
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:outline-none text-gray-800" />
              </div>
              <select value={newPlatform} onChange={e => setNewPlatform(e.target.value)}
                className="px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:outline-none text-gray-800">
                <option value="">Platform</option>
                {PLATFORMS.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>

            {watchDetected && (
              <div className="flex items-center gap-2 text-sm mb-4 animate-slide-down">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
                  <FaCheckCircle className="text-primary text-xs" />
                  <span className="text-primary font-semibold text-xs">Detected:</span>
                  <span className="text-gray-700 font-medium text-xs">{watchDetected.username}</span>
                  {watchDetected.platform && (
                    <><span className="text-gray-300">|</span><span className="text-gray-500 text-xs capitalize">{watchDetected.platform}</span></>
                  )}
                </div>
              </div>
            )}
            <div className="flex space-x-4">
              <button onClick={handleAdd} className="bg-primary text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-600 transition">Save</button>
              <button onClick={handleCloseAdd} className="text-gray-500 px-6 py-2 rounded-xl hover:bg-gray-100 transition">Cancel</button>
            </div>
          </div>
        )}

        {items.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-xl">
            <FaSearch className="text-5xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">No accounts watched</h3>
            <p className="text-gray-500 mb-6">Add accounts to your watchlist to get notified about scam activity.</p>
            <button onClick={() => setShowAdd(true)}
              className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-blue-600 transition">
              Add Your First Account
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map(item => (
              <div key={item._id} className="bg-white rounded-2xl p-6 shadow-xl flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="bg-red-100 w-12 h-12 rounded-xl flex items-center justify-center">
                    <FaExclamationTriangle className="text-danger text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">{item.accountUsername}</h4>
                    <p className="text-sm text-gray-500 capitalize">{item.platform}</p>
                    <p className="text-xs text-gray-400">Added {new Date(item.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <button onClick={() => handleRemove(item._id)}
                  className="text-gray-400 hover:text-danger transition p-2">
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
