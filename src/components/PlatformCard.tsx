'use client';

import { FaArrowRight } from 'react-icons/fa';
import { FaExclamationTriangle } from 'react-icons/fa';
import { FaXTwitter, FaInstagram, FaFacebook, FaTiktok, FaLinkedin } from 'react-icons/fa6';
import { FaAt } from 'react-icons/fa';
import { PLATFORM_SCAMS } from '@/utils/platformUtils';

export default function PlatformCard({ platformId }: { platformId: string }) {
  const platformData = PLATFORM_SCAMS[platformId];
  if (!platformData) return null;

  const PLATFORM_STYLES: Record<string, { bg: string; icon: React.ReactNode; gradient: string; accent: string }> = {
    twitter: {
      bg: 'bg-black',
      gradient: 'from-black via-gray-900 to-gray-800',
      accent: 'text-blue-400',
      icon: <FaXTwitter className="text-4xl text-white" />,
    },
    instagram: {
      bg: 'bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500',
      gradient: 'from-purple-600 via-pink-500 to-orange-400',
      accent: 'text-pink-400',
      icon: <FaInstagram className="text-4xl text-white" />,
    },
    facebook: {
      bg: 'bg-blue-600',
      gradient: 'from-blue-600 to-blue-700',
      accent: 'text-blue-400',
      icon: <FaFacebook className="text-4xl text-white" />,
    },
    tiktok: {
      bg: 'bg-black',
      gradient: 'from-gray-900 via-gray-800 to-gray-700',
      accent: 'text-cyan-400',
      icon: <FaTiktok className="text-4xl text-white" />,
    },
    threads: {
      bg: 'bg-gray-900',
      gradient: 'from-gray-900 to-gray-800',
      accent: 'text-gray-400',
      icon: <FaAt className="text-4xl text-white" />,
    },
    linkedin: {
      bg: 'bg-blue-700',
      gradient: 'from-blue-700 to-blue-800',
      accent: 'text-blue-400',
      icon: <FaLinkedin className="text-4xl text-white" />,
    },
  };

  const style = PLATFORM_STYLES[platformId] || PLATFORM_STYLES.twitter;

  return (
    <div className="group card-hover bg-white rounded-3xl overflow-hidden shadow-lg shadow-gray-200/50 border border-gray-100/80">
      {/* Header */}
      <div className={`relative h-36 flex items-center justify-center bg-gradient-to-br ${style.gradient} overflow-hidden`}>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-5 left-5 w-20 h-20 rounded-full bg-white blur-2xl" />
          <div className="absolute bottom-5 right-5 w-32 h-32 rounded-full bg-white blur-3xl" />
        </div>
        <div className="relative transform group-hover:scale-110 transition-transform duration-500">
          {style.icon}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
          {platformData.title}
        </h3>

        <ul className="space-y-2.5 mb-5">
          {platformData.scams.map((scam, index) => (
            <li key={index} className="flex items-start gap-2.5 text-sm text-gray-600">
              <FaExclamationTriangle className="text-amber-400 mt-0.5 flex-shrink-0" />
              <span>{scam}</span>
            </li>
          ))}
        </ul>

        <button
          onClick={() => alert(`Detailed guide for ${platformId} scams would open here.`)}
          className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary transition-colors"
        >
          Learn More
          <FaArrowRight className="text-xs transition-transform group-hover/btn:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
