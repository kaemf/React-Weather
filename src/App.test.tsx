import App from './App';
import { fetchWeatherByCity } from './api/weather';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import WeatherPage from './pages/WeatherPage';
import { getCachedWeather, cacheWeather } from './utils/cache';

jest.mock('./api/weather');

describe('fetchWeatherByCity', () => {
  it('fetches weather data successfully', async () => {
    const mockData = {
      name: 'Kyiv',
      main: { temp: 20 },
      weather: [{ description: 'clear sky', icon: '01d' }],
      dt: 1618329075,
    };
    (fetchWeatherByCity as jest.Mock).mockResolvedValue(mockData);

    const data = await fetchWeatherByCity('Kyiv');
    expect(data).toEqual(mockData);
  });

  it('handles error when city not found', async () => {
    (fetchWeatherByCity as jest.Mock).mockRejectedValue(new Error('City not found'));

    try {
      await fetchWeatherByCity('InvalidCity');
    } catch (error: any) {
      expect(error.message).toBe('City not found');
    }
  });
});


jest.mock('./utils/cache');

describe('cacheWeather', () => {
  it('caches weather data successfully', () => {
    const weatherData = { name: 'Kyiv', main: { temp: 20 }, weather: [{ description: 'clear sky', icon: '01d' }] };
    
    cacheWeather('Kyiv', weatherData);
    
    expect(getCachedWeather('Kyiv')).toEqual(weatherData);
  });
});

jest.mock('./api/weather');

describe('WeatherPage Component', () => {
  it('displays weather data correctly when API call is successful', async () => {
    const mockWeatherData = {
      name: 'Kyiv',
      main: { temp: 20 },
      weather: [{ description: 'clear sky', icon: '01d' }],
      dt: 1618329075,
    };
    (fetchWeatherByCity as jest.Mock).mockResolvedValue(mockWeatherData);

    render(<WeatherPage />);

    fireEvent.change(screen.getByLabelText(/enter city/i), { target: { value: 'Kyiv' } });
    fireEvent.click(screen.getByRole('button')); // Кликаем на кнопку поиска

    await waitFor(() => expect(screen.getByText(/Kyiv/)).toBeInTheDocument());
    expect(screen.getByText(/20°C/)).toBeInTheDocument();
    expect(screen.getByText(/clear sky/)).toBeInTheDocument();
  });

  it('shows an error message when the city is not found', async () => {
    (fetchWeatherByCity as jest.Mock).mockRejectedValue(new Error('City not found'));

    render(<WeatherPage />);

    fireEvent.change(screen.getByLabelText(/enter city/i), { target: { value: 'InvalidCity' } });
    fireEvent.click(screen.getByRole('button')); // Кликаем на кнопку поиска

    await waitFor(() => expect(screen.getByText(/City not found/)).toBeInTheDocument());
  });
});