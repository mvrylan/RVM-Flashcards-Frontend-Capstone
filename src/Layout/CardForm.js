import React from "react";
import { Link, useParams } from "react-router-dom";

function CardForm({handleSubmit, cardData, setCardData}) {
  const { deckId } = useParams();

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
      <Link to={`/decks/${deckId}`}><button>Cancel</button></Link>
      <button type="submit">Save</button>
    </form>
  )
}

export default CardForm;