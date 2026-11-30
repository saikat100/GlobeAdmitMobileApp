import React, { forwardRef, useState } from 'react';
import { Text, TextInput, TextInputProps, View } from 'react-native';
import { cn } from '../../lib/utils';
import { colors } from '../../lib/theme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerClassName?: string;
}

export const Input = forwardRef<React.ComponentRef<typeof TextInput>, InputProps>(
  ({ label, error, leftIcon, rightIcon, containerClassName, className, style, onFocus, onBlur, ...rest }, ref) => {
    const [focused, setFocused] = useState(false);
    return (
      <View className={cn('gap-1.5', containerClassName)}>
        {label ? <Text className="text-sm font-medium text-slate-700">{label}</Text> : null}
        <View
          className={cn(
            'flex-row items-center rounded-xl border bg-white px-3.5 h-12',
            error ? 'border-red-400' : focused ? 'border-primary-500' : 'border-slate-200',
          )}>
          {leftIcon}
          <TextInput
            ref={ref}
            className={cn('flex-1 text-[15px] text-slate-900', leftIcon && 'ml-2', rightIcon && 'mr-2', className)}
            placeholderTextColor={colors.slate[400]}
            style={style}
            onFocus={e => {
              setFocused(true);
              onFocus?.(e);
            }}
            onBlur={e => {
              setFocused(false);
              onBlur?.(e);
            }}
            {...rest}
          />
          {rightIcon}
        </View>
        {error ? <Text className="text-xs text-red-600 mt-0.5">{error}</Text> : null}
      </View>
    );
  },
);
Input.displayName = 'Input';
