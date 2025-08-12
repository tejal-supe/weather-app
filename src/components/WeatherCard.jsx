import React from "react";
import WeatherDetails from "./WeatherDetails";

const WeatherCard = ({ data }) => {
  const { name, main, weather, wind, sys } = data;
  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  return (
    <div className="weather-card">
      <h2>
        {name}, {sys.country}
      </h2>
      <div className="weather-main">
        <img src={iconUrl} alt={weather[0].description} />
        <div>
          <h3>{Math.round(main.temp)}°C</h3>
          <p>{weather[0].description}</p>
        </div>
      </div>
      <WeatherDetails data={data} />
    </div>
  );
};

export default WeatherCard;
