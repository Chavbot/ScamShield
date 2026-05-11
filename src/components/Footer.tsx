'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FaGithub } from 'react-icons/fa';
import { FaXTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa6';
import { FaShieldHalved } from 'react-icons/fa6';

const footerLinks = {
  product: [
    { href: '/checker', label: 'Account Checker' },
    { href: '/report', label: 'Report Scam' },
    { href: '/scam-database', label: 'Scam Database' },
    { href: '/learn', label: 'Resources' },
    { href: '/platforms', label: 'Platforms' },
  ],
  company: [
    { href: '/transparency', label: 'Transparency' },
    { href: '/developer', label: 'Developer API' },
    { href: '/appeal', label: 'Appeals' },
    { href: '/simulator', label: 'Scam Simulator' },
  ],
  legal: [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Top Section */}
        <div className="py-16 md:py-20">
          <div className="grid md:grid-cols-12 gap-10">
            {/* Brand */}
            <div className="md:col-span-4">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center shadow-lg shadow-white/10">
                  <Image
                    src="/logo.png"
                    alt="ScamShield"
                    width={28}
                    height={28}
                    className="object-contain"
                  />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">ScamShield</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                Protecting users from social media scams with AI-powered detection
                and community-driven reporting since 2026.
              </p>

              {/* Social */}
              <div className="flex gap-3 mt-6">
                {[
                  { icon: <FaXTwitter />, href: '#', hover: 'hover:text-blue-400' },
                  { icon: <FaInstagram />, href: '#', hover: 'hover:text-pink-400' },
                  { icon: <FaLinkedin />, href: '#', hover: 'hover:text-blue-500' },
                  { icon: <FaGithub />, href: '#', hover: 'hover:text-gray-300' },
                ].map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    className={`w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center text-gray-400 ${s.hover} transition-all hover:scale-110 hover:bg-gray-700`}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            {[
              { title: 'Product', links: footerLinks.product },
              { title: 'Company', links: footerLinks.company },
              { title: 'Legal', links: footerLinks.legal },
            ].map((group, i) => (
              <div key={i} className="md:col-span-2 md:col-start-{i === 0 ? 6 : i === 1 ? 8 : 10}">
                <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">
                  {group.title}
                </h4>
                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-gray-400 hover:text-white transition text-sm"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p className="text-gray-500">
            &copy; {new Date().getFullYear()} ScamShield. All rights reserved.
          </p>
          <p className="text-gray-500 flex items-center gap-1.5">
            Made by StarX GMT
          </p>
        </div>
      </div>
    </footer>
  );
}
