// 🔑 Replace this with your actual OpenWeatherMap API key:
const apiKey = "YOUR_API_KEY_HERE";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherContainer = document.getElementById("weatherContainer");
const errorMsg = document.getElementById("errorMsg");

// --- Promise-based function to fetch weather data ---
function fetchWeather(city) {
  return new Promise((resolve, reject) => {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    )
      .then((response) => {
        if (!response.ok) {
          reject("City not found! Please try again.");
        } else {
          return response.json();
        }
      })
      .then((data) => resolve(data))
      .catch(() => reject("Network error. Please try again later."));
  });
}

// --- Display weather data ---
function displayWeather(data) {
  const card = document.createElement("div");
  card.className = "weather-card";
  card.innerHTML = `
    <h2>${data.name}</h2>
    <p>🌡️ Temperature: ${data.main.temp}°C</p>
    <p>💧 Humidity: ${data.main.humidity}%</p>
    <p>☁️ Condition: ${data.weather[0].description}</p>
  `;
  weatherContainer.appendChild(card);
}

// --- Show error message ---
function showError(message) {
  errorMsg.textContent = message;
  setTimeout(() => (errorMsg.textContent = ""), 3000);
}

// --- Async function to fetch single city weather ---
async function getCityWeather(city) {
  try {
    const data = await fetchWeather(city);
    displayWeather(data);
  } catch (error) {
    showError(error);
  }
}

// --- Async function for multiple cities (parallel fetching) ---
async function getMultipleCitiesWeather(cities) {
  try {
    const results = await Promise.all(cities.map(fetchWeather));
    results.forEach(displayWeather);
  } catch (error) {
    showError(error);
  }
}

// --- Handle search button click ---
searchBtn.addEventListener("click", async () => {
  const city = cityInput.value.trim();
  if (!city) {
    showError("Please enter a city name!");
    return;
  }

  weatherContainer.innerHTML = "";
  localStorage.setItem("lastCity", city);

  await getCityWeather(city);
});

// --- Load last searched city on page reload ---
window.addEventListener("load", async () => {
  const lastCity = localStorage.getItem("lastCity");
  if (lastCity) {
    cityInput.value = lastCity;
    await getCityWeather(lastCity);
  }

  // Example: Fetch popular cities in parallel
  getMultipleCitiesWeather(["London", "Paris", "Tokyo"]);
});
