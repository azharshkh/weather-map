import { useState, useEffect } from 'react';
import './index.css';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';

// Custom map pin icon
const customIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Click handler component
function MapClickHandler({ onClick }) {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      onClick(lat, lng);
    }
  });
  return null;
}

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [mode, setMode] = useState('auto');
  const [autoDark, setAutoDark] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [inputColor, setInputColor] = useState('#ccc');

  useEffect(() => {
    if (mode === 'auto') {
      const hour = new Date().getHours();
      setAutoDark(hour < 6 || hour > 18);
    }
  }, [mode]);

  const fetchWeather = async () => {
    setError('');
    setWeather(null);

    if (city.trim() === '') {
      setInputColor('orange');
      setError('City name is required');
      return;
    }

    if (!isNaN(city)) {
      setInputColor('red');
      setError('City name cannot be a number');
      return;
    }

    try {
      const apiKey = '25675ad53882ab4cc1c059b3ff93941e';
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      const data = await res.json();

      if (res.ok) {
        setWeather(data);
        setInputColor('#ccc');
      } else {
        setError(data.message);
        setInputColor('violet');
      }
    } catch {
      setError('Network error');
      setInputColor('violet');
    }
  };

  const fetchWeatherByCoords = async (lat, lon) => {
    setError('');
    try {
      const apiKey = '25675ad53882ab4cc1c059b3ff93941e';
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
      );
      const data = await res.json();

      if (res.ok) {
        setWeather(data);
        setCity('');
        setInputColor('#ccc');
      } else {
        setError(data.message);
        setInputColor('violet');
      }
    } catch {
      setError('Network error');
      setInputColor('violet');
    }
  };

  return (
    <div className={`app ${mode === 'auto' ? (autoDark ? 'dark' : 'light') : mode}`}>
      <h2>Weather App</h2>

      <button className="mode-toggle" onClick={() => {
        const next = mode === 'light' ? 'dark' : mode === 'dark' ? 'auto' : 'light';
        setMode(next);
      }}>
        {mode === 'light' && '☀️ Day Mode'}
        {mode === 'dark' && '🌙 Dark Mode'}
        {mode === 'auto' && '🌓 Auto Mode'}
      </button>

      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{
          border: '2px solid',
          borderColor: inputColor,
          padding: '0.5rem',
          borderRadius: '4px',
        }}
      />
      <button onClick={fetchWeather}>Get Weather</button>

      {error && <p className="error">{error}</p>}

      {weather && (
        <>
          <div className="result">
            <h3>{weather.name}, {weather.sys.country}</h3>
            <p>🌡 Temperature: {weather.main.temp}°C</p>
            <p>☁️ Condition: {weather.weather[0].description.replace(/^\w/, c => c.toUpperCase())}</p>
            <p>📍 Coordinates: {weather.coord.lat}, {weather.coord.lon}</p>

            {showMore && (
              <>
                <p>🤔 Feels Like: {weather.main.feels_like}°C</p>
                <p>📈 Max Temp: {weather.main.temp_max}°C</p>
                <p>📉 Min Temp: {weather.main.temp_min}°C</p>
                <p>💧 Humidity: {weather.main.humidity}%</p>
                <p>🔽 Pressure: {weather.main.pressure} hPa</p>
                <p>🌥 Cloudiness: {weather.clouds.all}%</p>
                <p>💨 Wind Speed: {weather.wind.speed} m/s</p>
                <p>🕑 Timezone Offset: {weather.timezone / 3600} hours</p>
                <p>🌅 Sunrise: {new Date(weather.sys.sunrise * 1000).toLocaleTimeString()}</p>
                <p>🌇 Sunset: {new Date(weather.sys.sunset * 1000).toLocaleTimeString()}</p>
              </>
            )}
            <button onClick={() => setShowMore(!showMore)} style={{ marginTop: '1rem' }}>
              {showMore ? 'Show Less' : 'Show More'}
            </button>
          </div>

          <MapContainer
            center={[weather.coord.lat, weather.coord.lon]}
            zoom={10}
            scrollWheelZoom={false}
            style={{ height: '300px', width: '100%', marginTop: '1rem', borderRadius: '8px' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
            />
            <MapClickHandler onClick={fetchWeatherByCoords} />
            <Marker position={[weather.coord.lat, weather.coord.lon]} icon={customIcon}>
              <Popup>
                {weather.name}, {weather.sys.country}
              </Popup>
            </Marker>
          </MapContainer>
        </>
      )}
    </div>
  );
}

export default App;
