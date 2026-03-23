import React from 'react';
import { cn } from '../lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'outline';
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold",
        variant === 'default' && "bg-neutral-100 text-neutral-700",
        variant === 'success' && "bg-primary-50 text-primary-700 border border-primary-200",
        variant === 'warning' && "bg-accent-orange-50 text-accent-orange-600 border border-accent-orange-400",
        variant === 'error' && "bg-error-50 text-error-main border border-error-100",
        variant === 'outline' && "text-neutral-600 border border-neutral-300",
        className
      )}
      {...props}
    />
  );
}
