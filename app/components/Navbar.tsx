'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Image from "next/image";

export default function Navbar() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);

    if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        router.push('/?scrollTo=' + href.slice(1));
      }
    } else {
      router.push(href);
    }
  };

  return (
    <div style={{ fontFamily: 'var(--font-nunito)' }}>
      {/* Announcement Bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] bg-gradient-to-r from-[#7C3AED] to-[#A855F7] py-2 px-4 text-center">
        <a
          href="#audit"
          onClick={(e) => handleNav(e, '#audit')}
          className="inline-flex items-center gap-2 text-white text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <span className="hidden sm:inline-block bg-white/20 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
            Free
          </span>
          Book a 45-min call to audit your restaurant operations
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 6H10M6 2L10 6L6 10" />
          </svg>
        </a>
      </div>

      {/* Main Nav */}
      <nav className="fixed top-[36px] left-0 right-0 z-50 bg-white border-b border-gray-200 h-16">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">

          {/* Logo */}
          <a href="/" onClick={(e) => handleNav(e, '/')}>
            <Image
              src="/logo2.png"
              alt="thelabfoundry"
              width={140}
              height={70}
              style={{ width: '80px', height: 'auto' }}
              loading="eager"
              priority
            />
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">

            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-150"
            >
              Home
            </a>
            <a
              href="#process"
              onClick={(e) => handleNav(e, '#process')}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-150"
            >
              Process
            </a>

            <a
              href="/solutions"
              onClick={(e) => handleNav(e, '/solutions')}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-150"
            >
              Our Solutions
            </a>

            <a
              href="/pricing"
              onClick={(e) => handleNav(e, '/pricing')}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-150"
            >
              Pricing
            </a>
          </div>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#audit"
              onClick={(e) => handleNav(e, '#audit')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(124,58,237,0.5)] hover:from-[#6D28D9] hover:to-[#9333EA] transition-all duration-200"
            >
              Book a free audit
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 6H10M6 2L10 6L6 10" />
              </svg>
            </a>

            <button
              className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className={`block w-5 h-px bg-gray-800 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
              <span className={`block w-5 h-px bg-gray-800 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-px bg-gray-800 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[100px] z-40 bg-white border-b border-gray-200 shadow-lg md:hidden overflow-y-auto max-h-[80vh]"
          >
            <div className="px-6 py-6 flex flex-col gap-1">
              <a
                href="/"
                onClick={(e) => handleNav(e, '/')}
                className="py-3 text-sm font-medium text-gray-700 border-b border-gray-100"
              >
                Home
              </a>

              <a
                href="#process"
                onClick={(e) => handleNav(e, '#process')}
                className="py-3 text-sm font-medium text-gray-700 border-b border-gray-100"
              >
                Process
              </a>

              <a
                href="/solutions"
                onClick={(e) => handleNav(e, '/solutions')}
                className="py-3 text-sm font-medium text-gray-700 border-b border-gray-100"
              >
                Our Solutions
              </a>

              <a
                href="/pricing"
                onClick={(e) => handleNav(e, '/pricing')}
                className="py-3 text-sm font-medium text-gray-700 border-b border-gray-100"
              >
                Pricing
              </a>

              <a
                href="#audit"
                onClick={(e) => handleNav(e, '#audit')}
                className="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(124,58,237,0.5)] hover:from-[#6D28D9] hover:to-[#9333EA] transition-all duration-200"
              >
                Book a free audit
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 6H10M6 2L10 6L6 10" />
                </svg>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}