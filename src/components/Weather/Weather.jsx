import "./Weather.css";

export default function Weather({ selectedCity }) {
  return (
    <main className="weather">
      <h1 className="weather__city">{selectedCity}</h1>

      <div className="weather__info">
        <div className="weather__temp">18°C</div>
        <div className="weather__desc">Partly cloudy</div>
      </div>
    </main>
  );
}
