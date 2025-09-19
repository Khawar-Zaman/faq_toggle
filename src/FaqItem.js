// src/FaqItem.js

import React, { useState } from 'react';
import './FaqItem.css';

const FaqItem = ({ question, answer }) => {
  // Initialize the state for whether the answer is open or not
  const [isOpen, setIsOpen] = useState(false);

  // A function to toggle the 'isOpen' state
  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="faq-item">
      <div className="faq-question">
        <h4>{question}</h4>
        <button onClick={handleToggle}>
          {isOpen ? '-' : '+'}
        </button>
      </div>
      {isOpen && <p className="faq-answer">{answer}</p>}
    </div>
  );
};

export default FaqItem;