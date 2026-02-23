import { useEffect, useRef, useState } from 'react';
import type { ForecastResponse, GeoResponse, GeoResult } from '../types/weatherTypes';
import { buildForecastUrl, buildGeoUrl } from '../utils/buildWeatherurl';

export function useWeather(initialCity = '') {
  const [kaupunki, setkaupunki] = useState(initialCity);

  const [location, setLocation] = useState<GeoResult | null>(null);
  const [forecast, setForecast] = useState<ForecastResponse | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown | null>(null);

  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const term = kaupunki.trim();

    if (term.length === 0) {
      setLocation(null);
      setForecast(null);
      setError(null);
      return;
    }

    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    (async () => {
      try {
        setLoading(true);
        setError(null);

        const geoUrl = buildGeoUrl(term);
        const geoRes = await fetch(geoUrl, { signal: controller.signal });

        if (!geoRes.ok) throw new Error(`Geocoding failed: ${geoRes.status}`);
        const geoJson = (await geoRes.json()) as GeoResponse;

        const first = Array.isArray(geoJson.results) ? geoJson.results[0] : null;

        if (!first) {
          setLocation(null);
          setForecast(null);
          setError(new Error('Kaupunki ei lyöty kirjoita oikein kiitos '));
          return;
        }

        setLocation(first);

        const forecastUrl = buildForecastUrl(first.latitude, first.longitude);
        const wRes = await fetch(forecastUrl, { signal: controller.signal });

        if (!wRes.ok) throw new Error(`Forecast failed: ${wRes.status}`);
        const wJson = (await wRes.json()) as ForecastResponse;

        setForecast(wJson);
      } catch (err: any) {
        if (err?.name === 'AbortError') return;
        setError(err);
      } finally {
        setLoading(false);
      }
    })();

    return () => {
      controller.abort();
    };
  }, [kaupunki]);

  return { kaupunki, setkaupunki, location, forecast, loading, error } as const;
}