import React from 'react';
import { Text, View } from 'react-native';
import { Button } from './Button';
import { cn } from '../../lib/utils';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({ icon, title, subtitle, actionLabel, onAction, className }: EmptyStateProps) {
  return (
    <View className={cn('items-center justify-center py-20 px-8', className)}>
      {icon ? (
        <View className="w-20 h-20 rounded-2xl bg-slate-100 items-center justify-center mb-5">{icon}</View>
      ) : null}
      <Text className="text-base font-bold text-slate-800 mb-1.5 text-center">{title}</Text>
      {subtitle ? (
        <Text className="text-sm text-slate-500 text-center leading-relaxed mb-5">{subtitle}</Text>
      ) : null}
      {actionLabel && onAction ? (
        <Button variant="outline" onPress={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </View>
  );
}
