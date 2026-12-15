const search_bar = document.querySelector(".search-bar");
const search_btn = document.querySelector(".search-btn");
const city_name = document.querySelector(".city-name");
const date_time = document.querySelector(".date-time");
const brief = document.querySelector(".brief");

const icon = document.querySelector(".icon");
const temp = document.querySelector(".temp");

const humidity = document.querySelector(".humidity");
const wind_speed = document.querySelector(".wind-speed");
const uv = document.querySelector(".uv");
const range = document.querySelector(".range");

const geo_url = "https://geocoding-api.open-meteo.com/v1/search?";
const url = "https://api.open-meteo.com/v1/forecast?";

const weatherConditions = {
    0: ["Clear sky", "☀️"],
    1: ["Mainly clear", "🌤️"],
    2: ["Partly cloudy", "⛅"],
    3: ["Overcast", "☁️"],

    45: ["Fog", "🌫️"],
    48: ["Depositing rime fog", "🌫️"],

    51: ["Light drizzle", "🌦️"],
    53: ["Moderate drizzle", "🌦️"],
    55: ["Heavy drizzle", "🌧️"],

    61: ["Light rain", "🌦️"],
    63: ["Moderate rain", "🌧️"],
    65: ["Heavy rain", "🌧️"],

    71: ["Light snow", "🌨️"],
    73: ["Moderate snow", "❄️"],
    75: ["Heavy snow", "❄️"],

    80: ["Rain showers", "🌦️"],
    81: ["Moderate showers", "🌧️"],
    82: ["Heavy showers", "🌧️"],

    95: ["Thunderstorm", "⛈️"],
    96: ["Thunderstorm with hail", "⛈️"],
    99: ["Thunderstorm with heavy hail", "⛈️"],
};

search_btn.addEventListener("click", async () => {
    const query = search_bar.value;
    coords = await city_to_coords(query);
    if (!coords) return;

    city_name.textContent = coords[0];
    weather_data = await getWeather(coords[1], coords[2]);

    // Modify frontend
    temp.textContent = weather_data.current.temperature_2m + " °C";
    humidity.textContent = weather_data.current.relative_humidity_2m + " %";
    wind_speed.textContent = weather_data.current.wind_speed_10m + " km/h";
    uv.textContent = weather_data.daily.uv_index_max[0] || "--";
    range.textContent =
        +weather_data.daily.temperature_2m_min[0] +
        "° / " +
        weather_data.daily.temperature_2m_max[0] +
        "°C";

    weather_code = weather_data.current.weather_code;
    brief.textContent = weatherConditions[weather_code][0] || "Unknown";
    icon.textContent = weatherConditions[weather_code][1] || "☁️";
    date_time.textContent = weather_data.current.time.slice(0, 10) + " " + weather_data.current.time.slice(12);
});

async function city_to_coords(city_name) {
    if (city_name.length == 0) return undefined;

    try {
        const res = await fetch(geo_url + "name=" + city_name);
        if (!res.ok) throw res;

        geo_data = await res.json();
        console.log(geo_data);

        if (geo_data.results && geo_data.results.length > 0) {
            entry = geo_data.results[0];

            console.log([entry.name, entry.latitude, entry.longitude]);
            return [entry.name, entry.latitude, entry.longitude];
        } else {
            alert("No results found");
        }
    } catch (e) {
        console.log("Error occured: ");
        console.log(e);
    }
}

async function getWeather(lat, lon) {
    console.log(lat, lon);

    try {
        const res = await fetch(
            `${url}latitude=${lat}&longitude=${lon}&timezone=auto&daily=temperature_2m_min,uv_index_max,temperature_2m_max&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`,
        );

        if (!res.ok) throw res;

        const data = await res.json();
        console.log(data);
        return data;
    } catch (e) {
        console.log("Error occured: ");
        console.log(e);
    }
}
