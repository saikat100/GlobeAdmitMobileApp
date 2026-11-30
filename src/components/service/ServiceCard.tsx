import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { BadgeCheck, Star } from 'lucide-react-native';
import type { PriceType, Service } from '../../types';
import { formatCurrency } from '../../lib/utils';
import { colors, gradients } from '../../lib/theme';
import { RatingStars } from '../ui/RatingStars';
import { Button } from '../ui/Button';

const PRICE_TYPE_LABEL: Record<PriceType, string> = {
  FIXED: 'Fixed price',
  STARTING_FROM: 'Starting from',
  PER_PERSON: 'Per person',
  NEGOTIABLE: 'Negotiable',
  HOURLY: 'Per hour',
  CUSTOM: 'Custom price',
};

interface ServiceCardProps {
  service: Service;
  onPress: () => void;
  className?: string;
  width?: number;
}

export function ServiceCard({ service, onPress, width }: ServiceCardProps) {
  const agencyInitial = service.agency?.name?.charAt(0).toUpperCase() ?? 'A';

  return (
    <Pressable
      onPress={onPress}
      style={width ? { width } : undefined}
      className="bg-white rounded-2xl border border-slate-100 overflow-hidden active:opacity-90"
      // eslint-disable-next-line react-native/no-inline-styles
      android_ripple={{ color: colors.slate[100] }}>
      <View className="relative w-full aspect-[16/10]">
        {service.thumbnail ? (
          <Image source={{ uri: service.thumbnail }} className="w-full h-full" resizeMode="cover" />
        ) : (
          <LinearGradient colors={gradients.brand} className="w-full h-full items-center justify-center">
            <Text className="text-white/25 text-5xl font-black">{agencyInitial}</Text>
          </LinearGradient>
        )}
        {service.isFeatured ? (
          <View className="absolute top-2.5 left-2.5 bg-amber-400 rounded-full px-2.5 py-1">
            <Text className="text-[11px] font-bold text-amber-950">★ Featured</Text>
          </View>
        ) : null}
        {service.category ? (
          <View className="absolute top-2.5 right-2.5 bg-white/90 rounded-full px-2.5 py-1">
            <Text className="text-[11px] font-semibold text-slate-700" numberOfLines={1}>
              {service.category.name}
            </Text>
          </View>
        ) : null}
      </View>

      <View className="p-4 gap-2.5">
        <Text numberOfLines={2} className="font-bold text-slate-900 text-sm leading-snug">
          {service.title}
        </Text>

        {service.agency ? (
          <View className="flex-row items-center gap-1.5">
            <Text numberOfLines={1} className="text-xs text-slate-500 font-medium flex-shrink">
              {service.agency.name}
            </Text>
            {service.agency.isVerified ? <BadgeCheck size={13} color={colors.primary[500]} /> : null}
          </View>
        ) : null}

        <RatingStars rating={service.rating} reviews={service.totalReviews} showValue />

        <View className="flex-row items-center justify-between pt-2.5 mt-0.5 border-t border-slate-100">
          <View>
            <Text className="text-lg font-black text-primary-600 leading-none">
              {formatCurrency(service.price, service.currency)}
            </Text>
            <Text className="text-[10px] text-slate-400 mt-1">{PRICE_TYPE_LABEL[service.priceType]}</Text>
          </View>
          <Button size="sm" onPress={onPress}>
            View
          </Button>
        </View>
      </View>
    </Pressable>
  );
}
