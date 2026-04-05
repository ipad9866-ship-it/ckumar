'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, ArrowRight } from 'lucide-react';
import { NAV_LINKS, CONTACT } from '@/lib/constants';
import { openConsultationPopup } from '@/lib/utils';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-gradient-midnight shadow-2xl shadow-black/40 py-3 border-b border-brand-platinum/10'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-display font-bold text-white">
          CK<span className="text-brand-gold">.</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white/80 hover:text-brand-mint transition-colors font-medium text-sm"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <a href={`tel:${CONTACT.phone}`} className="flex items-center gap-2 text-white/90">
            <Phone className="w-4 h-4 text-brand-mint" />
            <span className="text-sm">{CONTACT.phone}</span>
          </a>
          <button
            onClick={openConsultationPopup}
            className="bg-gradient-gold text-brand-dark-teal px-6 py-2.5 rounded-full
              font-semibold flex items-center gap-2 hover:shadow-lg hover:shadow-brand-gold/30
              transition-all hover:scale-105 cursor-pointer text-sm"
          >
            Book Free Call <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-gradient-section-dark px-4 py-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-white/80 hover:text-brand-mint border-b border-white/10"
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={() => { setMobileOpen(false); openConsultationPopup(); }}
            className="mt-4 w-full bg-gradient-gold text-brand-dark-teal py-3 rounded-full font-semibold cursor-pointer"
          >
            Book Free Call
          </button>
        </div>
      )}
    </nav>
  );
}
