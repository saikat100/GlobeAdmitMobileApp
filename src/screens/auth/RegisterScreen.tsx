import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Briefcase, Building2, CircleAlert, CircleCheckBig, Eye, EyeOff, Lock, Mail, Phone, User } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { Screen } from '../../components/ui/Screen';
import { Header } from '../../components/ui/Header';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { colors } from '../../lib/theme';
import { cn } from '../../lib/utils';
import type { UserRole } from '../../types';
import type { RootStackScreenProps } from '../../navigation/types';

const baseSchema = z
  .object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.email('Enter a valid email address'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
      .regex(/[0-9]/, 'Must contain at least one number'),
    confirmPassword: z.string(),
    phone: z.string().optional(),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

const agencySchema = baseSchema.and(z.object({ agencyName: z.string().min(2, 'Agency name must be at least 2 characters') }));

type RegisterFormData = z.infer<typeof baseSchema> & { agencyName?: string };

function getPasswordStrength(password: string): { score: number; label: string; color: string } {
  if (!password) return { score: 0, label: '', color: colors.slate[200] };
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) return { score, label: 'Weak', color: colors.red[500] };
  if (score <= 2) return { score, label: 'Fair', color: '#fb923c' };
  if (score <= 3) return { score, label: 'Good', color: '#facc15' };
  if (score <= 4) return { score, label: 'Strong', color: '#84cc16' };
  return { score, label: 'Very strong', color: colors.emerald[500] };
}

export default function RegisterScreen({ navigation }: RootStackScreenProps<'Register'>) {
  const { register: registerUser } = useAuth();
  const [role, setRole] = useState<UserRole | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const schema = role === 'AGENCY' ? agencySchema : baseSchema;

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({ resolver: zodResolver(schema as any) });

  const watchedPassword = watch('password', '');
  const strength = getPasswordStrength(watchedPassword ?? '');

  const onSubmit = async (data: RegisterFormData) => {
    if (!role) return;
    if (!agreedToTerms) {
      setFormError('You must agree to the Terms of Service and Privacy Policy.');
      return;
    }
    setFormError(null);
    setSubmitting(true);
    try {
      await registerUser(data.name, data.email, data.password, role, data.agencyName, data.phone);
      navigation.goBack();
    } catch (err: any) {
      if (err?.status === 409) {
        setFormError('An account with this email already exists. Please sign in instead.');
      } else {
        setFormError(err?.message ?? 'Could not create your account. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  // ── Step 1: role picker ─────────────────────────────────────────────────
  if (!role) {
    return (
      <Screen edges={['bottom', 'left', 'right']}>
        <Header onBack={() => navigation.goBack()} />
        <View className="flex-1 px-5 pt-4">
          <Text className="text-2xl font-bold text-slate-900 text-center">Create your account</Text>
          <Text className="text-sm text-slate-500 mt-1 mb-8 text-center">How would you like to use GlobeAdmit?</Text>

          <View className="gap-4">
            <Pressable
              onPress={() => setRole('USER')}
              className="items-center gap-3 rounded-2xl border-2 border-slate-200 bg-white p-6 active:border-primary-300">
              <View className="w-12 h-12 rounded-full bg-primary-100 items-center justify-center">
                <User size={22} color={colors.primary[600]} />
              </View>
              <View className="items-center">
                <Text className="font-bold text-slate-900">I am a student or guardian</Text>
                <Text className="text-xs text-slate-500 text-center mt-1">Find verified agencies and book services</Text>
              </View>
            </Pressable>

            <Pressable
              onPress={() => setRole('AGENCY')}
              className="items-center gap-3 rounded-2xl border-2 border-slate-200 bg-white p-6 active:border-primary-300">
              <View className="w-12 h-12 rounded-full bg-primary-100 items-center justify-center">
                <Building2 size={22} color={colors.primary[600]} />
              </View>
              <View className="items-center">
                <Text className="font-bold text-slate-900">I am an agency</Text>
                <Text className="text-xs text-slate-500 text-center mt-1">Add your services and receive bookings</Text>
              </View>
            </Pressable>
          </View>

          <View className="flex-row justify-center mt-8">
            <Text className="text-sm text-slate-500">Already have an account? </Text>
            <Button variant="link" size="sm" className="p-0 h-auto" onPress={() => navigation.navigate('Login')}>
              Sign in
            </Button>
          </View>
        </View>
      </Screen>
    );
  }

  // ── Step 2: form ─────────────────────────────────────────────────────────
  return (
    <Screen edges={['bottom', 'left', 'right']}>
      <Header onBack={() => setRole(null)} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1">
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerClassName="px-5 pt-4 pb-10">
          <Text className="text-2xl font-bold text-slate-900">
            {role === 'AGENCY' ? 'Create an agency account' : 'Create your account'}
          </Text>
          <Text className="text-sm text-slate-500 mt-1 mb-6">
            {role === 'AGENCY' ? 'Set up your agency. The GlobeAdmit team verifies agencies before they are marked Verified.' : 'Book verified agencies for yourself or on behalf of a student.'}
          </Text>

          <View className="gap-4">
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Full name"
                  placeholder="Your full name"
                  autoComplete="name"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.name?.message}
                  leftIcon={<User size={16} color={colors.slate[400]} />}
                />
              )}
            />

            {role === 'AGENCY' ? (
              <Controller
                control={control}
                name="agencyName"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    label="Agency name"
                    placeholder="Your agency or consultancy name"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.agencyName?.message}
                    leftIcon={<Briefcase size={16} color={colors.slate[400]} />}
                  />
                )}
              />
            ) : null}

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
              name="phone"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Phone (optional)"
                  placeholder="+880 1XXX-XXXXXX"
                  keyboardType="phone-pad"
                  autoComplete="tel"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  leftIcon={<Phone size={16} color={colors.slate[400]} />}
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <View>
                  <Input
                    label="Password"
                    placeholder="Min. 8 chars, 1 uppercase, 1 number"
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
                        leftIcon={showPassword ? <EyeOff size={16} color={colors.slate[500]} /> : <Eye size={16} color={colors.slate[500]} />}
                      />
                    }
                  />
                  {value ? (
                    <View className="mt-2">
                      <View className="flex-row gap-1">
                        {[1, 2, 3, 4, 5].map(i => (
                          <View
                            key={i}
                            className="h-1 flex-1 rounded-full"
                            style={{ backgroundColor: i <= strength.score ? strength.color : colors.slate[200] }}
                          />
                        ))}
                      </View>
                      {strength.label ? (
                        <Text className="text-xs text-slate-500 mt-1">
                          Strength: <Text style={{ color: strength.color }} className="font-semibold">{strength.label}</Text>
                        </Text>
                      ) : null}
                    </View>
                  ) : null}
                </View>
              )}
            />

            <Controller
              control={control}
              name="confirmPassword"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Confirm password"
                  placeholder="Re-enter your password"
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

            <Pressable onPress={() => setAgreedToTerms(v => !v)} className="flex-row items-start gap-2.5">
              <View
                className={cn(
                  'w-5 h-5 rounded-md border items-center justify-center mt-0.5',
                  agreedToTerms ? 'bg-primary-600 border-primary-600' : 'border-slate-300 bg-white',
                )}>
                {agreedToTerms ? <CircleCheckBig size={12} color={colors.white} /> : null}
              </View>
              <Text className="flex-1 text-sm text-slate-600 leading-snug">
                I agree to the <Text className="text-primary-600 font-medium">Terms of Service</Text> and{' '}
                <Text className="text-primary-600 font-medium">Privacy Policy</Text>
              </Text>
            </Pressable>

            {formError ? (
              <View className="flex-row items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
                <CircleAlert size={16} color={colors.red[500]} />
                <Text className="flex-1 text-sm text-red-700">{formError}</Text>
              </View>
            ) : null}

            <Button size="xl" isLoading={submitting} onPress={() => handleSubmit(onSubmit)()} className="mt-1">
              Create account
            </Button>
          </View>

          <View className="flex-row justify-center mt-8">
            <Text className="text-sm text-slate-500">Already have an account? </Text>
            <Button variant="link" size="sm" className="p-0 h-auto" onPress={() => navigation.navigate('Login')}>
              Sign in
            </Button>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
