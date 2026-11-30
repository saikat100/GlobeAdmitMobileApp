import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { cn } from '../../lib/utils';
import { colors } from '../../lib/theme';

interface HeaderProps {
  title?: string;
  onBack?: () => void;
  right?: React.ReactNode;
  /** 'solid' for normal pages, 'overlay' for screens with a hero image behind the header. */
  variant?: 'solid' | 'overlay';
}

export function Header({ title, onBack, right, variant = 'solid' }: HeaderProps) {
  const insets = useSafeAreaInsets();
  const overlay = variant === 'overlay';

  return (
    <View
      className={cn(
        'flex-row items-center px-5 pb-3',
        overlay ? 'absolute top-0 left-0 right-0 z-10' : 'bg-white border-b border-slate-100',
      )}
      style={{ paddingTop: insets.top + 8 }}>
      {onBack ? (
        <Pressable
          onPress={onBack}
          hitSlop={8}
          className={cn(
            'w-9 h-9 rounded-full items-center justify-center',
            overlay ? 'bg-black/30' : 'bg-slate-100',
          )}>
          <ChevronLeft size={20} color={overlay ? colors.white : colors.slate[700]} />
        </Pressable>
      ) : (
        <View className="w-9" />
      )}
      {title ? (
        <Text
          numberOfLines={1}
          className={cn('flex-1 text-center text-[15px] font-bold mx-2', overlay ? 'text-white' : 'text-slate-900')}>
          {title}
        </Text>
      ) : (
        <View className="flex-1" />
      )}
      <View className="w-9 items-end">{right}</View>
    </View>
  );
}
