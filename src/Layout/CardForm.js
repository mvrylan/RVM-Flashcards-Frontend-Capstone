import React from "react";
import { Link } from "react-router-dom";

function CardForm({handleSubmit, cardData, setCardData}) {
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
      <h2>TEST FORM</h2>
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
      <Link to={`/`}><button>Done</button></Link>
      <button type="submit">Save</button>
    </form>
  )
}

export default CardForm;