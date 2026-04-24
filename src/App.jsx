import { useState, useEffect } from "react";

import {
  getWeather,
  getWeatherByCoords,
  getForecast,
} from "./services/weatherApi";
import TemperatureChart from "./components/TemperatureChart";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(true);

  /* 🌙 Theme */
  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);

  /* 🔍 Search */
  const handleSearch = async () => {
    if (!city) return;

    setLoading(true);
    setError("");

    try {
      const data = await getWeather(city);
      const forecastData = await getForecast(city);

      setWeather(data);
      setForecast(forecastData);
    } catch {
      setError("City not found ❌");
    }

    setLoading(false);
  };

  /* 📍 Location */
  const handleLocation = () => {
  navigator.geolocation.getCurrentPosition(async (pos) => {
    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;

    setLoading(true);
    setError("");

    try {
      const data = await getWeatherByCoords(lat, lon);

      // 🔥 IMPORTANT: also fetch forecast using city name
      const forecastData = await getForecast(data.name);

      setWeather(data);
      setForecast(forecastData);

    } catch {
      setError("Location failed ❌");
    }

    setLoading(false);
  });
};

  /* 🎙 Voice */
  const handleVoice = () => {
    const recognition = new window.webkitSpeechRecognition();
    recognition.onresult = (e) => {
      setCity(e.results[0][0].transcript);
    };
    recognition.start();
  };

  /* 🌦 Condition */
  const getWeatherCondition = () => {
    if (!weather) return "default";
    const c = weather.weather[0].main.toLowerCase();

    if (c.includes("cloud")) return "clouds";
    if (c.includes("rain")) return "rain";
    if (c.includes("clear")) return "clear";
    return "default";
  };


const getWeatherEmoji = (condition) => {
  const c = condition.toLowerCase();

  if (c.includes("clear")) return "☀️";
  if (c.includes("cloud")) return "☁️";
  if (c.includes("rain")) return "🌧️";
  if (c.includes("snow")) return "❄️";
  if (c.includes("thunder")) return "⛈️";
  if (c.includes("mist") || c.includes("haze")) return "🌫️";

  return "🌤️";
};




  return (
  <div className="app-container">
    <div className="layout">

      {/* LEFT PANEL */}
      <div className="glass left-panel">
        <h1 className="title">Weather App</h1>

        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
          className="input"
        />

        <button onClick={handleSearch} className="btn">Search</button>
        <button onClick={handleLocation} className="btn location-btn">📍 Location</button>
        <button onClick={handleVoice} className="btn">🎙 Voice</button>
        <button onClick={() => setDarkMode(!darkMode)} className="btn">
          {darkMode ? "🌙 Dark" : "☀ Light"}
        </button>

        {loading && <p className="loading">Loading...</p>}
        {error && <p className="error">{error}</p>}
      </div>

      {/* RIGHT PANEL */}
      {weather && (
        <div className="result-panel">
          <div className="result-card">

            <h2 className="city-name">{weather.name}</h2>

            {/* MAIN WEATHER ICON */}
            <div className="icon-anim">
              {getWeatherCondition() === "clear" && "☀"}
              {getWeatherCondition() === "clouds" && "☁"}
              {getWeatherCondition() === "rain" && "🌧"}
            </div>

            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt=""
            />

            {/* 📊 STRUCTURED DATA */}
            <div className="weather-details">

              <div className="detail-row">
                <span className="label">Temperature</span>
                <span className="value">{weather.main.temp}°C</span>
              </div>

              <div className="detail-row">
                <span className="label">Humidity</span>
                <span className="value">{weather.main.humidity}%</span>
              </div>

              <div className="detail-row">
                <span className="label">Wind Speed</span>
                <span className="value">{weather.wind.speed} m/s</span>
              </div>

            </div>

            {/* 📈 CHART */}
            <div className="chart-box">
              <TemperatureChart forecast={forecast} />
            </div>

            {/* 📅 5-DAY FORECAST */}
            {forecast && (
              <div className="forecast-box">
                <h3 className="forecast-title">5-Day Forecast</h3>

                <div className="forecast-grid">
                  {forecast.list
                    .filter((item, index) => index % 8 === 0)
                    .slice(0, 5)
                    .map((item, index) => (
                      <div key={index} className="forecast-card">

                        <p className="day">
                          {new Date(item.dt_txt).toLocaleDateString("en-US", {
                            weekday: "short"
                          })}
                        </p>

                        {/* ✅ EMOJI */}
                        <div className="forecast-emoji">
                          {getWeatherEmoji(item.weather[0].main)}
                        </div>

                        {/* OPTIONAL ICON */}
                        <img
                          src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
                          alt=""
                        />

                        <p className="temp">{item.main.temp}°C</p>

                      </div>
                    ))}
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  </div>
);
}

export default App;