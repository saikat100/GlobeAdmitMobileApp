import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CircleAlert, Eye, EyeOff, Lock, Mail } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { Screen } from '../../components/ui/Screen';
import { Header } from '../../components/ui/Header';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { colors } from '../../lib/theme';
import type { RootStackScreenProps } from '../../navigation/types';

const loginSchema = z.object({
  email: z.email('Enter a valid email address'),
  password: z.string().min(1, 'Enter your password'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginScreen({ navigation }: RootStackScreenProps<'Login'>) {
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginFormData) => {
    setFormError(null);
    setSubmitting(true);
    try {
      await login(data.email, data.password);
      navigation.goBack();
    } catch (err: any) {
      if (err?.status === 401 || err?.status === 404) {
        setFormError('Email or password is incorrect. Check them and try again.');
      } else {
        setFormError(err?.message ?? 'Could not sign in. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Screen edges={['bottom', 'left', 'right']}>
      <Header onBack={() => navigation.goBack()} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1">
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerClassName="px-5 pt-4 pb-10">
          <Text className="text-2xl font-bold text-slate-900">Welcome back</Text>
          <Text className="text-sm text-slate-500 mt-1 mb-8">Sign in to your GlobeAdmit account</Text>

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

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Password"
                  placeholder="••••••••"
                  secureTextEntry={!showPassword}
                  autoComplete="password"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.password?.message}
                  leftIcon={<Lock size={16} color={colors.slate[400]} />}
                  rightIcon={
                    <Button
                      variant="ghostNeutral"
                      size="iconSm"
                      onPress={() => setShowPassword(v => !v)}
                      className="h-7 w-7"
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

            <Button
              variant="link"
              size="sm"
              className="self-end -mt-2"
              onPress={() => navigation.navigate('ForgotPassword')}>
              Forgot password?
            </Button>

            {formError ? (
              <View className="flex-row items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
                <CircleAlert size={16} color={colors.red[500]} />
                <Text className="flex-1 text-sm text-red-700">{formError}</Text>
              </View>
            ) : null}

            <Button size="lg" isLoading={submitting} onPress={() => handleSubmit(onSubmit)()} className="mt-2">
              Sign in
            </Button>
          </View>

          <View className="flex-row justify-center mt-8">
            <Text className="text-sm text-slate-500">Don&apos;t have an account? </Text>
            <Button variant="link" size="sm" className="p-0 h-auto" onPress={() => navigation.navigate('Register')}>
              Register here
            </Button>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
