# 🌦 WeatherX — React Weather + Map App

Live weather tracker built with React and Leaflet. Allows users to get current weather either by typing a city name or by clicking anywhere on the map. Includes theme switching (light/dark/auto), map interaction, and input validation.

---

## 🔗 Live Demo

👉 [View Live App](https://your-deployment-link.vercel.app)  
*(Replace the link above with your actual deployed app URL)*

---

## 📸 Screenshots

| Light Mode | Dark Mode | Error State |
|------------|-----------|-------------|
| ![light](./screenshots/light.png) | ![dark](./screenshots/dark.png) | ![error](./screenshots/error.png) |

---

## 🚀 Features

- 🔍 Search current weather by **city name**
- 🗺 Click anywhere on **map to get weather**
- 📍 Marker + popup for selected location
- 🌗 Theme toggle: Light, Dark, Auto (by time)
- ✅ Input validation: blank, numeric, invalid city
- ⚠️ User-friendly error messages
- 📱 Responsive layout, mobile-friendly
- 🌐 Map powered by OpenStreetMap via Leaflet

---

## 🛠 Tech Stack

- React
- React Leaflet
- OpenWeatherMap API
- JavaScript (ES6+)
- HTML5 + CSS3

---

## 📦 Getting Started

```bash
# 1. Clone the repo
git clone https://github.com/your-username/weatherx.git
cd weatherx

# 2. Install dependencies
npm install

# 3. Add your API key
# Create a .env file in the root folder with:
REACT_APP_WEATHER_API_KEY=your_api_key_here

# 4. Run the development server
npm start


🗝 Get your free API key from: https://openweathermap.org/api

📁 Folder Structure

weatherx/
├── public/
├── src/
│   ├── App.jsx
│   ├── index.js
│   └── index.css
├── .env
├── package.json
└── README.md

📌 Future Improvements
🌍 Detect and use user’s current location (geolocation)

🌡 Switch between °C / °F

🧠 Save recent search history

📅 Add 5-day forecast

📲 Convert into installable PWA


👤 Author
Azhar Shaikh
React Developer & Structural Engineer
GitHub • LinkedIn

