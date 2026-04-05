import type { Metadata } from 'next';
import { BadgeCheck, Rocket, Eye, GraduationCap, Lightbulb, Quote } from 'lucide-react';
import CTABanner from '@/components/sections/CTABanner';

export const metadata: Metadata = {
  title: 'About Chandan Kumar | 15+ Years of Digital Growth',
  description:
    'Meet Chandan Kumar — Google Ads Partner, Growth Strategist, and Founder of Global Info Edge. 15+ years. 250+ clients. ₹126Cr+ revenue generated.',
  alternates: { canonical: 'https://ckumar.in/about' },
};

const TIMELINE = [
  { year: '2010', title: 'Started in Digital Marketing', desc: 'Joined IVC Limited and discovered a passion for performance marketing and search advertising.' },
  { year: '2013', title: 'Founded Global Info Edge', desc: 'Launched his own agency with a focus on Google Ads campaigns that delivered measurable business results.' },
  { year: '2015', title: 'Launched Training Programmes', desc: 'Started teaching digital marketing to aspiring professionals and entrepreneurs across India.' },
  { year: '2020', title: 'Elevated to CTO & Co-Founder', desc: 'Took on a technology leadership role, expanding the agency\'s service portfolio and team capabilities.' },
  { year: '2024', title: 'Full Founder Role + AI Marketing', desc: 'Transitioned to sole founder, pioneering AI-driven marketing automation systems for clients.' },
  { year: '2026', title: 'Scaling & Community Impact', desc: 'Supporting India-AI Impact Summit, mentoring 100+ businesses and expanding reach across verticals.' },
];

const DIMENSIONS = [
  { title: 'Coach & Mentor', icon: GraduationCap, desc: 'Training 1,000+ professionals through masterclasses, workshops, and personalised mentorship programmes.' },
  { title: 'Business Consultant', icon: Lightbulb, desc: 'Advising 250+ businesses on growth strategy, digital transformation, and performance marketing.' },
  { title: 'Growth Strategist', icon: Rocket, desc: 'Engineering predictable revenue systems that have generated ₹126Cr+ across B2B, B2C, and D2C brands.' },
];

const CERTS = [
  'Google Ads Search Certification',
  'Google Ads Display Certification',
  'Google Ads Video Certification',
  'Google Ads Shopping Certification',
  'Google Analytics 4 (GA4)',
  'Google Tag Manager',
  'Meta Ads (Facebook & Instagram)',
  'HubSpot Inbound Marketing',
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-hero pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-5 text-white">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-brand-mint/20 rounded-full px-4 py-2">
              <BadgeCheck className="w-5 h-5 text-brand-gold" />
              <span className="text-brand-mint text-sm font-medium">Google Ads Partner | Founder, Global Info Edge</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold">About Chandan Kumar</h1>
            <p className="text-white/70 text-lg leading-relaxed max-w-xl">
              15+ years of engineering growth systems that produce predictable results. Trusted by 250+ clients across B2B, B2C, and D2C verticals in India and beyond.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {['Google Partner', '15+ Years', '250+ Clients', 'New Delhi'].map((badge) => (
                <span key={badge} className="glass-card px-4 py-1.5 rounded-full text-sm text-white/80">
                  {badge}
                </span>
              ))}
            </div>
          </div>
          {/* Headshot placeholder */}
          <div className="hidden md:flex justify-center">
            <div className="w-80 h-96 rounded-2xl bg-gradient-mint-ocean flex items-center justify-center relative overflow-hidden">
              <div className="text-white/20 text-center">
                <div className="w-32 h-32 rounded-full bg-white/10 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-5xl font-bold text-white/40">CK</span>
                </div>
                <p className="text-white/40 text-sm">Professional headshot<br/>500×600px recommended</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark-teal text-center mb-16">The Journey</h2>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-mint-ocean -translate-x-1/2" />
            {TIMELINE.map((item, i) => (
              <div key={i} className={`relative flex items-start gap-8 mb-10 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <div className={`hidden md:block flex-1 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                  {i % 2 === 0 ? (
                    <div className="bg-gradient-card border border-gray-100 rounded-xl p-5 shadow-sm">
                      <span className="inline-block bg-gradient-gold text-brand-dark-teal text-xs font-bold px-3 py-1 rounded-full mb-2">{item.year}</span>
                      <h3 className="font-display font-bold text-brand-dark-teal">{item.title}</h3>
                      <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                    </div>
                  ) : null}
                </div>
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-brand-mint border-2 border-white shadow -translate-x-1/2 mt-6" />
                <div className={`flex-1 pl-10 md:pl-0 ${i % 2 === 0 ? 'md:hidden' : ''}`}>
                  {i % 2 !== 0 ? (
                    <div className="bg-gradient-card border border-gray-100 rounded-xl p-5 shadow-sm">
                      <span className="inline-block bg-gradient-gold text-brand-dark-teal text-xs font-bold px-3 py-1 rounded-full mb-2">{item.year}</span>
                      <h3 className="font-display font-bold text-brand-dark-teal">{item.title}</h3>
                      <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                    </div>
                  ) : (
                    <div className="md:hidden bg-gradient-card border border-gray-100 rounded-xl p-5 shadow-sm">
                      <span className="inline-block bg-gradient-gold text-brand-dark-teal text-xs font-bold px-3 py-1 rounded-full mb-2">{item.year}</span>
                      <h3 className="font-display font-bold text-brand-dark-teal">{item.title}</h3>
                      <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Dimensions */}
      <section className="py-20 bg-gradient-section-light">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark-teal text-center mb-12">
            Three Dimensions of Expertise
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DIMENSIONS.map((d) => (
              <div key={d.title} className="glass-card border border-brand-mint/20 rounded-2xl p-8 text-center bg-white/5 backdrop-blur-sm">
                <div className="w-16 h-16 rounded-2xl bg-gradient-mint-ocean flex items-center justify-center mx-auto mb-5">
                  <d.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-display font-bold text-xl text-brand-dark-teal mb-3">{d.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-display text-3xl font-bold text-brand-dark-teal text-center mb-12">
            Certifications & Credentials
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CERTS.map((cert) => (
              <div key={cert} className="flex items-center gap-3 bg-gradient-card border border-gray-100 rounded-xl p-4">
                <BadgeCheck className="w-5 h-5 text-brand-mint shrink-0" />
                <span className="text-brand-dark-teal text-sm font-medium">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-gradient-section-dark relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-10" />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <Quote className="w-12 h-12 text-brand-mint/40 mx-auto mb-6" />
          <p className="font-display text-2xl md:text-3xl font-bold text-white leading-relaxed">
            To empower 100,000+ entrepreneurs with the tools, strategy, and systems to build businesses that grow predictably — without guesswork.
          </p>
          <p className="text-white/50 mt-6 text-sm">— Chandan Kumar, Founder, Global Info Edge</p>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
