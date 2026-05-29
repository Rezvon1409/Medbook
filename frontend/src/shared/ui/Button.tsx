'use client';

import React from 'react';
import { cn } from '../lib/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer active:scale-[0.98]',
          // Variants
          {
            'bg-medical-500 text-white hover:bg-medical-600 focus:ring-medical-500 shadow-md shadow-medical-500/10':
              variant === 'primary',
            'bg-medical-600 text-white hover:bg-medical-700 focus:ring-medical-600 shadow-md shadow-medical-600/10':
              variant === 'secondary',
            'border-2 border-slate-200 text-slate-700 dark:border-dark-border dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-dark-card focus:ring-slate-500':
              variant === 'outline',
            'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-dark-card focus:ring-slate-400':
              variant === 'ghost',
            'bg-red-500 text-white hover:bg-red-600 focus:ring-red-500 shadow-md shadow-red-500/10':
              variant === 'danger',
          },
          // Sizes
          {
            'px-3 py-1.5 text-xs rounded-lg': size === 'sm',
            'px-5 py-2.5 text-sm rounded-input': size === 'md',
            'px-7 py-3.5 text-base rounded-xl': size === 'lg',
          },
          className
        )}
        {...props}
      >
        {isLoading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
