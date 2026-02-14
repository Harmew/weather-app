import axios, { type AxiosRequestConfig } from 'axios';

// Constants
import { API_HOST, API_KEY } from '@/constants';

interface ConditionDataResponse {
  text: string;
  icon: string;
  code: number;
}

interface CurrentDataResponse {
  last_updated_epoch?: number;
  last_updated?: string;
  temp_c: number;
  temp_f: number;
  is_day: number;
  condition: ConditionDataResponse;
  wind_mph: number;
  wind_kph: number;
  wind_degree: number;
  wind_dir: string;
  pressure_mb: number;
  pressure_in: number;
  precip_mm: number;
  precip_in: number;
  humidity: number;
  cloud: number;
  feelslike_c: number;
  feelslike_f: number;
  windchill_c: number;
  windchill_f: number;
  heatindex_c: number;
  heatindex_f: number;
  dewpoint_c: number;
  dewpoint_f: number;
  vis_km: number;
  vis_miles: number;
  uv: number;
  gust_mph: number;
  gust_kph: number;
  short_rad: number;
  diff_rad: number;
  dni: number;
  gti: number;
  time_epoch?: number;
  time?: string;
  snow_cm?: number;
  will_it_rain?: number;
  chance_of_rain?: number;
  will_it_snow?: number;
  chance_of_snow?: number;
}

interface DayDataResponse {
  maxtemp_c: number;
  maxtemp_f: number;
  mintemp_c: number;
  mintemp_f: number;
  avgtemp_c: number;
  avgtemp_f: number;
  maxwind_mph: number;
  maxwind_kph: number;
  totalprecip_mm: number;
  totalprecip_in: number;
  totalsnow_cm: number;
  avgvis_km: number;
  avgvis_miles: number;
  avghumidity: number;
  daily_will_it_rain: number;
  daily_chance_of_rain: number;
  daily_will_it_snow: number;
  daily_chance_of_snow: number;
  condition: ConditionDataResponse;
  uv: number;
}

interface AstroDataResponse {
  sunrise: string;
  sunset: string;
  moonrise: string;
  moonset: string;
  moon_phase: string;
  moon_illumination: number;
  is_moon_up: number;
  is_sun_up: number;
}

interface LocationDataResponse {
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  tz_id: string;
  localtime_epoch: number;
  localtime: string;
}

interface ForecastdayDataResponse {
  date: Date;
  date_epoch: number;
  day: DayDataResponse;
  astro: AstroDataResponse;
  hour: CurrentDataResponse[];
}

interface ForecastDataResponse {
  forecastday: ForecastdayDataResponse[];
}

export interface ForecastResponse {
  location: LocationDataResponse;
  current: CurrentDataResponse;
  forecast: ForecastDataResponse;
}

export interface LocationResponse {
  id: number;
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  url: string;
}

type ForecastEndpointParams = {
  city: string;
  days: number;
};

type LocationsEndpointParams = {
  city: string;
};

const forecastEndpoint = (params: ForecastEndpointParams) => {
  return `${API_HOST}/forecast.json?key=${API_KEY}&q=${params.city}&days=${params.days}&aqi=no&alerts=no`;
};

const locationsEndpoint = (params: LocationsEndpointParams) => {
  return `${API_HOST}/search.json?key=${API_KEY}&q=${params.city}`;
};

const fetch = async <T>(endpoint: string): Promise<T | null> => {
  const options: AxiosRequestConfig = {
    method: 'GET',
    url: endpoint,
  };

  try {
    const response = await axios.request(options);
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    return null;
  }
};

export const getWeatherForecast = (params: ForecastEndpointParams) => {
  return fetch<ForecastResponse>(forecastEndpoint(params));
};

export const searchLocations = (params: LocationsEndpointParams) => {
  return fetch<LocationResponse[]>(locationsEndpoint(params));
};
