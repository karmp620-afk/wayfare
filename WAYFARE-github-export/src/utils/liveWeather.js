// Live weather lookup via Open-Meteo (free, no API key required)
// Falls back cleanly to curated seasonal snapshot when offline or unavailable.

const WEATHER_CODE_MAP = {
  0: { label: 'Clear Sky', icon: 'sun' },
  1: { label: 'Mainly Clear', icon: 'sun' },
  2: { label: 'Partly Cloudy', icon: 'partly' },
  3: { label: 'Overcast', icon: 'cloud' },
  45: { label: 'Misty', icon: 'cloud' },
  48: { label: 'Rime Fog', icon: 'cloud' },
  51: { label: 'Light Drizzle', icon: 'rain' },
  53: { label: 'Drizzle', icon: 'rain' },
  55: { label: 'Heavy Drizzle', icon: 'rain' },
  61: { label: 'Light Rain', icon: 'rain' },
  63: { label: 'Rain', icon: 'rain' },
  65: { label: 'Heavy Rain', icon: 'rain' },
  71: { label: 'Light Snow', icon: 'snow' },
  73: { label: 'Snowfall', icon: 'snow' },
  75: { label: 'Heavy Snow', icon: 'snow' },
  80: { label: 'Rain Showers', icon: 'rain' },
  95: { label: 'Thunderstorm', icon: 'rain' },
};

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export async function fetchLiveWeather(lat, lon) {
  if (typeof lat !== 'number' || typeof lon !== 'number') return null;
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation_probability,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.current) return null;

    const codeInfo = WEATHER_CODE_MAP[data.current.weather_code] || { label: 'Pleasant', icon: 'partly' };
    const forecast = (data.daily?.time || []).map((iso, i) => {
      const d = new Date(iso + 'T00:00:00');
      const dc = WEATHER_CODE_MAP[data.daily.weather_code[i]] || { icon: 'partly' };
      return {
        day: DAY_NAMES[d.getDay()],
        icon: dc.icon,
        high: Math.round(data.daily.temperature_2m_max[i]),
        low: Math.round(data.daily.temperature_2m_min[i]),
      };
    });

    return {
      isLive: true,
      tempC: Math.round(data.current.temperature_2m),
      feelsLike: Math.round(data.current.apparent_temperature),
      condition: codeInfo.label,
      icon: codeInfo.icon,
      humidity: `${Math.round(data.current.relative_humidity_2m)}%`,
      wind: `${Math.round(data.current.wind_speed_10m)} km/h`,
      rainChance: `${data.current.precipitation_probability ?? 0}%`,
      forecast: forecast.length === 5 ? forecast : null,
    };
  } catch {
    return null;
  }
}
