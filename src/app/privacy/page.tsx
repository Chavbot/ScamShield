'use client';

import Image from 'next/image';
import { FaShieldHalved } from 'react-icons/fa6';
import { FaLock, FaTrash, FaEye, FaDownload, FaEnvelope } from 'react-icons/fa';

const sections = [
  {
    title: 'Information We Collect',
    icon: <FaEye />,
    color: 'from-blue-500 to-indigo-600',
    bg: 'bg-blue-50',
    textColor: 'text-blue-600',
    items: [
      { label: 'Account Information', desc: 'Email, username, and password (hashed) when you register' },
      { label: 'Report Data', desc: 'Account usernames, descriptions, and optional evidence screenshots' },
      { label: 'Usage Data', desc: 'Anonymous analytics about page visits and feature usage' },
      { label: 'Communication', desc: 'Email address if you choose to provide it for report updates' },
    ],
  },
  {
    title: 'How We Use Your Data',
    icon: <FaShieldHalved />,
    color: 'from-emerald-500 to-green-600',
    bg: 'bg-emerald-50',
    textColor: 'text-emerald-600',
    items: [
      { label: 'Scam Detection', desc: 'To analyze and verify scam reports submitted by the community' },
      { label: 'Public Safety', desc: 'To maintain our scam database for public safety' },
      { label: 'Notifications', desc: 'To send notifications about accounts on your watchlist' },
      { label: 'Never Sold', desc: 'Never for advertising, profiling, or sale to third parties' },
    ],
  },
  {
    title: 'Your Rights (GDPR & CCPA)',
    icon: <FaDownload />,
    color: 'from-purple-500 to-violet-600',
    bg: 'bg-purple-50',
    textColor: 'text-purple-600',
    rights: [
      { title: 'Right to Access', desc: 'Request a copy of all data we hold about you.' },
      { title: 'Right to Deletion', desc: 'Request complete deletion of your data (Right to be Forgotten).' },
      { title: 'Right to Rectification', desc: 'Correct any inaccurate personal data.' },
      { title: 'Right to Portability', desc: 'Receive your data in a machine-readable format.' },
    ],
  },
  {
    title: 'Security Measures',
    icon: <FaLock />,
    color: 'from-red-500 to-orange-600',
    bg: 'bg-red-50',
    textColor: 'text-red-600',
    items: [
      { label: 'Encryption', desc: 'AES-256-GCM encryption for all stored evidence' },
      { label: 'In Transit', desc: 'HTTPS/TLS for all data in transit' },
      { label: 'Passwords', desc: 'Bcrypt password hashing (12 rounds)' },
      { label: 'Audits', desc: 'Regular security audits by third-party firms' },
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 pt-24 pb-16">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-dark to-gray-800 pb-16">
        <div className="absolute inset-0">
          <div className="absolute -top-20 left-1/4 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 pt-16 pb-12 text-center">
          <Image src="/logo.png" alt="ScamShield" width={64} height={64} className="mx-auto mb-6 brightness-0 invert" />
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-3">Privacy Policy</h1>
          <p className="text-gray-300">Last updated: May 10, 2026</p>
          <div className="mt-6 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-white/80 text-sm">
            <FaLock className="text-xs" />
            Your data is encrypted and protected
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-8 relative z-10 space-y-6">
        {/* Commitment Card */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-100/80 shadow-xl shadow-gray-200/30">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0 shadow-lg">
              <FaShieldHalved className="text-2xl text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Our Commitment to Privacy</h2>
              <p className="text-gray-600 leading-relaxed">
                ScamShield is committed to protecting your privacy. We collect minimal data,
                encrypt everything, and auto-delete evidence after 90 days. <strong>We do not sell your data.</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Section Cards */}
        {sections.map((section, i) => (
          <div key={i} className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-100/80 shadow-lg shadow-gray-200/20">
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${section.color} flex items-center justify-center text-white shadow-md`}>
                {section.icon}
              </div>
              <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
            </div>

            {section.items && (
              <div className="grid sm:grid-cols-2 gap-4">
                {section.items.map((item, j) => (
                  <div key={j} className={`${section.bg} rounded-2xl p-5 border border-transparent hover:border-current transition`}>
                    <h3 className={`font-bold ${section.textColor} mb-1 text-sm uppercase tracking-wider`}>{item.label}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            )}

            {section.rights && (
              <div className="grid sm:grid-cols-2 gap-4">
                {section.rights.map((right, j) => (
                  <div key={j} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition">
                    <h3 className={`font-bold ${section.textColor} mb-1`}>{right.title}</h3>
                    <p className="text-gray-500 text-sm">{right.desc}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Data Sharing */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-100/80 shadow-lg shadow-gray-200/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center text-white shadow-md">
              <FaEye />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Data Sharing</h2>
          </div>
          <p className="text-gray-600 leading-relaxed mb-4">
            We do not sell your personal data. We may share anonymized, aggregated data with:
          </p>
          <div className="flex flex-wrap gap-3">
            {['Platform Trust & Safety Teams', 'Law Enforcement (valid legal requests)', 'Independent Researchers'].map((item, i) => (
              <span key={i} className="px-4 py-2 rounded-full bg-gray-100 text-gray-600 text-sm font-medium">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Data Retention */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-100/80 shadow-lg shadow-gray-200/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-md">
              <FaTrash />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Data Encryption & Retention</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-gray-50 rounded-2xl p-5">
              <h3 className="font-bold text-gray-800 mb-1">Encryption</h3>
              <p className="text-gray-500 text-sm">AES-256-GCM at rest and in transit</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-5">
              <h3 className="font-bold text-gray-800 mb-1">Auto-Delete</h3>
              <p className="text-gray-500 text-sm">90 days after submission or 30 days after case resolution</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-5">
              <h3 className="font-bold text-gray-800 mb-1">Anonymization</h3>
              <p className="text-gray-500 text-sm">Reporter email addresses anonymized in public reports</p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-gradient-to-br from-gray-900 via-dark to-gray-800 rounded-3xl p-8 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-secondary/20 rounded-full blur-3xl" />
          </div>
          <div className="relative">
            <FaEnvelope className="text-4xl mx-auto mb-4 text-primary" />
            <h2 className="text-2xl font-bold mb-2">Questions About Your Data?</h2>
            <p className="text-gray-300 mb-6">We typically respond within 30 days (GDPR compliance)</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="mailto:privacy@scamshield.com" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-900 rounded-full font-semibold hover:bg-gray-100 transition">
                <FaEnvelope /> privacy@scamshield.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
