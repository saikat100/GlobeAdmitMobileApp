import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { ArrowRight, Building2, CalendarCheck, FileText, ChevronRight, ShieldCheck, Search as SearchIcon, Sparkles, BadgeCheck } from 'lucide-react-native';
import { useApi } from '../../hooks/useApi';
import { getCategories } from '../../api/category.api';
import { getFeaturedServices } from '../../api/service.api';
import { getAgencies } from '../../api/agency.api';
import { CategoryCard } from '../../components/service/CategoryCard';
import { ServiceCard } from '../../components/service/ServiceCard';
import { AgencyCard } from '../../components/agency/AgencyCard';
import { SearchBar } from '../../components/ui/SearchBar';
import { Skeleton, SkeletonCard } from '../../components/ui/Skeleton';
import { Button } from '../../components/ui/Button';
import { colors, gradients } from '../../lib/theme';
import type { Agency, Service, ServiceCategory } from '../../types';
import type { TabScreenProps } from '../../navigation/types';

const HOW_IT_WORKS = [
  { step: '01', title: 'Browse services', desc: 'Filter by category, price and rating, and open the agency behind each service.', Icon: SearchIcon, tint: colors.primary[600], bg: 'bg-indigo-50' },
  { step: '02', title: 'Book a service', desc: 'Choose a service and send your booking with your preferred date and any requirements.', Icon: CalendarCheck, tint: '#9333ea', bg: 'bg-purple-50' },
  { step: '03', title: 'Documents and status', desc: 'Upload documents, chat with the agency and follow each booking’s status on the GlobeAdmit website.', Icon: FileText, tint: colors.emerald[600], bg: 'bg-emerald-50' },
];

function SectionHeader({ label, title, onViewAll }: { label: string; title: string; onViewAll?: () => void }) {
  return (
    <View className="flex-row items-end justify-between mb-4 px-5">
      <View className="flex-1">
        <View className="flex-row items-center gap-1.5 bg-indigo-50 self-start rounded-full px-2.5 py-1 mb-2">
          <Sparkles size={11} color={colors.primary[600]} />
          <Text className="text-[10px] font-bold text-primary-600 uppercase tracking-wide">{label}</Text>
        </View>
        <Text className="text-xl font-extrabold text-slate-900">{title}</Text>
      </View>
      {onViewAll ? (
        <Button variant="ghost" size="sm" onPress={onViewAll} rightIcon={<ChevronRight size={14} color={colors.primary[600]} />}>
          View all
        </Button>
      ) : null}
    </View>
  );
}

function RailEmptyState({ icon, message }: { icon: React.ReactNode; message: string }) {
  return (
    <View className="mx-5 flex-row items-center gap-3 bg-white rounded-2xl border border-slate-100 border-dashed px-4 py-5">
      {icon}
      <Text className="flex-1 text-sm text-slate-400">{message}</Text>
    </View>
  );
}

export default function HomeScreen({ navigation }: TabScreenProps<'Home'>) {
  const [searchQuery, setSearchQuery] = useState('');

  const { data: categories, loading: categoriesLoading } = useApi<ServiceCategory[]>(getCategories, { immediate: true });
  const { data: featured, loading: featuredLoading } = useApi<Service[]>(getFeaturedServices, { immediate: true });
  const { data: agenciesRes, loading: agenciesLoading } = useApi<{ data: Agency[] }>(() => getAgencies({ limit: 6 }), { immediate: true });

  const categoryList = Array.isArray(categories) ? categories : [];
  const featuredList = Array.isArray(featured) ? featured : [];
  const agencyList = agenciesRes?.data ?? [];

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-slate-50">
    <ScrollView className="flex-1 bg-slate-50" contentContainerClassName="pb-10" showsVerticalScrollIndicator={false}>
      {/* Hero — the gradient is a pure absolute-fill background layer; all
          real layout (padding included) lives on the plain Views on top of
          it, since this LinearGradient silently drops padding-top and
          padding-bottom applied via className (a NativeWind/third-party
          component quirk confirmed by direct testing — general padding and
          border-radius classes work fine on it, directional ones do not). */}
      <View className="rounded-b-[36px] overflow-hidden">
        <LinearGradient
          colors={gradients.brand}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        {/* Decorative glow orbs — echoes the web hero's ambient depth */}
        <View className="absolute -top-10 -right-14 w-56 h-56 rounded-full bg-white/10" pointerEvents="none" />
        <View className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-white/[0.07]" pointerEvents="none" />

        <View className="px-5 pt-11 pb-12">
          <View className="flex-row items-center gap-2 self-start bg-white/10 border border-white/20 rounded-full px-3 py-1.5 mb-5">
            <BadgeCheck size={13} color="#a7f3d0" />
            <Text className="text-white/90 text-xs font-semibold">Verified agencies for students</Text>
          </View>
          <Text className="text-white text-[33px] font-extrabold leading-[1.15] tracking-tight mb-3">
            Every step of{'\n'}studying abroad.{'\n'}One place.
          </Text>
          <Text className="text-indigo-100 text-[15px] leading-relaxed mb-7 pr-6">
            Book verified agencies for visas, applications, legal support, translation, immigration advice and insurance.
          </Text>

          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            onClear={() => setSearchQuery('')}
            placeholder="Student visa, transcripts, insurance"
            onSubmitEditing={() => navigation.navigate('Services', { search: searchQuery || undefined })}
            className="shadow-xl"
          />
        </View>
      </View>

      {/* Categories */}
      <View className="mt-9">
        <SectionHeader label="Categories" title="Browse by category" onViewAll={() => navigation.navigate('Services')} />
        {categoriesLoading ? (
          <View className="flex-row flex-wrap gap-3 px-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="w-[47%] h-28 rounded-2xl" />
            ))}
          </View>
        ) : categoryList.length > 0 ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="px-5 gap-3">
            {categoryList.map(cat => (
              <CategoryCard
                key={cat.id}
                category={cat}
                width={140}
                onPress={() => navigation.navigate('Services', { categoryId: cat.id })}
              />
            ))}
          </ScrollView>
        ) : (
          <RailEmptyState icon={<Building2 size={20} color={colors.slate[300]} />} message="Categories will show up here once available." />
        )}
      </View>

      {/* Featured services */}
      <View className="mt-9">
        <SectionHeader label="Featured" title="Featured services" onViewAll={() => navigation.navigate('Services')} />
        {featuredLoading ? (
          <View className="flex-row gap-3 px-5">
            <SkeletonCard />
          </View>
        ) : featuredList.length > 0 ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="px-5 gap-3">
            {featuredList.slice(0, 6).map(service => (
              <ServiceCard
                key={service.id}
                service={service}
                width={260}
                onPress={() => navigation.navigate('ServiceDetail', { slug: service.slug })}
              />
            ))}
          </ScrollView>
        ) : (
          <RailEmptyState icon={<SearchIcon size={20} color={colors.slate[300]} />} message="Featured services will show up here once available." />
        )}
      </View>

      {/* How it works */}
      <View className="mt-9 px-5">
        <View className="mb-5">
          <View className="flex-row items-center gap-1.5 bg-indigo-50 self-start rounded-full px-2.5 py-1 mb-2">
            <Sparkles size={11} color={colors.primary[600]} />
            <Text className="text-[10px] font-bold text-primary-600 uppercase tracking-wide">Simple process</Text>
          </View>
          <Text className="text-xl font-extrabold text-slate-900">How it works</Text>
        </View>
        <View className="gap-3">
          {HOW_IT_WORKS.map(item => (
            <View key={item.step} className={`rounded-2xl p-4 flex-row gap-4 items-center ${item.bg}`}>
              <View className="w-12 h-12 rounded-2xl bg-white items-center justify-center shadow-sm">
                <item.Icon size={22} color={item.tint} />
              </View>
              <View className="flex-1">
                <Text className="font-bold text-slate-900 text-[15px] mb-0.5">{item.title}</Text>
                <Text className="text-xs text-slate-500 leading-relaxed">{item.desc}</Text>
              </View>
              <Text className="text-2xl font-black text-slate-200">{item.step}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Trust strip */}
      <View className="mt-9 mx-5 rounded-2xl overflow-hidden">
        <LinearGradient
          colors={gradients.brand}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="p-5 gap-4">
          {[
            { Icon: ShieldCheck, title: 'Verified agencies', desc: 'Our admin team reviews an agency before it gets a verified mark.' },
            { Icon: FileText, title: 'Clear prices', desc: 'Each service shows its price and price type before you book.' },
          ].map(t => (
            <View key={t.title} className="flex-row items-start gap-3">
              <View className="w-10 h-10 rounded-xl bg-white/15 items-center justify-center">
                <t.Icon size={18} color="#fde68a" />
              </View>
              <View className="flex-1">
                <Text className="text-white font-bold text-sm mb-0.5">{t.title}</Text>
                <Text className="text-indigo-100 text-xs leading-relaxed">{t.desc}</Text>
              </View>
            </View>
          ))}
        </LinearGradient>
      </View>

      {/* Agencies */}
      <View className="mt-9">
        <SectionHeader label="Agencies" title="Agencies on GlobeAdmit" onViewAll={() => navigation.navigate('Agencies')} />
        {agenciesLoading ? (
          <View className="px-5">
            <Skeleton className="w-64 h-52 rounded-2xl" />
          </View>
        ) : agencyList.length > 0 ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="px-5 gap-3">
            {agencyList.slice(0, 6).map(agency => (
              <AgencyCard
                key={agency.id}
                agency={agency}
                width={230}
                onPress={() => navigation.navigate('AgencyProfile', { slug: agency.slug })}
              />
            ))}
          </ScrollView>
        ) : (
          <RailEmptyState icon={<Building2 size={20} color={colors.slate[300]} />} message="Agencies will show up here once available." />
        )}
      </View>

      {/* CTA */}
      <View className="mt-9 mx-5 rounded-2xl overflow-hidden">
        <LinearGradient
          colors={gradients.brand}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="p-6 items-center">
          <Text className="text-white text-xl font-extrabold text-center mb-2">Ready when your documents are</Text>
          <Text className="text-indigo-100 text-sm text-center mb-5 leading-relaxed">
            Find a service by category, compare agencies and book the one you need.
          </Text>
          <Button
            variant="secondary"
            className="bg-white"
            rightIcon={<ArrowRight size={16} color={colors.primary[700]} />}
            onPress={() => navigation.navigate('Services')}>
            Find a service
          </Button>
        </LinearGradient>
      </View>
    </ScrollView>
    </SafeAreaView>
  );
}
