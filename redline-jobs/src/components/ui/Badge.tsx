import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'red' | 'dark' | 'success' | 'warning' | 'gray' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'dark',
  size = 'sm',
  className = '',
  dot = false,
}) => {
  const sizeStyles = {
    sm: 'text-[11px] px-2.5 py-0.5 font-medium tracking-wide',
    md: 'text-xs px-3 py-1 font-semibold',
  };

  const variantStyles = {
    red: 'bg-[#780A10]/30 text-[#F5F5F5] border border-[#B5121B]/40 shadow-[0_0_8px_rgba(181,18,27,0.15)]',
    dark: 'bg-[#181818] text-[#929292] border border-[#292929]',
    success: 'bg-[#35C759]/15 text-[#35C759] border border-[#35C759]/30',
    warning: 'bg-[#FFB020]/15 text-[#FFB020] border border-[#FFB020]/30',
    gray: 'bg-[#222222] text-[#F5F5F5] border border-[#292929]',
    outline: 'bg-transparent text-[#929292] border border-[#292929]',
  };

  const dotColor = {
    red: 'bg-[#B5121B] shadow-[0_0_6px_#B5121B]',
    dark: 'bg-[#929292]',
    success: 'bg-[#35C759] shadow-[0_0_6px_#35C759]',
    warning: 'bg-[#FFB020] shadow-[0_0_6px_#FFB020]',
    gray: 'bg-[#929292]',
    outline: 'bg-[#929292]',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColor[variant]}`} />}
      {children}
    </span>
  );
};
