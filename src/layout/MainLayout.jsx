import { useState } from "react";
import Sidebar from "../components/Sidebar/Sidebar";
import Weather from "../components/Weather/Weather";
import "./MainLayout.css";

export default function MainLayout() {
  const [cities, setCities] = useState(["Chernivtsi", "Lviv", "Kyiv"]);
  const [selectedCity, setSelectedCity] = useState("Chernivtsi");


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
