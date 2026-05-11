'use client';

import Link from 'next/link';
import { FaVideo, FaPlay, FaArrowLeft, FaClock, FaUserGraduate, FaEnvelope, FaLock, FaCreditCard } from 'react-icons/fa6';
import { FaCheckCircle, FaShieldAlt, FaSearch, FaMobileAlt } from 'react-icons/fa';

const tutorials = [
  {
    icon: <FaUserGraduate className="text-2xl" />,
    title: 'Beginner: Scam Awareness Basics',
    desc: 'Learn the fundamental principles of identifying and avoiding online scams. Perfect for beginners.',
    duration: '12 min',
    steps: [
      'Understanding the psychology of scams',
      'Common scam tactics explained',
      'How to verify account authenticity',
      'Setting up basic protections',
    ],
  },
  {
    icon: <FaMobileAlt className="text-2xl" />,
    title: 'Using ScamShield Account Checker',
    desc: 'Step-by-step walkthrough of our AI-powered account checker tool and how to interpret results.',
    duration: '8 min',
    steps: [
      'Navigating to the Account Checker',
      'Entering account information correctly',
      'Understanding risk scores and flags',
      'What to do with analysis results',
    ],
  },
  {
    icon: <FaEnvelope className="text-2xl" />,
    title: 'Identifying Phishing Messages',
    desc: 'Detailed guide on spotting phishing attempts across email, SMS, and social media DMs.',
    duration: '15 min',
    steps: [
      'Anatomy of a phishing email',
      'Spotting fake login pages',
      'SMS phishing (smishing) indicators',
      'Phishing in social media DMs',
    ],
  },
  {
    icon: <FaLock className="text-2xl" />,
    title: 'Securing Your Social Media',
    desc: 'Practical steps to secure your social media accounts against takeover and impersonation.',
    duration: '10 min',
    steps: [
      'Setting up strong passwords',
      'Enabling two-factor authentication',
      'Reviewing app permissions',
      'Monitoring login activity',
    ],
  },
  {
    icon: <FaCreditCard className="text-2xl" />,
    title: 'Avoiding Payment Scams',
    desc: 'Learn how to identify and avoid marketplace scams, fake checkout pages, and payment fraud.',
    duration: '14 min',
    steps: [
      'Safe marketplace transaction practices',
      'Identifying fake payment confirmations',
      'Secure payment methods explained',
      'What to do if you\'ve been scammed',
    ],
  },
  {
    icon: <FaShieldAlt className="text-2xl" />,
    title: 'Reporting Scams Effectively',
    desc: 'How to properly document and report scams to platforms, authorities, and ScamShield.',
    duration: '7 min',
    steps: [
      'Gathering evidence of scams',
      'Reporting to social media platforms',
      'Filing reports with authorities',
      'Submitting reports to ScamShield',
    ],
  },
];

export default function TutorialsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 pt-24 pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-violet-600 to-indigo-700 rounded-3xl p-8 sm:p-12 mb-10">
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
                <FaVideo className="text-3xl text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-extrabold text-white">Video Tutorials</h1>
                <p className="text-purple-100 mt-1">Step-by-step guides to protect yourself online</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tutorial Grid */}
        <div className="space-y-6 mb-8">
          {tutorials.map((tutorial, i) => (
            <div key={i} className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-gray-100/80 shadow-lg card-hover">
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-violet-100 rounded-2xl flex items-center justify-center text-purple-600 flex-shrink-0">
                  {tutorial.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{tutorial.title}</h3>
                      <p className="text-gray-500 text-sm mt-1">{tutorial.desc}</p>
                    </div>
                    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 text-purple-700 rounded-full text-xs font-semibold whitespace-nowrap">
                      <FaClock className="text-xs" />
                      {tutorial.duration}
                    </span>
                  </div>
                  <div className="mt-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">What you&apos;ll learn:</h4>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {tutorial.steps.map((step, j) => (
                        <div key={j} className="flex items-start gap-2 text-sm text-gray-600">
                          <FaCheckCircle className="text-emerald-400 mt-0.5 flex-shrink-0 text-xs" />
                          {step}
                        </div>
                      ))}
                    </div>
                  </div>
                  <button className="mt-5 inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-violet-600 text-white px-6 py-2.5 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-200/50 transition-all hover:scale-[1.02] text-sm">
                    <FaPlay className="text-xs" />
                    Watch Tutorial
                  </button>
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
            <h2 className="text-2xl font-bold text-white mb-3">Practice What You&apos;ve Learned</h2>
            <p className="text-gray-300 mb-6 max-w-lg mx-auto">Test your scam detection skills with our interactive simulator.</p>
            <Link href="/simulator" className="inline-flex items-center gap-2 bg-white text-primary px-8 py-3 rounded-full font-bold hover:shadow-lg transition hover:scale-105">
              Try Scam Simulator
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
