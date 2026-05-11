'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { FaBook, FaVideo, FaNewspaper, FaArrowRight } from 'react-icons/fa6';
import { FaCheck, FaShieldAlt } from 'react-icons/fa';

const resources = [
  {
    href: '/learn/guide',
    icon: <FaBook className="text-3xl" />,
    title: 'Scam Detection Guide',
    desc: 'Comprehensive guide to identifying common scam patterns across all platforms.',
    gradient: 'from-blue-500 to-indigo-600',
    btnColor: 'text-blue-600 hover:bg-blue-50',
  },
  {
    href: '/learn/tutorials',
    icon: <FaVideo className="text-3xl" />,
    title: 'Video Tutorials',
    desc: 'Watch step-by-step tutorials on how to protect yourself and report scammers.',
    gradient: 'from-purple-500 to-violet-600',
    btnColor: 'text-purple-600 hover:bg-purple-50',
  },
  {
    href: '/learn/alerts',
    icon: <FaNewspaper className="text-3xl" />,
    title: 'Latest Scam Alerts',
    desc: 'Stay updated with the latest scam trends and new threats on social media.',
    gradient: 'from-emerald-500 to-green-600',
    btnColor: 'text-emerald-600 hover:bg-emerald-50',
  },
];

const tips = [
  {
    title: 'Never Share Personal Information',
    desc: 'Legitimate companies won&apos;t ask for passwords or sensitive data via DM.',
  },
  {
    title: 'Verify Before You Click',
    desc: 'Always hover over links to check the actual URL before clicking.',
  },
  {
    title: 'Enable Two-Factor Authentication',
    desc: 'Add an extra layer of security to all your social media accounts.',
  },
  {
    title: 'Trust Your Gut',
    desc: "If it's too good to be true, it probably is. Be skeptical of unrealistic promises.",
  },
];

export default function LearnSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    const els = document.querySelectorAll('.fade-in-up');
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-gradient-to-l from-primary/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="text-center mb-12 fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-500/10 text-emerald-600 text-sm font-semibold mb-4">
            <FaShieldAlt className="text-xs" />
            Education Hub
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Learn & Stay{' '}
            <span className="gradient-text">Protected</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Educational resources to keep you safe online.
          </p>
        </div>

        {/* Resource Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16 fade-in-up">
          {resources.map((r, i) => (
            <div key={i} className="group card-hover relative overflow-hidden rounded-3xl bg-gradient-to-br p-[1px] shadow-lg shadow-gray-200/50">
              <div className={`bg-gradient-to-br ${r.gradient} rounded-3xl p-8 h-full text-white relative`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
                <div className="relative">
                  <div className="mb-5">{r.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{r.title}</h3>
                  <p className="text-white/80 mb-6 leading-relaxed text-sm">{r.desc}</p>
                  <Link href={r.href} className={`inline-flex items-center gap-2 px-5 py-2.5 bg-white/20 backdrop-blur-sm rounded-full font-semibold text-sm hover:bg-white/30 transition`}>
                    View Now
                    <FaArrowRight className="text-xs" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Tips */}
        <div className="fade-in-up">
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 sm:p-10 border border-gray-100/80 shadow-lg shadow-gray-200/30">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center">
                <FaCheck className="text-white text-sm" />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-gray-900">Quick Safety Tips</h3>
                <p className="text-sm text-gray-500">Essential habits for staying safe online</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {tips.map((tip, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white transition group">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm group-hover:shadow-md transition-shadow">
                    <FaCheck className="text-white text-xs" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">{tip.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">{tip.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
