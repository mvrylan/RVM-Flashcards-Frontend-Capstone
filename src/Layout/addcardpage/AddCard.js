import React, {useEffect, useState} from "react";
import { Link, useParams } from "react-router-dom";

import { readDeck } from "../../utils/api";

function AddCard({deck, setDeck}) {
  const {deckId} = useParams();
  const defaultData = { front: "", back: "" }
  const [cardData, setCardData] = useState({ ...defaultData });

  useEffect(() => {
    if (deckId === undefined) return;
    async function loadDeck() {
      const response = await readDeck(deckId);
      setDeck(response);
    }
    loadDeck();
  }, [deckId, setDeck])

  const handleFrontChange = ({target}) => {
    setCardData({
      ...cardData,
      [target.name]: target.value,
    })
  }
  const handleBackChange = ({target}) => {
    setCardData({
      ...cardData,
      [target.name]: target.value,
    })    
  }

  return (
    <div>
      <p><Link to="/">Home</Link> / <Link to={`/decks/${deckId}`}>{deck.name}</Link> / Add Card</p>
      <h1>{deck.name}: Add Card</h1>
      <form>
        <label htmlFor="cardFront">
          Front
          <br />
          <textarea 
            id="cardFront"
            name="front"
            onChange={handleFrontChange}
            value={cardData.front}
          />
        </label>
        <br />
        <label htmlFor="cardBack">
          Back
          <br />
          <textarea 
            id="cardBack"
            name="back"
            onChange={handleBackChange}
            value={cardData.back}            
          />
        </label>
        <br />
        <button>Done</button>
        <button>Save</button>
      </form>
    </div>
  )
}

export default AddCard;