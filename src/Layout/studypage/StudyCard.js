import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function StudyCard({ cards }) {
  const [currentCard, setCurrentCard] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const navigate = useNavigate();

  function flipCard() {
    setIsFlipped(!isFlipped);
    console.log(isFlipped);
  }
  
  function nextCard() {
    setCurrentCard(() => currentCard + 1);
    setIsFlipped(!isFlipped);
    if (currentCard === cards.length - 1) {
      if (window.confirm("Restart cards?")) {
        navigate(0);
      } else {
        navigate("/");
      }
    }

  }

  return (
    <div>
      <h3>Card {currentCard + 1} of {cards.length}</h3>
      {!isFlipped ? (
        <>
          <p>{cards[currentCard].front}</p>
          <button onClick={flipCard}>FLIP</button>
        </>
      ) : (
        <>
          <p>{cards[currentCard].back}</p>
          <button onClick={flipCard}>FLIP</button>
          <button onClick={nextCard}>NEXT</button>        
        </>
      )}
    </div>
  )
}

export default StudyCard;