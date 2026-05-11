'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FaSearch, FaPlayCircle } from 'react-icons/fa';
import { FaArrowRight, FaShieldHalved } from 'react-icons/fa6';
import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: '50K+', label: 'Scams Detected' },
  { value: '6', label: 'Platforms' },
  { value: '99%', label: 'Accuracy' },
  { value: '24h', label: 'Response Time' },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    const els = document.querySelectorAll('.fade-in-up');
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
    });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="gradient-mesh min-h-screen flex items-center relative overflow-hidden"
    >
      {/* Floating Orbs */}
      <div className="orb" />
      <div className="orb" />
      <div className="orb" />

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10 pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium fade-in-up visible">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Real-time scam protection
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.1] tracking-tight fade-in-up visible">
              Protect Yourself
              <br />
              from{' '}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-yellow-300 via-amber-300 to-orange-300 bg-clip-text text-transparent">
                  Scammers
                </span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 9.5C50 3 100 3 150 8C175 11 190 10 198 9"
                    stroke="url(#underlineGrad)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="underlineGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FCD34D" />
                      <stop offset="100%" stopColor="#FB923C" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg sm:text-xl text-blue-100/90 max-w-lg leading-relaxed fade-in-up visible">
              Verify accounts, detect scams, and stay safe across X, Instagram, Facebook,
              TikTok and more. Your AI-powered digital safety companion.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 fade-in-up visible">
              <Link
                href="/checker"
                className="group relative inline-flex items-center gap-2.5 px-8 py-4 bg-white text-primary font-bold text-lg rounded-full shadow-2xl hover:shadow-white/25 transition-all duration-300 hover:scale-105"
              >
                <FaSearch className="text-sm" />
                Check Now
                <FaArrowRight className="text-sm opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
              </Link>
              <Link
                href="/learn"
                className="inline-flex items-center gap-2.5 px-8 py-4 border-2 border-white/30 text-white font-semibold text-lg rounded-full hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              >
                <FaPlayCircle />
                How It Works
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-6 pt-4 fade-in-up visible">
              {stats.map((stat, i) => (
                <div key={i} className="text-center lg:text-left">
                  <div className="text-2xl sm:text-3xl font-extrabold text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-blue-200/80 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="hidden lg:block fade-in-up visible">
            <div className="relative" style={{ transform: `translate(${mousePos.x}px, ${mousePos.y}px)` }}>
              {/* Main image */}
              <div className="animate-float">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/20">
                  <Image
                    src="https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600"
                    alt="Cybersecurity"
                    width={600}
                    height={450}
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                </div>
              </div>

              {/* Floating card 1 */}
              <div className="absolute -top-4 -left-6 glass-card rounded-2xl p-4 shadow-xl animate-bounce-slow">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-white font-bold text-lg">
                    <FaShieldHalved />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Status</div>
                    <div className="text-sm font-bold text-gray-800">Safe</div>
                  </div>
                </div>
              </div>

              {/* Floating card 2 */}
              <div className="absolute -bottom-4 -right-4 glass-card rounded-2xl p-4 shadow-xl animate-float" style={{ animationDelay: '2s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-danger pulse-dot" />
                  <div>
                    <div className="text-xs text-gray-500">Scams Blocked</div>
                    <div className="text-sm font-bold text-gray-800">1,284 today</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom wave transition */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
      </div>
    </section>
  );
}
