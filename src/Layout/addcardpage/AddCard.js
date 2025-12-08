import React, {useEffect, useState} from "react";
import { Link, useParams } from "react-router-dom";

import { createCard, readDeck } from "../../utils/api";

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
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(cardData);
    const newCard = {...cardData, id: 15};
    createCard(deckId, newCard);
    setCardData({...defaultData});
  }

  return (
    <div>
      <p><Link to="/">Home</Link> / <Link to={`/decks/${deckId}`}>{deck.name}</Link> / Add Card</p>
      <h1>{deck.name}: Add Card</h1>
      <form onSubmit={handleSubmit}>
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
        <Link to={`/decks/${deckId}`}><button>Done</button></Link>
        <button type="submit">Save</button>
      </form>
    </div>
  )
}

export default AddCard;