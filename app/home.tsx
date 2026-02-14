import React from 'react';

// React Native
import {
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

// Expo Image
import { Image } from 'expo-image';

// Lodash
import { debounce } from 'lodash';

// Expo Blur
import { BlurView } from 'expo-blur';

// React Native Animated
import Animated, {
  FadeIn,
  FadeInDown,
  FadeOut,
  FadeOutDown,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

// Layout
import { ScreenWrapper } from '@/components/layout/screen-wrapper';

// Expo Vector Icons
import { Feather } from '@expo/vector-icons';

// API
import {
  getWeatherForecast,
  searchLocations,
  type ForecastResponse,
  type LocationResponse,
} from '@/api/weather';

// Constants
import { weather_images } from '@/constants';
import { colors } from '@/constants/theme';

// React Native Progress
import * as Progress from 'react-native-progress';

// Libs
import { Async, Haptics } from '@/libs';

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);
const AnimatedIcon = Animated.createAnimatedComponent(Feather);

export default function HomeScreen() {
  const [showSearch, setShowSearch] = React.useState<boolean>(false);

  const [locations, setLocations] = React.useState<LocationResponse[]>([]);
  const [weather, setWeather] = React.useState<ForecastResponse | null>(null);
  const [loading, setLoading] = React.useState<boolean>(true);

  const backgroundColor = useSharedValue<string>('rgba(255,255,255,0)');
  const searchRef = React.useRef<TextInput>(null);

  const toggleSearch = () => {
    Haptics.hapticButtonPress();

    if (showSearch) {
      backgroundColor.value = withTiming('rgba(255,255,255,0)');
    } else {
      backgroundColor.value = withTiming(colors.background_white(0.2));
    }

    setShowSearch((prev) => !prev);
  };

  const handleDismissSearch = () => {
    Keyboard.dismiss();
    if (showSearch) toggleSearch();
  };

  const handleSearch = (text: string) => {
    if (text.length > 2) {
      searchLocations({ city: text }).then((data) => {
        if (data) {
          setLocations(data);
        }
      });
    }
  };

  const debouncedSearch = React.useMemo(
    () =>
      debounce((text: string) => {
        handleSearch(text);
      }, 1200),
    []
  );

  const handleLocationSelect = (location: LocationResponse) => {
    if (!showSearch) return;

    toggleSearch();
    Keyboard.dismiss();

    Haptics.hapticLight();
    setLocations([]);
    setLoading(true);
    getWeatherForecast({ city: location.name, days: 7 }).then((data) => {
      if (data) {
        setWeather(data);
      }
      setLoading(false);
      Async.setItem('lastLocation', location.name);
    });
  };

  const animatedStyle = useAnimatedStyle(() => {
    return { backgroundColor: backgroundColor.value };
  });

  const getMyWeatherData = async () => {
    let lastLocation = await Async.getItem('lastLocation');
    getWeatherForecast({
      city: !!lastLocation ? lastLocation : 'Curitiba',
      days: 7,
    }).then((data) => {
      if (data) {
        setWeather(data);
        setLoading(false);
      }
    });
  };

  React.useEffect(() => {
    if (showSearch) {
      searchRef.current?.focus();
    }
  }, [showSearch]);

  React.useEffect(() => {
    getMyWeatherData();
  }, []);

  return (
    <ScreenWrapper>
      {loading ? (
        <View className="absolute inset-0 z-50 items-center justify-center">
          <Progress.Circle size={60} indeterminate color={colors.white} />
        </View>
      ) : (
        <>
          {/* Search Section */}
          <View className="relative z-50 mx-4 ">
            <Animated.View
              className="flex-row items-center justify-end overflow-hidden rounded-full"
              style={animatedStyle}>
              {showSearch ? (
                <>
                  <AnimatedTextInput
                    ref={searchRef}
                    onChangeText={debouncedSearch}
                    entering={FadeIn.duration(150)}
                    exiting={FadeOut.duration(150)}
                    placeholder="Search"
                    placeholderTextColor={colors.background_white(0.5)}
                    className="z-20 h-12 flex-1 pl-3 text-white"
                  />
                </>
              ) : null}
              <TouchableOpacity
                onPress={toggleSearch}
                activeOpacity={0.8}
                style={{ backgroundColor: colors.background_white(0.3) }}
                className="m-1 items-center justify-center rounded-full p-3">
                {showSearch ? (
                  <AnimatedIcon
                    key="close"
                    entering={FadeIn.duration(150)}
                    exiting={FadeOut.duration(150)}
                    name="x"
                    size={22}
                    color={colors.white}
                  />
                ) : (
                  <AnimatedIcon
                    key="search"
                    entering={FadeIn.duration(150)}
                    exiting={FadeOut.duration(150)}
                    name="search"
                    size={22}
                    color={colors.white}
                  />
                )}
              </TouchableOpacity>
            </Animated.View>
            {locations.length > 0 && showSearch ? (
              <Animated.View
                entering={FadeIn.duration(150)}
                exiting={FadeOut.duration(150)}
                style={{ backgroundColor: colors.background_white(0.2) }}
                className="absolute top-16 z-20  w-full overflow-hidden rounded-3xl py-1">
                <BlurView intensity={20} tint="dark" style={StyleSheet.absoluteFill} />
                {locations.map((location, index) => {
                  let showBorder = index !== locations.length - 1;

                  return (
                    <TouchableOpacity
                      onPress={() => handleLocationSelect(location)}
                      key={index}
                      className={`flex-row items-center gap-2 ${showBorder ? 'border-b border-white/20' : ''} px-4 py-4`}
                      activeOpacity={0.8}>
                      <Feather name="map-pin" size={20} color={colors.white} />
                      <Text className="text-white">
                        {location.name}, {location.country}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </Animated.View>
            ) : null}
          </View>

          {/* Overlay to dismiss search */}
          {showSearch && (
            <TouchableWithoutFeedback onPress={handleDismissSearch}>
              <View className="absolute inset-0 z-10" />
            </TouchableWithoutFeedback>
          )}

          {/* Forecast */}
          <View className="flex flex-1 justify-around">
            {/* Location */}
            <Animated.Text
              entering={FadeInDown.delay(100).duration(300)}
              exiting={FadeOutDown.duration(150)}
              className="text-center text-2xl font-bold text-white">
              {weather?.location.name},{' '}
              <Text className="text-gray text-lg font-semibold">{weather?.location.country}</Text>
            </Animated.Text>

            {/* Weather Image */}
            <Animated.View
              entering={FadeInDown.delay(150).duration(300)}
              exiting={FadeOutDown.duration(150)}
              className="flex-row justify-center">
              <Image
                source={weather_images[weather?.current.condition.code || 1003]}
                style={{ width: 200, aspectRatio: 1 }}
              />
            </Animated.View>

            {/* Degree celcius */}
            <Animated.View
              entering={FadeInDown.delay(200).duration(300)}
              exiting={FadeOutDown.duration(150)}
              className="items-center justify-center">
              <Text className="text-center text-6xl font-bold text-white">
                {weather?.current.temp_c}&#176;C
              </Text>
              <Text className="text-center text-xl tracking-widest text-white">
                {weather?.current.condition.text}
              </Text>
            </Animated.View>

            {/* Other Weather Details */}
            <Animated.View
              entering={FadeInDown.delay(250).duration(300)}
              exiting={FadeOutDown.duration(150)}
              className="mx-4 flex-row justify-between">
              {/* Wind */}
              <View className="flex-row items-center gap-2">
                <Feather name="wind" size={26} color={colors.white} />
                <Text className="text-base font-semibold text-white">
                  {weather?.current.wind_kph} km/h
                </Text>
              </View>
              <View className="flex-row items-center gap-2">
                <Feather name="droplet" size={26} color={colors.white} />
                <Text className="text-base font-semibold text-white">
                  {weather?.current.humidity}%
                </Text>
              </View>
              <View className="flex-row items-center gap-2">
                <Feather name="sunrise" size={26} color={colors.white} />
                <Text className="text-base font-semibold text-white">
                  {weather?.forecast.forecastday[0].astro.sunrise}
                </Text>
              </View>
            </Animated.View>

            {/* Forecast for next days */}
            <Animated.View
              entering={FadeInDown.delay(300).duration(300)}
              exiting={FadeOutDown.duration(150)}
              className="gap-3">
              <View className="mx-4 flex-row items-center gap-2">
                <Feather name="calendar" size={20} color={colors.white} />
                <Text className="text-base  text-white">Daily forecast</Text>
              </View>

              <ScrollView
                horizontal
                contentContainerStyle={{ gap: 12, paddingHorizontal: 16 }}
                showsHorizontalScrollIndicator={false}>
                {weather?.forecast.forecastday.map((day, index) => (
                  <Animated.View
                    key={`${weather?.location.name}-${day.date}`}
                    entering={FadeIn.delay(350 + index * 50)}
                    exiting={FadeOut.duration(150)}
                    className="flex w-24 items-center justify-center gap-1 rounded-3xl px-1 py-3"
                    style={{ backgroundColor: colors.background_white(0.15) }}>
                    <Image
                      source={weather_images[day.day.condition.code || 1003]}
                      style={{ width: 40, aspectRatio: 1 }}
                    />
                    <Text className="text-white" numberOfLines={1}>
                      {new Date(day.date).toLocaleDateString('en-US', { weekday: 'long' })}
                    </Text>
                    <Text className="text-xl font-semibold text-white">
                      {day.day.avgtemp_c}&#176;C
                    </Text>
                  </Animated.View>
                ))}
              </ScrollView>
            </Animated.View>
          </View>
        </>
      )}
    </ScreenWrapper>
  );
}
