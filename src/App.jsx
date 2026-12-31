
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";

import {
  Cloud,
  CloudRain,
  Sun,
  Moon,
  CloudSnow,
  Wind,
  Droplets,
  Thermometer,
  MapPin,
  Sunrise,
  Sunset,
  CalendarDays,
  Clock,
  Gauge,
  CloudSun,
} from "lucide-react";

import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [liveTime, setLiveTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setLiveTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDate = (timeZone, options) => {
    try {
      return new Intl.DateTimeFormat("en-US", {
        ...options,
        timeZone,
      }).format(liveTime);
    } catch {
      return "--";
    }
  };

  // Open-Meteo sunrise/sunset values are local city times.
  // Format directly to avoid browser timezone conversion.
  const formatSunTime = (value) => {
    if (!value) return "--";

    const match = value.match(/T(\d{2}):(\d{2})/);

    if (!match) return "--";

    const hours = Number(match[1]);
    const minutes = Number(match[2]);

    const period = hours >= 12 ? "PM" : "AM";
    const displayHours = hours % 12 || 12;

    return `${String(displayHours).padStart(2, "0")}:${String(
      minutes
    ).padStart(2, "0")} ${period}`;
  };

  const handleSearch = async (city) => {
    if (!city?.trim()) {
      setError("Please enter a city name.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setWeather(null);

      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          city.trim()
        )}&count=1&language=en&format=json`
      );

      if (!geoResponse.ok) {
        throw new Error("Unable to search city.");
      }

      const geoData = await geoResponse.json();

      if (!geoData.results?.length) {
        throw new Error("City not found. Please try another city.");
      }

      const location = geoData.results[0];

      const weatherUrl =
        "https://api.open-meteo.com/v1/forecast" +
        `?latitude=${location.latitude}` +
        `&longitude=${location.longitude}` +
        "&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,pressure_msl,cloud_cover,wind_direction_10m" +
        "&daily=sunrise,sunset" +
        "&timezone=auto" +
        "&forecast_days=1";

      const weatherResponse = await fetch(weatherUrl);

      if (!weatherResponse.ok) {
        throw new Error("Unable to fetch weather data.");
      }

      const data = await weatherResponse.json();

      if (!data.current || !data.daily) {
        throw new Error("Weather data is unavailable.");
      }

      setWeather({
        city: location.name,
        country: location.country,
        timezone: data.timezone,

        temperature: data.current.temperature_2m,
        feelsLike: data.current.apparent_temperature,
        humidity: data.current.relative_humidity_2m,
        wind: data.current.wind_speed_10m,
        windDirection: data.current.wind_direction_10m,
        pressure: data.current.pressure_msl,
        clouds: data.current.cloud_cover,
        precipitation: data.current.precipitation,

        code: data.current.weather_code,
        isDay: data.current.is_day === 1,

        apiTime: data.current.time,
        sunrise: data.daily.sunrise?.[0],
        sunset: data.daily.sunset?.[0],
      });
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const getWeather = (code) => {
    const conditions = {
      0: "Clear Sky",
      1: "Mainly Clear",
      2: "Partly Cloudy",
      3: "Overcast",
      45: "Fog",
      48: "Depositing Rime Fog",
      51: "Light Drizzle",
      53: "Moderate Drizzle",
      55: "Dense Drizzle",
      61: "Slight Rain",
      63: "Moderate Rain",
      65: "Heavy Rain",
      71: "Slight Snow",
      73: "Moderate Snow",
      75: "Heavy Snow",
      77: "Snow Grains",
      80: "Rain Showers",
      81: "Moderate Showers",
      82: "Heavy Showers",
      85: "Snow Showers",
      86: "Heavy Snow Showers",
      95: "Thunderstorm",
      96: "Thunderstorm with Hail",
      99: "Heavy Thunderstorm",
    };

    return conditions[code] || "Unknown Conditions";
  };

  const getIcon = (code, isDay) => {
    if (!isDay && [0, 1].includes(code)) return Moon;
    if ([0, 1].includes(code)) return Sun;
    if (code === 2) return CloudSun;

    if (
      [51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99].includes(code)
    ) {
      return CloudRain;
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
      return CloudSnow;
    }

    return Cloud;
  };

  const WeatherIcon = weather
    ? getIcon(weather.code, weather.isDay)
    : Cloud;

  return (
    <>
      <Navbar />

      <main className="weather-container">

        <div className="page-intro">
          <span className="eyebrow">WEATHER INTELLIGENCE</span>
          <h1>Weather Dashboard</h1>
          <p>
            Real-time weather conditions and atmospheric insights
            around the world.
          </p>
        </div>

        <SearchBar onSearch={handleSearch} />

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Fetching weather information...</p>
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {weather && !loading && (
          <section className="premium-dashboard">

            {/* Dashboard Header */}
            <div className="dashboard-top">
              <div>
                <span className="eyebrow">CURRENT LOCATION</span>
                <h2>
                  <MapPin size={21} />
                  {weather.city}, {weather.country}
                </h2>
              </div>

              <div className={`status-pill ${weather.isDay ? "day" : "night"}`}>
                <span className="status-dot"></span>
                {weather.isDay ? "DAY CONDITIONS" : "NIGHT CONDITIONS"}
              </div>
            </div>

            {/* Live Date and Time */}
            <div className="dashboard-date">

              <div>
                <CalendarDays size={19} />
                <span>
                  {formatDate(weather.timezone, {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>

              <div>
                <Clock size={19} />
                <strong>
                  {formatDate(weather.timezone, {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                    hour12: true,
                  })}
                </strong>
                <span>Local Time</span>
              </div>

              <div>
                {weather.isDay ? <Sun size={19} /> : <Moon size={19} />}
                <span>{weather.isDay ? "Day Time" : "Night Time"}</span>
              </div>

            </div>

            {/* Main Weather */}
            <div className="hero-weather">

              <div className="hero-left">
                <span className="weather-label">CURRENT TEMPERATURE</span>

                <h1>{weather.temperature}°</h1>

                <h3>{getWeather(weather.code)}</h3>

                <p>
                  Feels like {weather.feelsLike}°C
                </p>
              </div>

              <div className="hero-icon">
                <WeatherIcon size={115} strokeWidth={1.2} />
              </div>

            </div>

            {/* Sunrise and Sunset */}
            <div className="section-heading">
              <div>
                <span className="eyebrow">SOLAR INFORMATION</span>
                <h3>Sunrise & Sunset</h3>
              </div>
              <span>Local city time</span>
            </div>

            <div className="solar-grid">

              <div className="solar-card sunrise-card">
                <div className="solar-icon">
                  <Sunrise size={30} />
                </div>

                <div>
                  <span>Sunrise</span>
                  <h3>{formatSunTime(weather.sunrise)}</h3>
                </div>
              </div>

              <div className="solar-card sunset-card">
                <div className="solar-icon">
                  <Sunset size={30} />
                </div>

                <div>
                  <span>Sunset</span>
                  <h3>{formatSunTime(weather.sunset)}</h3>
                </div>
              </div>

            </div>

            {/* Weather Details */}
            <div className="section-heading">
              <div>
                <span className="eyebrow">ATMOSPHERIC CONDITIONS</span>
                <h3>Weather Details</h3>
              </div>
              <span>Live observations</span>
            </div>

            <div className="premium-details">

              <div className="premium-detail">
                <Thermometer size={25} />
                <span>Feels Like</span>
                <strong>{weather.feelsLike}°C</strong>
              </div>

              <div className="premium-detail">
                <Droplets size={25} />
                <span>Humidity</span>
                <strong>{weather.humidity}%</strong>
              </div>

              <div className="premium-detail">
                <Wind size={25} />
                <span>Wind Speed</span>
                <strong>{weather.wind} km/h</strong>
              </div>

              <div className="premium-detail">
                <Cloud size={25} />
                <span>Cloud Cover</span>
                <strong>{weather.clouds}%</strong>
              </div>

              <div className="premium-detail">
                <Gauge size={25} />
                <span>Atmospheric Pressure</span>
                <strong>{weather.pressure} hPa</strong>
              </div>

              <div className="premium-detail">
                <Droplets size={25} />
                <span>Precipitation</span>
                <strong>{weather.precipitation} mm</strong>
              </div>

            </div>

            {/* Footer */}
            <div className="dashboard-footer">
              <span>Weather data powered by Open-Meteo</span>
              <span>Timezone: {weather.timezone}</span>
              <span>Observation: {weather.apiTime}</span>
            </div>

          </section>
        )}

        {!weather && !loading && !error && (
          <div className="empty-state">
            <CloudSun size={55} />
            <h2>Discover Weather Around the World</h2>
            <p>Search any city to explore its current weather conditions.</p>
          </div>
        )}

      </main>
    </>
  );
}

export default App;
