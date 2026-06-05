'use client';

interface BadgeProps {
  variant: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'secondary';
  children: React.ReactNode;
  size?: 'sm' | 'md';
  className?: string;
}

export function Badge({ variant, children, size = 'md', className = '' }: BadgeProps) {
  const baseStyles = 'font-medium rounded-full inline-flex items-center justify-center';
  const sizeStyles = size === 'sm' ? 'px-2 py-1 text-xs' : 'px-3 py-1 text-sm';

  const variants = {
    default: 'bg-gray-100 text-gray-800',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    danger: 'bg-red-100 text-red-800',
    info: 'bg-blue-100 text-blue-800',
    secondary: 'bg-purple-100 text-purple-800',
  };

  return (
    <span className={`${baseStyles} ${sizeStyles} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
