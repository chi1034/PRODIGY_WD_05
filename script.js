const apiKey = "f505497a13c277f90e1c00c9d1ee764c"; // OpenWeatherMap API key
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

const locationEl = document.getElementById("location");
const temperatureEl = document.getElementById("temperature");
const conditionEl = document.getElementById("condition");

// Fetch weather by city name
async function getWeather(city) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );
        const data = await response.json();

        if (data.cod === "404") {
            locationEl.textContent = "City not found!";
            temperatureEl.textContent = "";
            conditionEl.textContent = "";
            return;
        }

        locationEl.textContent = `${data.name}, ${data.sys.country}`;
        temperatureEl.textContent = `Temperature: ${data.main.temp}°C`;
        conditionEl.textContent = `Condition: ${data.weather[0].description}`;
    } catch (error) {
        locationEl.textContent = "Error fetching data";
        temperatureEl.textContent = "";
        conditionEl.textContent = "";
        console.error(error);
    }
}

// Search button click event
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city) getWeather(city);
});

// Automatic geolocation on page load
window.addEventListener("load", () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            getWeatherByCoords(lat, lon);
        });
    }
});

// Fetch weather by latitude & longitude
async function getWeatherByCoords(lat, lon) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
        );
        const data = await response.json();

        locationEl.textContent = `${data.name}, ${data.sys.country}`;
        temperatureEl.textContent = `Temperature: ${data.main.temp}°C`;
        conditionEl.textContent = `Condition: ${data.weather[0].description}`;
    } catch (error) {
        locationEl.textContent = "Error fetching location weather";
        temperatureEl.textContent = "";
        conditionEl.textContent = "";
        console.error(error);
    }
}
