import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, Tag, ArrowLeft, Share2 } from 'lucide-react';
import OpenPopupButton from '@/components/ui/OpenPopupButton';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `Blog Post | ${slug.replace(/-/g, ' ')}`,
    description: 'Insights on digital marketing, Google Ads, and growth strategy.',
    alternates: { canonical: `https://ckumar.in/blogs/${slug}` },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <div className="bg-white min-h-screen pt-24">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Article */}
          <article className="lg:col-span-2">
            <Link href="/blogs" className="inline-flex items-center gap-2 text-brand-ocean text-sm mb-6 hover:underline">
              <ArrowLeft className="w-4 h-4" /> Back to Blog
            </Link>

            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center gap-1 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                <Tag className="w-3 h-3" /> Google Ads
              </span>
              <span className="flex items-center gap-1 text-gray-400 text-xs">
                <Clock className="w-3 h-3" /> 6 min read
              </span>
              <span className="text-gray-400 text-xs">March 2026</span>
            </div>

            <h1 className="font-display text-3xl md:text-4xl font-bold text-brand-dark-teal mb-6 leading-tight">
              {slug.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
            </h1>

            {/* Featured image placeholder */}
            <div className="h-64 rounded-2xl bg-gradient-hero mb-8" />

            {/* Content */}
            <div className="prose prose-lg max-w-none text-gray-600 space-y-4">
              <p className="text-lg text-brand-dark-teal font-medium">
                This article provides practical, data-driven advice on improving your digital marketing performance.
              </p>
              <p>
                After 15+ years of running campaigns for 250+ businesses across India, certain patterns emerge again and again. This post breaks down one of the most impactful insights we have gathered — and how to apply it to your business.
              </p>
              <h2 className="font-display text-2xl font-bold text-brand-dark-teal pt-4">The Core Insight</h2>
              <p>
                Most businesses invest in ads without optimising what happens after the click. The result: traffic that does not convert. The fix is systematic — starting with your messaging, then your page, then your offer.
              </p>
              <h2 className="font-display text-2xl font-bold text-brand-dark-teal pt-4">How to Apply This</h2>
              <p>
                Start with a 15-minute landing page audit using the A.C.E. framework: Attention (headline), Conviction (proof), and Engagement (CTA). Fix one element at a time and measure the impact.
              </p>
              <p>
                Book a free strategy call to get a personalised audit of your current funnel and a roadmap for improvement.
              </p>
            </div>

            {/* Share */}
            <div className="flex items-center gap-3 mt-10 pt-6 border-t border-gray-100">
              <span className="text-sm text-gray-500">Share this article:</span>
              <button className="flex items-center gap-2 text-sm text-brand-ocean hover:underline cursor-pointer">
                <Share2 className="w-4 h-4" /> Share
              </button>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Author */}
            <div className="bg-gradient-section-dark rounded-2xl p-6 text-white">
              <div className="w-16 h-16 rounded-full bg-gradient-mint-ocean flex items-center justify-center font-bold text-xl mb-3">
                CK
              </div>
              <h3 className="font-display font-bold">Chandan Kumar</h3>
              <p className="text-white/60 text-sm mt-1">Google Ads Partner & Growth Strategist with 15+ years of experience.</p>
              <OpenPopupButton variant="gold" className="mt-4 w-full justify-center text-sm py-2.5">
                Book Free Call
              </OpenPopupButton>
            </div>

            {/* Related posts */}
            <div>
              <h3 className="font-display font-bold text-brand-dark-teal mb-4">Related Articles</h3>
              {[
                'ace-system-lead-gen-funnel',
                'heatmaps-data-driven-cro',
                'load-time-leads-case-study',
              ]
                .filter((s) => s !== slug)
                .slice(0, 2)
                .map((s) => (
                  <Link key={s} href={`/blogs/${s}`} className="block mb-3 p-3 rounded-xl border border-gray-100 hover:border-brand-mint transition-colors">
                    <p className="text-brand-dark-teal text-sm font-medium line-clamp-2">
                      {s.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
                    </p>
                  </Link>
                ))}
            </div>

            {/* Newsletter */}
            <div className="bg-gradient-section-light rounded-2xl p-6 border border-gray-100">
              <h3 className="font-display font-bold text-brand-dark-teal mb-2">Get Weekly Insights</h3>
              <p className="text-gray-500 text-sm mb-4">No spam. Just actionable tips delivered every Tuesday.</p>
              <input type="email" placeholder="your@email.com" className="w-full border border-gray-200 rounded-full px-4 py-2.5 text-sm mb-3 focus:outline-none focus:border-brand-ocean" />
              <button className="w-full bg-gradient-cta text-white py-2.5 rounded-full font-semibold text-sm cursor-pointer hover:shadow-lg transition-all">
                Subscribe
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
