'use client';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { openConsultationPopup } from '@/lib/utils';
import { CONTACT } from '@/lib/constants';

export default function CTABanner() {
  return (
    <section className="bg-aurora py-20 relative overflow-hidden">
      {/* Dot pattern overlay */}
      <div className="absolute inset-0 dot-pattern opacity-20" />
      {/* Glow orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-indigo/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-brand-gold/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 text-center space-y-6">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
          Ready to 10X Your Growth?
        </h2>
        <p className="text-brand-platinum/80 text-lg max-w-xl mx-auto">
          Book a free strategy call and get a custom growth roadmap for your business. No fluff — just a clear plan.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={openConsultationPopup}
            className="bg-gradient-champagne text-brand-midnight px-8 py-4 rounded-full font-semibold flex items-center gap-2 hover:shadow-xl hover:shadow-brand-gold/40 neon-glow-gold transition-all hover:scale-105 cursor-pointer"
          >
            Book Free Strategy Call <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-brand-platinum/50 text-brand-platinum px-8 py-4 rounded-full font-semibold flex items-center gap-2 hover:bg-white/10 hover:border-brand-platinum transition-all"
          >
            <MessageSquare className="w-4 h-4" /> WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
