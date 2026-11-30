import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { BadgeCheck, Briefcase, MapPin, Star } from 'lucide-react-native';
import type { Agency } from '../../types';
import { colors, gradients } from '../../lib/theme';
import { Button } from '../ui/Button';

interface AgencyCardProps {
  agency: Agency;
  onPress: () => void;
  width?: number;
}

export function AgencyCard({ agency, onPress, width }: AgencyCardProps) {
  const initial = agency.name.charAt(0).toUpperCase();
  const location = [agency.city, agency.country].filter(Boolean).join(', ');

  return (
    <Pressable
      onPress={onPress}
      style={width ? { width } : undefined}
      className="bg-white rounded-2xl border border-slate-100 overflow-hidden active:opacity-90">
      <View className="h-24 w-full">
        {agency.coverImage ? (
          <Image source={{ uri: agency.coverImage }} className="w-full h-full" resizeMode="cover" />
        ) : (
          <LinearGradient colors={gradients.brand} className="w-full h-full" />
        )}
      </View>

      <View className="px-4 pb-4 gap-2">
        <View className="-mt-7 mb-0.5">
          <View className="w-14 h-14 rounded-2xl border-[3px] border-white overflow-hidden items-center justify-center bg-primary-600">
            {agency.logo ? (
              <Image source={{ uri: agency.logo }} className="w-full h-full" resizeMode="cover" />
            ) : (
              <Text className="text-white text-lg font-bold">{initial}</Text>
            )}
          </View>
        </View>

        <View className="flex-row items-center gap-1.5">
          <Text numberOfLines={1} className="font-bold text-slate-900 text-sm flex-shrink">
            {agency.name}
          </Text>
          {agency.isVerified ? <BadgeCheck size={14} color={colors.primary[500]} /> : null}
        </View>

        {location ? (
          <View className="flex-row items-center gap-1">
            <MapPin size={12} color={colors.slate[400]} />
            <Text numberOfLines={1} className="text-xs text-slate-500">
              {location}
            </Text>
          </View>
        ) : null}

        <View className="flex-row items-center gap-2 pt-0.5">
          <View className="flex-row items-center gap-1 bg-amber-50 border border-amber-100 rounded-full px-2 py-1">
            <Star size={11} color={colors.amber[500]} fill={colors.amber[500]} />
            <Text className="text-[11px] font-bold text-amber-700">{agency.rating.toFixed(1)}</Text>
          </View>
          <View className="flex-row items-center gap-1">
            <Briefcase size={12} color={colors.slate[400]} />
            <Text className="text-[11px] text-slate-500">{agency.totalBookings.toLocaleString()} bookings</Text>
          </View>
        </View>

        <Button variant="outline" size="sm" fullWidth className="mt-1.5" onPress={onPress}>
          View Profile
        </Button>
      </View>
    </Pressable>
  );
}
