import { ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'accent' | 'warning' | 'error' | 'info';

interface BadgeProps {
  variant?: Variant;
  children?: ReactNode;
  count?: number;
  className?: string;
}

const variantClasses: Record<Variant, string> = {
  primary: 'bg-primary/10 text-primary',
  secondary: 'bg-secondary/20 text-dark',
  accent: 'bg-accent/10 text-accent',
  warning: 'bg-yellow-100 text-yellow-800',
  error: 'bg-red/10 text-red',
  info: 'bg-blue-100 text-blue-800',
};

export function Badge({ variant = 'primary', children, count, className = '' }: BadgeProps) {
  if (count !== undefined) {
    return (
      <span
        className={[
          'absolute -top-2 -right-2 bg-primary text-light text-xs font-bold',
          'w-5 h-5 rounded-full flex items-center justify-center',
          className,
        ].join(' ')}
      >
        {count > 9 ? '9+' : count}
      </span>
    );
  }

  return (
    <span
      className={[
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize',
        variantClasses[variant],
        className,
      ].join(' ')}
    >
      {children}
    </span>
  );
}
