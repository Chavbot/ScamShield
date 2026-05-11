'use client';

import Link from 'next/link';
import { FaNewspaper, FaArrowLeft, FaCalendar, FaBell } from 'react-icons/fa6';
import { FaExclamationTriangle, FaCheckCircle, FaShieldAlt } from 'react-icons/fa';

const alerts = [
  {
    date: 'May 10, 2026',
    title: 'New Crypto Giveaway Scam Spreading on X/Twitter',
    severity: 'High',
    severityColor: 'bg-red-100 text-red-600',
    dotColor: 'bg-red-500',
    desc: 'Scammers are impersonating Elon Musk and other crypto influencers with verified-like accounts. They promise to double any cryptocurrency sent to their wallet address. These accounts often use lookalike handles (e.g., @elonrmusk instead of @elonmusk).',
    platforms: ['X/Twitter'],
    action: 'Never send crypto to receive crypto. Report these accounts immediately.',
    reports: 312,
  },
  {
    date: 'May 8, 2026',
    title: 'Instagram Verification Badge Scam Alert',
    severity: 'High',
    severityColor: 'bg-red-100 text-red-600',
    dotColor: 'bg-red-500',
    desc: 'Fake Instagram support accounts are DMing users offering "verified badge" for a one-time fee of $99. These accounts direct victims to phishing websites that steal login credentials and payment information.',
    platforms: ['Instagram'],
    action: 'Instagram never charges for verification. Only apply through official settings.',
    reports: 245,
  },
  {
    date: 'May 5, 2026',
    title: 'LinkedIn Fake Job Offer Campaign',
    severity: 'Medium',
    severityColor: 'bg-amber-100 text-amber-600',
    dotColor: 'bg-amber-500',
    desc: 'A coordinated campaign of fake recruiters is targeting job seekers with promises of high-paying remote positions. Victims are asked to pay for "training materials" or "background checks" before being ghosted.',
    platforms: ['LinkedIn'],
    action: 'Legitimate employers never ask for payment. Verify company email domains before applying.',
    reports: 178,
  },
  {
    date: 'May 3, 2026',
    title: 'TikTok "Money Glitch" Scam Trending',
    severity: 'Medium',
    severityColor: 'bg-amber-100 text-amber-600',
    dotColor: 'bg-amber-500',
    desc: 'Videos claiming to show a "TikTok money glitch" are circulating, claiming users can earn money by following specific steps. These are scams designed to steal personal information or promote paid survey scams.',
    platforms: ['TikTok'],
    action: 'There is no money glitch. If it sounds too good to be true, it is.',
    reports: 134,
  },
  {
    date: 'April 30, 2026',
    title: 'Facebook Marketplace Overpayment Scam',
    severity: 'High',
    severityColor: 'bg-red-100 text-red-600',
    dotColor: 'bg-red-500',
    desc: 'Scammers posing as buyers send fake PayPal payment confirmation emails showing overpayment, then request refund of the difference. The original payment never actually clears.',
    platforms: ['Facebook', 'Facebook Marketplace'],
    action: 'Always verify payments directly in your PayPal account, not via email.',
    reports: 267,
  },
  {
    date: 'April 28, 2026',
    title: 'WhatsApp Family Emergency Scam',
    severity: 'Low',
    severityColor: 'bg-emerald-100 text-emerald-600',
    dotColor: 'bg-emerald-500',
    desc: 'Scammers message victims pretending to be a family member who lost their phone and needs money urgently for an emergency. They use emotional manipulation to bypass rational thinking.',
    platforms: ['WhatsApp', 'SMS'],
    action: 'Call the family member on their known number to verify before sending money.',
    reports: 89,
  },
  {
    date: 'April 25, 2026',
    title: 'Threads Fake Verified Account Scams',
    severity: 'Medium',
    severityColor: 'bg-amber-100 text-amber-600',
    dotColor: 'bg-amber-500',
    desc: 'As Threads grows in popularity, scammers are creating verified-looking accounts impersonating brands and celebrities. These accounts promote crypto giveaways and fake investment opportunities.',
    platforms: ['Threads'],
    action: 'Look for the official verification badge. Report suspicious accounts to the platform.',
    reports: 56,
  },
  {
    date: 'April 22, 2026',
    title: 'SMS Phishing Fake Package Delivery',
    severity: 'High',
    severityColor: 'bg-red-100 text-red-600',
    dotColor: 'bg-red-500',
    desc: 'A widespread smishing campaign sends fake SMS notifications from "FedEx," "UPS," or "USPS" about undelivered packages with links to phishing sites designed to steal credit card info.',
    platforms: ['SMS', 'Email'],
    action: 'Do not click links in unsolicited delivery messages. Track packages through official websites only.',
    reports: 456,
  },
];

export default function AlertsPage() {
  const severityIcon = (sev: string) => {
    if (sev === 'High') return <FaExclamationTriangle className="text-red-500" />;
    if (sev === 'Medium') return <FaExclamationTriangle className="text-amber-500" />;
    return <FaCheckCircle className="text-emerald-500" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 pt-24 pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 rounded-3xl p-8 sm:p-12 mb-10">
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
                <FaNewspaper className="text-3xl text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-extrabold text-white">Latest Scam Alerts</h1>
                <p className="text-emerald-100 mt-1">Stay informed about emerging scam threats</p>
              </div>
            </div>
          </div>
        </div>

        {/* Alert List */}
        <div className="space-y-6 mb-8">
          {alerts.map((alert, i) => (
            <div key={i} className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-gray-100/80 shadow-lg card-hover">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl ${alert.severityColor} flex items-center justify-center text-lg`}>
                    {severityIcon(alert.severity)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{alert.title}</h3>
                    <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <FaCalendar className="text-xs" />
                        {alert.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <FaBell className="text-xs" />
                        {alert.reports} reports
                      </span>
                    </div>
                  </div>
                </div>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${alert.severityColor} whitespace-nowrap`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${alert.dotColor}`} />
                  {alert.severity}
                </span>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-4">{alert.desc}</p>

              <div className="flex flex-wrap items-center gap-2 mb-4">
                {alert.platforms.map((p, j) => (
                  <span key={j} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">{p}</span>
                ))}
              </div>

              <div className="bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-100 rounded-2xl p-4">
                <div className="flex items-start gap-3">
                  <FaShieldAlt className="text-emerald-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="text-sm font-bold text-gray-800">What to do:</span>
                    <p className="text-sm text-gray-600 mt-0.5">{alert.action}</p>
                  </div>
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
            <h2 className="text-2xl font-bold text-white mb-3">See Something Suspicious?</h2>
            <p className="text-gray-300 mb-6 max-w-lg mx-auto">Report it to help protect the community.</p>
            <Link href="/report" className="inline-flex items-center gap-2 bg-white text-primary px-8 py-3 rounded-full font-bold hover:shadow-lg transition hover:scale-105">
              Report a Scam
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
