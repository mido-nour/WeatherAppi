export function buildGeoUrl(city: string): string {
  const q = encodeURIComponent(city.trim());
  return `https://geocoding-api.open-meteo.com/v1/search?name=${q}&count=1&language=en&format=json`;
}

export function buildForecastUrl(lat: number, lon: number): string {
  return `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m&timezone=auto`;
}