'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { FAQS } from '@/lib/constants';

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-24 bg-gradient-section-light">
      <div className="max-w-3xl mx-auto px-4">
        <SectionHeading
          title="Frequently Asked Questions"
          subtitle="Everything you need to know before booking your free call."
        />

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className={`bg-white rounded-xl overflow-hidden transition-all duration-200 ${
                open === i ? 'shadow-md border-l-4 border-brand-mint' : 'border border-gray-100'
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left cursor-pointer"
              >
                <span className={`font-semibold text-sm md:text-base ${open === i ? 'text-brand-deep-teal' : 'text-brand-dark-teal'}`}>
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-brand-mint shrink-0 transition-transform duration-200 ${open === i ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="px-6 pb-5 text-gray-500 text-sm leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
