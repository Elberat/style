import { useState } from 'react';
import WeatherSelector from '../WeatherSelector';

export default function WeatherSelectorExample() {
  const [weather, setWeather] = useState<'hot' | 'warm' | 'cool' | 'cold'>('warm');
  
  return (
    <div className="w-80 p-4 bg-background">
      <WeatherSelector selected={weather} onChange={setWeather} />
    </div>
  );
}
