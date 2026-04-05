'use client';
import { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, CalendarCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CONTACT } from '@/lib/constants';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email required'),
  phone: z.string().min(10, 'Valid phone required'),
  company: z.string().optional(),
  service: z.string().min(1, 'Please select a service'),
  budget: z.string().min(1, 'Please select a budget'),
  message: z.string().min(10, 'Please provide some details'),
});

type FormValues = z.infer<typeof schema>;

const SERVICES = ['Google Ads Management', 'Lead Generation', 'SEO & Organic Growth', 'Social Media Marketing', 'Website Design', 'Marketing Automation', 'Consulting & Strategy', 'Training & Coaching'];
const BUDGETS = ['Under ₹25,000', '₹25,000 – ₹50,000', '₹50,000 – ₹1,00,000', '₹1,00,000+', 'Not sure yet'];

const inputCls = 'w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-ocean focus:ring-1 focus:ring-brand-ocean transition-colors bg-white';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    await fetch('/api/consultation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, source: 'contact-page', timestamp: new Date().toISOString() }),
    });
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-hero pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 text-center text-white">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Get In Touch</h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            Ready to start? Book your free strategy call or send a message. We respond within 24 hours.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gradient-section-light">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12">
          {/* Left: Contact info */}
          <div className="space-y-5">
            <h2 className="font-display text-2xl font-bold text-brand-dark-teal">Contact Information</h2>
            {[
              { icon: Mail, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
              { icon: Phone, label: 'Phone', value: CONTACT.phone, href: `tel:${CONTACT.phone}` },
              { icon: MapPin, label: 'Location', value: CONTACT.address, href: undefined },
              { icon: MessageSquare, label: 'WhatsApp', value: 'Chat on WhatsApp', href: CONTACT.whatsapp },
              { icon: CalendarCheck, label: 'Book a Call', value: 'Schedule via Calendar', href: CONTACT.calendar },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4 bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-gradient-mint-ocean flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                      className="text-brand-dark-teal font-medium hover:text-brand-ocean transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-brand-dark-teal font-medium">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div className="h-48 rounded-2xl overflow-hidden bg-gradient-card border border-gray-100 flex items-center justify-center shadow-sm">
              <div className="text-center text-gray-400 space-y-2">
                <MapPin className="w-8 h-8 mx-auto text-brand-mint" />
                <p className="text-sm">New Delhi, Delhi, India</p>
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
                  className="text-brand-ocean text-xs hover:underline">Open in Google Maps</a>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <CheckCircle2 className="w-14 h-14 text-brand-mint mx-auto" />
                <h3 className="font-display text-2xl font-bold text-brand-dark-teal">Message Received!</h3>
                <p className="text-gray-500">Thank you! We will contact you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <h2 className="font-display text-xl font-bold text-brand-dark-teal mb-5">Send a Message</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                    <input {...register('name')} placeholder="Your name" className={inputCls} />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                    <input {...register('email')} type="email" placeholder="you@company.com" className={inputCls} />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                    <input {...register('phone')} type="tel" placeholder="+91 XXXXX XXXXX" className={inputCls} />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                    <input {...register('company')} placeholder="Your company" className={inputCls} />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Service Interest *</label>
                    <select {...register('service')} className={inputCls}>
                      <option value="">Select a service</option>
                      {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Budget Range *</label>
                    <select {...register('budget')} className={inputCls}>
                      <option value="">Select budget</option>
                      {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                    {errors.budget && <p className="text-red-500 text-xs mt-1">{errors.budget.message}</p>}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                  <textarea {...register('message')} rows={4} placeholder="Tell us about your business and goals..." className={`${inputCls} resize-none`} />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-gold text-brand-dark-teal py-3.5 rounded-full font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'} <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
