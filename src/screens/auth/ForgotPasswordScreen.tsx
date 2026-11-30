import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, CircleAlert, CircleCheckBig, Mail } from 'lucide-react-native';
import * as authApi from '../../api/auth.api';
import { Screen } from '../../components/ui/Screen';
import { Header } from '../../components/ui/Header';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { colors } from '../../lib/theme';
import type { RootStackScreenProps } from '../../navigation/types';

const forgotSchema = z.object({ email: z.email('Please enter a valid email address') });
type ForgotFormData = z.infer<typeof forgotSchema>;

export default function ForgotPasswordScreen({ navigation }: RootStackScreenProps<'ForgotPassword'>) {
  const [submitted, setSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotFormData>({ resolver: zodResolver(forgotSchema) });

  const onSubmit = async (data: ForgotFormData) => {
    setFormError(null);
    setSubmitting(true);
    try {
      await authApi.forgotPassword(data.email);
      setSubmittedEmail(data.email);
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
          <Text className="text-2xl font-bold text-slate-900 mb-2 text-center">Check your email</Text>
          <Text className="text-sm text-slate-500 text-center leading-relaxed">
            We sent a password reset link to <Text className="font-semibold text-slate-700">{submittedEmail}</Text>.
            Check your inbox and follow the instructions.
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
          <Text className="text-2xl font-bold text-slate-900">Forgot your password?</Text>
          <Text className="text-sm text-slate-500 mt-1 mb-8">Enter your email and we&apos;ll send you a reset link.</Text>

          <View className="gap-4">
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Email address"
                  placeholder="you@example.com"
                  autoCapitalize="none"
                  keyboardType="email-address"
                  autoComplete="email"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.email?.message}
                  leftIcon={<Mail size={16} color={colors.slate[400]} />}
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
              Send reset link
            </Button>
          </View>

          <View className="flex-row justify-center mt-8">
            <Text className="text-sm text-slate-500">Remember your password? </Text>
            <Button variant="link" size="sm" className="p-0 h-auto" onPress={() => navigation.navigate('Login')}>
              Back to sign in
            </Button>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
