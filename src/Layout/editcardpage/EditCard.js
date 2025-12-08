import React, {useEffect, useState} from "react";

import { Link, useParams } from "react-router-dom";
import { readCard, readDeck, updateCard } from "../../utils/api";
import CardForm from "../CardForm";

function EditCard({card, setCard, deck, setDeck}) {
  const { deckId, cardId } = useParams();
  const initialCardData = { front: card.front, back: card.back, id: card.id, deckId: card.deckId};
  const [cardData, setCardData] = useState({...initialCardData});

  useEffect(() => {
    async function loadCardAndDeck() {
      const response1 = await readDeck(deckId);
      const response2 = await readCard(cardId);
      setDeck(response1);
      setCard(response2)
    }
    loadCardAndDeck();
  }, [deckId, cardId, setCard, setDeck])

  const handleSubmit = (event) => {
    event.preventDefault();
    updateCard(cardData);
    console.log(cardData);
  }

  return (
    <div>
      <p><Link to="/">Home</Link> / <Link to={`/decks/${deckId}`}>{deck.name}</Link> / Edit Card {cardId}</p>
      <h1>Edit Card</h1>
      <div>
        DECK {deck.id}: {deck.name}
      </div>
      <div>
        CARD {card.id}: {card.front}, {card.back}
      </div>
      <CardForm handleSubmit={handleSubmit} cardData={cardData} setCardData={setCardData} />
    </div>
  )
}

export default EditCard;