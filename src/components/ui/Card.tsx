import React from 'react';
import { Text, View, ViewProps } from 'react-native';
import { cn } from '../../lib/utils';

export function Card({ className, style, ...rest }: ViewProps & { className?: string }) {
  return (
    <View
      className={cn('rounded-2xl bg-white border border-slate-100', className)}
      style={[
        {
          shadowColor: '#000',
          shadowOpacity: 0.06,
          shadowRadius: 6,
          shadowOffset: { width: 0, height: 2 },
          elevation: 2,
        },
        style,
      ]}
      {...rest}
    />
  );
}

export function CardHeader({ className, ...rest }: ViewProps & { className?: string }) {
  return <View className={cn('p-4 pb-0', className)} {...rest} />;
}

export function CardContent({ className, ...rest }: ViewProps & { className?: string }) {
  return <View className={cn('p-4', className)} {...rest} />;
}

export function CardFooter({ className, ...rest }: ViewProps & { className?: string }) {
  return <View className={cn('p-4 pt-0 flex-row items-center', className)} {...rest} />;
}

export function CardTitle({ className, children }: { className?: string; children: React.ReactNode }) {
  return <Text className={cn('text-base font-bold text-slate-900', className)}>{children}</Text>;
}

export function CardDescription({ className, children }: { className?: string; children: React.ReactNode }) {
  return <Text className={cn('text-sm text-slate-500 mt-0.5', className)}>{children}</Text>;
}
