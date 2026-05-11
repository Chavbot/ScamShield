'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { FaBars, FaTimes, FaUser, FaSignOutAlt } from 'react-icons/fa';
import { FaShieldHalved } from 'react-icons/fa6';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { data: session } = useSession();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/checker', label: 'Check' },
    { href: '/platforms', label: 'Platforms' },
    { href: '/scam-database', label: 'Database' },
    { href: '/report', label: 'Report' },
    { href: '/learn', label: 'Learn' },
    { href: '/appeal', label: 'Appeal' },
    { href: '/simulator', label: 'Game' },
  ];

  const closeMenu = () => setIsOpen(false);

  const linkClass = (isActive?: boolean) =>
    `relative px-3 py-1.5 text-sm font-medium transition-colors ${
      isActive
        ? 'text-primary'
        : 'text-gray-600 hover:text-primary'
    } after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300 hover:after:w-full`;

  const mobileLinkClass =
    'block px-5 py-3 text-gray-700 font-medium hover:bg-gray-50 rounded-xl transition';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-xl shadow-lg shadow-gray-200/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <Image
                src="/logo.png"
                alt="ScamShield"
                width={36}
                height={36}
                className="object-contain transition-transform duration-300 group-hover:scale-110"
                priority
              />
              <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              ScamShield
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass()}>
                {link.label}
              </Link>
            ))}

            <div className="ml-4 pl-4 border-l border-gray-200 flex items-center gap-3">
              {session ? (
                <>
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100/80 rounded-full hover:bg-gray-200 transition"
                  >
                    <FaUser className="text-xs" />
                    <span className="max-w-[100px] truncate">{session.user?.name || 'Dashboard'}</span>
                  </Link>
                  <button
                    onClick={() => signOut()}
                    className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-danger bg-gray-100/80 rounded-full hover:bg-red-50 transition"
                  >
                    <FaSignOutAlt className="inline mr-1.5" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="px-5 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-primary to-secondary rounded-full hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-105"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200 text-gray-700 hover:bg-gray-100 transition"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isOpen
            ? 'max-h-[600px] opacity-100'
            : 'max-h-0 opacity-0'
        }`}
      >
        <div className="mx-4 mb-4 p-3 bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl border border-gray-100 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block px-4 py-3 text-gray-700 font-medium rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-primary transition"
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}
          <hr className="my-2 border-gray-100" />
          {session ? (
            <>
              <Link
                href="/dashboard"
                className="block px-4 py-3 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition"
                onClick={closeMenu}
              >
                <FaUser className="inline mr-2" /> Dashboard
              </Link>
              <button
                onClick={() => signOut()}
                className="block w-full text-left px-4 py-3 text-danger font-medium rounded-xl hover:bg-red-50 transition"
              >
                <FaSignOutAlt className="inline mr-2" /> Logout
              </button>
            </>
          ) : (
            <div className="flex gap-2 pt-1">
              <Link
                href="/login"
                className="flex-1 text-center px-4 py-3 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition"
                onClick={closeMenu}
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="flex-1 text-center px-4 py-3 text-white font-semibold bg-gradient-to-r from-primary to-secondary rounded-xl transition"
                onClick={closeMenu}
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
