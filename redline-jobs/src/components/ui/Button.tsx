import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'ref' | 'children'> {
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'relative inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none select-none disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2.5 gap-2',
    lg: 'text-base px-6 py-3.5 gap-2.5 font-semibold',
  };

  const variantStyles = {
    primary:
      'bg-[#B5121B] hover:bg-[#780A10] text-[#F5F5F5] shadow-[0_0_18px_rgba(181,18,27,0.35)] hover:shadow-[0_0_26px_rgba(181,18,27,0.6)] border border-[#B5121B]/40 active:scale-[0.98]',
    secondary:
      'bg-[#181818] hover:bg-[#222222] text-[#F5F5F5] border border-[#292929] hover:border-[#929292]/40 active:scale-[0.98]',
    outline:
      'bg-transparent hover:bg-[#B5121B]/10 text-[#F5F5F5] border border-[#292929] hover:border-[#B5121B] hover:text-white',
    danger:
      'bg-[#780A10] hover:bg-[#B5121B] text-white border border-[#B5121B]/50 shadow-[0_0_14px_rgba(120,10,16,0.5)]',
    ghost:
      'bg-transparent hover:bg-[#181818] text-[#929292] hover:text-[#F5F5F5]',
  };

  return (
    <motion.button
      whileTap={{ scale: disabled || isLoading ? 1 : 0.98 }}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
          <span>{typeof children === 'string' ? 'Processing...' : children}</span>
        </div>
      ) : (
        <>
          {leftIcon && <span className="shrink-0">{leftIcon}</span>}
          {children}
          {rightIcon && <span className="shrink-0">{rightIcon}</span>}
        </>
      )}
    </motion.button>
  );
};
