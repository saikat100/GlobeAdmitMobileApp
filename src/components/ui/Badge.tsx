import React from 'react';
import { Text, View } from 'react-native';
import { cn } from '../../lib/utils';

export type BadgeVariant = 'default' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'indigo';

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-slate-100 text-slate-700',
  secondary: 'bg-slate-100 text-slate-600',
  success: 'bg-emerald-50 text-emerald-700',
  warning: 'bg-amber-50 text-amber-700',
  danger: 'bg-red-50 text-red-700',
  info: 'bg-sky-50 text-sky-700',
  indigo: 'bg-primary-50 text-primary-700',
};

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

export function Badge({ variant = 'default', children, className }: BadgeProps) {
  const [bgClass, textClass] = variantStyles[variant].split(' ');
  return (
    <View className={cn('self-start rounded-full px-2.5 py-1', bgClass, className)}>
      <Text className={cn('text-xs font-semibold', textClass)}>{children}</Text>
    </View>
  );
}
