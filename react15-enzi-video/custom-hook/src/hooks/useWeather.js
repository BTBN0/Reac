import { useState, useEffect } from "react";

const API_KEY = "fe901bd399037f2ee5f6a3229c9c4eb4";


export function useWeather(city) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!city) return;

        const fetchWeather = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await fetch(
                    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
                );

                if (!response.ok) throw new Error("Хот олдсонгүй");
                const json = await response.json();
                setData(json);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        };

        fetchWeather();
    }, [city]);

    return { data, loading, error };
}