export type GeoResult = {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
};

export type GeoResponse = {
  results?: GeoResult[];
};

export type ForecastResponse = {
  current?: {
    temperature_2m?: number;
    wind_speed_10m?: number;
  };
};