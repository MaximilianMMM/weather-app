"use client";

import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar/Sidebar";
import Weather from "../components/Weather/Weather";
import "./MainLayout.scss";

export default function MainLayout() {
  const [cities, setCities] = useState(() => {
    const saved = localStorage.getItem("cities");
    return saved ? JSON.parse(saved) : ["Kyiv", "Lviv", "Chernivtsi"];
  });

  const [selectedCity, setSelectedCity] = useState(() => {
    const saved = localStorage.getItem("selectedCity");
    return saved || "Chernivtsi";
  });

  useEffect(() => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const res = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${import.meta.env.VITE_WEATHER_API_KEY}&q=${latitude},${longitude}&aqi=no`
          );

          const data = await res.json();
          setSelectedCity(data.location.name);
        } catch {
          console.error("Failed to get user location weather");
        }
      },
      () => {
        console.log("User denied geolocation");
      }
    );
  }, []);

  useEffect(() => {
    localStorage.setItem("cities", JSON.stringify(cities));
  }, [cities]);

  useEffect(() => {
    localStorage.setItem("selectedCity", selectedCity);
  }, [selectedCity]);

  return (
    <div className="main-layout">
      <Sidebar
        cities={cities}
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        setCities={setCities}
      />

      <Weather selectedCity={selectedCity} />
    </div>
  );
}
