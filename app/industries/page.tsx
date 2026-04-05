import type { Metadata } from 'next';
import { Plane, HeartPulse, Building2, ShoppingCart, GraduationCap, Wallet, CheckCircle2 } from 'lucide-react';
import CTABanner from '@/components/sections/CTABanner';
import OpenPopupButton from '@/components/ui/OpenPopupButton';
import { INDUSTRIES } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Industries We Serve | Travel, Healthcare, Real Estate & More',
  description: 'Tailored digital marketing strategies for Travel, Healthcare, Real Estate, E-commerce, Education, and Finance. Proven results across every vertical.',
  alternates: { canonical: 'https://ckumar.in/industries' },
};

const ICONS: Record<string, React.ElementType> = { Plane, HeartPulse, Building2, ShoppingCart, GraduationCap, Wallet };

export default function IndustriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-hero pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 text-center text-white">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Industries We Transform</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Tailored growth strategies for every business vertical — backed by data and driven by results.
          </p>
        </div>
      </section>

      {/* Industry Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 space-y-20">
          {INDUSTRIES.map((industry, i) => {
            const Icon = ICONS[industry.icon];
            return (
              <div
                key={industry.title}
                className={`grid md:grid-cols-2 gap-10 items-center ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Image side */}
                <div className={`relative h-72 rounded-2xl overflow-hidden ${i % 2 !== 0 ? 'md:order-2' : ''}`}>
                  <div className="absolute inset-0 bg-gradient-mint-ocean opacity-80" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Icon className="w-28 h-28 text-white/20" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-overlay-bottom" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-white font-display font-bold text-xl">{industry.title}</span>
                  </div>
                </div>

                {/* Content side */}
                <div className={`space-y-5 ${i % 2 !== 0 ? 'md:order-1' : ''}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-mint-ocean flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="font-display text-2xl font-bold text-brand-dark-teal">{industry.title}</h2>
                  </div>
                  <p className="text-gray-500 leading-relaxed">{industry.description}</p>
                  <ul className="space-y-3">
                    {industry.results.map((r) => (
                      <li key={r} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-brand-mint shrink-0 mt-0.5" />
                        <span className="text-brand-dark-teal text-sm">{r}</span>
                      </li>
                    ))}
                  </ul>
                  <OpenPopupButton variant="cta">Get Strategy</OpenPopupButton>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
