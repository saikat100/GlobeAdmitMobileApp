import React from 'react';
import { ActivityIndicator, Pressable, Text, View, PressableProps, StyleProp, ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { cn } from '../../lib/utils';
import { colors, gradients } from '../../lib/theme';

export type ButtonVariant =
  | 'default'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'ghostNeutral'
  | 'destructive'
  | 'success'
  | 'warning'
  | 'link';

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'icon' | 'iconSm' | 'iconLg';

interface ButtonProps extends Omit<PressableProps, 'style'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  textClassName?: string;
  style?: StyleProp<ViewStyle>;
  fullWidth?: boolean;
}

const sizeStyles: Record<ButtonSize, { container: string; text: string }> = {
  xs: { container: 'h-8 px-3', text: 'text-xs' },
  sm: { container: 'h-9 px-3.5', text: 'text-sm' },
  md: { container: 'h-11 px-5', text: 'text-[15px]' },
  lg: { container: 'h-12 px-6', text: 'text-base' },
  xl: { container: 'h-14 px-8', text: 'text-lg' },
  icon: { container: 'h-11 w-11', text: '' },
  iconSm: { container: 'h-9 w-9', text: '' },
  iconLg: { container: 'h-14 w-14', text: '' },
};

const gradientByVariant: Partial<Record<ButtonVariant, string[]>> = {
  default: gradients.primary,
  destructive: gradients.danger,
  success: gradients.success,
  warning: gradients.warning,
};

const solidStyles: Record<string, { container: string; text: string }> = {
  secondary: { container: 'bg-primary-50 active:bg-primary-100', text: 'text-primary-700 font-semibold' },
  outline: { container: 'bg-white border border-slate-300 active:bg-slate-50', text: 'text-slate-700 font-semibold' },
  ghost: { container: 'bg-transparent active:bg-primary-50', text: 'text-primary-600 font-semibold' },
  ghostNeutral: { container: 'bg-transparent active:bg-slate-100', text: 'text-slate-600 font-semibold' },
  link: { container: 'bg-transparent', text: 'text-primary-600 font-semibold underline' },
};

export function Button({
  variant = 'default',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  children,
  className,
  textClassName,
  disabled,
  style,
  fullWidth = false,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || isLoading;
  const { container: sizeContainer, text: sizeText } = sizeStyles[size];
  const isGradient = variant in gradientByVariant;

  const content = (
    <View className="flex-row items-center justify-center gap-2">
      {isLoading ? (
        <ActivityIndicator size="small" color={isGradient ? colors.white : colors.primary[600]} />
      ) : (
        leftIcon
      )}
      {children ? (
        <Text
          className={cn(
            'font-semibold',
            sizeText,
            isGradient ? 'text-white' : solidStyles[variant]?.text,
            textClassName,
          )}
          numberOfLines={1}>
          {children}
        </Text>
      ) : null}
      {!isLoading && rightIcon}
    </View>
  );

  if (isGradient) {
    return (
      <Pressable
        disabled={isDisabled}
        className={cn('rounded-xl overflow-hidden', fullWidth && 'w-full', isDisabled && 'opacity-50', className)}
        style={style}
        {...rest}>
        <LinearGradient
          colors={gradientByVariant[variant]!}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className={cn('items-center justify-center rounded-xl', sizeContainer)}>
          {content}
        </LinearGradient>
      </Pressable>
    );
  }

  return (
    <Pressable
      disabled={isDisabled}
      className={cn(
        'items-center justify-center rounded-xl',
        sizeContainer,
        solidStyles[variant]?.container,
        fullWidth && 'w-full',
        isDisabled && 'opacity-50',
        className,
      )}
      style={style}
      {...rest}>
      {content}
    </Pressable>
  );
}
