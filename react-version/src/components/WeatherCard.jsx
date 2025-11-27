export default function WeatherCard({ data }) {
  return (
    <div className="weather-card">
      <h2>{data.name}, {data.sys.country}</h2>
      <div className="weather-temp">{Math.round(data.main.temp)}°C</div>
      <img src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`} alt="Icone" />
      <p className="weather-desc">{data.weather[0].description}</p>
      <p>Humidité: {data.main.humidity}% | Vent: {data.wind.speed} m/s</p>
    </div>
  );
}