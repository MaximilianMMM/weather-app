import "./Sidebar.css";

export default function Sidebar({
  cities,
  selectedCity,
  setSelectedCity,
  setCities,
}) {
  const handleAddCity = () => {
    const newCity = prompt("Enter city name");

    if (!newCity) return;

    if (cities.includes(newCity)) {
      alert("City already exists");
      return;
    }

    setCities([...cities, newCity]);
    setSelectedCity(newCity);
  };

  return (
    <aside className="sidebar">
      <h2 className="sidebar__title">Cities list</h2>

      <ul className="sidebar__list">
        {cities.map((city) => (
          <li
            key={city}
            className={`sidebar__city ${
              selectedCity === city ? "active" : ""
            }`}
            onClick={() => setSelectedCity(city)}
          >
            {city}
          </li>
        ))}
      </ul>

      <button className="sidebar__add-city" onClick={handleAddCity}>
        + Add city
      </button>
    </aside>
  );
}
