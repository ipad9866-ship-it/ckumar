'use client';
import { ArrowRight } from 'lucide-react';
import { openConsultationPopup } from '@/lib/utils';

type Variant = 'primary' | 'gold' | 'outline' | 'ghost';

const variants: Record<Variant, string> = {
  primary: 'bg-gradient-cta text-white hover:shadow-lg hover:shadow-brand-mint/30',
  gold: 'bg-gradient-gold text-brand-dark-teal hover:shadow-lg hover:shadow-brand-gold/30',
  outline: 'border-2 border-brand-mint text-brand-mint hover:bg-brand-mint/10',
  ghost: 'text-white hover:bg-white/10',
};

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  arrow?: boolean;
  children: React.ReactNode;
  openPopup?: boolean;
}

export default function GradientButton({
  children,
  variant = 'primary',
  arrow = true,
  openPopup = false,
  onClick,
  className = '',
  ...props
}: GradientButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (openPopup) openConsultationPopup();
    onClick?.(e);
  };

  return (
    <button
      className={`px-8 py-3.5 rounded-full font-semibold flex items-center gap-2
        transition-all duration-300 hover:scale-105 cursor-pointer ${variants[variant]} ${className}`}
      onClick={handleClick}
      {...props}
    >
      {children}
      {arrow && <ArrowRight className="w-4 h-4" />}
    </button>
  );
}
