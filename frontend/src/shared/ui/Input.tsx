'use client';

import React from 'react';
import { cn } from '../lib/cn';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', label, error, ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
            {label}
          </label>
        )}
        <input
          ref={ref}
          type={type}
          className={cn(
            'w-full px-3.5 py-2.5 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border text-slate-900 dark:text-slate-100 rounded-input placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-medical-500 focus:border-transparent transition-all duration-200 text-sm',
            {
              'border-red-400 focus:ring-red-400 dark:border-red-500': !!error,
            },
            className
          )}
          {...props}
        />
        {error && (
          <p className="text-xs text-red-500 font-medium mt-0.5">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
