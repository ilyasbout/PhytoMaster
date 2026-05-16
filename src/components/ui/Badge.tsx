import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'forest' | 'amber' | 'red' | 'grey' | 'blue' | 'purple' | 'orange';
}

const variantStyles: Record<string, string> = {
  default: 'bg-graphite-100 text-graphite-700 border-graphite-200',
  forest: 'bg-forest-100 text-forest-800 border-forest-200',
  amber: 'bg-amber-100 text-amber-800 border-amber-200',
  red: 'bg-red-100 text-red-800 border-red-200',
  grey: 'bg-graphite-100 text-graphite-500 border-graphite-200',
  blue: 'bg-blue-100 text-blue-800 border-blue-200',
  purple: 'bg-purple-100 text-purple-800 border-purple-200',
  orange: 'bg-orange-100 text-orange-800 border-orange-200',
};

export function Badge({ children, className, variant = 'default' }: BadgeProps) {
  return (
    <span className={cn('badge', variantStyles[variant], className)}>
      {children}
    </span>
  );
}

export function MoABadge({ system, group }: { system: string; group: string }) {
  const colors: Record<string, string> = {
    IRAC: 'bg-blue-600 text-white border-blue-600',
    FRAC: 'bg-purple-600 text-white border-purple-600',
    HRAC: 'bg-orange-600 text-white border-orange-600',
    'N/A': 'bg-graphite-400 text-white border-graphite-400',
  };
  return (
    <span className={cn('badge font-bold', colors[system] ?? colors['N/A'])}>
      {system} {group}
    </span>
  );
}

export function StatusDot({ status }: { status: 'green' | 'orange' | 'red' | 'grey' }) {
  const colors = {
    green: 'bg-forest-500',
    orange: 'bg-amber-500',
    red: 'bg-red-500',
    grey: 'bg-graphite-400',
  };
  return <span className={cn('inline-block w-2 h-2 rounded-full', colors[status])} />;
}
