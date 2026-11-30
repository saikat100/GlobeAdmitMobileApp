import React, { useEffect, useRef } from 'react';
import { Animated, Easing, View, ViewProps } from 'react-native';
import { cn } from '../../lib/utils';

export function Skeleton({ className, style, ...rest }: ViewProps & { className?: string }) {
  const opacity = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 700, easing: Easing.ease, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.4, duration: 700, easing: Easing.ease, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);

  return (
    <Animated.View
      className={cn('bg-slate-200 rounded-xl', className)}
      style={[{ opacity }, style]}
      {...rest}
    />
  );
}

export function SkeletonCircle({ size = 40, className }: { size?: number; className?: string }) {
  return <Skeleton className={cn('rounded-full', className)} style={{ width: size, height: size }} />;
}

/** Matches the web app's card skeleton (thumbnail + lines + footer). */
export function SkeletonCard() {
  return (
    <View className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
      <Skeleton className="w-full aspect-[16/10] rounded-none" />
      <View className="p-4 gap-2.5">
        <Skeleton className="h-4 w-3/4 rounded-lg" />
        <Skeleton className="h-3 w-1/2 rounded-lg" />
        <View className="flex-row justify-between items-center pt-2 mt-1 border-t border-slate-100">
          <Skeleton className="h-5 w-16 rounded-lg" />
          <Skeleton className="h-9 w-20 rounded-xl" />
        </View>
      </View>
    </View>
  );
}
