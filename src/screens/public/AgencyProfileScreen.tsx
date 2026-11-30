import React, { useState } from 'react';
import { Image, Linking, ScrollView, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { BadgeCheck, Briefcase, Building2, Globe, Mail, MapPin, MessageSquare, Phone, Star } from 'lucide-react-native';
import { useApi } from '../../hooks/useApi';
import { getAgencyBySlug } from '../../api/agency.api';
import { getServices } from '../../api/service.api';
import { ServiceCard } from '../../components/service/ServiceCard';
import { Screen } from '../../components/ui/Screen';
import { Header } from '../../components/ui/Header';
import { Badge } from '../../components/ui/Badge';
import { RatingStars } from '../../components/ui/RatingStars';
import { SkeletonCard } from '../../components/ui/Skeleton';
import { Button } from '../../components/ui/Button';
import { colors, gradients } from '../../lib/theme';
import { cn, formatDate } from '../../lib/utils';
import type { Service } from '../../types';
import type { RootStackScreenProps } from '../../navigation/types';

type Tab = 'services' | 'reviews' | 'about';

function StatItem({ label, value, icon: Icon }: { label: string; value: string | number; icon: React.ElementType }) {
  return (
    <View className="items-center gap-1 py-3 flex-1">
      <View className="w-9 h-9 rounded-xl bg-primary-50 items-center justify-center mb-0.5">
        <Icon size={16} color={colors.primary[600]} />
      </View>
      <Text className="text-base font-bold text-slate-900">{value}</Text>
      <Text className="text-[10px] text-slate-500">{label}</Text>
    </View>
  );
}

export default function AgencyProfileScreen({ navigation, route }: RootStackScreenProps<'AgencyProfile'>) {
  const { slug } = route.params;
  const [activeTab, setActiveTab] = useState<Tab>('services');

  const { data: agency, loading, error } = useApi(() => getAgencyBySlug(slug), { immediate: true, deps: [slug] });
  const { data: servicesData, loading: servicesLoading } = useApi<{ data: Service[] }>(
    () => getServices({ limit: 20 }),
    { immediate: !!agency, deps: [agency?.id] },
  );
  const services = servicesData?.data ?? [];

  if (loading) {
    return (
      <Screen edges={['bottom', 'left', 'right']}>
        <Header onBack={() => navigation.goBack()} />
        <View className="p-5">
          <SkeletonCard />
        </View>
      </Screen>
    );
  }

  if (error || !agency) {
    return (
      <Screen edges={['bottom', 'left', 'right']}>
        <Header onBack={() => navigation.goBack()} />
        <View className="flex-1 items-center justify-center px-8">
          <Text className="text-slate-500 text-center mb-4">{error ?? 'Agency not found.'}</Text>
          <Button variant="outline" onPress={() => navigation.goBack()}>
            Go Back
          </Button>
        </View>
      </Screen>
    );
  }

  const location = [agency.city, agency.country].filter(Boolean).join(', ');
  const TABS: { id: Tab; label: string }[] = [
    { id: 'services', label: 'Services' },
    { id: 'reviews', label: `Reviews (${agency.totalReviews})` },
    { id: 'about', label: 'About' },
  ];

  return (
    <Screen edges={['left', 'right']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-10">
        <View className="relative h-40 w-full">
          {agency.coverImage ? (
            <Image source={{ uri: agency.coverImage }} className="w-full h-full" resizeMode="cover" />
          ) : (
            <LinearGradient colors={gradients.brand} className="w-full h-full" />
          )}
          <Header variant="overlay" onBack={() => navigation.goBack()} />
        </View>

        <View className="px-5">
          <View className="-mt-10 mb-3">
            <View className="w-24 h-24 rounded-3xl border-4 border-white overflow-hidden items-center justify-center bg-primary-600 shadow-lg">
              {agency.logo ? (
                <Image source={{ uri: agency.logo }} className="w-full h-full" resizeMode="cover" />
              ) : (
                <Text className="text-white text-3xl font-bold">{agency.name.charAt(0).toUpperCase()}</Text>
              )}
            </View>
          </View>

          <View className="flex-row flex-wrap items-center gap-2 mb-1">
            <Text className="text-xl font-bold text-slate-900">{agency.name}</Text>
            {agency.isVerified ? (
              <View className="flex-row items-center gap-1 bg-primary-50 rounded-full px-2 py-0.5">
                <BadgeCheck size={12} color={colors.primary[600]} />
                <Text className="text-[10px] font-bold text-primary-700">Verified</Text>
              </View>
            ) : null}
            {!agency.isActive ? <Badge variant="danger">Inactive</Badge> : null}
          </View>
          {location ? (
            <View className="flex-row items-center gap-1 mb-4">
              <MapPin size={13} color={colors.slate[400]} />
              <Text className="text-sm text-slate-500">{location}</Text>
            </View>
          ) : null}

          <View className="flex-row bg-white rounded-2xl border border-slate-100 mb-5">
            <StatItem label="Bookings" value={agency.totalBookings} icon={Briefcase} />
            <StatItem label="Rating" value={agency.rating.toFixed(1)} icon={Star} />
            <StatItem label="Reviews" value={agency.totalReviews} icon={MessageSquare} />
            <StatItem label="Services" value={services.length} icon={Building2} />
          </View>

          <View className="flex-row border-b border-slate-200 mb-5">
            {TABS.map(tab => (
              <Button
                key={tab.id}
                variant="ghostNeutral"
                className={cn('rounded-none border-b-2 px-3', activeTab === tab.id ? 'border-primary-600' : 'border-transparent')}
                textClassName={activeTab === tab.id ? 'text-primary-600' : 'text-slate-500'}
                onPress={() => setActiveTab(tab.id)}>
                {tab.label}
              </Button>
            ))}
          </View>

          {activeTab === 'services' ? (
            servicesLoading ? (
              <SkeletonCard />
            ) : services.length > 0 ? (
              <View className="gap-3">
                {services.map(s => (
                  <ServiceCard key={s.id} service={s} onPress={() => navigation.push('ServiceDetail', { slug: s.slug })} />
                ))}
              </View>
            ) : (
              <View className="items-center py-16">
                <Building2 size={28} color={colors.slate[200]} />
                <Text className="text-sm text-slate-400 mt-3">No services listed yet.</Text>
              </View>
            )
          ) : null}

          {activeTab === 'reviews' ? (
            <View className="bg-white rounded-2xl border border-slate-100 p-5 items-center">
              {agency.totalReviews === 0 ? (
                <>
                  <Star size={28} color={colors.slate[200]} />
                  <Text className="text-sm text-slate-400 mt-3">No reviews yet.</Text>
                </>
              ) : (
                <>
                  <Text className="text-4xl font-bold text-slate-900">{agency.rating.toFixed(1)}</Text>
                  <RatingStars rating={agency.rating} size={16} />
                  <Text className="text-xs text-slate-500 mt-1">
                    {agency.totalReviews} {agency.totalReviews === 1 ? 'review' : 'reviews'}
                  </Text>
                </>
              )}
            </View>
          ) : null}

          {activeTab === 'about' ? (
            <View className="gap-4">
              <View className="bg-white rounded-2xl border border-slate-100 p-5 gap-3">
                <Text className="text-sm font-bold text-slate-900">About {agency.name}</Text>
                <Text className="text-sm text-slate-600 leading-relaxed">
                  {agency.description || 'No description provided.'}
                </Text>
                {agency.address ? (
                  <View className="flex-row items-start gap-2 pt-2 border-t border-slate-100">
                    <MapPin size={14} color={colors.slate[400]} />
                    <Text className="flex-1 text-sm text-slate-600">{agency.address}</Text>
                  </View>
                ) : null}
                <Text className="text-xs text-slate-400 pt-2 border-t border-slate-100">
                  Member since {formatDate(agency.createdAt)}
                </Text>
              </View>

              <View className="bg-white rounded-2xl border border-slate-100 p-5 gap-3">
                <Text className="text-sm font-bold text-slate-900">Contact information</Text>
                {agency.email ? (
                  <Button
                    variant="ghostNeutral"
                    className="items-start px-0" fullWidth
                    leftIcon={<Mail size={15} color={colors.slate[500]} />}
                    onPress={() => Linking.openURL(`mailto:${agency.email}`)}>
                    {agency.email}
                  </Button>
                ) : null}
                {agency.phone ? (
                  <Button
                    variant="ghostNeutral"
                    className="items-start px-0" fullWidth
                    leftIcon={<Phone size={15} color={colors.slate[500]} />}
                    onPress={() => Linking.openURL(`tel:${agency.phone}`)}>
                    {agency.phone}
                  </Button>
                ) : null}
                {agency.website ? (
                  <Button
                    variant="ghostNeutral"
                    className="items-start px-0" fullWidth
                    leftIcon={<Globe size={15} color={colors.slate[500]} />}
                    onPress={() => Linking.openURL(agency.website!)}>
                    {agency.website.replace(/^https?:\/\//, '')}
                  </Button>
                ) : null}
                {!agency.email && !agency.phone && !agency.website ? (
                  <Text className="text-sm text-slate-400">No contact information provided.</Text>
                ) : null}
              </View>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </Screen>
  );
}
