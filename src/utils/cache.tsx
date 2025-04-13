const CACHE_KEY_PREFIX = "weather_";

export const getCachedWeather = (city: string) => {
  const item = localStorage.getItem(CACHE_KEY_PREFIX + city.toLowerCase());
  if (!item) return null;

  const { data, timestamp } = JSON.parse(item);
  const isExpired = Date.now() - timestamp > 5 * 60 * 1000; // 5 min

  return isExpired ? null : data;
};

export const cacheWeather = (city: string, data: any) => {
  localStorage.setItem(
    CACHE_KEY_PREFIX + city.toLowerCase(),
    JSON.stringify({ data, timestamp: Date.now() })
  );
};
