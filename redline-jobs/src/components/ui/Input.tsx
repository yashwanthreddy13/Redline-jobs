import React, { InputHTMLAttributes, forwardRef } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, leftIcon, rightIcon, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#929292] mb-1.5">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && (
            <div className="absolute left-3.5 text-[#929292] pointer-events-none flex items-center">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            className={`w-full bg-[#080808] border ${
              error ? 'border-[#B5121B] focus:border-[#B5121B]' : 'border-[#292929] focus:border-[#B5121B]'
            } text-[#F5F5F5] placeholder-[#929292]/50 text-sm rounded-lg px-4 py-2.5 transition-all duration-150 focus:outline-none focus:ring-1 focus:ring-[#B5121B] ${
              leftIcon ? 'pl-10' : ''
            } ${rightIcon ? 'pr-10' : ''} ${className}`}
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-3.5 text-[#929292] flex items-center">
              {rightIcon}
            </div>
          )}
        </div>
        {error && <p className="text-xs text-[#B5121B] mt-1 font-medium">{error}</p>}
        {helperText && !error && <p className="text-xs text-[#929292] mt-1">{helperText}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
