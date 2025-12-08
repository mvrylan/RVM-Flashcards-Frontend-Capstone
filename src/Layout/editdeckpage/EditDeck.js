import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { readDeck } from "../../utils/api";
import DeckForm from "../DeckForm";

function EditDeck({deck, setDeck, changeDeck}) {
  const {deckId} = useParams();
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (deckId === undefined) return;
    const abortController = new AbortController();
    const signal = abortController.signal;
    async function loadDeck() {
      try {
        const response = await readDeck(deckId, signal);
        setDeck(response);
        setFormData(response);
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
    console.log(formData);
    changeDeck(formData);
  }

  return (
    <div>
      <p><Link to="/">Home</Link> / <Link to={`/decks/${deckId}`}>{deck.name}</Link> / Edit Deck</p>
      <h1>Edit Deck</h1>
      <DeckForm handleSubmit={handleSubmit} formData={formData} setFormData={setFormData} />
    </div>
  )
}

export default EditDeck;