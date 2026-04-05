import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions | ckumar.in',
  description: 'Terms and Conditions for services provided by Chandan Kumar / Global Info Edge.',
  alternates: { canonical: 'https://ckumar.in/terms-and-conditions' },
};

export default function TermsPage() {
  const updated = 'April 1, 2026';

  return (
    <div className="bg-gradient-section-light min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-hero pt-32 pb-12">
        <div className="max-w-3xl mx-auto px-4 text-white">
          <h1 className="font-display text-4xl font-bold mb-2">Terms & Conditions</h1>
          <p className="text-white/60 text-sm">Last updated: {updated}</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-16">
        {/* TOC */}
        <nav className="bg-white rounded-xl border border-gray-100 p-6 mb-10 shadow-sm">
          <h2 className="font-display font-bold text-brand-dark-teal mb-3">Table of Contents</h2>
          <ol className="space-y-1.5 text-sm text-brand-ocean">
            {['Acceptance of Terms', 'Services Described', 'User Obligations', 'Intellectual Property', 'Payment Terms', 'Limitation of Liability', 'Governing Law', 'Changes to Terms', 'Contact Information'].map((s, i) => (
              <li key={s}><a href={`#t-section-${i + 1}`} className="hover:underline">{i + 1}. {s}</a></li>
            ))}
          </ol>
        </nav>

        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm space-y-10 text-gray-600 text-sm leading-relaxed">
          <TSection id="t-section-1" title="1. Acceptance of Terms">
            <p>By accessing ckumar.in or engaging our services, you agree to be bound by these Terms & Conditions and our Privacy Policy. If you do not agree, please discontinue use of this website.</p>
          </TSection>

          <TSection id="t-section-2" title="2. Services Described">
            <p>Global Info Edge / Chandan Kumar provides digital marketing consulting, management, training, and related services as described on this website. Service scope, deliverables, and timelines are agreed upon in individual client agreements or statements of work.</p>
          </TSection>

          <TSection id="t-section-3" title="3. User Obligations">
            <p>You agree to provide accurate information, use this website lawfully, not engage in any activity that disrupts or interferes with our services, and not reproduce or distribute content without written permission.</p>
          </TSection>

          <TSection id="t-section-4" title="4. Intellectual Property">
            <p>All content on this website — including text, graphics, logos, and code — is owned by or licensed to Global Info Edge. You may not copy, modify, or distribute any content without prior written consent.</p>
          </TSection>

          <TSection id="t-section-5" title="5. Payment Terms">
            <p>Payment terms are specified in individual service agreements. Generally, retainer services are billed monthly in advance. Project-based work requires a 50% advance. All fees are exclusive of applicable taxes (GST).</p>
          </TSection>

          <TSection id="t-section-6" title="6. Limitation of Liability">
            <p>To the maximum extent permitted by law, Global Info Edge shall not be liable for any indirect, incidental, or consequential damages arising from use of our services or website. Our liability is limited to the fees paid in the preceding 30 days.</p>
          </TSection>

          <TSection id="t-section-7" title="7. Governing Law (India)">
            <p>These Terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in New Delhi, India.</p>
          </TSection>

          <TSection id="t-section-8" title="8. Changes to Terms">
            <p>We reserve the right to update these Terms at any time. Continued use of our website after changes constitutes acceptance of the revised Terms. We will update the "Last updated" date accordingly.</p>
          </TSection>

          <TSection id="t-section-9" title="9. Contact Information">
            <p>For questions about these Terms, contact: <a href="mailto:info@ckumar.in" className="text-brand-ocean hover:underline">info@ckumar.in</a> — Global Info Edge, New Delhi, India.</p>
          </TSection>
        </div>
      </div>
    </div>
  );
}

function TSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <div id={id}>
      <h2 className="font-display text-xl font-bold text-brand-dark-teal mb-3">{title}</h2>
      {children}
    </div>
  );
}
