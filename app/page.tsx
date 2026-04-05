import HeroSection from '@/components/sections/HeroSection';
import StatsBar from '@/components/sections/StatsBar';
import ServicesPreview from '@/components/sections/ServicesPreview';
import IndustryShowcase from '@/components/sections/IndustryShowcase';
import TestimonialCarousel from '@/components/sections/TestimonialCarousel';
import CTABanner from '@/components/sections/CTABanner';
import FAQSection from '@/components/sections/FAQSection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Chandan Kumar | Google Ads Partner & Growth Strategist',
  description:
    'Stop guessing, start growing. 15+ years of expertise in Google Ads, lead generation & digital marketing. 250+ clients. Book your free strategy call.',
  alternates: { canonical: 'https://ckumar.in' },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <ServicesPreview />
      <IndustryShowcase />
      <TestimonialCarousel />
      <CTABanner />
      <FAQSection />
    </>
  );
}
