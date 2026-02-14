import React from 'react';

// React Native
import { View, type ViewStyle } from 'react-native';

// Expo StatusBar
import { StatusBar } from 'expo-status-bar';

// React Native Safe Area Context
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Expo Image
import { ImageBackground } from 'expo-image';

// Constants
import { colors } from '@/constants/theme';

type ScreenWrapperProps = React.PropsWithChildren<{
  style?: ViewStyle;
}>;

export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({ children, style }) => {
  const { top: marginTop, bottom: marginBottom } = useSafeAreaInsets();

  return (
    <>
      <StatusBar style="light" backgroundColor={colors.background} />
      <ImageBackground
        blurRadius={100}
        style={[{ flex: 1, backgroundColor: colors.background }, style]}
        source={require('@/assets/images/background.png')}>
        <View className="flex-1" style={{ marginTop, marginBottom }}>
          {children}
        </View>
      </ImageBackground>
    </>
  );
};
