import React from 'react';
import { motion } from 'motion/react';
import { STORE_DATA } from '../data';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
}

export function Button({ children, variant = 'primary', className = '', href, ...props }: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center px-6 py-4 rounded-none font-medium transition-all duration-300 text-sm tracking-wide";
  
  const variants = {
    primary: "bg-brand-dark text-white hover:bg-black w-full active:scale-[0.98]",
    secondary: "bg-brand-gold text-white hover:bg-[#b0967d] w-full active:scale-[0.98]",
    outline: "border border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white w-full active:scale-[0.98]",
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedClassName} target={props.target} rel={props.rel}>
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClassName} {...props}>
      {children}
    </button>
  );
}
