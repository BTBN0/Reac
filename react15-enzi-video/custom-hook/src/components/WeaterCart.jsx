import React from "react";

function WeatherCart({ weather }) {
  return (
    <div>
      <h2>Weather Information</h2>
      <h4>{weather.name}</h4>
      <p>Temperature: {weather.main.temp} °C</p>
      <p>Weather: {weather.weather[0].description}</p>
    </div>
  );
}

export default WeatherCart;