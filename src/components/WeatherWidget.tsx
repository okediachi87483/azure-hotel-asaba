import { useState, useEffect } from 'react';
import { Sun, Waves, Compass, CloudSun, Sunset, Star } from 'lucide-react';

interface WeatherData {
  location: string;
  condition: string;
  temperatureCelsius: number;
  waterTemperatureCelsius: number;
  windSpeedKnots: number;
  uvIndex: string;
  yachtCruisingIndex: string;
  yachtsCountInBay: number;
}

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/weather')
      .then(res => res.json())
      .then(data => {
        setWeather(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching weather:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="animate-pulse flex items-center gap-2 text-xs font-mono text-gold-300">
        <Sun className="h-3 w-3 animate-spin" />
        <span>Syncing Cap-Ferrat climate...</span>
      </div>
    );
  }

  if (!weather) return null;

  const getIcon = (condition: string) => {
    const cond = condition.toLowerCase();
    if (cond.includes('sun') && cond.includes('set')) return <Sunset className="h-4 w-4 text-gold-400" />;
    if (cond.includes('clear') || cond.includes('star')) return <Star className="h-4 w-4 text-gold-300 fill-gold-400" />;
    if (cond.includes('cloud')) return <CloudSun className="h-4 w-4 text-gold-300" />;
    return <Sun className="h-4 w-4 text-gold-400 animate-spin" style={{ animationDuration: '30s' }} />;
  };

  return (
    <div className="flex items-center gap-4 bg-navy-900/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-gold-400/20 text-xs font-mono" id="weather-badge">
      <div className="flex items-center gap-1.5 text-gold-200">
        {getIcon(weather.condition)}
        <span className="font-semibold">{weather.temperatureCelsius}°C</span>
      </div>
      
      <div className="hidden md:flex items-center gap-1.5 text-navy-200 border-l border-gold-400/20 pl-3">
        <Waves className="h-3.5 w-3.5 text-blue-300" />
        <span>Sea: {weather.waterTemperatureCelsius}°C</span>
      </div>

      <div className="hidden lg:flex items-center gap-1.5 text-navy-200 border-l border-gold-400/20 pl-3">
        <Compass className="h-3.5 w-3.5 text-gold-400 animate-pulse" />
        <span className="text-gold-300">{weather.yachtCruisingIndex}</span>
      </div>
    </div>
  );
}
