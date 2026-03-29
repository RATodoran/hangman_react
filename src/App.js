import React from 'react';
import './App.css';
import HangmanFigure from './HangmanFigure'; // Importă componentul

function App() {
  return (
    <div className="App">
      <h1>Figura spânzurătoare</h1>
      <HangmanFigure /> {/* Afișează componentul */}
    </div>
  );
}

export default App;
