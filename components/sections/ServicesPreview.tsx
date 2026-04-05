'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { Search, Magnet, Globe, Share2, Layout, Bot, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { staggerContainer, fadeInUp } from '@/lib/animations';

const ICONS: Record<string, React.ElementType> = { Search, Magnet, Globe, Share2, Layout, Bot };

const SERVICES = [
  { title: 'Google Ads Management', description: 'Search, Display, Video & Shopping campaigns engineered for maximum ROAS and scalable growth.', icon: 'Search' },
  { title: 'Lead Generation Systems', description: 'Custom funnels that capture, qualify, and convert high-intent prospects into paying clients.', icon: 'Magnet' },
  { title: 'SEO & Organic Growth', description: 'Technical SEO, content strategy, and local optimisation for sustainable first-page rankings.', icon: 'Globe' },
  { title: 'Social Media Marketing', description: 'Meta, LinkedIn & YouTube campaigns that build brand authority and drive measurable conversions.', icon: 'Share2' },
  { title: 'Web Design & Landing Pages', description: 'Conversion-optimised, mobile-first pages that load fast and pass Core Web Vitals.', icon: 'Layout' },
  { title: 'Marketing Automation & AI', description: 'Email, WhatsApp, and n8n workflows that nurture leads and close deals automatically.', icon: 'Bot' },
];

export default function ServicesPreview() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading
          title="Services That Drive Growth"
          subtitle="From Google Ads to full-funnel automation — every service engineered for measurable ROI."
        />

        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {SERVICES.map((service) => {
            const Icon = ICONS[service.icon];
            return (
              <motion.div
                key={service.title}
                variants={fadeInUp}
                className="group bg-gradient-card border border-gray-100 rounded-2xl p-6 hover:-translate-y-1 hover:shadow-xl hover:border-brand-mint/30 transition-all duration-300 relative overflow-hidden"
              >
                {/* Decorative orb */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-mint/5 rounded-full -translate-y-8 translate-x-8 group-hover:bg-brand-mint/10 transition-colors" />

                <div className="w-12 h-12 rounded-xl bg-gradient-mint-ocean flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display text-xl font-bold text-brand-dark-teal mb-2">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{service.description}</p>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 text-brand-mint font-semibold text-sm hover:gap-2 transition-all"
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
