'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Play, BadgeCheck, Users, Target, TrendingUp, BarChart3 } from 'lucide-react';
import { openConsultationPopup } from '@/lib/utils';

const HERO_STATS = [
  { value: '250+', label: 'Clients Served', Icon: Users },
  { value: '2.5L+', label: 'Quality Leads', Icon: Target },
  { value: '₹126Cr+', label: 'Revenue Generated', Icon: TrendingUp },
  { value: '₹50Cr+', label: 'Ad Spend Managed', Icon: BarChart3 },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-midnight">
        {/* Hero image */}
        <div className="absolute inset-0 opacity-15">
          <Image
            src="/images/hero-bg.jpg"
            alt="Digital Marketing Strategy"
            fill
            className="object-cover"
            priority
            onError={() => {}}
          />
        </div>
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-overlay" />
        {/* Premium decorative orbs */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-brand-indigo/20 rounded-full blur-3xl" />
        <div className="absolute top-40 right-60 w-64 h-64 bg-brand-ocean/15 rounded-full blur-2xl" />
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-brand-mint/10 rounded-full blur-3xl" />
        <div className="absolute bottom-40 left-40 w-48 h-48 bg-brand-amber/8 rounded-full blur-2xl" />
        {/* Subtle grid texture */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(rgba(200,214,223,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(200,214,223,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-32 grid md:grid-cols-5 gap-12 items-center">
        {/* Text — 3 cols */}
        <motion.div
          className="md:col-span-3 space-y-6"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Trust badge */}
          <div className="inline-flex items-center gap-2 premium-glass rounded-full px-4 py-2 gold-shimmer-border">
            <BadgeCheck className="w-5 h-5 text-brand-gold" />
            <span className="text-brand-champagne text-sm font-medium">Google Ads Partner | 15+ Years Experience</span>
          </div>

          <h1 className="font-display text-4xl md:text-6xl font-bold text-white leading-tight">
            Stop Guessing.
            <br />
            <span className="text-premium-gradient">Start Growing.</span>
          </h1>

          <p className="text-lg md:text-xl text-white/80 max-w-xl leading-relaxed">
            Engineering predictable, scalable growth systems for B2B, B2C & D2C brands.
            250+ clients. ₹126Cr+ revenue. Results you can measure.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={openConsultationPopup}
              className="bg-gradient-gold text-brand-dark-teal px-8 py-3.5 rounded-full font-semibold flex items-center gap-2 hover:shadow-lg hover:shadow-brand-gold/30 transition-all hover:scale-105 cursor-pointer"
            >
              Book Free Strategy Call <ArrowRight className="w-4 h-4" />
            </button>
            <button className="border-2 border-brand-mint text-brand-mint px-8 py-3.5 rounded-full font-semibold flex items-center gap-2 hover:bg-brand-mint/10 transition-all cursor-pointer">
              <Play className="w-4 h-4" /> Watch How It Works
            </button>
          </div>
        </motion.div>

        {/* Floating stat cards — 2 cols */}
        <motion.div
          className="md:col-span-2 hidden md:flex flex-col gap-4"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {HERO_STATS.map((stat, i) => (
            <div
              key={i}
              className="premium-glass rounded-xl p-4 flex items-center gap-4 animate-float neon-glow-mint"
              style={{ animationDelay: `${i * 0.5}s` }}
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-aurora flex items-center justify-center shrink-0 neon-glow-indigo">
                <stat.Icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-white/60 text-sm">{stat.label}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-brand-mint rounded-full" />
        </div>
      </div>
    </section>
  );
}
