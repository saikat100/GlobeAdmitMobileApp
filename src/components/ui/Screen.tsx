import React from 'react';
import { StatusBar, StatusBarStyle } from 'react-native';
import { Edge, SafeAreaView } from 'react-native-safe-area-context';
import { cn } from '../../lib/utils';

interface ScreenProps {
  children: React.ReactNode;
  className?: string;
  edges?: Edge[];
  statusBarStyle?: StatusBarStyle;
}

/** SafeAreaView + background wrapper used as the outer container on every screen. */
export function Screen({ children, className, edges = ['top', 'left', 'right'], statusBarStyle = 'dark-content' }: ScreenProps) {
  return (
    <SafeAreaView edges={edges} className={cn('flex-1 bg-slate-50', className)}>
      <StatusBar barStyle={statusBarStyle} />
      {children}
    </SafeAreaView>
  );
}
