'use client';
import { ArrowRight } from 'lucide-react';
import { openConsultationPopup } from '@/lib/utils';

interface OpenPopupButtonProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'gold' | 'cta' | 'teal';
}

export default function OpenPopupButton({ children, className = '', variant = 'gold' }: OpenPopupButtonProps) {
  const base = 'inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all hover:scale-105 cursor-pointer';
  const variants = {
    gold: 'bg-gradient-gold text-brand-dark-teal hover:shadow-brand-gold/30',
    cta: 'bg-gradient-cta text-white',
    teal: 'bg-gradient-mint-ocean text-white',
  };

  return (
    <button onClick={openConsultationPopup} className={`${base} ${variants[variant]} ${className}`}>
      {children}
      <ArrowRight className="w-4 h-4" />
    </button>
  );
}
