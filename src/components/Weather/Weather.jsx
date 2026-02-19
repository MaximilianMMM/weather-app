import { useState, useEffect } from "react";
import Lottie from "lottie-react";
import "./Weather.scss";

import sunnyJson from "./animations/sunny.json";
import cloudyJson from "./animations/cloudy.json";
import rainyJson from "./animations/rainy.json";
import snowyJson from "./animations/snowy.json";

export default function Weather({ selectedCity }) {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  useEffect(() => {
    if (!selectedCity) return;

    let isMounted = true;

    const fetchWeather = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(
          `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${selectedCity}&aqi=no`
        );

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();
        if (isMounted) {
          setWeatherData(data);
        }
      } catch (err) {
        console.error("Failed to fetch weather for", selectedCity, err);
        if (isMounted) {
          setWeatherData(null);
          setError("Failed to fetch weather");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchWeather();

    return () => {
      isMounted = false;
    };
  }, [selectedCity, API_KEY]);

  if (loading) return <div className="weather-loading">Loading...</div>;
  if (error || !weatherData) return <div className="weather-error">{error}</div>;

  const condition = weatherData.current.condition.text.toLowerCase();

  const weatherMap = [
    { keywords: ["sun", "clear"], className: "sunny", animation: sunnyJson },
    { keywords: ["rain", "drizzle"], className: "rainy", animation: rainyJson },
    { keywords: ["cloud", "overcast"], className: "cloudy", animation: cloudyJson },
    { keywords: ["snow"], className: "snowy", animation: snowyJson },
  ];

  const defaultWeather = { className: "default", animation: cloudyJson };

  const matchedWeather =
    weatherMap.find((w) => w.keywords.some((kw) => condition.includes(kw))) ||
    defaultWeather;

  return (
    <main className={`weather ${matchedWeather.className}`}>
      <div className="weather__animation">
        <Lottie animationData={matchedWeather.animation} loop={true} />
      </div>

      <article className="weather__card">
        <section className="weather__temp-block">
          <h2 className="weather__temp">{weatherData.current.temp_c}°C</h2>
          <h3 className="weather__city">{weatherData.location.name}</h3>
        </section>

        <section className="weather__info">
          <p className="weather__desc">{weatherData.current.condition.text}</p>
          <ul className="weather__details">
            <li>Humidity: {weatherData.current.humidity}%</li>
            <li>Wind: {weatherData.current.wind_kph} kph</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
