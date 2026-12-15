const form = document.getElementById("weather-form");
const cityInput = document.getElementById("city-input");
const weatherData = document.getElementById("weather-data");

let map;

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (city === "") return alert("Enter city name");
  getWeather(city);
});

async function getWeather(city) {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await res.json();
    if (data.cod !== 200) {
      alert("City not found");
      return;
    }

    showWeather(data);
    showMap(data.coord.lat, data.coord.lon, data.name);

  } catch (error) {
    alert("Error fetching weather data");
  }
}

function showWeather(data) {
  document.querySelector(".icon").innerHTML =
    `<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">`;

  document.querySelector(".temperature").innerHTML =
    `${Math.round(data.main.temp)}°C`;

  document.querySelector(".description").innerHTML =
    data.weather[0].description;

  document.querySelector(".details").innerHTML = `
    <div><strong>Feels Like</strong><br>${Math.round(data.main.feels_like)}°C</div>
    <div><strong>Humidity</strong><br>${data.main.humidity}%</div>
    <div><strong>Wind</strong><br>${data.wind.speed} m/s</div>
  `;
}

function showMap(lat, lon, city) {
  if (map) {
    map.remove();
  }

  map = L.map("map").setView([lat, lon], 10);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap"
  }).addTo(map);

  L.marker([lat, lon])
    .addTo(map)
    .bindPopup(`Weather in ${city}`)
    .openPopup();
}
