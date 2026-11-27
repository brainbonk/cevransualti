'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrandLogo } from '@/components/BrandLogo';
import FloatingCallButton from '@/components/FloatingCallButton';
import { CONTACT_INFO } from '@/constants/contact';
import './globals.css';
import Footer from '@/components/Footer';
import { Analytics } from '@vercel/analytics/next';
import JsonLd from '@/components/JsonLd';

const navLinks = [
  { href: '/acil-hizmetler', label: '🚨 Acil Arama Kurtarma', variant: 'emergency' },
  { href: '/hizmetler', label: 'Hizmetler', variant: 'default' },
  { href: '/projeler', label: 'Projeler', variant: 'default' },
];

export default function RootLayout({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`);

  const getDesktopLinkClass = (item) => {
    const active = isActive(item.href);
    if (item.variant === 'emergency') {
      return active
        ? 'text-red-300 bg-red-950/70 border border-red-500/40 px-3 py-1.5 rounded-lg transition'
        : 'text-red-400/90 hover:text-red-300 px-3 py-1.5 rounded-lg transition';
    }
    return active
      ? 'text-blue-400 bg-blue-950/50 border border-blue-500/30 px-3 py-1.5 rounded-lg transition'
      : 'text-slate-300 hover:text-blue-400 px-3 py-1.5 rounded-lg transition';
  };

  const getMobileLinkClass = (item) => {
    const active = isActive(item.href);
    if (item.variant === 'emergency') {
      return active
        ? 'block py-2.5 px-3 rounded-lg text-base text-red-300 bg-red-950/70 border border-red-500/40 transition'
        : 'block py-2.5 px-3 rounded-lg text-base font-medium text-red-400 hover:bg-red-950/40 transition';
    }
    return active
      ? 'block py-2.5 px-3 rounded-lg text-base text-blue-400 bg-blue-950/50 border border-blue-500/30 transition'
      : 'block py-2.5 px-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-800 hover:text-blue-400 transition';
  };

  return (
    <html lang="tr">
      <body className="bg-slate-950 text-slate-100 antialiased min-h-screen flex flex-col pb-20 md:pb-0 overflow-x-hidden">
        {/* Navbar */}
        <header className="bg-slate-900/95 backdrop-blur-md border-b border-slate-800 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
            
            <Link href="/" title='Tarık ÇEVRAN Anasayfa' onClick={() => setIsMenuOpen(false)}>
              <BrandLogo />
            </Link>
            
            <nav className="hidden md:flex gap-2 text-sm font-medium text-slate-300 items-center">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={getDesktopLinkClass(item)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="hidden md:block">
              <a 
                href={`tel:${CONTACT_INFO.phoneNumber}`}
                title={`Tarık ÇEVRAN ${CONTACT_INFO.maskedNumber}`}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition shadow-md"
              >
                📞 Hemen Ara {CONTACT_INFO.maskedNumber}
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none"
              aria-label="Menüyü Aç/Kapat"
            >
              {isMenuOpen ? (
                /* close icon */
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                /* sandwich icon */
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>

          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-6 space-y-3 animate-fadeIn">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  onClick={() => setIsMenuOpen(false)}
                  className={getMobileLinkClass(item)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-grow">
          {children}
        </main>

        <Footer />

        <FloatingCallButton />

        <Analytics />

        <JsonLd />
      </body>
    </html>
  );
}