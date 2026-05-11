'use client';

import Image from 'next/image';
import { FaShieldHalved } from 'react-icons/fa6';
import { FaGavel, FaExclamationTriangle, FaCheckCircle, FaEnvelope, FaBalanceScale } from 'react-icons/fa';

const sections = [
  {
    title: 'Acceptance of Terms',
    icon: <FaGavel />,
    color: 'from-blue-500 to-indigo-600',
    content: 'By accessing or using ScamShield, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you may not use our platform.',
  },
  {
    title: 'Description of Service',
    icon: <FaShieldHalved />,
    color: 'from-emerald-500 to-green-600',
    content: 'ScamShield provides a community-driven database of reported scam accounts, account analysis tools, educational resources, and an appeal system for users to dispute reports.',
  },
  {
    title: 'Disclaimer of Liability',
    icon: <FaExclamationTriangle />,
    color: 'from-red-500 to-orange-600',
    isWarning: true,
    warnings: [
      'All reports are submitted by community members and may contain errors',
      'We do not independently verify every report',
      'Reports do not constitute legal evidence or judgment',
      'Users should independently verify before taking action',
      'We are not responsible for actions taken based on platform data',
    ],
  },
];

const userResponsibilities = [
  { title: 'Accuracy', desc: 'You agree to submit only accurate information. Knowingly submitting false reports may result in account suspension.' },
  { title: 'No Harassment', desc: 'Do not use the Platform to harass, threaten, or defame others.' },
  { title: 'Evidence', desc: 'Only submit evidence you have the right to share.' },
  { title: 'Appeals', desc: 'If your account is reported, use our appeal system rather than submitting false counter-reports.' },
];

const safeHarbor = [
  'Any reported account has the right to submit an appeal',
  'Appeals are reviewed by human moderators within 48 hours',
  'Reports marked as "Pending Verification" until confirmed by multiple trusted reporters or a moderator',
  'Approved appeals result in immediate delisting from our database',
  'Repeated false reporting leads to permanent account suspension',
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 pt-24 pb-16">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-dark to-gray-800 pb-16">
        <div className="absolute inset-0">
          <div className="absolute -top-20 right-1/4 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 left-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 pt-16 pb-12 text-center">
          <Image src="/logo.png" alt="ScamShield" width={64} height={64} className="mx-auto mb-6 brightness-0 invert" />
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-3">Terms of Service</h1>
          <p className="text-gray-300">Last updated: May 10, 2026</p>
          <div className="mt-6 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-white/80 text-sm">
            <FaBalanceScale className="text-xs" />
            Fair use policy for community safety
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-8 relative z-10 space-y-6">
        {/* Important Notice */}
        <div className="bg-amber-50/90 backdrop-blur-xl rounded-3xl p-8 border border-amber-200/80 shadow-xl shadow-amber-200/20">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center flex-shrink-0 shadow-lg">
              <FaExclamationTriangle className="text-2xl text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Important Notice</h2>
              <p className="text-gray-700 leading-relaxed">
                ScamShield is a <strong>crowdsourced information platform</strong>. We do not issue legal judgments
                or definitive determinations about any account. All information on this platform
                should be verified independently.
              </p>
            </div>
          </div>
        </div>

        {/* Section Cards */}
        {sections.map((section, i) => (
          <div key={i} className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-100/80 shadow-lg shadow-gray-200/20">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${section.color} flex items-center justify-center text-white shadow-md`}>
                {section.icon}
              </div>
              <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
            </div>

            {section.content && (
              <p className="text-gray-600 leading-relaxed">{section.content}</p>
            )}

            {section.isWarning && section.warnings && (
              <div className="bg-red-50 rounded-2xl p-6 border border-red-100 mt-2">
                <h3 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <FaExclamationTriangle className="text-red-500" />
                  Crowdsourced Information Warning
                </h3>
                <ul className="space-y-2">
                  {section.warnings.map((w, j) => (
                    <li key={j} className="flex items-start gap-3 text-red-700 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}

        {/* User Responsibilities */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-100/80 shadow-lg shadow-gray-200/20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-md">
              <FaCheckCircle />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">User Responsibilities</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {userResponsibilities.map((item, i) => (
              <div key={i} className="bg-blue-50 rounded-2xl p-5">
                <h3 className="font-bold text-blue-800 mb-1">{item.title}</h3>
                <p className="text-blue-700 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Safe Harbor */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-100/80 shadow-lg shadow-gray-200/20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md">
              <FaShieldHalved />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Safe Harbor & Appeal Process</h2>
              <p className="text-sm text-gray-500">Protection Against Wrongful Reports</p>
            </div>
          </div>
          <div className="space-y-3">
            {safeHarbor.map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-gradient-to-r from-emerald-50/50 to-transparent">
                <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FaCheckCircle className="text-emerald-500 text-xs" />
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Limitation & Jurisdiction */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-100/80 shadow-lg shadow-gray-200/20">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Limitation of Liability</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              To the maximum extent permitted by law, ScamShield shall not be liable for any indirect,
              incidental, special, consequential, or punitive damages arising from your use of the Platform.
            </p>
          </div>
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-100/80 shadow-lg shadow-gray-200/20">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Jurisdiction</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              These terms are governed by the laws of the Republic of Indonesia. Reports on this platform
              are crowdsourced and do not constitute legal verdicts.
            </p>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-gradient-to-br from-gray-900 via-dark to-gray-800 rounded-3xl p-8 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-secondary/20 rounded-full blur-3xl" />
          </div>
          <div className="relative">
            <FaEnvelope className="text-4xl mx-auto mb-4 text-primary" />
            <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { label: 'Legal Inquiries', email: 'legal@scamshield.com' },
                { label: 'DMCA Takedown', email: 'dmca@scamshield.com' },
                { label: 'Data Deletion', email: 'privacy@scamshield.com' },
              ].map((item, i) => (
                <a key={i} href={`mailto:${item.email}`}
                  className="inline-flex flex-col items-center gap-1 px-5 py-3 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition border border-white/10">
                  <span className="text-xs text-gray-300">{item.label}</span>
                  <span className="text-sm font-semibold text-white">{item.email}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
