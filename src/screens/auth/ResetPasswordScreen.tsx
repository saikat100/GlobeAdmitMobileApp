import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, CircleAlert, CircleCheckBig, Eye, EyeOff, Lock } from 'lucide-react-native';
import * as authApi from '../../api/auth.api';
import { Screen } from '../../components/ui/Screen';
import { Header } from '../../components/ui/Header';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { colors } from '../../lib/theme';
import type { RootStackScreenProps } from '../../navigation/types';

const resetSchema = z
  .object({
    token: z.string().min(1, 'Reset code is required'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
      .regex(/[0-9]/, 'Must contain at least one number'),
    confirmPassword: z.string(),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

type ResetFormData = z.infer<typeof resetSchema>;

export default function ResetPasswordScreen({ navigation, route }: RootStackScreenProps<'ResetPassword'>) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetFormData>({
    resolver: zodResolver(resetSchema),
    defaultValues: { token: route.params?.token ?? '' },
  });

  const onSubmit = async (data: ResetFormData) => {
    setFormError(null);
    setSubmitting(true);
    try {
      await authApi.resetPassword(data.token, data.password);
      setSubmitted(true);
    } catch (err: any) {
      setFormError(err?.message ?? 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <Screen edges={['bottom', 'left', 'right']}>
        <Header onBack={() => navigation.goBack()} />
        <View className="flex-1 px-8 items-center justify-center">
          <View className="w-20 h-20 rounded-full bg-primary-100 items-center justify-center mb-6">
            <CircleCheckBig size={36} color={colors.primary[600]} />
          </View>
          <Text className="text-2xl font-bold text-slate-900 mb-2 text-center">Password reset</Text>
          <Text className="text-sm text-slate-500 text-center leading-relaxed">
            Your password has been changed successfully. You can now log in with your new password.
          </Text>
          <Button size="lg" fullWidth className="mt-8" leftIcon={<ArrowLeft size={16} color="#fff" />} onPress={() => navigation.navigate('Login')}>
            Back to sign in
          </Button>
        </View>
      </Screen>
    );
  }

  return (
    <Screen edges={['bottom', 'left', 'right']}>
      <Header onBack={() => navigation.goBack()} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1">
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerClassName="px-5 pt-4 pb-10">
          <Text className="text-2xl font-bold text-slate-900">Set a new password</Text>
          <Text className="text-sm text-slate-500 mt-1 mb-8">
            Paste the reset code from your email, then choose a new password.
          </Text>

          <View className="gap-4">
            <Controller
              control={control}
              name="token"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Reset code"
                  placeholder="Paste the code from your email"
                  autoCapitalize="none"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.token?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="New password"
                  placeholder="••••••••"
                  secureTextEntry={!showPassword}
                  autoComplete="password-new"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.password?.message}
                  leftIcon={<Lock size={16} color={colors.slate[400]} />}
                  rightIcon={
                    <Button
                      variant="ghostNeutral"
                      size="iconSm"
                      className="h-7 w-7"
                      onPress={() => setShowPassword(v => !v)}
                      leftIcon={
                        showPassword ? (
                          <EyeOff size={16} color={colors.slate[500]} />
                        ) : (
                          <Eye size={16} color={colors.slate[500]} />
                        )
                      }
                    />
                  }
                />
              )}
            />

            <Controller
              control={control}
              name="confirmPassword"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Confirm new password"
                  placeholder="••••••••"
                  secureTextEntry={!showConfirmPassword}
                  autoComplete="password-new"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.confirmPassword?.message}
                  leftIcon={<Lock size={16} color={colors.slate[400]} />}
                  rightIcon={
                    <Button
                      variant="ghostNeutral"
                      size="iconSm"
                      className="h-7 w-7"
                      onPress={() => setShowConfirmPassword(v => !v)}
                      leftIcon={
                        showConfirmPassword ? (
                          <EyeOff size={16} color={colors.slate[500]} />
                        ) : (
                          <Eye size={16} color={colors.slate[500]} />
                        )
                      }
                    />
                  }
                />
              )}
            />

            {formError ? (
              <View className="flex-row items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
                <CircleAlert size={16} color={colors.red[500]} />
                <Text className="flex-1 text-sm text-red-700">{formError}</Text>
              </View>
            ) : null}

            <Button size="lg" isLoading={submitting} onPress={() => handleSubmit(onSubmit)()}>
              Reset password
            </Button>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
