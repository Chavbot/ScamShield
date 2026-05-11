'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FaBook, FaArrowLeft, FaLock, FaUserPlus, FaCreditCard, FaHeart, FaBriefcase, FaMoneyBillWave } from 'react-icons/fa6';
import { FaSearch, FaExclamationTriangle, FaCheckCircle, FaShieldAlt } from 'react-icons/fa';

const scamTypes = [
  {
    icon: <FaMoneyBillWave className="text-3xl" />,
    title: 'Phishing Scams',
    desc: 'Fake messages pretending to be from legitimate companies asking for login credentials, credit card numbers, or personal information. Often includes urgent calls to action.',
    color: 'from-red-500 to-orange-500',
    indicators: ['Urgent language ("Act now!")', 'Suspicious sender email/account', 'Generic greetings ("Dear user")', 'Requests for sensitive information', 'Lookalike URLs (amaz0n.com)'],
    prevention: ['Never click links in unsolicited messages', 'Verify URLs by hovering before clicking', 'Enable 2FA on all accounts', 'Type website addresses directly into your browser'],
  },
  {
    icon: <FaCreditCard className="text-3xl" />,
    title: 'Payment Fraud',
    desc: 'Scammers trick victims into sending money through fake invoices, advance fees, or overpayment schemes on marketplaces and payment apps.',
    color: 'from-orange-500 to-yellow-500',
    indicators: ['Request for payment via gift cards', 'Overpayment with refund request', 'Advance fee required to receive funds', 'Fake PayPal/Zelle payment emails', 'Pressure to use non-traceable payment'],
    prevention: ['Use secure payment methods only', 'Never pay fees to receive money', 'Verify payments directly on official apps', 'Be wary of buyers offering more than asking price'],
  },
  {
    icon: <FaHeart className="text-3xl" />,
    title: 'Romance Scams',
    desc: 'Fake romantic relationships built online to manipulate victims into sending money. Scammers create detailed fake profiles and build emotional connections.',
    color: 'from-pink-500 to-rose-600',
    indicators: ['Professions of love very quickly', 'Always has an excuse not to video call', 'Requests for money for emergencies', 'Military/offshore worker cover stories', 'Wants to move off-platform immediately'],
    prevention: ['Never send money to someone you haven\'t met', 'Reverse image search their profile photos', 'Video call to verify identity', 'Be suspicious if they avoid meeting in person'],
  },
  {
    icon: <FaBriefcase className="text-3xl" />,
    title: 'Job & Investment Scams',
    desc: 'Fake job offers with unrealistic pay and investment schemes promising guaranteed returns. Targets people looking for remote work or passive income.',
    color: 'from-purple-500 to-violet-600',
    indicators: ['Unrealistically high pay for simple work', 'Requires upfront payment for training/equipment', '"No experience needed" for high salary', 'Guaranteed investment returns', 'Crypto/forex "trading mentors"'],
    prevention: ['Research the company independently', 'Never pay for job opportunities', 'Verify licenses with financial regulators', 'High returns = high risk or scam'],
  },
  {
    icon: <FaUserPlus className="text-3xl" />,
    title: 'Impersonation Scams',
    desc: 'Scammers impersonate celebrities, brands, or even your friends/family to trick you. They create fake accounts that look nearly identical to the real ones.',
    color: 'from-sky-500 to-blue-600',
    indicators: ['Slightly different account names', 'Newly created accounts with few posts', 'Asking for money on behalf of someone', 'Brand accounts with unverified badges', 'Fake customer support handles'],
    prevention: ['Check verified badges on social media', 'Verify identity through other channels', 'Look for subtle spelling differences in handles', 'Report fake accounts to the platform'],
  },
  {
    icon: <FaLock className="text-3xl" />,
    title: 'Account Takeover',
    desc: 'Scammers steal your login credentials to take over your accounts, then use your identity to scam your friends or access your financial data.',
    color: 'from-indigo-500 to-purple-600',
    indicators: ['Unexplained password reset emails', 'New login from unknown device/location', 'Posts you didn\'t create appearing', 'Friend receives strange DMs from you', 'Account settings changed without permission'],
    prevention: ['Use strong unique passwords for each account', 'Enable 2FA everywhere', 'Monitor login activity regularly', 'Never reuse passwords across sites'],
  },
];

export default function ScamDetectionGuidePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 pt-24 pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 rounded-3xl p-8 sm:p-12 mb-10">
          <div className="absolute inset-0">
            <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          </div>
          <div className="relative">
            <Link href="/learn" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition">
              <FaArrowLeft className="text-xs" />
              Back to Learn
            </Link>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <FaBook className="text-3xl text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-extrabold text-white">Scam Detection Guide</h1>
                <p className="text-blue-100 mt-1">Comprehensive guide to identifying scams</p>
              </div>
            </div>
          </div>
        </div>

        {/* Intro */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-100/80 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to Spot a Scam</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Scammers are becoming increasingly sophisticated. They use psychological tricks to bypass your logical thinking
            and create a sense of urgency, fear, or excitement. The most important rule is:
          </p>
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-6 mb-6">
            <div className="flex items-start gap-3">
              <FaExclamationTriangle className="text-2xl text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-gray-900 mb-1">The Golden Rule</h3>
                <p className="text-gray-700">If something feels too good to be true, it almost certainly is. Scammers rely on your emotions to override your judgment.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scam Types */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Common Scam Types</h2>
        <div className="space-y-8 mb-8">
          {scamTypes.map((type, i) => (
            <div key={i} className="bg-white/90 backdrop-blur-xl rounded-3xl overflow-hidden border border-gray-100/80 shadow-lg">
              <div className={`bg-gradient-to-r ${type.color} p-6 text-white`}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    {type.icon}
                  </div>
                  <h3 className="text-xl font-bold">{type.title}</h3>
                </div>
                <p className="text-white/80 mt-3 text-sm leading-relaxed">{type.desc}</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-6 p-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wider flex items-center gap-2">
                    <FaExclamationTriangle className="text-red-500" />
                    Warning Signs
                  </h4>
                  <ul className="space-y-2">
                    {type.indicators.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-gray-600">
                        <FaCheckCircle className="text-red-400 mt-0.5 flex-shrink-0 text-xs" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wider flex items-center gap-2">
                    <FaShieldAlt className="text-emerald-500" />
                    Prevention
                  </h4>
                  <ul className="space-y-2">
                    {type.prevention.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-gray-600">
                        <FaCheckCircle className="text-emerald-400 mt-0.5 flex-shrink-0 text-xs" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-br from-gray-900 via-dark to-gray-800 rounded-3xl p-8 sm:p-10 text-center relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-secondary/20 rounded-full blur-3xl" />
          </div>
          <div className="relative">
            <h2 className="text-2xl font-bold text-white mb-3">Suspicious About an Account?</h2>
            <p className="text-gray-300 mb-6 max-w-lg mx-auto">Use our Account Checker to detect scam indicators instantly.</p>
            <Link href="/checker" className="inline-flex items-center gap-2 bg-white text-primary px-8 py-3 rounded-full font-bold hover:shadow-lg transition hover:scale-105">
              <FaSearch />
              Check an Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
