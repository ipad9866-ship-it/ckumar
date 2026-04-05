import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | ckumar.in',
  description: 'Privacy Policy for ckumar.in — how we collect, use, and protect your information.',
  alternates: { canonical: 'https://ckumar.in/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  const updated = 'April 1, 2026';

  return (
    <div className="bg-gradient-section-light min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-hero pt-32 pb-12">
        <div className="max-w-3xl mx-auto px-4 text-white">
          <h1 className="font-display text-4xl font-bold mb-2">Privacy Policy</h1>
          <p className="text-white/60 text-sm">Last updated: {updated}</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-16">
        {/* TOC */}
        <nav className="bg-white rounded-xl border border-gray-100 p-6 mb-10 shadow-sm">
          <h2 className="font-display font-bold text-brand-dark-teal mb-3">Table of Contents</h2>
          <ol className="space-y-1.5 text-sm text-brand-ocean">
            {['Information We Collect', 'How We Use Your Information', 'Data Sharing & Third Parties', 'Cookies & Tracking', 'Data Security', 'Your Rights', 'Contact for Privacy Queries'].map((s, i) => (
              <li key={s}><a href={`#section-${i + 1}`} className="hover:underline">{i + 1}. {s}</a></li>
            ))}
          </ol>
        </nav>

        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm space-y-10 text-gray-600 text-sm leading-relaxed">
          <Section id="section-1" title="1. Information We Collect">
            <p>We collect information you provide directly, including your name, email address, phone number, company name, and any messages you send through our forms. We also collect usage data such as pages visited, time spent, and device/browser information through analytics tools.</p>
          </Section>

          <Section id="section-2" title="2. How We Use Your Information">
            <p>We use your information to: respond to your enquiries and book consultations; provide and improve our services; send relevant marketing communications (with your consent); analyse website usage to improve performance; comply with legal obligations.</p>
          </Section>

          <Section id="section-3" title="3. Data Sharing & Third Parties">
            <p>We do not sell your personal data. We may share data with trusted service providers (e.g., email delivery, CRM, analytics) who are contractually obligated to keep it secure. We may disclose data when required by law.</p>
          </Section>

          <Section id="section-4" title="4. Cookies & Tracking">
            <p>We use cookies and similar technologies including Google Analytics, Google Tag Manager, and Meta Pixel to understand website usage and improve marketing performance. You may opt out via your browser settings or our cookie banner.</p>
          </Section>

          <Section id="section-5" title="5. Data Security">
            <p>We implement industry-standard security measures including SSL/HTTPS encryption, access controls, and regular security reviews to protect your data from unauthorised access, alteration, or disclosure.</p>
          </Section>

          <Section id="section-6" title="6. Your Rights (GDPR / DPDP Act)">
            <p>Under applicable privacy laws, you have the right to: access your personal data; correct inaccurate data; request deletion of your data; withdraw consent at any time; lodge a complaint with the relevant authority. To exercise these rights, contact us at info@ckumar.in.</p>
          </Section>

          <Section id="section-7" title="7. Contact for Privacy Queries">
            <p>For any privacy-related questions or requests, contact: <a href="mailto:info@ckumar.in" className="text-brand-ocean hover:underline">info@ckumar.in</a> — Global Info Edge, New Delhi, India.</p>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <div id={id}>
      <h2 className="font-display text-xl font-bold text-brand-dark-teal mb-3">{title}</h2>
      {children}
    </div>
  );
}
