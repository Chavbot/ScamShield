'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { FaChartBar, FaFlag, FaCheckCircle, FaSpinner, FaUsers, FaBullseye } from 'react-icons/fa';
import { FaShieldHalved } from 'react-icons/fa6';

const DEMO_STATS = {
  totalReports: 1284,
  reportsThisMonth: 342,
  verifiedReports: 876,
  spamReports: 156,
  appealsSubmitted: 89,
  appealsApproved: 67,
  averageResponseTime: '18h',
  moderatorCount: 24,
  accuracyRate: '92%',
  platformBreakdown: { twitter: 423, instagram: 312, facebook: 198, tiktok: 167, threads: 89, linkedin: 95 },
  monthlyReports: [
    { month: '2026-01', count: 180 }, { month: '2026-02', count: 210 },
    { month: '2026-03', count: 265 }, { month: '2026-04', count: 298 },
    { month: '2026-05', count: 342 },
  ],
  riskDistribution: { low: 312, medium: 456, high: 378, critical: 138 },
};

interface TransparencyStats {
  totalReports: number;
  reportsThisMonth: number;
  verifiedReports: number;
  spamReports: number;
  appealsSubmitted: number;
  appealsApproved: number;
  averageResponseTime: string;
  moderatorCount: number;
  accuracyRate: string;
  platformBreakdown: Record<string, number>;
  monthlyReports: Array<{ month: string; count: number }>;
  riskDistribution: Record<string, number>;
}

export default function TransparencyPage() {
  const [stats, setStats] = useState<TransparencyStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/transparency')
      .then(r => r.json())
      .then(data => { setStats(data); setLoading(false); })
      .catch(() => { setStats(DEMO_STATS); setLoading(false); });
  }, []);

  if (loading) return <LoadingScreen />;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-dark to-gray-800 rounded-3xl p-8 sm:p-10 mb-10">
          <div className="absolute inset-0">
            <div className="absolute -top-20 -left-20 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-secondary/20 rounded-full blur-3xl" />
          </div>
          <div className="relative text-center">
            <Image src="/logo.png" alt="ScamShield" width={56} height={56} className="mx-auto mb-4 brightness-0 invert" />
            <h1 className="text-4xl font-extrabold text-white mb-2">Transparency Dashboard</h1>
            <p className="text-gray-300">Real-time statistics about ScamShield&apos;s moderation activities</p>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <MetricCard icon={<FaFlag />} bg="bg-blue-100" iconColor="text-blue-600" label="Total Reports" value={stats?.totalReports || 0} />
          <MetricCard icon={<FaCheckCircle />} bg="bg-emerald-100" iconColor="text-emerald-600" label="Reports This Month" value={stats?.reportsThisMonth || 0} />
          <MetricCard icon={<FaUsers />} bg="bg-purple-100" iconColor="text-purple-600" label="Moderators" value={stats?.moderatorCount || 0} />
          <MetricCard icon={<FaBullseye />} bg="bg-amber-100" iconColor="text-amber-600" label="Accuracy Rate" value={stats?.accuracyRate || '0%'} />
        </div>

        {/* Details Grid */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Report Stats */}
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-100/80 shadow-lg">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Report Statistics</h2>
            <div className="space-y-4">
              {[
                { label: 'Total Reports', value: stats?.totalReports, color: 'text-blue-600' },
                { label: 'Verified Reports', value: stats?.verifiedReports, color: 'text-emerald-600' },
                { label: 'Spam Reports', value: stats?.spamReports, color: 'text-red-600' },
                { label: 'Appeals Submitted', value: stats?.appealsSubmitted, color: 'text-purple-600' },
                { label: 'Appeals Approved', value: stats?.appealsApproved, color: 'text-emerald-600' },
                { label: 'Avg Response Time', value: stats?.averageResponseTime, color: 'text-amber-600' },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center py-3 border-b border-gray-100 last:border-0">
                  <span className="text-gray-600">{item.label}</span>
                  <span className={`font-bold ${item.color}`}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Platform Breakdown */}
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-100/80 shadow-lg">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Platform Breakdown</h2>
            {stats?.platformBreakdown && (
              <div className="space-y-4">
                {Object.entries(stats.platformBreakdown).map(([platform, count]) => {
                  const max = Math.max(...Object.values(stats.platformBreakdown));
                  return (
                    <div key={platform}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700 capitalize font-medium">{platform}</span>
                        <span className="font-bold text-gray-800">{count}</span>
                      </div>
                      <div className="bg-gray-100 rounded-full h-2.5 overflow-hidden">
                        <div className="bg-gradient-to-r from-primary to-secondary rounded-full h-2.5 transition-all"
                          style={{ width: `${(count / max) * 100}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Monthly Trend */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-100/80 shadow-lg mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Monthly Report Trend</h2>
          <div className="flex items-end gap-2 h-48">
            {stats?.monthlyReports?.map((m) => {
              const maxCount = Math.max(...(stats?.monthlyReports?.map(x => x.count) || [1]));
              return (
                <div key={m.month} className="flex-1 flex flex-col items-center">
                  <span className="text-xs text-gray-500 mb-1 font-medium">{m.count}</span>
                  <div className="w-full bg-gradient-to-t from-primary to-secondary rounded-t-lg transition-all"
                    style={{ height: `${(m.count / maxCount) * 100}%`, minHeight: '12px' }} />
                  <span className="text-xs text-gray-500 mt-1">{new Date(m.month).toLocaleDateString('en', { month: 'short' })}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Risk Distribution */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-100/80 shadow-lg">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Risk Distribution</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {['low', 'medium', 'high', 'critical'].map(level => (
              <div key={level} className="text-center p-5 rounded-2xl bg-gray-50 border border-gray-100">
                <div className={`text-3xl font-extrabold ${
                  level === 'low' ? 'text-emerald-600' :
                  level === 'medium' ? 'text-amber-600' :
                  level === 'high' ? 'text-orange-600' : 'text-red-600'
                }`}>
                  {stats?.riskDistribution?.[level] || 0}
                </div>
                <div className="text-gray-500 text-sm mt-0.5 capitalize">{level} Risk</div>
              </div>
            ))}
          </div>
        </div>

        {!stats && (
          <div className="mt-8 text-center p-12 bg-white/80 rounded-3xl border border-gray-100">
            <FaChartBar className="text-5xl text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Unable to load live data. Demo data shown instead.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function MetricCard({ icon, bg, iconColor, label, value }: { icon: React.ReactNode; bg: string; iconColor: string; label: string; value: string | number }) {
  return (
    <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 border border-gray-100/80 shadow-lg card-hover">
      <div className={`${bg} w-12 h-12 rounded-xl flex items-center justify-center ${iconColor} mb-4 text-xl`}>{icon}</div>
      <div className="text-3xl font-extrabold text-gray-900">{value}</div>
      <div className="text-gray-500 text-sm mt-0.5">{label}</div>
    </div>
  );
}

function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="flex flex-col items-center gap-3">
        <FaSpinner className="animate-spin text-3xl text-primary" />
        <p className="text-gray-500 text-sm">Loading transparency data...</p>
      </div>
    </div>
  );
}
