import React, { useState, useEffect } from 'react';
import { ThemeConfig } from '../../types';
import { Sun, CloudRain, Cloud, CloudSun, Wind, RefreshCw } from 'lucide-react';

interface WeatherWidgetProps {
  theme: ThemeConfig;
  language: 'en' | 'hi';
  onOpenWeatherApp: () => void;
  onPressFeedback: () => void;
}

export const WeatherWidget: React.FC<WeatherWidgetProps> = ({
  theme,
  language,
  onOpenWeatherApp,
  onPressFeedback,
}) => {
  const [temp, setTemp] = useState<number>(23);
  const [condition, setCondition] = useState<string>('Partly Cloudy');
  const [city, setCity] = useState<string>('San Francisco');
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    // Attempt to fetch real weather from Open-Meteo
    const fetchWeather = async () => {
      try {
        setLoading(true);
        // Default coordinates: New York / or use geolocation if granted
        let lat = 40.7128;
        let lon = -74.0060;
        let cityName = 'New York';

        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            async (position) => {
              lat = position.coords.latitude;
              lon = position.coords.longitude;
              cityName = 'Local Area';
              loadMeteo(lat, lon, cityName);
            },
            () => {
              loadMeteo(lat, lon, cityName);
            },
            { timeout: 5000 }
          );
        } else {
          loadMeteo(lat, lon, cityName);
        }
      } catch {
        setLoading(false);
      }
    };

    const loadMeteo = async (latitude: number, longitude: number, place: string) => {
      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`
        );
        if (res.ok) {
          const data = await res.json();
          if (data.current) {
            setTemp(Math.round(data.current.temperature_2m));
            const code = data.current.weather_code;
            if (code === 0) setCondition('Clear Sky');
            else if (code <= 3) setCondition('Partly Cloudy');
            else if (code <= 67) setCondition('Gentle Rain');
            else setCondition('Cloudy');
            setCity(place);
          }
        }
      } catch {
        // Fallback gracefully to default
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  const getWeatherIcon = () => {
    if (condition.includes('Rain')) {
      return <CloudRain className="w-8 h-8 text-blue-200 animate-pulse" />;
    }
    if (condition.includes('Clear')) {
      return <Sun className="w-8 h-8 text-amber-300 animate-spin-slow" />;
    }
    if (condition.includes('Cloudy')) {
      return <Cloud className="w-8 h-8 text-white/90" />;
    }
    return <CloudSun className="w-8 h-8 text-amber-200" />;
  };

  return (
    <div
      onClick={() => {
        onPressFeedback();
        onOpenWeatherApp();
      }}
      className={`plush-card h-full p-4 flex flex-col justify-between cursor-pointer border ${theme.cardBorder} ${theme.cardBg} select-none transition-transform hover:scale-[1.02] active:scale-[0.98]`}
    >
      <div className="flex items-center justify-between">
        <div className="p-2 rounded-2xl bg-white/20 shadow-inner backdrop-blur-sm">
          {getWeatherIcon()}
        </div>
        <div className="text-right">
          <span className={`text-2xl font-black plush-text-3d ${theme.cardText}`}>
            {temp}°C
          </span>
          <p className="text-[11px] font-semibold text-white/80">
            H: {temp + 3}° L: {temp - 4}°
          </p>
        </div>
      </div>

      <div className="mt-2">
        <div className="flex items-center justify-between">
          <p className={`text-xs font-semibold ${theme.cardText} truncate`}>
            {language === 'hi' ? (condition === 'Clear Sky' ? 'साफ़ आसमान' : 'हल्के बादल') : condition}
          </p>
          {loading && <RefreshCw className="w-3 h-3 text-white/70 animate-spin" />}
        </div>
        <div className="flex items-center gap-1 mt-0.5 text-[11px] text-white/75">
          <Wind className="w-3 h-3" />
          <span className="truncate">{city}</span>
        </div>
      </div>
    </div>
  );
};
