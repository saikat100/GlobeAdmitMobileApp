import React, { useState } from 'react';
import { Alert, Image, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { BadgeCheck, Calendar, Check, CircleAlert, Clock, MapPin, Star } from 'lucide-react-native';
import { useApi } from '../../hooks/useApi';
import { getServiceBySlug } from '../../api/service.api';
import { useBooking } from '../../hooks/useBooking';
import { useAuth } from '../../context/AuthContext';
import { Screen } from '../../components/ui/Screen';
import { Header } from '../../components/ui/Header';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { RatingStars } from '../../components/ui/RatingStars';
import { SkeletonCard } from '../../components/ui/Skeleton';
import { colors, gradients } from '../../lib/theme';
import { cn, formatCurrency, formatDate } from '../../lib/utils';
import type { PriceType } from '../../types';
import type { RootStackScreenProps } from '../../navigation/types';

const PRICE_TYPE_LABEL: Record<PriceType, string> = {
  FIXED: 'Fixed price',
  HOURLY: 'Per hour',
  CUSTOM: 'Custom quote',
  STARTING_FROM: 'Starting from',
  PER_PERSON: 'Per person',
  NEGOTIABLE: 'Negotiable',
};

type Tab = 'overview' | 'requirements' | 'reviews';

export default function ServiceDetailScreen({ navigation, route }: RootStackScreenProps<'ServiceDetail'>) {
  const { slug } = route.params;
  const { isAuthenticated } = useAuth();
  const { createBooking, loading: bookingLoading } = useBooking();
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const insets = useSafeAreaInsets();

  const { data: service, loading, error } = useApi(() => getServiceBySlug(slug), { immediate: true, deps: [slug] });

  const handleBook = async () => {
    if (!isAuthenticated) {
      navigation.navigate('Login');
      return;
    }
    if (!service) return;
    // Booking flow (documents, payment, confirmation) lands in the next pass —
    // for now, be upfront rather than faking a working checkout.
    Alert.alert('Coming soon', 'Booking is being built in the next update. Thanks for your patience!');
    void createBooking;
  };

  if (loading) {
    return (
      <Screen edges={['bottom', 'left', 'right']}>
        <Header onBack={() => navigation.goBack()} />
        <View className="p-5 gap-4">
          <SkeletonCard />
        </View>
      </Screen>
    );
  }

  if (error || !service) {
    return (
      <Screen edges={['bottom', 'left', 'right']}>
        <Header onBack={() => navigation.goBack()} />
        <View className="flex-1 items-center justify-center px-8">
          <Text className="text-slate-500 text-center mb-4">{error ?? 'Service not found.'}</Text>
          <Button variant="outline" onPress={() => navigation.goBack()}>
            Go Back
          </Button>
        </View>
      </Screen>
    );
  }

  const TABS: { id: Tab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'requirements', label: 'Requirements' },
    { id: 'reviews', label: `Reviews (${service.totalReviews})` },
  ];

  return (
    <Screen edges={['left', 'right']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-32">
        <View className="relative w-full aspect-[16/10]">
          {service.thumbnail ? (
            <Image source={{ uri: service.thumbnail }} className="w-full h-full" resizeMode="cover" />
          ) : (
            <LinearGradient colors={gradients.brand} className="w-full h-full items-center justify-center">
              <Text className="text-white/30 text-7xl font-black">{service.agency?.name?.charAt(0).toUpperCase() ?? 'S'}</Text>
            </LinearGradient>
          )}
          <Header variant="overlay" onBack={() => navigation.goBack()} />
        </View>

        <View className="px-5 pt-5 gap-4">
          <View>
            <View className="flex-row flex-wrap gap-2 mb-2">
              {service.isFeatured ? <Badge variant="indigo">Featured</Badge> : null}
              {service.category ? <Badge>{service.category.name}</Badge> : null}
            </View>
            <Text className="text-2xl font-bold text-slate-900 leading-snug">{service.title}</Text>
          </View>

          {service.agency ? (
            <View
              // eslint-disable-next-line react-native/no-inline-styles
              className="flex-row items-center gap-3 p-3.5 bg-white rounded-2xl border border-slate-200">
              <View className="w-11 h-11 rounded-xl bg-primary-600 items-center justify-center overflow-hidden">
                {service.agency.logo ? (
                  <Image source={{ uri: service.agency.logo }} className="w-full h-full" />
                ) : (
                  <Text className="text-white font-bold">{service.agency.name.charAt(0).toUpperCase()}</Text>
                )}
              </View>
              <View className="flex-1 min-w-0">
                <View className="flex-row items-center gap-1.5">
                  <Text numberOfLines={1} className="text-sm font-semibold text-slate-900 flex-shrink">
                    {service.agency.name}
                  </Text>
                  {service.agency.isVerified ? <BadgeCheck size={14} color={colors.primary[500]} /> : null}
                </View>
                {service.agency.city || service.agency.country ? (
                  <View className="flex-row items-center gap-1 mt-0.5">
                    <MapPin size={11} color={colors.slate[400]} />
                    <Text className="text-xs text-slate-500">
                      {[service.agency.city, service.agency.country].filter(Boolean).join(', ')}
                    </Text>
                  </View>
                ) : null}
              </View>
              <Button
                variant="ghost"
                size="sm"
                onPress={() => navigation.navigate('AgencyProfile', { slug: service.agency!.slug })}>
                View
              </Button>
            </View>
          ) : null}

          <View className="flex-row flex-wrap gap-x-4 gap-y-2">
            <RatingStars rating={service.rating} showValue reviews={service.totalReviews} />
            {service.duration ? (
              <View className="flex-row items-center gap-1.5">
                <Clock size={14} color={colors.slate[400]} />
                <Text className="text-xs text-slate-500">
                  {service.duration} {service.durationUnit ?? 'days'}
                </Text>
              </View>
            ) : null}
            <View className="flex-row items-center gap-1.5">
              <Calendar size={14} color={colors.slate[400]} />
              <Text className="text-xs text-slate-500">Listed {formatDate(service.createdAt)}</Text>
            </View>
          </View>

          {/* Tabs */}
          <View className="bg-white rounded-2xl border border-slate-200 overflow-hidden mt-1">
            <View className="flex-row border-b border-slate-200">
              {TABS.map(tab => (
                <Button
                  key={tab.id}
                  variant="ghostNeutral"
                  className={cn('flex-1 rounded-none border-b-2', activeTab === tab.id ? 'border-primary-600' : 'border-transparent')}
                  textClassName={cn(activeTab === tab.id ? 'text-primary-600' : 'text-slate-500')}
                  onPress={() => setActiveTab(tab.id)}>
                  {tab.label}
                </Button>
              ))}
            </View>

            <View className="p-4">
              {activeTab === 'overview' ? (
                <View className="gap-4">
                  <Text className="text-slate-600 leading-relaxed text-sm">{service.description}</Text>
                  {service.features && service.features.length > 0 ? (
                    <View className="gap-2.5">
                      <Text className="text-sm font-bold text-slate-900">What&apos;s Included</Text>
                      {service.features.map((f, i) => (
                        <View key={i} className="flex-row items-start gap-2.5">
                          <View className="w-5 h-5 rounded-full bg-emerald-100 items-center justify-center mt-0.5">
                            <Check size={11} color={colors.emerald[600]} />
                          </View>
                          <Text className="flex-1 text-sm text-slate-700 leading-relaxed">{f}</Text>
                        </View>
                      ))}
                    </View>
                  ) : null}
                </View>
              ) : null}

              {activeTab === 'requirements' ? (
                <View className="gap-3">
                  <Text className="text-xs text-slate-500 mb-1">Please have the following ready before booking.</Text>
                  {service.requirements && service.requirements.length > 0 ? (
                    service.requirements.map((r, i) => (
                      <View key={i} className="flex-row items-start gap-2.5">
                        <View className="w-5 h-5 rounded-full bg-amber-100 items-center justify-center mt-0.5">
                          <CircleAlert size={11} color={colors.amber[600]} />
                        </View>
                        <Text className="flex-1 text-sm text-slate-700 leading-relaxed">{r}</Text>
                      </View>
                    ))
                  ) : (
                    <Text className="text-slate-400 text-sm">No specific requirements listed.</Text>
                  )}
                </View>
              ) : null}

              {activeTab === 'reviews' ? (
                service.totalReviews === 0 ? (
                  <View className="items-center py-8">
                    <Star size={32} color={colors.slate[200]} />
                    <Text className="text-sm text-slate-400 mt-3">No reviews yet. Be the first to book!</Text>
                  </View>
                ) : (
                  <View className="items-center bg-slate-50 rounded-xl p-4">
                    <Text className="text-4xl font-bold text-slate-900">{service.rating.toFixed(1)}</Text>
                    <RatingStars rating={service.rating} size={16} />
                    <Text className="text-xs text-slate-500 mt-1">
                      {service.totalReviews} {service.totalReviews === 1 ? 'review' : 'reviews'}
                    </Text>
                  </View>
                )
              ) : null}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Sticky book bar */}
      <View
        className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-5 pt-3 flex-row items-center gap-4"
        style={{
          paddingBottom: Math.max(insets.bottom, 12),
          shadowColor: '#000',
          shadowOpacity: 0.08,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: -2 },
        }}>
        <View className="flex-1">
          <Text className="text-xl font-black text-primary-600">{formatCurrency(service.price, service.currency)}</Text>
          <Text className="text-[11px] text-slate-400">{PRICE_TYPE_LABEL[service.priceType]}</Text>
        </View>
        <Button size="lg" onPress={handleBook} isLoading={bookingLoading}>
          Book This Service
        </Button>
      </View>
    </Screen>
  );
}
