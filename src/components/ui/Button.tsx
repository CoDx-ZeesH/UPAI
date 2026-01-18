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
    primary: "bg-primary text-white hover:opacity-90 active:scale-95 clip-path-cyber",
    secondary: "bg-surface text-white hover:bg-white/10 border border-white/10",
    outline: "bg-transparent border border-white/20 text-white hover:bg-white hover:text-black",
  };

  // Custom clip-path class logic or inline style
  const clipPathStyle = variant === 'primary' ? { clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' } : {};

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

