import React, { useState } from "react";
import axios from "axios";
import "./App.css";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import Forecast from "./components/Forecast";
import AirQuality from "./components/AirQuality";
import UVIndex from "./components/UVIndex";
import SunriseSunset from "./components/SunriseSunset";
import WeatherMap from "./components/WeatherMap";
import AdviceCard from "./components/AdviceCard";
import Loader from "./components/Loader";
import Footer from "./components/Footer";
import getBackground from "./utils/weatherBackground";

function App() {
  const API_KEY =
    process.env.REACT_APP_OPENWEATHER_API_KEY ||
    "ea339e2761cb9596889a8eb17153307a";

  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [airQuality, setAirQuality] = useState(null);

  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const searchCity = async (city) => {
    if (!city) return;

    try {
      setLoading(true);

      const weatherRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      setWeather(weatherRes.data);
      const forecastRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
      );

      setForecast(forecastRes.data);
      const { lat, lon } = weatherRes.data.coord;

      const airRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
      );

      setAirQuality(airRes.data);
    } catch (error) {
      console.error("Error fetching weather:", error);

      alert("City not found or API request failed.");

      setWeather(null);
      setForecast(null);
      setAirQuality(null);
    } finally {
      setLoading(false);
    }
  };

  const searchLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          setLoading(true);

          const weatherRes = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?lat=${coords.latitude}&lon=${coords.longitude}&appid=${API_KEY}&units=metric`
          );
          setWeather(weatherRes.data);

          const forecastRes = await axios.get(
            `https://api.openweathermap.org/data/2.5/forecast?lat=${coords.latitude}&lon=${coords.longitude}&appid=${API_KEY}&units=metric`
          );
          setForecast(forecastRes.data);

          const airRes = await axios.get(
            `https://api.openweathermap.org/data/2.5/air_pollution?lat=${coords.latitude}&lon=${coords.longitude}&appid=${API_KEY}`
          );
          setAirQuality(airRes.data);
        } catch (error) {
          console.error("Error fetching location weather:", error);
          alert("Unable to load weather for your location.");
        } finally {
          setLoading(false);
        }
      },
      () => alert("Location access was denied.")
    );
  };

  const condition = weather?.weather?.[0]?.main || "";

  const icon = weather?.weather?.[0]?.icon || "";

  const backgroundImage = getBackground(condition, icon);

  return (
    <div
      className={`app ${darkMode ? "dark" : ""}`}
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="overlay"></div>

      <div className="container">
        <Navbar
          city={weather?.name}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <SearchBar onSearch={searchCity} onLocation={searchLocation} />

        {loading ? (
          <Loader />
        ) : (
          <>
            {weather ? (
              <>
                <CurrentWeather weather={weather} />

                <div className="grid-two">
                  <AirQuality aqi={airQuality} />
                  <UVIndex uv={7.2} />
                </div>

                <SunriseSunset weather={weather} />

                <Forecast forecast={forecast} />

                <WeatherMap weather={weather} />

                <AdviceCard weather={weather} />
              </>
            ) : (
              <div className="welcome-card fade-in">
                <h1>🌤 Weather Dashboard</h1>

                <p>
                  Search for any city in the world to view complete weather
                  information.
                </p>

                <ul>
                  <li>🌡 Current Weather</li>
                  <li>📅 5-Day Forecast</li>
                  <li>🌿 Air Quality Index</li>
                  <li>☀ UV Index</li>
                  <li>🌅 Sunrise & Sunset</li>
                  <li>🗺 Interactive Weather Map</li>
                  <li>💡 Smart Weather Advice</li>
                </ul>
              </div>
            )}
          </>
        )}

        <Footer />
      </div>
    </div>
  );
}

export default App;