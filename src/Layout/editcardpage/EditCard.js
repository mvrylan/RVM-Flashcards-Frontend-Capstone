import React from "react";

import { useParams } from "react-router-dom";

function EditCard() {
  const { deckId, cardId } = useParams();

  return (
    <div>
      <h1>Edit Card</h1>
      <p>Deck: {deckId}</p>
      <p>Card: {cardId}</p>
    </div>
  )
}

export default EditCard;