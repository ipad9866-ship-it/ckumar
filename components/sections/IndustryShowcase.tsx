'use client';
import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane, HeartPulse, Building2, ShoppingCart, GraduationCap, Wallet, ArrowRight, CheckCircle2 } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { openConsultationPopup } from '@/lib/utils';
import { INDUSTRIES } from '@/lib/constants';

const ICONS: Record<string, React.ElementType> = { Plane, HeartPulse, Building2, ShoppingCart, GraduationCap, Wallet };

export default function IndustryShowcase() {
  const [active, setActive] = useState(0);
  const industry = INDUSTRIES[active];
  const Icon = ICONS[industry.icon];

  return (
    <section className="bg-gradient-section-dark py-24">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading
          title="Industries We Transform"
          subtitle="Tailored growth strategies for every business vertical."
          light
        />

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {INDUSTRIES.map((ind, i) => {
            const TabIcon = ICONS[ind.icon];
            return (
              <button
                key={ind.title}
                onClick={() => setActive(i)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  active === i
                    ? 'bg-gradient-mint-ocean text-white shadow-lg'
                    : 'glass-card text-white/60 hover:text-white'
                }`}
              >
                <TabIcon className="w-4 h-4" /> {ind.title}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="grid md:grid-cols-2 gap-8 items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {/* Image */}
            <div className="relative h-72 md:h-80 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-mint-ocean opacity-70" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Icon className="w-24 h-24 text-white/30" />
              </div>
              <div className="absolute inset-0 bg-gradient-overlay-bottom" />
              <div className="absolute bottom-4 left-4">
                <span className="text-white font-display font-bold text-xl">{industry.title}</span>
              </div>
              {/* Actual image on top if it exists */}
              <Image
                src={industry.image}
                alt={industry.title}
                fill
                className="object-cover mix-blend-overlay"
                onError={() => {}}
              />
            </div>

            {/* Details */}
            <div className="space-y-5 text-white">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-mint-ocean flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display text-2xl font-bold">{industry.title}</h3>
              </div>
              <p className="text-white/70 leading-relaxed">{industry.description}</p>
              <ul className="space-y-3">
                {industry.results.map((r) => (
                  <li key={r} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-mint shrink-0 mt-0.5" />
                    <span className="text-white/80 text-sm">{r}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={openConsultationPopup}
                className="inline-flex items-center gap-2 bg-gradient-gold text-brand-dark-teal px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all hover:scale-105 cursor-pointer"
              >
                Get Strategy <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
