import React from "react";
import { useParams } from "react-router-dom";

function AddCard() {
  const {deckId} = useParams();

  return (
    <div>
      <h1>ADD CARD SCREEN</h1>
      <p>Deck ID: {deckId}</p>
    </div>
  )
}

export default AddCard;