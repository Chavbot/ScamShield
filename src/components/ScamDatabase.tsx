'use client';

import { useState, useEffect } from 'react';
import { FaSearch, FaCalendar, FaCheckCircle } from 'react-icons/fa';
import { FaFlag, FaShieldHalved, FaArrowRight } from 'react-icons/fa6';
import { parseProfileInput } from '@/utils/urlParser';

const SAMPLE_SCAMS = [
  {
    username: '@fakepayment_x',
    platform: 'X/Twitter',
    risk: 'High Risk',
    riskColor: 'bg-red-100 text-red-600',
    dotColor: 'bg-red-500',
    description: 'Fake payment screenshots, impersonating X Monetization program.',
    reports: 234,
    date: '2 days ago',
  },
  {
    username: '@crypto_giveaway',
    platform: 'X/Twitter',
    risk: 'Medium Risk',
    riskColor: 'bg-amber-100 text-amber-600',
    dotColor: 'bg-amber-500',
    description: 'Fake cryptocurrency giveaway, impersonating Elon Musk.',
    reports: 189,
    date: '5 days ago',
  },
  {
    username: '@support_help_01',
    platform: 'Instagram',
    risk: 'High Risk',
    riskColor: 'bg-red-100 text-red-600',
    dotColor: 'bg-red-500',
    description: 'Fake customer support account asking for login credentials.',
    reports: 156,
    date: '1 week ago',
  },
  {
    username: '@win_iphone_2026',
    platform: 'Facebook',
    risk: 'Medium Risk',
    riskColor: 'bg-amber-100 text-amber-600',
    dotColor: 'bg-amber-500',
    description: 'Fake giveaway claiming you won an iPhone, asks for shipping fee.',
    reports: 98,
    date: '1 week ago',
  },
  {
    username: '@job_offer_fastcash',
    platform: 'LinkedIn',
    risk: 'High Risk',
    riskColor: 'bg-red-100 text-red-600',
    dotColor: 'bg-red-500',
    description: 'Fake remote job offering $5k/week, asks for registration fee.',
    reports: 73,
    date: '2 weeks ago',
  },
  {
    username: '@tiktok_verification',
    platform: 'TikTok',
    risk: 'Medium Risk',
    riskColor: 'bg-amber-100 text-amber-600',
    dotColor: 'bg-amber-500',
    description: 'Fake verification badge offer, asks for login credentials.',
    reports: 61,
    date: '2 weeks ago',
  },
];

export default function ScamDatabase() {
  const [searchTerm, setSearchTerm] = useState('');
  const [detected, setDetected] = useState<{ platform: string | null; username: string } | null>(null);

  // Auto-detect dari link
  useEffect(() => {
    if (!searchTerm.trim()) {
      setDetected(null);
      return;
    }
    const parsed = parseProfileInput(searchTerm);
    if (parsed.username) {
      setDetected({ platform: parsed.platform, username: parsed.username });
    }
  }, [searchTerm]);

  const filteredResults = SAMPLE_SCAMS.filter((scam) => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      scam.username.toLowerCase().includes(q) ||
      scam.platform.toLowerCase().includes(q) ||
      scam.description.toLowerCase().includes(q)
    );
  });

  const handleSearch = () => {
    if (!searchTerm) { alert('Please enter a search term'); return; }
    if (filteredResults.length === 0) {
      alert(`No results found for "${searchTerm}". Try a different username or platform.`);
    }
  };

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-l from-secondary/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="text-center mb-12 fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/10 text-red-600 text-sm font-semibold mb-4">
            <FaShieldHalved className="text-xs" />
            Community Database
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Scam{' '}
            <span className="gradient-text">Database</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Search known scam accounts by username, platform, or paste a profile link.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-10 fade-in-up">
          <div className="relative">
            <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by username, platform, or paste profile link..."
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="w-full pl-14 pr-36 py-4 sm:py-5 rounded-2xl bg-white border-2 border-gray-100 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-gray-800 text-base shadow-lg shadow-gray-100/50 transition-all"
            />
            <button
              onClick={handleSearch}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-primary to-secondary text-white px-6 py-2.5 rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all text-sm"
            >
              <FaSearch className="inline mr-1.5" />
              Search
            </button>
          </div>

          {/* Detected indicator */}
          {detected && (
            <div className="mt-3 flex items-center gap-2 text-sm animate-slide-down">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
                <FaCheckCircle className="text-primary text-xs" />
                <span className="text-primary font-semibold text-xs">Searching for:</span>
                <span className="text-gray-700 font-medium text-xs">
                  {detected.username}
                </span>
                {detected.platform && (
                  <>
                    <span className="text-gray-300">|</span>
                    <span className="text-gray-500 text-xs capitalize">{detected.platform}</span>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="grid md:grid-cols-2 gap-5 fade-in-up">
          {filteredResults.map((scam, index) => (
            <div
              key={index}
              className="group card-hover bg-white rounded-2xl p-6 border border-gray-100 shadow-md shadow-gray-200/30"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${scam.riskColor.split(' ')[0]} flex items-center justify-center font-bold text-sm ${scam.riskColor.split(' ')[1]}`}>
                    {scam.username[1].toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{scam.username}</h4>
                    <span className="text-xs text-gray-400">{scam.platform}</span>
                  </div>
                </div>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${scam.riskColor}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${scam.dotColor}`} />
                  {scam.risk}
                </span>
              </div>

              <p className="text-sm text-gray-600 mb-4 leading-relaxed">{scam.description}</p>

              <div className="flex items-center justify-between text-xs text-gray-400">
                <span className="flex items-center gap-1.5">
                  <FaFlag />
                  {scam.reports} reports
                </span>
                <span className="flex items-center gap-1.5">
                  <FaCalendar />
                  {scam.date}
                </span>
              </div>
            </div>
          ))}

          {filteredResults.length === 0 && (
            <div className="md:col-span-2 text-center py-16">
              <FaSearch className="text-4xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg font-semibold">No results found</p>
              <p className="text-gray-400 text-sm">Try a different username, platform, or check the profile link format.</p>
            </div>
          )}
        </div>

        {/* View All */}
        <div className="text-center mt-8 fade-in-up">
          <button className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-full hover:bg-gray-200 transition">
            View All Reports
            <FaArrowRight className="text-xs" />
          </button>
        </div>
      </div>
    </section>
  );
}
