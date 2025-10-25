import React, { useEffect, useRef, useState } from 'react';
import clear_day from '../assets/sun.png';
import clear_night from '../assets/moon.png';
import cloudy_day from '../assets/cloudy-day.png';
import cloudy_night from '../assets/cloudy-night.png';
import h_rain_icon from '../assets/heavy-rain.png';
import rain_day from '../assets/rain-day.png';
import rain_night from '../assets/rain-night.png';
import snow_icon from '../assets/snow.png';
import thunder_day from '../assets/thunder-day.png';
import thunder_night from '../assets/thunder-night.png';
import fog from '../assets/fog.png';
import './Wheather.css';

const Wheather = () => {
  const inputRef = useRef();
  const [weatherData, setWeatherData] = useState(null);

  const Allicons = {
    "01d": clear_day,
    "01n": clear_night,
    "02d": cloudy_day,
    "02n": cloudy_night,
    "03d": cloudy_day,
    "03n": cloudy_night,
    "04d": cloudy_day,
    "04n": cloudy_night,
    "09d": h_rain_icon,
    "09n": h_rain_icon,
    "10d": rain_day,
    "10n": rain_night,
    "11d": thunder_day,
    "11n": thunder_night,
    "13d": snow_icon,
    "13n": snow_icon,
    "50d": fog,
    "50n": fog,
  };

  const search = async (city) => {
    if (!city) return alert("Enter City Name");

    try {
      const apiKey = import.meta.env.VITE_APP_ID;
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) return alert(data.message);

      const iconCode = (data.weather[0].icon || "").trim();
      console.log(" API Icon Code:", iconCode, "Condition:", data.weather[0].main);

      const icon = Allicons[iconCode] ?? clear_day;

      const isDay = iconCode.endsWith("d");

      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.round(data.main.temp),
        location: data.name,
        icon: icon,
        main: data.weather[0].main.toLowerCase(),
        isDay: isDay,
      });

    } catch (error) {
      console.error("Fetch Error:", error);
    }
  };

  useEffect(() => {
    search("Varanasi");
  }, []);

  return (
    <div className={`weather ${weatherData?.isDay ? "day" : "night"} ${weatherData?.main}`}>
      <div className="search-bar">
        <input
          ref={inputRef}
          type="text"
          placeholder="Search City"
          onKeyDown={(e) => e.key === "Enter" && search(inputRef.current.value)}
        />
        <i className="ri-search-line" onClick={() => search(inputRef.current.value)}></i>
      </div>

      {weatherData && (
        <div className="weather-card">
          <img src={weatherData.icon} alt="weather icon" className="weather-icon" />
          <p className="temp">{weatherData.temperature}°C</p>
          <p className="location">{weatherData.location}</p>
          <div className="weather-data">
            <div className="col">
              <i className="ri-water-percent-fill"></i>
              <div>
                <p>{weatherData.humidity}%</p>
                <span>Humidity</span>
              </div>
            </div>
            <div className="col">
              <i className="ri-windy-line"></i>
              <div>
                <p>{weatherData.windSpeed} Km/h</p>
                <span>Wind Speed</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Wheather;
