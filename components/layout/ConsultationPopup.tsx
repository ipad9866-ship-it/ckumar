'use client';
import { useState, useEffect } from 'react';
import { X, CheckCircle2, ArrowRight, ArrowLeft, User, Mail, Phone, Building2, Target, IndianRupee, CalendarCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const step1Schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email required'),
  phone: z.string().min(10, 'Valid phone required'),
});

const step2Schema = z.object({
  company: z.string().optional(),
  service: z.string().min(1, 'Please select a service'),
});

const step3Schema = z.object({
  budget: z.string().min(1, 'Please select a budget'),
  notes: z.string().optional(),
});

const SERVICES = [
  'Google Ads Management',
  'Lead Generation',
  'SEO & Organic Growth',
  'Social Media Marketing',
  'Website Design',
  'Marketing Automation',
  'Consulting & Strategy',
  'Training & Coaching',
];

const BUDGETS = [
  'Under ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000+',
  'Not sure yet',
];

type FormData = {
  name: string;
  email: string;
  phone: string;
  company?: string;
  service: string;
  budget: string;
  notes?: string;
};

export default function ConsultationPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  const [formData, setFormData] = useState<Partial<FormData>>({});

  const form1 = useForm({ resolver: zodResolver(step1Schema) });
  const form2 = useForm({ resolver: zodResolver(step2Schema) });
  const form3 = useForm({ resolver: zodResolver(step3Schema) });

  // Trigger 1: button event
  useEffect(() => {
    const handler = () => { setIsOpen(true); setStep(1); };
    document.addEventListener('openConsultation', handler);
    return () => document.removeEventListener('openConsultation', handler);
  }, []);

  // Trigger 2: exit intent
  useEffect(() => {
    const handleExit = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setIsOpen(true);
        setHasShown(true);
        localStorage.setItem('popupShown', Date.now().toString());
      }
    };
    document.addEventListener('mouseleave', handleExit);
    return () => document.removeEventListener('mouseleave', handleExit);
  }, [hasShown]);

  // Trigger 3: 45 second timer
  useEffect(() => {
    const lastShown = localStorage.getItem('popupShown');
    const cooldown = 24 * 60 * 60 * 1000;
    if (lastShown && Date.now() - parseInt(lastShown) < cooldown) return;
    const timer = setTimeout(() => {
      if (!hasShown) {
        setIsOpen(true);
        setHasShown(true);
        localStorage.setItem('popupShown', Date.now().toString());
      }
    }, 45000);
    return () => clearTimeout(timer);
  }, [hasShown]);

  const handleStep1 = form1.handleSubmit((data) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setStep(2);
  });

  const handleStep2 = form2.handleSubmit((data) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setStep(3);
  });

  const handleStep3 = form3.handleSubmit(async (data) => {
    const final = { ...formData, ...data };
    try {
      await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...final, source: 'website-popup', timestamp: new Date().toISOString() }),
      });
    } catch {
      // silently fail – still show success
    }
    setSubmitted(true);
    localStorage.setItem('popupShown', Date.now().toString());
  });

  const close = () => {
    setIsOpen(false);
    setTimeout(() => { setStep(1); setSubmitted(false); }, 300);
  };

  const progress = ((step - 1) / 3) * 100;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={close} />

          {/* Modal */}
          <motion.div
            className="relative bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            {/* Header */}
            {!submitted && (
              <div className="bg-gradient-hero px-6 py-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <CalendarCheck className="w-5 h-5 text-brand-gold" />
                      <span className="text-white font-display font-bold">Book Your FREE Strategy Call</span>
                    </div>
                    <p className="text-white/60 text-xs">Step {step} of 3</p>
                  </div>
                  <button onClick={close} className="text-white/60 hover:text-white transition-colors cursor-pointer">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                {/* Progress bar */}
                <div className="mt-3 h-1.5 bg-white/20 rounded-full">
                  <motion.div
                    className="h-full bg-brand-mint rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress + 33}%` }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </div>
            )}

            {/* Close on success */}
            {submitted && (
              <button onClick={close} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 cursor-pointer z-10">
                <X className="w-5 h-5" />
              </button>
            )}

            {/* Content */}
            <div className="p-6">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    className="text-center py-8 space-y-4"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <div className="flex justify-center">
                      <CheckCircle2 className="w-16 h-16 text-brand-mint" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-brand-dark-teal">Thank You!</h3>
                    <p className="text-gray-500">Your call request has been received. We will reach out within 24 hours.</p>
                    <a
                      href="https://cal.com/ckumar"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-gradient-gold text-brand-dark-teal px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
                    >
                      Go to Calendar <ArrowRight className="w-4 h-4" />
                    </a>
                  </motion.div>
                ) : step === 1 ? (
                  <motion.form key="step1" onSubmit={handleStep1} className="space-y-4"
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <Field icon={<User className="w-4 h-4" />} label="Full Name *" error={form1.formState.errors.name?.message}>
                      <input {...form1.register('name')} placeholder="Your full name" className={inputCls} />
                    </Field>
                    <Field icon={<Mail className="w-4 h-4" />} label="Email Address *" error={form1.formState.errors.email?.message}>
                      <input {...form1.register('email')} type="email" placeholder="you@company.com" className={inputCls} />
                    </Field>
                    <Field icon={<Phone className="w-4 h-4" />} label="Phone Number *" error={form1.formState.errors.phone?.message}>
                      <input {...form1.register('phone')} type="tel" placeholder="+91 XXXXX XXXXX" className={inputCls} />
                    </Field>
                    <button type="submit" className="w-full bg-gradient-gold text-brand-dark-teal py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all cursor-pointer">
                      Next Step <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.form>
                ) : step === 2 ? (
                  <motion.form key="step2" onSubmit={handleStep2} className="space-y-4"
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <Field icon={<Building2 className="w-4 h-4" />} label="Company Name" error={undefined}>
                      <input {...form2.register('company')} placeholder="Your company (optional)" className={inputCls} />
                    </Field>
                    <Field icon={<Target className="w-4 h-4" />} label="What do you need help with? *" error={form2.formState.errors.service?.message}>
                      <select {...form2.register('service')} className={inputCls}>
                        <option value="">Select a service</option>
                        {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </Field>
                    <div className="flex gap-3">
                      <button type="button" onClick={() => setStep(1)} className="flex-1 border border-gray-200 text-gray-600 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-gray-50 transition-all cursor-pointer">
                        <ArrowLeft className="w-4 h-4" /> Back
                      </button>
                      <button type="submit" className="flex-1 bg-gradient-gold text-brand-dark-teal py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all cursor-pointer">
                        Next Step <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.form key="step3" onSubmit={handleStep3} className="space-y-4"
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <Field icon={<IndianRupee className="w-4 h-4" />} label="Monthly Budget Range *" error={form3.formState.errors.budget?.message}>
                      <select {...form3.register('budget')} className={inputCls}>
                        <option value="">Select your budget</option>
                        {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </Field>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
                      <textarea {...form3.register('notes')} rows={3} placeholder="Anything else we should know?" className={`${inputCls} resize-none`} />
                    </div>
                    <div className="flex gap-3">
                      <button type="button" onClick={() => setStep(2)} className="flex-1 border border-gray-200 text-gray-600 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-gray-50 transition-all cursor-pointer">
                        <ArrowLeft className="w-4 h-4" /> Back
                      </button>
                      <button type="submit" className="flex-1 bg-gradient-gold text-brand-dark-teal py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all cursor-pointer">
                        Submit & Book Call <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const inputCls = 'w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-ocean focus:ring-1 focus:ring-brand-ocean transition-colors';

function Field({ icon, label, error, children }: { icon: React.ReactNode; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1">
        <span className="text-brand-ocean">{icon}</span> {label}
      </label>
      {children}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}
