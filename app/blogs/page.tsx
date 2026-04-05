import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, Tag, ArrowRight, Search } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog | Insights on Google Ads, SEO & Growth Strategy',
  description: 'Expert insights on Google Ads, SEO, lead generation, and CRO. Practical advice from 15+ years of digital marketing experience.',
  alternates: { canonical: 'https://ckumar.in/blogs' },
};

const POSTS = [
  {
    slug: 'ace-system-lead-gen-funnel',
    title: "Why Your Lead Gen Funnel Isn't Converting — The A.C.E. System",
    excerpt: 'Most funnels leak leads because they ignore three critical elements. The A.C.E. system fixes that with Attention, Conviction, and Engagement.',
    category: 'Lead Gen',
    readTime: '6 min',
    date: 'March 2026',
  },
  {
    slug: 'landing-page-audit-patterns',
    title: 'Pattern from 50+ Audits: Fix Headlines, Forms & Trust',
    excerpt: 'After auditing 50+ landing pages, the same three issues appear every time. Here is how to fix them systematically.',
    category: 'CRO',
    readTime: '5 min',
    date: 'February 2026',
  },
  {
    slug: 'load-time-leads-case-study',
    title: 'How Cutting Load Time by 2s Delivered +36% Leads',
    excerpt: 'A real estate client lost leads because their page took 5 seconds to load. Here is exactly what we fixed and the results we saw.',
    category: 'CRO',
    readTime: '4 min',
    date: 'January 2026',
  },
  {
    slug: 'heatmaps-data-driven-cro',
    title: 'Heatmaps vs Assumptions: Data-Driven CRO That Works',
    excerpt: 'Stop guessing where users drop off. We walk through how to use Hotjar and GA4 together to make decisions that actually move the needle.',
    category: 'SEO',
    readTime: '7 min',
    date: 'December 2025',
  },
  {
    slug: 'ad-to-landing-page-match',
    title: 'The Ad-to-Landing Page Match That Stops the Leak',
    excerpt: 'Message mismatch between your Google Ad and landing page is the number one conversion killer. Here is how to fix it.',
    category: 'Google Ads',
    readTime: '5 min',
    date: 'November 2025',
  },
];

const CATEGORIES = ['All', 'Google Ads', 'SEO', 'Lead Gen', 'CRO', 'Strategy'];

const categoryColors: Record<string, string> = {
  'Google Ads': 'bg-blue-50 text-blue-700',
  SEO: 'bg-green-50 text-green-700',
  'Lead Gen': 'bg-purple-50 text-purple-700',
  CRO: 'bg-orange-50 text-orange-700',
  Strategy: 'bg-teal-50 text-teal-700',
};

export default function BlogsPage() {
  const [featured, ...rest] = POSTS;

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-section-light pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-brand-dark-teal mb-4">Insights & Resources</h1>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">Practical growth strategies from 15+ years in the trenches of digital marketing.</p>
          </div>
          {/* Search bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="search" placeholder="Search articles..." className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-brand-ocean" />
          </div>
        </div>
      </section>

      {/* Category Pills */}
      <div className="bg-white border-b border-gray-100 sticky top-16 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex gap-2 overflow-x-auto">
          {CATEGORIES.map((cat) => (
            <button key={cat} className="shrink-0 px-4 py-1.5 rounded-full text-sm font-medium border border-gray-200 hover:border-brand-mint hover:text-brand-mint transition-colors cursor-pointer">
              {cat}
            </button>
          ))}
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 space-y-10">
          {/* Featured post */}
          <Link href={`/blogs/${featured.slug}`} className="group block bg-gradient-card rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="h-64 md:h-auto bg-gradient-mint-ocean relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white/20 font-display font-bold text-5xl">Featured</span>
                </div>
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full ${categoryColors[featured.category] || 'bg-gray-100 text-gray-600'}`}>
                    <Tag className="w-3 h-3" /> {featured.category}
                  </span>
                  <span className="flex items-center gap-1 text-gray-400 text-xs">
                    <Clock className="w-3 h-3" /> {featured.readTime}
                  </span>
                </div>
                <h2 className="font-display text-2xl font-bold text-brand-dark-teal mb-3 group-hover:text-brand-ocean transition-colors">{featured.title}</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{featured.excerpt}</p>
                <span className="inline-flex items-center gap-2 text-brand-mint font-semibold text-sm">
                  Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </Link>

          {/* Post grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post) => (
              <Link key={post.slug} href={`/blogs/${post.slug}`} className="group block bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="h-48 bg-gradient-hero" />
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColors[post.category] || 'bg-gray-100 text-gray-600'}`}>
                      <Tag className="w-3 h-3" /> {post.category}
                    </span>
                    <span className="flex items-center gap-1 text-gray-400 text-xs">
                      <Clock className="w-3 h-3" /> {post.readTime}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-brand-dark-teal mb-2 text-sm group-hover:text-brand-ocean transition-colors leading-snug">{post.title}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed line-clamp-2 mb-3">{post.excerpt}</p>
                  <span className="inline-flex items-center gap-1 text-brand-mint font-semibold text-xs">
                    Read More <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
