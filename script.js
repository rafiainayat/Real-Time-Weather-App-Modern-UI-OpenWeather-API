const apiKey = "4fd86f3fa8a13d22cbef18d81d640779";

// DOM elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const errorMsg = document.getElementById("errorMsg");
const weatherCard = document.getElementById("weatherCard");

const cityName = document.getElementById("cityName");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const haze = document.getElementById("haze");
const message = document.getElementById("message");

// Fetch weather
async function getWeather(city) {
    try {
        errorMsg.classList.add("d-none");

        const url = `https:api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        const response = await fetch(url);

        if (!response.ok) {
            errorMsg.classList.remove("d-none");
            weatherCard.style.display = "none";
            return;
        }

        const data = await response.json();
        displayWeather(data);

    } catch (error) {
        console.log("Error:", error);
    }
}

// Display data
function displayWeather(data) {
    weatherCard.style.display = "block";

    cityName.textContent = data.name;
    temperature.textContent = `${Math.round(data.main.temp)}°C`;
    description.textContent = data.weather[0].description.toUpperCase();

    humidity.textContent = `${data.main.humidity}%`;
    wind.textContent = `${data.wind.speed} km/h`;

    // Haze value from visibility
    haze.textContent = data.visibility < 8000 ? "Hazy" : "Clear";

    // Weather icon
    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https:openweathermap.org/img/wn/${iconCode}@2x.png`;

    // Emoji & message
    const temp = data.main.temp;
    if (temp <= 10) {
        message.textContent = "🥶 It's cold outside! Stay warm!";
    } else if (temp <= 25) {
        message.textContent = "😊 Perfect weather! Enjoy your day!";
    } else if (temp <= 35) {
        message.textContent = "🌤 Warm day! Stay hydrated.";
    } else {
        message.textContent = "🔥 Extreme heat! Avoid going outside.";
    }
}

// Event listeners
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city !== "") getWeather(city);
});

// Default city: Karachi
window.onload = () => {
    getWeather("Karachi");
};