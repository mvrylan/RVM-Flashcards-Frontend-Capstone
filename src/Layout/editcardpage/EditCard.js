import React, {useEffect, useState} from "react";

import { Link, useParams } from "react-router-dom";
import { readCard, readDeck } from "../../utils/api";
import CardForm from "../CardForm";

function EditCard({deck, setDeck}) {
  const { deckId, cardId } = useParams();
  const [card, setCard] = useState({});

  useEffect(() => {
    if (deckId === undefined) return;
    async function loadCardAndDeck() {
      const response1 = await readDeck(deckId);
      const response2 = await readCard(cardId);
      setDeck(response1);
      setCard(response2)
    }
    loadCardAndDeck();
  }, [deckId, setDeck])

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
    </div>
  )
}

export default EditCard;