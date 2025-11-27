import { useState, useEffect } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import HistoryList from './components/HistoryList';

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(false);
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('home'); 

  const API_KEY = import.meta.env.VITE_API_KEY;
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('weatherHistory')) || [];
    setHistory(saved);
  }, []);

  const fetchWeather = async (city) => {
    if (!city) return;
    setError(false);

    try {
      const res = await fetch(`${API_URL}?q=${city}&units=metric&lang=fr&appid=${API_KEY}`);
      if (!res.ok) throw new Error(); 
      const data = await res.json();
      setWeather(data);
      addToHistory(city); 
    } catch (err) {
      setWeather(null);
      setError(true);
    }
  };

  const addToHistory = (city) => {
    if (!history.includes(city)) {
      const newHistory = [city, ...history].slice(0, 5); 
      setHistory(newHistory);
      localStorage.setItem('weatherHistory', JSON.stringify(newHistory));
    }
  };

  return (
    <div className="app-container">
      <header><h1>WeatherNow</h1></header>

      <nav className="tabs">
        <button 
          className={activeTab === 'home' ? 'active' : ''} 
          onClick={() => setActiveTab('home')}>Accueil</button>
        <button 
          className={activeTab === 'history' ? 'active' : ''} 
          onClick={() => setActiveTab('history')}>Historique</button>
      </nav>

      <main>
        {activeTab === 'home' ? (
          <>
            <SearchBar onSearch={fetchWeather} />
            {error && <p id="error-msg" style={{color: 'red', textAlign:'center'}}>Ville inconnue</p>}
            {weather && <WeatherCard data={weather} />}
          </>
        ) : (
          <HistoryList 
            history={history} 
            onSelect={(city) => {
              setActiveTab('home');
              fetchWeather(city);
            }} 
          />
        )}
      </main>
    </div>
  );
}

export default App;