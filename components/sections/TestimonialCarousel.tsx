'use client';
import { useRef } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const TESTIMONIALS = [
  {
    text: 'Chandan transformed our digital marketing completely. Within 3 months, our lead quality improved by 40% and our cost per acquisition dropped significantly. His Google Ads expertise is unmatched.',
    name: 'Bharat Bhushan',
    designation: 'CEO, Swastik Solutions',
    initials: 'BB',
  },
  {
    text: 'As a business coach, I needed a marketing partner who understood ROI. Chandan delivered exactly that — a predictable lead pipeline that lets me focus on coaching, not chasing clients.',
    name: 'Siddhartha Taya',
    designation: 'Business Coach & Entrepreneur',
    initials: 'ST',
  },
  {
    text: 'The landing page optimisation framework Chandan implemented for our real estate business increased our lead conversion rate by 36%. Best investment we made in 2024.',
    name: 'Rajesh Verma',
    designation: 'Founder, PropertyFirst',
    initials: 'RV',
  },
  {
    text: 'We scaled from 50 to 250+ leads per month within 90 days. Chandan\'s systematic approach to Google Ads and funnel optimisation is genuinely game-changing for B2B businesses.',
    name: 'Priya Sharma',
    designation: 'MD, EduGrowth India',
    initials: 'PS',
  },
];

export default function TestimonialCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative orbs */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-brand-mint/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-48 h-48 bg-brand-ocean/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 relative">
        <div className="flex items-end justify-between mb-10">
          <SectionHeading
            title="What Our Clients Say"
            subtitle="Real results from real businesses across India."
            center={false}
          />
          <div className="hidden md:flex gap-2">
            <button
              onClick={() => emblaApi?.scrollPrev()}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-brand-mint hover:text-brand-mint transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => emblaApi?.scrollNext()}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-brand-mint hover:text-brand-mint transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="flex-none w-full md:w-[calc(50%-12px)] lg:w-[calc(33.33%-16px)]">
                <div className="gradient-border bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow h-full flex flex-col">
                  <Quote className="w-8 h-8 text-brand-mint mb-4" />
                  <p className="text-gray-600 italic leading-relaxed flex-1 mb-6">"{t.text}"</p>
                  <div className="border-t border-gray-100 pt-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-mint-ocean flex items-center justify-center text-white font-bold text-sm shrink-0">
                      {t.initials}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-brand-dark-teal text-sm">{t.name}</p>
                      <p className="text-gray-400 text-xs">{t.designation}</p>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star key={j} className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
