import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Building2, House, LayoutGrid, BookOpen, CircleUserRound } from 'lucide-react-native';
import HomeScreen from '../screens/public/HomeScreen';
import ServicesScreen from '../screens/public/ServicesScreen';
import AgenciesScreen from '../screens/public/AgenciesScreen';
import BlogScreen from '../screens/public/BlogScreen';
import AccountScreen from '../screens/public/AccountScreen';
import { colors } from '../lib/theme';
import type { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

const ICONS: Record<keyof TabParamList, typeof House> = {
  Home: House,
  Services: LayoutGrid,
  Agencies: Building2,
  Blog: BookOpen,
  Account: CircleUserRound,
};

export default function TabNavigator() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary[600],
        tabBarInactiveTintColor: colors.slate[400],
        tabBarStyle: {
          height: 52 + insets.bottom,
          paddingTop: 8,
          paddingBottom: Math.max(insets.bottom, 10),
          borderTopColor: colors.slate[100],
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarIcon: ({ color }: { color: string }) => {
          const Icon = ICONS[route.name as keyof TabParamList];
          return <Icon size={22} color={color} />;
        },
      })}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Services" component={ServicesScreen} />
      <Tab.Screen name="Agencies" component={AgenciesScreen} />
      <Tab.Screen name="Blog" component={BlogScreen} />
      <Tab.Screen name="Account" component={AccountScreen} />
    </Tab.Navigator>
  );
}
