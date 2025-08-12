import React, { useState } from 'react'
import SearchBar from '../../components/SearchBar';
import WeatherCard from '../../components/WeatherCard';

const Home = () => {
      const [weatherData, setWeatherData] = useState(null);
      const [loading, setLoading] = useState(false);
      const [error, setError] = useState(null);

      const handleSearch = async (location) => {
        try {
          setLoading(true);
          setError(null);

          const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=${
              import.meta.env.VITE_APP_WEATHER_API_KEY
            }`
          );

          if (!response.ok) {
            throw new Error("Location not found");
          }

          const data = await response.json();
          setWeatherData(data);
        } catch (err) {
            console.log(err);
            
          setError(err.message);
          setWeatherData(null);
        } finally {
          setLoading(false);
        }
      };


  return (
      <div className="app">
        <h1>Weather App</h1>
        <SearchBar onSearch={handleSearch} />

        {loading && <div className="loading">Loading...</div>}
        {error && <div className="error">{error}</div>}
        {weatherData && <WeatherCard data={weatherData} />}
      </div>
  );
}

export default Home