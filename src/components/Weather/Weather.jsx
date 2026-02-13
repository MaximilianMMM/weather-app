import { useState, useEffect } from "react";
import "./Weather.css";

export default function Weather({ selectedCity }) {
  const [weatherData, setWeatherData] = useState(null);

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  useEffect(() => {
    if (!selectedCity) return;

    fetch(
      `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${selectedCity}&aqi=no`
    )
      .then((res) => res.json())
      .then((data) => setWeatherData(data))
      .catch((err) => console.error(err));
  }, [selectedCity, API_KEY]); 

  if (!weatherData) return <div className="weather-loading">Loading...</div>;

  const condition = weatherData.current.condition.text.toLowerCase();

  let weatherClass = "weather-default";
  if (condition.includes("sun") || condition.includes("clear")) weatherClass = "weather-sunny";
  else if (condition.includes("rain") || condition.includes("drizzle")) weatherClass = "weather-rainy";
  else if (condition.includes("cloud") || condition.includes("overcast")) weatherClass = "weather-cloudy";
  else if (condition.includes("snow")) weatherClass = "weather-snowy";

  return (
    <main className={`weather ${weatherClass}`}>
      <h1 className="weather__city">{weatherData.location.name}</h1>
      <div className="weather__info">
        <div className="weather__temp">{weatherData.current.temp_c}°C</div>
        <div className="weather__desc">{weatherData.current.condition.text}</div>
      </div>
    </main>
  );
}
