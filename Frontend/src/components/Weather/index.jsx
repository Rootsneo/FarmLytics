import React, { useState, useEffect } from 'react';
import Cookies from "js-cookie";
import { Search, MapPin, Wind, Droplets, Sun, CloudRain, Cloud, CloudSun, CloudLightning, Loader2, Thermometer } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from "../Sidebar"; // Ensure path matches your structure
import './index.css';

const Weather = () => {
  const [query, setQuery] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 1. Map Open-Meteo codes to Lucide Icons
  const getWeatherIcon = (code, size = 20) => {
    if (code === 0) return <Sun size={size} className="icon-sun" />;
    if (code <= 3) return <CloudSun size={size} className="icon-cloud" />;
    if (code >= 51 && code <= 67) return <CloudRain size={size} className="icon-rain" />;
    if (code >= 95) return <CloudLightning size={size} className="icon-storm" />;
    return <Cloud size={size} className="icon-cloud" />;
  };

  // 2. Main Fetch Logic (Geo + Weather)
  const fetchWeather = async (locationName) => {
    if (!locationName) return;
    setLoading(true);
    setError(null);
    try {
      // Nominatim Geocoding
      const geoRes = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(locationName)}&format=json&limit=1`,
        { headers: { 'User-Agent': 'FarmLytics-App' } }
      );
      const geoData = await geoRes.json();
      if (!geoData.length) throw new Error("Location not found");

      const { lat, lon, display_name } = geoData[0];
      const cityName = display_name.split(',')[0];

      // Open-Meteo Forecast
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=auto`
      );
      const data = await weatherRes.json();

      setWeatherData({
        city: cityName,
        temp: Math.round(data.current_weather.temperature),
        conditionCode: data.current_weather.weathercode,
        wind: data.current_weather.windspeed,
        forecast: data.daily.time.slice(1, 5).map((time, i) => ({
          day: new Date(time).toLocaleDateString('en-US', { weekday: 'short' }),
          temp: Math.round(data.daily.temperature_2m_max[i + 1]),
          code: data.daily.weathercode[i + 1]
        }))
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 3. Initial Load: Get User Location -> Fetch Weather
  useEffect(() => {
    const initializeWeather = async () => {
      const token = Cookies.get("token");
      let defaultCity = "Thane"; // Fallback

      if (token) {
        try {
          const response = await fetch("http://localhost:5000/api/auth/profile", {
            headers: { "Authorization": `Bearer ${token}` }
          });
          if (response.ok) {
            const data = await response.json();
            if (data.location) defaultCity = data.location;
          }
        } catch (err) {
          console.error("Profile fetch error:", err);
        }
      }
      fetchWeather(defaultCity);
    };

    initializeWeather();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) fetchWeather(query);
  };

  return (
    <div className="home-container weather-page-bg">
      <Sidebar />
      <div className="home-content">
        <header className="weather-header">
          <div className="header-left">
            <h1 className="main-heading">Weather Forecast</h1>
            <p className="sub-text">Environmental insights for optimized crop management.</p>
          </div>
          
          <form onSubmit={handleSearch} className="search-bar-modern">
            <Search className="search-icon" size={18} />
            <input 
              type="text" 
              placeholder="Search location..." 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" disabled={loading} className="search-btn">
              {loading ? <Loader2 className="animate-spin" size={18} /> : "Search"}
            </button>
          </form>
        </header>

        {error && <div className="error-banner">⚠️ {error}</div>}

        <AnimatePresence mode="wait">
          {weatherData && !loading && (
            <motion.div 
              key={weatherData.city}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="weather-layout"
            >
              {/* Main Current Weather Card */}
              <div className="hero-weather-card">
                <div className="hero-details">
                  <div className="location-chip">
                    <MapPin size={14} /> {weatherData.city}
                  </div>
                  <div className="hero-temp">
                    <h1>{weatherData.temp}°<span>C</span></h1>
                    <p>Real-time Conditions</p>
                  </div>
                </div>
                <div className="hero-visual">
                  {getWeatherIcon(weatherData.conditionCode, 110)}
                </div>
              </div>

              {/* Stats Tiles */}
              <div className="weather-stats-row">
                <div className="stat-tile">
                  <div className="stat-icon-wrapper wind"><Wind size={22} /></div>
                  <div className="stat-text">
                    <span>Wind Speed</span>
                    <p>{weatherData.wind} km/h</p>
                  </div>
                </div>
                <div className="stat-tile">
                  <div className="stat-icon-wrapper humidity"><Droplets size={22} /></div>
                  <div className="stat-text">
                    <span>Viability</span>
                    <p>Optimal Range</p>
                  </div>
                </div>
                <div className="stat-tile">
                  <div className="stat-icon-wrapper surface"><Thermometer size={22} /></div>
                  <div className="stat-text">
                    <span>Surface</span>
                    <p>{weatherData.temp + 1}°C</p>
                  </div>
                </div>
              </div>

              {/* Forecast Section */}
              <div className="forecast-glass-section">
                <h3>Upcoming Days</h3>
                <div className="forecast-flex">
                  {weatherData.forecast.map((item, index) => (
                    <div key={index} className="forecast-tile">
                      <span className="forecast-day">{item.day}</span>
                      {getWeatherIcon(item.code, 30)}
                      <span className="forecast-temp">{item.temp}°C</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Weather;