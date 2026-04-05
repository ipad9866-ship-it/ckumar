import type { Metadata } from 'next';
import { Search, Magnet, Globe, Share2, Layout, Bot, Lightbulb, GraduationCap, CheckCircle2 } from 'lucide-react';
import CTABanner from '@/components/sections/CTABanner';
import OpenPopupButton from '@/components/ui/OpenPopupButton';

export const metadata: Metadata = {
  title: 'Growth Services | Google Ads, SEO, Lead Gen & More',
  description: 'Explore Chandan Kumar\'s full suite of growth services — Google Ads, Lead Generation, SEO, Social Media, Web Design, Automation, Consulting, and Training.',
  alternates: { canonical: 'https://ckumar.in/services' },
};

const SERVICES = [
  {
    icon: Search,
    title: 'Google Ads Management',
    tagline: 'Precision campaigns that convert clicks into clients.',
    points: [
      'Search, Display, Video, Shopping campaigns',
      'Keyword research & negative keyword management',
      'Ad copywriting & A/B testing',
      'Conversion tracking (GA4 + GTM)',
      'Monthly performance reporting',
    ],
    pricing: 'Starting from ₹25,000/mo',
  },
  {
    icon: Magnet,
    title: 'Lead Generation Systems',
    tagline: 'Custom funnels that deliver qualified leads on demand.',
    points: [
      'Custom funnel design & build',
      'Landing page optimisation (A.C.E. System)',
      'Lead scoring & qualification',
      'CRM integration & automation',
      'Multi-channel lead capture',
    ],
    pricing: 'Starting from ₹30,000/mo',
  },
  {
    icon: Globe,
    title: 'SEO & Organic Growth',
    tagline: 'Sustainable rankings built on technical excellence.',
    points: [
      'Technical SEO audit & fixes',
      'On-page & off-page optimisation',
      'Content strategy & blog management',
      'Local SEO & Google Business Profile',
      'Competitor analysis & ranking reports',
    ],
    pricing: 'Starting from ₹20,000/mo',
  },
  {
    icon: Share2,
    title: 'Social Media Marketing',
    tagline: 'Brand-building campaigns that also convert.',
    points: [
      'Meta (Facebook/Instagram) Ads',
      'LinkedIn organic & paid campaigns',
      'Content creation & scheduling',
      'Community management',
      'Influencer partnership facilitation',
    ],
    pricing: 'Starting from ₹25,000/mo',
  },
  {
    icon: Layout,
    title: 'Website Design & Landing Pages',
    tagline: 'Pages engineered for conversions and Core Web Vitals.',
    points: [
      'Conversion-optimised web design',
      'High-converting landing pages',
      'Mobile-first responsive development',
      'Speed optimisation & Core Web Vitals',
      'UI/UX audit & improvement',
    ],
    pricing: 'Starting from ₹15,000',
  },
  {
    icon: Bot,
    title: 'Marketing Automation & AI',
    tagline: 'Workflows that nurture leads while you focus on growth.',
    points: [
      'Email drip campaign setup',
      'WhatsApp Business automation',
      'n8n / Zapier workflow design',
      'AI-powered lead scoring',
      'Chatbot integration',
    ],
    pricing: 'Starting from ₹20,000/mo',
  },
  {
    icon: Lightbulb,
    title: 'Brand Consulting & Strategy',
    tagline: 'Strategic clarity that drives every marketing decision.',
    points: [
      'Brand positioning & messaging',
      'Growth roadmap creation',
      'Market & competitor research',
      'Pricing strategy optimisation',
      'GTM strategy for new products/services',
    ],
    pricing: 'Custom Quote',
  },
  {
    icon: GraduationCap,
    title: 'Training & Coaching',
    tagline: 'Build in-house capability with world-class mentorship.',
    points: [
      '1-on-1 digital marketing mentorship',
      'Google Ads masterclass',
      'Freelancer business building',
      'Corporate training programmes',
      'Community access & ongoing support',
    ],
    pricing: 'Starting from ₹10,000',
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-hero pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 text-center text-white">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Growth Services</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Every service designed to deliver measurable, scalable results — engineered for ROI, not vanity metrics.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gradient-section-light">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service) => (
              <div key={service.title} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-mint-ocean flex items-center justify-center shrink-0">
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-xl text-brand-dark-teal">{service.title}</h2>
                    <p className="text-brand-ocean text-sm mt-0.5">{service.tagline}</p>
                  </div>
                </div>
                <ul className="space-y-2.5 mb-6">
                  {service.points.map((p) => (
                    <li key={p} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-brand-mint shrink-0 mt-0.5" />
                      <span className="text-gray-500 text-sm">{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-brand-deep-teal font-semibold text-sm">{service.pricing}</span>
                  <OpenPopupButton variant="gold" className="text-sm px-5 py-2">Get Started</OpenPopupButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
