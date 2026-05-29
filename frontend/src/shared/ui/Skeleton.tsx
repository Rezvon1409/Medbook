'use client';

import React from 'react';
import { cn } from '../lib/cn';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'rect' | 'circle';
}

export const Skeleton: React.FC<SkeletonProps> = ({ className, variant = 'rect', ...props }) => {
  return (
    <div
      className={cn(
        'animate-pulse bg-slate-200 dark:bg-slate-800',
        {
          'rounded-md h-4 w-full': variant === 'text',
          'rounded-card h-32 w-full': variant === 'rect',
          'rounded-full h-12 w-12': variant === 'circle',
        },
        className
      )}
      {...props}
    />
  );
};
