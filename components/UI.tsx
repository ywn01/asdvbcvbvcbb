import React, { useState, useEffect } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

// --- Typography ---

export const TypingText: React.FC<{ text: string; delay?: number; className?: string }> = ({ text, delay = 0, className = "" }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let currentText = '';
    let currentIndex = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        if (currentIndex < text.length) {
          currentText += text[currentIndex];
          setDisplayedText(currentText);
          currentIndex++;
        } else {
          clearInterval(interval);
        }
      }, 30); // Faster typing speed for a technical feel
      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, delay]);

  return (
    <span className={`font-mono ${className}`}>
      {displayedText}
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        className="inline-block w-2 h-4 bg-white/50 ml-1 align-middle"
      />
    </span>
  );
};

// --- Buttons ---

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  icon?: LucideIcon;
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  icon: Icon,
  isLoading,
  ...props 
}) => {
  const baseStyle = "relative font-mono text-xs uppercase tracking-cinematic py-4 px-8 transition-all duration-500 flex items-center justify-center gap-3 group border border-transparent";
  
  const variants = {
    primary: "bg-white text-black hover:bg-neutral-200",
    secondary: "bg-neutral-900 text-white border-neutral-800 hover:border-neutral-600",
    outline: "border-neutral-800 text-neutral-400 hover:text-white hover:border-white",
    ghost: "text-neutral-500 hover:text-white",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className={`${baseStyle} ${variants[variant]} ${className} disabled:opacity-50`}
      disabled={isLoading || props.disabled}
      {...props as HTMLMotionProps<"button">}
    >
      {isLoading ? (
        <span className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        <>
          {Icon && <Icon size={14} className="opacity-70 group-hover:opacity-100 transition-opacity" />}
          {children}
        </>
      )}
    </motion.button>
  );
};

// --- Cards ---

export const Card: React.FC<{ children: React.ReactNode; className?: string; hoverEffect?: boolean }> = ({ children, className = '', hoverEffect = true }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      whileHover={hoverEffect ? { y: -2 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`bg-surface/50 backdrop-blur-sm border border-white/5 p-8 ${className}`}
    >
      {children}
    </motion.div>
  );
};

// --- Inputs ---

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label?: string, icon?: LucideIcon }> = ({ label, icon: Icon, className, ...props }) => {
  return (
    <div className="w-full">
      {label && <label className="block text-[10px] font-mono text-neutral-500 mb-2 uppercase tracking-widest">{label}</label>}
      <div className="relative group">
        {Icon && <Icon className="absolute left-0 top-1/2 -translate-y-1/2 text-neutral-600 group-focus-within:text-white transition-colors" size={16} />}
        <input
          {...props}
          className={`w-full bg-transparent border-b border-neutral-800 text-white py-3 ${Icon ? 'pl-8' : 'pl-0'} focus:outline-none focus:border-white transition-all font-mono text-sm placeholder:text-neutral-700 rounded-none ${className}`}
        />
      </div>
    </div>
  );
};

export const Badge: React.FC<{ children: React.ReactNode; color?: 'green' | 'red' | 'gray' }> = ({ children, color = 'gray' }) => {
  const colors = {
    green: 'text-green-500 border-green-900/30 bg-green-900/10',
    red: 'text-red-500 border-red-900/30 bg-red-900/10',
    gray: 'text-neutral-400 border-neutral-800 bg-neutral-900/50',
  };
  
  return (
    <span className={`px-3 py-1 text-[10px] font-mono border ${colors[color]} uppercase tracking-widest`}>
      {children}
    </span>
  );
};
