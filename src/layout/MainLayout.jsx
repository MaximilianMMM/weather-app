"use client";

import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar/Sidebar";
import Weather from "../components/Weather/Weather";
import "./MainLayout.css";

export default function MainLayout() {
  const [cities, setCities] = useState(() => {
    const saved = localStorage.getItem("cities");
    return saved ? JSON.parse(saved) : ["Kyiv", "Lviv", "Chernivtsi"];
  });

  const [selectedCity, setSelectedCity] = useState("Chernivtsi");

  useEffect(() => {
    localStorage.setItem("cities", JSON.stringify(cities));
  }, [cities]);

  return (
    <div className="layout">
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
