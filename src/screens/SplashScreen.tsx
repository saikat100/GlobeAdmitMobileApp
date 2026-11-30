import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { gradients } from '../lib/theme';

export function SplashScreen() {
  return (
    <LinearGradient colors={gradients.brand} className="flex-1 items-center justify-center">
      <Text className="text-white text-4xl font-black tracking-tight mb-3">GlobeAdmit</Text>
      <ActivityIndicator color="#ffffff" />
    </LinearGradient>
  );
}
