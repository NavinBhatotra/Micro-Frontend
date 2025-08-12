import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [weather, setWeather] = useState({
    temperature: 22,
    condition: 'Sunny',
    humidity: 65
  });
  const [notes, setNotes] = useState([
    { id: 1, text: 'Welcome to Remote App 2!', timestamp: new Date().toLocaleString() }
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const addNote = () => {
    const newNote = {
      id: Date.now(),
      text: `Note ${notes.length + 1}`,
      timestamp: new Date().toLocaleString()
    };
    setNotes([...notes, newNote]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const updateWeather = () => {
    const conditions = ['Sunny', 'Cloudy', 'Rainy', 'Windy'];
    const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
    const randomTemp = Math.floor(Math.random() * 30) + 10;
    const randomHumidity = Math.floor(Math.random() * 40) + 40;
    
    setWeather({
      temperature: randomTemp,
      condition: randomCondition,
      humidity: randomHumidity
    });
  };

  return (
    <div className="remote2-app">
      <div className="app-header">
        <h2>🌤️ Remote App 2</h2>
        <p>Dashboard and utility micro frontend with real-time features</p>
      </div>

      <div className="app-content">
        <div className="clock-section">
          <h3>🕐 Live Clock</h3>
          <div className="clock">
            <div className="time">{currentTime.toLocaleTimeString()}</div>
            <div className="date">{currentTime.toLocaleDateString()}</div>
          </div>
        </div>

        <div className="weather-section">
          <h3>🌡️ Weather Widget</h3>
          <div className="weather-info">
            <div className="weather-main">
              <span className="temperature">{weather.temperature}°C</span>
              <span className="condition">{weather.condition}</span>
            </div>
            <div className="weather-details">
              <span>Humidity: {weather.humidity}%</span>
            </div>
            <button onClick={updateWeather} className="update-weather-btn">
              Update Weather
            </button>
          </div>
        </div>

        <div className="notes-section">
          <h3>📝 Quick Notes</h3>
          <button onClick={addNote} className="add-note-btn">
            Add Note
          </button>
          <div className="notes-list">
            {notes.map(note => (
              <div key={note.id} className="note-item">
                <div className="note-content">
                  <p>{note.text}</p>
                  <small>{note.timestamp}</small>
                </div>
                <button 
                  onClick={() => deleteNote(note.id)}
                  className="delete-note-btn"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
