'use client';

import { useState, useEffect } from 'react';
import {
  FaSearch,
  FaExclamationCircle,
  FaExclamationTriangle,
  FaCheckCircle,
  FaFlag,
  FaBookmark,
  FaAt,
  FaArrowRight,
  FaLink,
} from 'react-icons/fa';
import { FaXTwitter, FaInstagram, FaFacebook, FaTiktok, FaLinkedin, FaShieldHalved } from 'react-icons/fa6';
import { PLATFORMS, RED_FLAGS, Platform, AnalysisResult } from '@/types';
import { calculateRiskScore } from '@/utils/scamAnalyzer';
import { parseProfileInput } from '@/utils/urlParser';

export default function AccountChecker() {
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(null);
  const [accountInput, setAccountInput] = useState('');
  const [createdDate, setCreatedDate] = useState('');
  const [followerCount, setFollowerCount] = useState('');
  const [checkedFlags, setCheckedFlags] = useState<string[]>([]);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [detected, setDetected] = useState<{ platform: string | null; username: string } | null>(null);

  // Auto-detect ketika user mengetik/memperbarui input
  useEffect(() => {
    if (!accountInput.trim()) {
      setDetected(null);
      return;
    }
    const parsed = parseProfileInput(accountInput);
    if (parsed.username) {
      setDetected({ platform: parsed.platform, username: parsed.username });
      if (parsed.platform) {
        setSelectedPlatform(parsed.platform as Platform);
      }
    }
  }, [accountInput]);

  const toggleFlag = (flagId: string) => {
    setCheckedFlags((prev) =>
      prev.includes(flagId) ? prev.filter((f) => f !== flagId) : [...prev, flagId]
    );
  };

  const getPlatformIcon = (platformId: string) => {
    const cls = 'text-xl';
    switch (platformId) {
      case 'twitter': return <FaXTwitter className={cls} />;
      case 'instagram': return <FaInstagram className={`${cls} text-pink-500`} />;
      case 'facebook': return <FaFacebook className={`${cls} text-blue-600`} />;
      case 'tiktok': return <FaTiktok className={cls} />;
      case 'threads': return <FaAt className={`${cls} text-gray-700`} />;
      case 'linkedin': return <FaLinkedin className={`${cls} text-blue-700`} />;
      default: return null;
    }
  };

  const handleAnalyze = async () => {
    if (!accountInput) { alert('Please enter an account username or URL'); return; }
    if (!selectedPlatform) { alert('Please select a platform'); return; }

    setIsAnalyzing(true);
    await new Promise((r) => setTimeout(r, 1800));
    const analysis = calculateRiskScore({
      platform: selectedPlatform,
      username: detected?.username || accountInput,
      createdDate: createdDate || undefined,
      followerCount: followerCount ? parseInt(followerCount) : undefined,
      redFlags: checkedFlags,
    });
    setResult(analysis);
    setIsAnalyzing(false);
  };

  const getRiskColor = (score: number) => {
    if (score < 30) return { text: 'text-emerald-600', bg: 'bg-emerald-100', bar: 'bg-emerald-500' };
    if (score < 60) return { text: 'text-amber-600', bg: 'bg-amber-100', bar: 'bg-amber-500' };
    return { text: 'text-red-600', bg: 'bg-red-100', bar: 'bg-red-500' };
  };

  const riskStyle = result ? getRiskColor(result.riskScore) : null;

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-white via-blue-50/30 to-white relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-primary/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative">
        {/* Section header */}
        <div className="text-center mb-12 fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/10 text-primary text-sm font-semibold mb-4">
            <FaShieldHalved className="text-xs" />
            AI-Powered Analysis
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Account{' '}
            <span className="gradient-text">Verification</span> Tool
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Paste a social media link or enter a username. Our AI detects the platform
            automatically and analyzes scam indicators in real-time.
          </p>
        </div>

        {/* Main Checker Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 sm:p-10 shadow-xl shadow-gray-200/50 border border-gray-100/80 fade-in-up">
          {/* Platform Selection */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Select Platform
            </label>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {PLATFORMS.map((platform) => {
                const active = selectedPlatform === platform.id;
                return (
                  <button
                    key={platform.id}
                    onClick={() => setSelectedPlatform(platform.id)}
                    className={`platform-btn relative flex flex-col items-center gap-1.5 p-4 rounded-2xl border-2 transition-all duration-200 ${
                      active
                        ? 'border-primary bg-gradient-to-b from-blue-50 to-white active shadow-lg'
                        : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-md'
                    }`}
                  >
                    {getPlatformIcon(platform.id)}
                    <span className={`text-xs font-semibold ${active ? 'text-primary' : 'text-gray-600'}`}>
                      {platform.name}
                    </span>
                    {active && (
                      <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary animate-pulse" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Input Fields */}
          <div className="space-y-5">
            {/* Account Input - dengan auto-detect */}
            <div className="relative">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Account Username or Profile URL
              </label>
              <div className="relative">
                <FaLink className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                <input
                  type="text"
                  value={accountInput}
                  onChange={(e) => setAccountInput(e.target.value)}
                  placeholder="Paste link here... e.g. instagram.com/username or @username"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border-2 border-gray-100 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none text-gray-800 text-base transition-all"
                />
              </div>

              {/* Detected Badge */}
              {detected && (
                <div className="mt-2 flex items-center gap-2 text-sm animate-slide-down">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
                    <FaCheckCircle className="text-primary text-xs" />
                    <span className="text-primary font-semibold text-xs">Detected:</span>
                    <span className="text-gray-700 font-medium text-xs">
                      {detected.username}
                    </span>
                    {detected.platform && (
                      <>
                        <span className="text-gray-300">|</span>
                        <span className="text-gray-500 text-xs capitalize">
                          {detected.platform}
                        </span>
                      </>
                    )}
                  </div>
                  {!detected.platform && (
                    <span className="text-amber-500 text-xs">
                      (platform not detected – please select manually)
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Account Created
                </label>
                <input
                  type="date"
                  value={createdDate}
                  onChange={(e) => setCreatedDate(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-2xl bg-gray-50 border-2 border-gray-100 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none text-gray-800 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Follower Count
                </label>
                <input
                  type="number"
                  value={followerCount}
                  onChange={(e) => setFollowerCount(e.target.value)}
                  placeholder="e.g. 1000"
                  className="w-full px-4 py-3.5 rounded-2xl bg-gray-50 border-2 border-gray-100 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none text-gray-800 transition-all"
                />
              </div>
            </div>

            {/* Red Flags */}
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-100">
              <label className="block text-sm font-semibold text-gray-700 mb-4">
                Red Flags to Check
              </label>
              <div className="grid md:grid-cols-2 gap-3">
                {RED_FLAGS.map((flag) => (
                  <label
                    key={flag.id}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-white cursor-pointer transition group"
                  >
                    <input
                      type="checkbox"
                      checked={checkedFlags.includes(flag.id)}
                      onChange={() => toggleFlag(flag.id)}
                      className="w-4 h-4 text-primary rounded focus:ring-primary/30 accent-primary"
                    />
                    <span className="text-gray-700 text-sm group-hover:text-gray-900 transition">
                      {flag.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Analyze Button */}
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="group relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-primary via-primary to-secondary text-white font-bold py-4 text-lg hover:shadow-xl hover:shadow-primary/25 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              {isAnalyzing ? (
                <span className="flex items-center justify-center gap-3">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Analyzing with AI...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <FaSearch />
                  {detected ? `Check ${detected.username}` : 'Analyze Account'}
                  <FaArrowRight className="text-sm opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                </span>
              )}
            </button>
          </div>

          {/* Results */}
          {result && riskStyle && (
            <div className="mt-8 animate-scale-in">
              <div className="relative bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-lg">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-800">Analysis Results</h3>
                  <span
                    className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-bold ${riskStyle.bg} ${riskStyle.text}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                    {result.riskLevel}
                  </span>
                </div>

                {/* Score Bar */}
                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-500">Risk Score</span>
                    <span className={`font-bold ${riskStyle.text}`}>{result.riskScore}/100</span>
                  </div>
                  <div className="risk-meter">
                    <div
                      className={`risk-meter-fill ${riskStyle.bar}`}
                      style={{ width: `${result.riskScore}%` }}
                    />
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 text-center border border-gray-100">
                    <div className={`text-2xl font-extrabold ${riskStyle.text}`}>{result.riskScore}</div>
                    <div className="text-xs text-gray-500 mt-0.5">Risk Score</div>
                  </div>
                  <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 text-center border border-gray-100">
                    <div className="text-2xl font-extrabold text-gray-800">{result.flagsCount}</div>
                    <div className="text-xs text-gray-500 mt-0.5">Red Flags</div>
                  </div>
                  <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 text-center border border-gray-100">
                    <div className={`text-lg font-extrabold ${riskStyle.text}`}>{result.riskLevel}</div>
                    <div className="text-xs text-gray-500 mt-0.5">Status</div>
                  </div>
                </div>

                {/* Analysis Details */}
                <div className="space-y-3 mb-6">
                  <div className="bg-gray-50 rounded-xl p-4 sm:p-6">
                    <h4 className="font-bold text-gray-800 mb-3 text-sm uppercase tracking-wider">
                      Analysis Details
                    </h4>
                    <ul className="space-y-2.5">
                      {result.flagsFound.length > 0 ? (
                        result.flagsFound.map((flag, index) => (
                          <li key={index} className="flex items-start gap-3 text-danger">
                            <FaExclamationCircle className="mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{flag}</span>
                          </li>
                        ))
                      ) : (
                        <li className="flex items-center gap-3 text-emerald-600">
                          <FaCheckCircle />
                          <span className="text-gray-700">No significant red flags detected</span>
                        </li>
                      )}
                    </ul>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4 sm:p-6 border border-blue-100/50">
                    <h4 className="font-bold text-gray-800 mb-2">Recommendation</h4>
                    <p className="text-gray-600 leading-relaxed text-sm">{result.recommendation}</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-red-600 text-white font-bold py-3.5 rounded-xl hover:shadow-lg hover:shadow-red-200/50 transition-all hover:scale-[1.02]">
                    <FaFlag />
                    Report Account
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 bg-gray-100 text-gray-700 font-bold py-3.5 rounded-xl hover:bg-gray-200 transition-all hover:scale-[1.02]">
                    <FaBookmark />
                    Save Report
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
