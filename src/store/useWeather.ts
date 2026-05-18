import { useState, useEffect } from 'react';
import type { RealWeather } from '../types';
import { getWeatherCondition } from './atmosphere';

interface UseWeatherReturn {
  weather: RealWeather | null;
  weatherCondition: 'clear' | 'cloudy' | 'rainy' | 'snowy';
  loading: boolean;
  error: string | null;
}

const WMO_DESCRIPTIONS: Record<number, string> = {
  0: '맑음', 1: '대체로 맑음', 2: '구름 조금', 3: '흐림',
  45: '안개', 48: '짙은 안개',
  51: '이슬비', 53: '이슬비', 55: '강한 이슬비',
  61: '가벼운 비', 63: '비', 65: '강한 비',
  71: '가벼운 눈', 73: '눈', 75: '강한 눈', 77: '싸락눈',
  80: '소나기', 81: '강한 소나기', 82: '폭우',
  85: '가벼운 눈 소나기', 86: '강한 눈 소나기',
  95: '뇌우', 96: '우박 뇌우', 99: '강한 우박 뇌우',
};

export function useWeather(): UseWeatherReturn {
  const [weather, setWeather] = useState<RealWeather | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchWeather() {
      try {
        // 1. Get user's geolocation
        const position = await new Promise<GeolocationPosition>((resolve, reject) =>
          navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 8000 })
        );

        const { latitude, longitude } = position.coords;

        // 2. Reverse geocode city name (nominatim - free, no key)
        const geoRes = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&accept-language=ko`,
          { headers: { 'User-Agent': 'CafeDiary/1.0' } }
        );
        const geoData = await geoRes.json();
        const city =
          geoData.address?.city ||
          geoData.address?.town ||
          geoData.address?.village ||
          geoData.address?.county ||
          '현재 위치';

        // 3. Fetch weather from Open-Meteo (free, no API key needed)
        const weatherRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
          `&current=temperature_2m,relative_humidity_2m,weather_code` +
          `&timezone=auto&forecast_days=1`
        );
        const weatherData = await weatherRes.json();
        const current = weatherData.current;
        const code: number = current.weather_code;

        setWeather({
          temp: Math.round(current.temperature_2m),
          condition: WMO_DESCRIPTIONS[code] || '알 수 없음',
          description: WMO_DESCRIPTIONS[code] || '',
          humidity: current.relative_humidity_2m,
          city,
          weatherCode: code,
        });
      } catch (err) {
        // Geolocation denied or API error — fallback gracefully
        setError('날씨 정보를 불러올 수 없어요');
        // Still set a sensible default so UI doesn't break
        setWeather(null);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, []);

  const weatherCondition = weather ? getWeatherCondition(weather.weatherCode) : 'clear';

  return { weather, weatherCondition, loading, error };
}
