import React, {useEffect, useState} from "react";
import { Link, useParams } from "react-router-dom";

import { createCard, readDeck } from "../../utils/api";
import CardForm from "../CardForm";

function AddCard({deck, setDeck, idCounter, setIdCounter}) {
  const {deckId} = useParams();
  const defaultData = { front: "", back: "" }
  const [cardData, setCardData] = useState({ ...defaultData });

  useEffect(() => {
    if (deckId === undefined) return;
    const abortController = new AbortController();
    const signal = abortController.signal;
    async function loadDeck() {
      try {
        const response = await readDeck(deckId, signal);
        setDeck(response);
      } catch (error) {
        if (error.name === "AbortError") {
          console.log("Aborted");
        } else {
          throw error;
        }
      }
    }
    loadDeck();

    return () => abortController.abort();
  }, [deckId, setDeck])

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(cardData);
    const newCard = {...cardData, id: idCounter}
    createCard(deckId, newCard);
    setIdCounter(id => id + 1);
    setCardData({...defaultData});
  }

  return (
    <div>
      <p><Link to="/">Home</Link> / <Link to={`/decks/${deckId}`}>{deck.name}</Link> / Add Card</p>
      <h1>Add Card</h1>
      <CardForm handleSubmit={handleSubmit} cardData={cardData} setCardData={setCardData} />
    </div>
  )
}

export default AddCard;