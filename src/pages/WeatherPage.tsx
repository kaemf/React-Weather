import { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Typography,
  IconButton,
  Stack,
  CircularProgress,
  Alert
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { fetchWeatherByCity } from "../api/weather"; // Убедитесь, что этот API работает корректно
import "./assets/style.css"; // Убедитесь, что файл стилей существует
import { cacheWeather, getCachedWeather } from '../utils/cache';

interface WeatherData {
  name: string;
  main: {
    temp: number;
  };
  weather: {
    description: string;
    icon: string;
  }[];
  dt: number; // UNIX timestamp
}

const WeatherPage = () => {
  const [city, setCity] = useState('Kyiv');
  const [query, setQuery] = useState('Kyiv');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (query) {
      const cachedWeather = getCachedWeather(query);
      if (cachedWeather) {
        setWeather(cachedWeather);
        setError(null);
      } else {
        setLoading(true);
        fetchWeatherByCity(query)
          .then((data) => {
            setWeather(data);
            cacheWeather(query, data);
            setError(null);
          })
          .catch(() => setError('City not found'))
          .finally(() => setLoading(false));
      }
    }
  }, [query]);

  const handleSearch = () => {
    if (city.trim()) {
      setQuery(city.trim());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && city.trim()) {
      setQuery(city.trim());
    }
  };

  const getFormattedTime = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString();
  };

  return (
    <Box sx={{ maxWidth: 400, mx: 'auto', mt: 5, p: 3, borderRadius: 2, boxShadow: 3 }}>
      <Stack direction="row" spacing={1} alignItems="center">
        <TextField
          fullWidth
          label="Enter city"
          variant="outlined"
          value={city}
          onChange={(e) => setCity(e.target.value)} 
          onKeyDown={handleKeyPress}
          error={!!error}
        />
        <IconButton color="primary" onClick={handleSearch}>
          <SearchIcon />
        </IconButton>
      </Stack>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error" sx={{ mt: 3 }}>
          {error}
        </Alert>
      ) : weather ? (
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Typography variant="h4" gutterBottom>
            {weather.name}
          </Typography>

          <Typography variant="h2">
            {Math.round(weather.main.temp)}°C
          </Typography>

          <Typography variant="h6" sx={{ mt: 1 }}>
            {weather.weather[0].description}
          </Typography>

          <Box
            component="img"
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon"
            sx={{ width: 100, height: 100, mx: 'auto', my: 2 }}
          />

          <Typography variant="body2" color="text.secondary">
            Last updated: {getFormattedTime(weather.dt)}
          </Typography>
        </Box>
      ) : (
        <Typography sx={{ mt: 3 }} color="text.secondary">
          Enter a city to get weather data.
        </Typography>
      )}
    </Box>
  );
};

export default WeatherPage;
