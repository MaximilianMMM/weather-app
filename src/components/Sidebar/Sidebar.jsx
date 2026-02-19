import { useState } from "react";
import "./Sidebar.scss";

export default function Sidebar({
  cities,
  selectedCity,
  setSelectedCity,
  setCities,
}) {
  const [newCity, setNewCity] = useState("");

  const handleAddCity = () => {
    if (!newCity.trim()) return;

    if (cities.includes(newCity)) {
      alert("City already exists");
      return;
    }

    setCities([...cities, newCity]);
    setSelectedCity(newCity);
    setNewCity("");
  };

  const handleDeleteCity = (cityToDelete) => {
    const updatedCities = cities.filter(
      (city) => city !== cityToDelete
    );

    setCities(updatedCities);

    if (selectedCity === cityToDelete) {
      setSelectedCity(updatedCities[0] || "");
    }
  };

  return (
    <aside className="sidebar">
      <h2 className="sidebar__title">Cities list</h2>

      <div className="sidebar__input-block">
        <input
          type="text"
          placeholder="Enter city"
          value={newCity}
          onChange={(e) => setNewCity(e.target.value)}
          className="sidebar__input"
        />
        <button
          className="sidebar__add-city"
          onClick={handleAddCity}
        >
          Add
        </button>
      </div>

      <ul className="sidebar__list">
        {cities.map((city) => (
          <li
            key={city}
            className={`sidebar__city ${
              selectedCity === city
                ? "sidebar__city--active"
                : ""
            }`}
            onClick={() => setSelectedCity(city)}
          >
            {city}

            <button
              className="sidebar__delete"
              onClick={(e) => {
                e.stopPropagation();
                handleDeleteCity(city);
              }}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
