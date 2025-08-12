import React from "react";

const WeatherDetails = ({ data }) => {
  const { main, wind } = data;

  return (
    <div className="weather-details">
      <div className="detail-item">
        <span>Feels Like</span>
        <span>{Math.round(main.feels_like)}°C</span>
      </div>
      <div className="detail-item">
        <span>Humidity</span>
        <span>{main.humidity}%</span>
      </div>
      <div className="detail-item">
        <span>Wind Speed</span>
        <span>{wind.speed} m/s</span>
      </div>
      <div className="detail-item">
        <span>Pressure</span>
        <span>{main.pressure} hPa</span>
      </div>
    </div>
  );
};

export default WeatherDetails;
