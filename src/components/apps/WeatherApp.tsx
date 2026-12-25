import React, { useState, useEffect } from 'react';
import { X, Search, Sun, Cloud, CloudRain, Wind, Droplets, Compass, Thermometer } from 'lucide-react';
import { playPlushPop, triggerHaptic } from '../../utils/audio';

interface WeatherAppProps {
  onClose: () => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

export const WeatherApp: React.FC<WeatherAppProps> = ({ onClose, soundEffects, hapticFeedback }) => {
  const [city, setCity] = useState('San Francisco');
  const [searchQuery, setSearchQuery] = useState('');
  const [temp, setTemp] = useState(21);
  const [condition, setCondition] = useState('Partly Cloudy');
  const [humidity, setHumidity] = useState(68);
  const [wind, setWind] = useState(14);
  const [loading, setLoading] = useState(false);

  const fetchWeatherForCity = async (cityName: string) => {
    try {
      setLoading(true);
      // Geocoding via Open-Meteo
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`
      );
      if (geoRes.ok) {
        const geoData = await geoRes.json();
        if (geoData.results && geoData.results.length > 0) {
          const res = geoData.results[0];
          setCity(res.name);
          const weatherRes = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${res.latitude}&longitude=${res.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`
          );
          if (weatherRes.ok) {
            const wData = await weatherRes.json();
            if (wData.current) {
              setTemp(Math.round(wData.current.temperature_2m));
              setHumidity(wData.current.relative_humidity_2m || 65);
              setWind(Math.round(wData.current.wind_speed_10m || 10));
              const code = wData.current.weather_code;
              if (code === 0) setCondition('Clear Sky');
              else if (code <= 3) setCondition('Partly Cloudy');
              else if (code <= 67) setCondition('Light Rain');
              else setCondition('Cloudy');
            }
          }
        }
      }
    } catch {
      // Fallback
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeatherForCity('San Francisco');
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    playPlushPop(soundEffects);
    triggerHaptic(20, hapticFeedback);
    fetchWeatherForCity(searchQuery.trim());
    setSearchQuery('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#255C41] text-[#FFF9EE] flex flex-col justify-between p-5 select-none font-['Fredoka',sans-serif] overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black plush-text-3d">Plush Weather</h2>
        <button
          onClick={onClose}
          className="w-10 h-10 rounded-2xl bg-white/15 hover:bg-white/25 active:scale-95 flex items-center justify-center text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Search Input */}
      <form onSubmit={handleSearch} className="my-3 flex gap-2">
        <div className="flex-1 relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search city (e.g. Tokyo, Paris, Delhi)..."
            className="w-full py-2.5 pl-10 pr-4 rounded-2xl bg-white/15 border border-white/20 text-white placeholder-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
          />
          <Search className="w-4 h-4 text-white/60 absolute left-3.5 top-3" />
        </div>
        <button
          type="submit"
          className="px-4 py-2.5 rounded-2xl bg-emerald-300 text-emerald-950 font-bold text-sm active:scale-95 shadow"
        >
          Go
        </button>
      </form>

      {/* Current Weather Card */}
      <div className="plush-card p-6 my-2 bg-[#2D6E4E]/85 border border-[#7FD4A7]/30 text-center flex flex-col items-center">
        <span className="text-xs font-bold text-emerald-200 uppercase tracking-widest">
          {city}
        </span>
        <div className="my-3 p-4 rounded-full bg-white/20 shadow-inner">
          {condition.includes('Rain') ? (
            <CloudRain className="w-16 h-16 text-blue-200 animate-pulse" />
          ) : condition.includes('Clear') ? (
            <Sun className="w-16 h-16 text-amber-300 animate-spin-slow" />
          ) : (
            <Cloud className="w-16 h-16 text-white" />
          )}
        </div>
        <span className="text-6xl font-black plush-text-3d text-white">{temp}°C</span>
        <p className="text-lg font-bold text-emerald-100 mt-1">{condition}</p>
        <p className="text-xs text-white/70">High: {temp + 4}° • Low: {temp - 3}°</p>
      </div>

      {/* Weather Stats Grid */}
      <div className="grid grid-cols-3 gap-3 my-2">
        <div className="plush-card p-3 bg-black/20 text-center">
          <Wind className="w-5 h-5 text-emerald-300 mx-auto mb-1" />
          <span className="text-xs text-white/70">Wind</span>
          <p className="text-sm font-bold">{wind} km/h</p>
        </div>
        <div className="plush-card p-3 bg-black/20 text-center">
          <Droplets className="w-5 h-5 text-cyan-300 mx-auto mb-1" />
          <span className="text-xs text-white/70">Humidity</span>
          <p className="text-sm font-bold">{humidity}%</p>
        </div>
        <div className="plush-card p-3 bg-black/20 text-center">
          <Thermometer className="w-5 h-5 text-amber-300 mx-auto mb-1" />
          <span className="text-xs text-white/70">Feels Like</span>
          <p className="text-sm font-bold">{temp + 1}°C</p>
        </div>
      </div>

      {/* 5-Day Forecast */}
      <div className="plush-card p-4 bg-black/20 my-2">
        <h4 className="text-xs font-bold text-emerald-200 uppercase tracking-wider mb-2">
          Weekly Forecast
        </h4>
        <div className="space-y-2 text-xs">
          {[
            { day: 'Tomorrow', icon: <Sun className="w-4 h-4 text-amber-300" />, h: temp + 2, l: temp - 2 },
            { day: 'Wednesday', icon: <Cloud className="w-4 h-4 text-white" />, h: temp + 1, l: temp - 4 },
            { day: 'Thursday', icon: <CloudRain className="w-4 h-4 text-blue-300" />, h: temp - 2, l: temp - 5 },
            { day: 'Friday', icon: <Sun className="w-4 h-4 text-amber-300" />, h: temp + 3, l: temp - 1 },
          ].map((f, i) => (
            <div key={i} className="flex items-center justify-between py-1 border-b border-white/10">
              <span className="w-24">{f.day}</span>
              <div className="flex-1 flex justify-center">{f.icon}</div>
              <span className="font-mono">
                {f.h}° / <span className="text-white/60">{f.l}°</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
