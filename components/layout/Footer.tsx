import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { NAV_LINKS, CONTACT, SERVICES } from '@/lib/constants';
import OpenPopupButton from '@/components/ui/OpenPopupButton';

export default function Footer() {
  return (
    <footer className="bg-gradient-section-dark text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link href="/" className="text-3xl font-display font-bold">
              CK<span className="text-brand-gold">.</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed">
              Engineering predictable, scalable growth since 2010. Google Ads Partner. 250+ clients. ₹126Cr+ revenue.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {[
                { label: 'LinkedIn', href: 'https://linkedin.com' },
                { label: 'X', href: 'https://twitter.com' },
                { label: 'YouTube', href: 'https://youtube.com' },
                { label: 'Instagram', href: 'https://instagram.com' },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-mint/20 transition-colors text-white/60 hover:text-white text-xs font-bold">
                  {s.label[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/60 hover:text-brand-mint transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              {SERVICES.map((s) => (
                <li key={s.title}>
                  <Link href="/services" className="text-white/60 hover:text-brand-mint transition-colors text-sm">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="space-y-3">
            <h4 className="font-display font-semibold text-white mb-4">Get In Touch</h4>
            <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 text-white/60 hover:text-brand-mint transition-colors text-sm">
              <Mail className="w-4 h-4 text-brand-mint shrink-0" />
              {CONTACT.email}
            </a>
            <a href={`tel:${CONTACT.phone}`} className="flex items-center gap-3 text-white/60 hover:text-brand-mint transition-colors text-sm">
              <Phone className="w-4 h-4 text-brand-mint shrink-0" />
              {CONTACT.phone}
            </a>
            <div className="flex items-center gap-3 text-white/60 text-sm">
              <MapPin className="w-4 h-4 text-brand-mint shrink-0" />
              {CONTACT.address}
            </div>
            <OpenPopupButton variant="gold" className="mt-4 text-sm py-2.5 px-6">
              Book Free Call
            </OpenPopupButton>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-white/40">
          <p>© 2026 Chandan Kumar. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-brand-mint transition-colors">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-brand-mint transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
