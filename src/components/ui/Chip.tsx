import React from 'react';
import { Pressable, Text } from 'react-native';
import { cn } from '../../lib/utils';

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  count?: number;
}

export function Chip({ label, selected = false, onPress, count }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      className={cn(
        'flex-row items-center rounded-full px-4 py-2 border',
        selected ? 'bg-primary-600 border-primary-600' : 'bg-white border-slate-200 active:bg-slate-50',
      )}>
      <Text className={cn('text-sm font-semibold', selected ? 'text-white' : 'text-slate-600')}>{label}</Text>
      {count !== undefined ? (
        <Text className={cn('text-xs ml-1.5', selected ? 'text-white/80' : 'text-slate-400')}>{count}</Text>
      ) : null}
    </Pressable>
  );
}
