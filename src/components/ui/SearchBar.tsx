import React from 'react';
import { Pressable, TextInput, TextInputProps, View } from 'react-native';
import { Search, X } from 'lucide-react-native';
import { cn } from '../../lib/utils';
import { colors } from '../../lib/theme';

interface SearchBarProps extends Omit<TextInputProps, 'className'> {
  className?: string;
  onClear?: () => void;
}

export function SearchBar({ value, onClear, className, ...rest }: SearchBarProps) {
  return (
    <View className={cn('flex-row items-center bg-white border border-slate-200 rounded-2xl h-12 px-4', className)}>
      <Search size={17} color={colors.slate[400]} />
      <TextInput
        value={value}
        className="flex-1 ml-2.5 text-[15px] text-slate-900"
        placeholderTextColor={colors.slate[400]}
        returnKeyType="search"
        {...rest}
      />
      {value ? (
        <Pressable onPress={onClear} hitSlop={8}>
          <X size={16} color={colors.slate[400]} />
        </Pressable>
      ) : null}
    </View>
  );
}
