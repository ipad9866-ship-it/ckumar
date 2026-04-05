'use client';
import { useEffect, useRef, useState } from 'react';
import { Award, Users, Target, TrendingUp } from 'lucide-react';
import { motion, useInView } from 'framer-motion';

const STATS = [
  { value: 15, suffix: '+', label: 'Years Experience', Icon: Award },
  { value: 250, suffix: '+', label: 'Clients Served', Icon: Users },
  { value: 250000, suffix: '+', label: 'Leads Generated', Icon: Target, display: '2.5L' },
  { value: 126, prefix: '₹', suffix: 'Cr+', label: 'Revenue Generated', Icon: TrendingUp },
];

function Counter({ target, prefix = '', suffix = '', display }: { target: number; prefix?: string; suffix?: string; display?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    if (display) { setCount(target); return; }
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target, display]);

  return (
    <span ref={ref}>
      {prefix}{display || count}{suffix}
    </span>
  );
}

export default function StatsBar() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="luxury-section py-16 relative overflow-hidden">
      {/* Subtle platinum divider top */}
      <div className="divider-platinum absolute top-0 left-0 right-0" />
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={i}
              className="text-center md:text-left md:flex md:items-center md:gap-4 md:border-r md:border-brand-platinum/10 last:border-0 px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-aurora flex items-center justify-center mx-auto md:mx-0 mb-3 md:mb-0 shrink-0 neon-glow-indigo">
                <stat.Icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-3xl font-bold font-display text-premium-gradient">
                  <Counter target={stat.value} prefix={stat.prefix} suffix={stat.suffix} display={stat.display} />
                </p>
                <p className="text-sm text-brand-platinum/70 mt-1">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="divider-platinum absolute bottom-0 left-0 right-0" />
    </section>
  );
}
