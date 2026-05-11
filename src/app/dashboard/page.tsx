'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { FaSearch, FaFlag, FaUser, FaBell, FaArrowRight } from 'react-icons/fa';
import { FaChartLine, FaShieldHalved, FaClock } from 'react-icons/fa6';

interface DashboardStats {
  totalScans: number;
  totalReports: number;
  recentActivity: { type: string; detail: string; date: string }[];
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats] = useState<DashboardStats>({
    totalScans: 0,
    totalReports: 0,
    recentActivity: [],
  });

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login');
  }, [status, router]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="flex flex-col items-center gap-3">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary/20 border-t-primary" />
          <p className="text-gray-500 text-sm">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="text-center max-w-md mx-auto p-8">
          <Image src="/logo.png" alt="" width={64} height={64} className="mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Sign in required</h2>
          <p className="text-gray-500 mb-6">Please sign in to access your dashboard.</p>
          <Link href="/login" className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-secondary text-white px-8 py-3 rounded-full font-bold hover:shadow-lg transition">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  const statCards = [
    { icon: <FaSearch />, label: 'Total Scans', value: stats.totalScans, color: 'from-blue-500 to-indigo-600', bg: 'bg-blue-100', textColor: 'text-blue-600' },
    { icon: <FaFlag />, label: 'Reports Submitted', value: stats.totalReports, color: 'from-red-500 to-orange-600', bg: 'bg-red-100', textColor: 'text-red-600' },
    { icon: <FaShieldHalved />, label: 'Accounts Saved', value: '--', color: 'from-purple-500 to-violet-600', bg: 'bg-purple-100', textColor: 'text-purple-600' },
    { icon: <FaChartLine />, label: 'Accuracy Rate', value: '--', color: 'from-emerald-500 to-green-600', bg: 'bg-emerald-100', textColor: 'text-emerald-600' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="relative mb-10 bg-gradient-to-br from-gray-900 via-dark to-gray-800 rounded-3xl p-8 sm:p-10 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute -top-20 -left-20 w-[300px] h-[300px] bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -right-20 w-[300px] h-[300px] bg-secondary/20 rounded-full blur-3xl" />
          </div>
          <div className="relative flex items-center gap-4">
            <Image src="/logo.png" alt="" width={56} height={56} className="object-contain brightness-0 invert" />
            <div className="text-white">
              <h1 className="text-3xl sm:text-4xl font-extrabold">
                Welcome back, {session.user?.name || 'User'}
              </h1>
              <p className="text-gray-300 mt-1">Here&apos;s your scam protection overview</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {statCards.map((card, i) => (
            <div key={i} className="group card-hover bg-white rounded-2xl p-6 border border-gray-100 shadow-sm shadow-gray-200/30">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl ${card.bg} flex items-center justify-center ${card.textColor} text-lg`}>
                  {card.icon}
                </div>
              </div>
              <div className="text-3xl font-extrabold text-gray-900">{card.value}</div>
              <div className="text-sm text-gray-500 mt-0.5">{card.label}</div>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 border border-gray-100/80 shadow-lg shadow-gray-200/30">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-sm">
                <FaClock />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Recent Activity</h2>
            </div>
          </div>

          {stats.recentActivity.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gray-100 flex items-center justify-center">
                <FaSearch className="text-2xl text-gray-300" />
              </div>
              <p className="text-gray-500 text-lg font-semibold">No activity yet</p>
              <p className="text-gray-400 text-sm mt-1 mb-6">
                Start by checking accounts or reporting scammers
              </p>
              <button
                onClick={() => router.push('/checker')}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all"
              >
                Check an Account
                <FaArrowRight className="text-xs" />
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {stats.recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-4 px-4 rounded-xl hover:bg-gray-50 transition border-b border-gray-100 last:border-0">
                  <div>
                    <p className="font-semibold text-gray-800">{activity.detail}</p>
                    <p className="text-sm text-gray-400">{activity.date}</p>
                  </div>
                  <span className="badge bg-gray-100 text-gray-600">{activity.type}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
