/**
 * The app uses the WeatherAPI to fetch weather data. The API key and host are defined here, along with a mapping of weather condition codes to their corresponding images.
 */
export const API_HOST = 'https://api.weatherapi.com/v1';
export const API_KEY = '...'; // Replace with your actual API key

export const weather_images: Record<number, string> = {
  // ☀️ Sunny / Clear
  1000: require('@/assets/images/sun.png'),

  // 🌤 Partly Cloudy
  1003: require('@/assets/images/partly-cloudy.png'),

  // ☁️ Cloudy / Overcast
  1006: require('@/assets/images/cloud.png'),
  1009: require('@/assets/images/cloud.png'),

  // 🌫 Mist / Fog
  1030: require('@/assets/images/mist.png'),
  1135: require('@/assets/images/mist.png'),
  1147: require('@/assets/images/mist.png'),

  // 🌦 Light / Moderate Rain / Drizzle
  1063: require('@/assets/images/moderate-rain.png'),
  1150: require('@/assets/images/moderate-rain.png'),
  1153: require('@/assets/images/moderate-rain.png'),
  1168: require('@/assets/images/moderate-rain.png'),
  1180: require('@/assets/images/moderate-rain.png'),
  1183: require('@/assets/images/moderate-rain.png'),
  1186: require('@/assets/images/moderate-rain.png'),
  1189: require('@/assets/images/moderate-rain.png'),
  1198: require('@/assets/images/moderate-rain.png'),
  1204: require('@/assets/images/moderate-rain.png'),
  1240: require('@/assets/images/moderate-rain.png'),
  1249: require('@/assets/images/moderate-rain.png'),
  1261: require('@/assets/images/moderate-rain.png'),
  1273: require('@/assets/images/moderate-rain.png'),

  // 🌧 Heavy Rain / Storm / Thunder / Freezing rain
  1072: require('@/assets/images/heavy-rain.png'),
  1087: require('@/assets/images/heavy-rain.png'),
  1171: require('@/assets/images/heavy-rain.png'),
  1192: require('@/assets/images/heavy-rain.png'),
  1195: require('@/assets/images/heavy-rain.png'),
  1201: require('@/assets/images/heavy-rain.png'),
  1243: require('@/assets/images/heavy-rain.png'),
  1246: require('@/assets/images/heavy-rain.png'),
  1252: require('@/assets/images/heavy-rain.png'),
  1264: require('@/assets/images/heavy-rain.png'),
  1276: require('@/assets/images/heavy-rain.png'),
  1282: require('@/assets/images/heavy-rain.png'),

  // ❄️ Snow / Blizzard / Ice → você não tem snow icon
  // visualmente fica melhor usar heavy-rain do que moderate
  1066: require('@/assets/images/heavy-rain.png'),
  1069: require('@/assets/images/heavy-rain.png'),
  1114: require('@/assets/images/heavy-rain.png'),
  1117: require('@/assets/images/heavy-rain.png'),
  1210: require('@/assets/images/heavy-rain.png'),
  1213: require('@/assets/images/heavy-rain.png'),
  1216: require('@/assets/images/heavy-rain.png'),
  1219: require('@/assets/images/heavy-rain.png'),
  1222: require('@/assets/images/heavy-rain.png'),
  1225: require('@/assets/images/heavy-rain.png'),
  1237: require('@/assets/images/heavy-rain.png'),
  1255: require('@/assets/images/heavy-rain.png'),
  1258: require('@/assets/images/heavy-rain.png'),
  1279: require('@/assets/images/heavy-rain.png'),
};
