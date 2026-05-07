import React, { useState } from 'react';
import { quotes } from './QuoteData';
import './quote-card.css';

const QuoteCard = () => {
  const [currentQuote, setCurrentQuote] = useState("Click the button for inspiration.");

  const handleNextQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setCurrentQuote(quotes[randomIndex]);
  };

  return (
    <div className="card-container">
      <h3 className="card-title">Daily Quote</h3>
      <div className="quote-display">
        <p className="quote-text">"{currentQuote}"</p>
      </div>
      <button className="refresh-button" onClick={handleNextQuote}>
        NEW QUOTE
      </button>
    </div>
  );
};

export default QuoteCard;