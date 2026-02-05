import React, { useState } from "react";
import "./weather.css";

function Weather() {
  const [location, setLocation] = useState("");
  const [data, setData] = useState(null);

  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  const fetchWeather = async () => {
    if (!location) return;

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`,
      );

      const result = await res.json();
      setData(result);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <h3>Weather App</h3>

      <input
        type="text"
        className="inputlocation"
        placeholder="Enter location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <span className="material-symbols-outlined" onClick={fetchWeather}>
        search
      </span>

      {data && (
        <div className="airwrapper">
          <p className="air">Air {data.main.temp}°C</p>
          <p className="wind">Wind {data.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
}

export default Weather;
