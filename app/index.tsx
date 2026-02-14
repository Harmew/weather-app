import React from 'react';

// Expo Router
import { useRouter } from 'expo-router';

// React Native Reanimated
import Animated, { FadeIn } from 'react-native-reanimated';

// Lottie Animations
import LottieView from 'lottie-react-native';

export default function SplashScreen() {
  const router = useRouter();

  React.useEffect(() => {
    const splashScreenTimer = setTimeout(() => {
      router.replace('/home');
    }, 1500);

    return () => clearTimeout(splashScreenTimer);
  }, [router]);

  return (
    <Animated.View entering={FadeIn.duration(800)} className="flex-1 items-center justify-center">
      <LottieView
        source={require('@/assets/lotties/day-night.json')}
        style={{ width: 250, aspectRatio: 1 }}
        autoPlay
        loop
      />
    </Animated.View>
  );
}
