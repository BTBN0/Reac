import { useState } from "react";
import "./App.css";
import { useWeather } from "./hooks/useWeather";
import WeatherCart from "./components/WeaterCart";

function App() {
  const [city, setCity] = useState("Ulaanbaatar");
  const { data, loading, error } = useWeather(city);

  return (
    <>
      <h1>Weather App</h1>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Хот оруулна уу"
      />
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}
      {data && <WeatherCart weather={data} />}
    </>
  );
}

export default App;