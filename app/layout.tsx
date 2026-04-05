import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ConsultationPopup from '@/components/layout/ConsultationPopup';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' });

export const metadata: Metadata = {
  metadataBase: new URL('https://ckumar.in'),
  title: {
    default: 'Chandan Kumar | Google Ads Partner & Growth Strategist',
    template: '%s | Chandan Kumar',
  },
  description:
    '15+ years driving growth for B2B, B2C & D2C brands. 250+ clients. 2.5L+ leads. ₹126Cr+ revenue generated. Book a free strategy call.',
  keywords: ['Google Ads', 'Digital Marketing', 'Lead Generation', 'SEO', 'Growth Strategist', 'Chandan Kumar'],
  openGraph: {
    title: 'Chandan Kumar | Google Ads Partner & Growth Strategist',
    description: 'Predictable client acquisition systems. 15+ years of proven expertise.',
    url: 'https://ckumar.in',
    siteName: 'Chandan Kumar',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Chandan Kumar - Growth Strategist' }],
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chandan Kumar | Google Ads Partner & Growth Strategist',
    description: 'Predictable client acquisition systems. 15+ years of proven expertise.',
    images: ['/images/og-image.jpg'],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://ckumar.in' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="font-sans text-brand-dark-teal bg-white">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ConsultationPopup />
      </body>
    </html>
  );
}
