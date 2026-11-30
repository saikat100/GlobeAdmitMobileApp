/**
 * GlobeAdmit — mobile app entry point.
 *
 * @format
 */

import './global.css';
import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { SplashScreen } from './src/screens/SplashScreen';
import RootNavigator from './src/navigation/RootNavigator';

// The LogBox.ignoreLogs() call for RN's early deprecation warnings
// (ImageBackground, DrawerLayoutAndroid) lives in index.js, not here —
// it has to run before 'react-native-gesture-handler' is required, and
// Babel hoists all `import`s above any code in this file, so it can't
// happen here.

function Root() {
  const { isLoading } = useAuth();

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" />
      <RootNavigator />
    </NavigationContainer>
  );
}

function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <Root />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

export default App;
