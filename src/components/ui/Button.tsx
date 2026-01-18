'use client';

import { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

export default function Button({ children, variant = 'primary', className = '', ...props }: ButtonProps) {
  const baseStyles = "font-display font-semibold uppercase px-6 py-3 text-sm tracking-wider transition-all duration-300 relative group overflow-hidden";

  const variants = {
    primary: "bg-primary text-white hover:opacity-90 active:scale-95",
    secondary: "bg-surface text-foreground hover:bg-black/5 border border-black/10",
    outline: "bg-transparent border border-black/20 text-foreground hover:bg-black hover:text-white",
  };

  // Simplified clip-path or removed for cleaner grid look. 
  // If the user wants grid, the clipped corners might still be cool, but square is safer for 'grid'.
  // Let's keep the clip path for 'Primary' as a brand element but make it optional?
  // Actually, ChainGPT uses sharp rectangular buttons usually.
  const clipPathStyle = {}; // Removing clip path for cleaner grid look as per reference image which had rectangular buttons

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      style={clipPathStyle}
      {...props}
    >
      {children}
    </button>
  );
}

