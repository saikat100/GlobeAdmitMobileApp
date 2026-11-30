import React from 'react';
import { Pressable, Text, View } from 'react-native';
import {
  Briefcase,
  Compass,
  GraduationCap,
  Globe,
  House,
  Languages,
  Plane,
  Scale,
  ShieldCheck,
} from 'lucide-react-native';
import { colors } from '../../lib/theme';
import { cn } from '../../lib/utils';
import type { LucideIcon } from 'lucide-react-native';

interface CategoryCardProps {
  category: { id?: number; name: string; slug: string; _count?: { services: number } };
  onPress: () => void;
  width?: number;
}

interface CategoryConfig {
  Icon: LucideIcon;
  bg: string;
  iconColor: string;
}

const CATEGORY_CONFIG: Record<string, CategoryConfig> = {
  'visa processing': { Icon: Globe, bg: 'bg-indigo-50', iconColor: colors.primary[500] },
  'apartment rental': { Icon: House, bg: 'bg-blue-50', iconColor: '#3b82f6' },
  'university application': { Icon: GraduationCap, bg: 'bg-emerald-50', iconColor: colors.emerald[500] },
  'legal support': { Icon: Scale, bg: 'bg-amber-50', iconColor: colors.amber[500] },
  'travel packages': { Icon: Plane, bg: 'bg-rose-50', iconColor: '#f43f5e' },
  'document translation': { Icon: Languages, bg: 'bg-cyan-50', iconColor: colors.cyan[500] },
  'immigration consultation': { Icon: Compass, bg: 'bg-purple-50', iconColor: '#a855f7' },
  'health insurance': { Icon: ShieldCheck, bg: 'bg-teal-50', iconColor: '#14b8a6' },
};

const DEFAULT_CONFIG: CategoryConfig = { Icon: Briefcase, bg: 'bg-slate-50', iconColor: colors.slate[500] };

function getConfig(name: string): CategoryConfig {
  return CATEGORY_CONFIG[name.toLowerCase().trim()] ?? DEFAULT_CONFIG;
}

export function CategoryCard({ category, onPress, width }: CategoryCardProps) {
  const { Icon, bg, iconColor } = getConfig(category.name);
  const count = category._count?.services ?? 0;

  return (
    <Pressable
      onPress={onPress}
      style={width ? { width } : undefined}
      className={cn('rounded-2xl p-4 border border-white active:opacity-80', bg)}>
      <View className="w-12 h-12 rounded-2xl bg-white items-center justify-center mb-3 shadow-sm">
        <Icon size={22} color={iconColor} />
      </View>
      <Text numberOfLines={1} className="font-bold text-[13px] text-slate-900 mb-0.5">
        {category.name}
      </Text>
      <Text className="text-[11px] text-slate-500">
        {count} {count === 1 ? 'service' : 'services'}
      </Text>
    </Pressable>
  );
}
