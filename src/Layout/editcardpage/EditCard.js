import React, {useEffect, useState} from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { readCard, readDeck, updateCard } from "../../utils/api";
import CardForm from "../CardForm";

function EditCard({deck, setDeck}) {
  const { deckId, cardId } = useParams();
  const [card, setCard] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;
    async function loadCardAndDeck() {
      try {
        const response1 = await readDeck(deckId, signal);
        const response2 = await readCard(cardId, signal);
        setDeck(response1);
        setCard(response2);
      } catch (error) {
        if (error.name === "AbortError") {
          console.log("Aborted");
        } else {
          throw error;
        }
      }
    }
    loadCardAndDeck();

    return () => abortController.abort();
  }, [deckId, cardId, setCard, setDeck])

  const handleSubmit = (event) => {
    event.preventDefault();
    updateCard(card);
    navigate(`/decks/${deckId}`);
  }

  return (
    <div>
      <p><Link to="/">Home</Link> / <Link to={`/decks/${deckId}`}>{deck.name}</Link> / Edit Card {cardId}</p>
      <h1>Edit Card</h1>
      <CardForm handleSubmit={handleSubmit} cardData={card} setCardData={setCard} />
    </div>
  )
}

export default EditCard;