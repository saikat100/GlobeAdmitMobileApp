import React from 'react';
import { Image, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { cn, getInitials } from '../../lib/utils';
import { gradients } from '../../lib/theme';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const sizeStyles: Record<AvatarSize, { box: string; text: string }> = {
  xs: { box: 'w-6 h-6 rounded-full', text: 'text-[10px]' },
  sm: { box: 'w-8 h-8 rounded-full', text: 'text-xs' },
  md: { box: 'w-11 h-11 rounded-2xl', text: 'text-sm' },
  lg: { box: 'w-14 h-14 rounded-2xl', text: 'text-lg' },
  xl: { box: 'w-24 h-24 rounded-3xl', text: 'text-3xl' },
};

interface AvatarProps {
  uri?: string | null;
  name?: string;
  size?: AvatarSize;
  className?: string;
  ringed?: boolean;
}

export function Avatar({ uri, name = '?', size = 'md', className, ringed = false }: AvatarProps) {
  const { box, text } = sizeStyles[size];

  if (uri) {
    return (
      <Image
        source={{ uri }}
        className={cn(box, 'overflow-hidden', ringed && 'border-2 border-white', className)}
      />
    );
  }

  return (
    <LinearGradient
      colors={gradients.primary}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className={cn(box, 'items-center justify-center', ringed && 'border-2 border-white', className)}>
      <Text className={cn(text, 'text-white font-bold')}>{getInitials(name) || '?'}</Text>
    </LinearGradient>
  );
}
