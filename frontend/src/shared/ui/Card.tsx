'use client';

import React from 'react';
import { cn } from '../lib/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({ className, hoverable = false, children, ...props }) => {
  return (
    <div
      className={cn(
        'bg-white dark:bg-dark-card border border-slate-100 dark:border-dark-border rounded-card p-5 shadow-sm shadow-slate-100/50 dark:shadow-none transition-all duration-300',
        {
          'hover:shadow-md hover:shadow-slate-200/50 dark:hover:border-slate-700 hover:-translate-y-0.5 cursor-pointer': hoverable,
        },
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
