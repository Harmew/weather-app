import React from 'react';

// React Native Gesture Handler
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Expo System UI
import * as SystemUI from 'expo-system-ui';

// Global Colors
import '@/global.css';

//Expo Router
import { Stack } from 'expo-router';

// Constants
import { colors } from '@/constants/theme';

function Layout() {
  React.useEffect(() => {
    SystemUI.setBackgroundColorAsync(colors.background);
  }, []);

  return (
    <Stack
      initialRouteName="index"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="home" />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView className="flex-1">
      <Layout />
    </GestureHandlerRootView>
  );
}
