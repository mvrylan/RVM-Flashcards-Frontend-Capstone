import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { readDeck } from "../../utils/api";
import DeckForm from "../DeckForm";

function EditDeck({deck, setDeck, changeDeck}) {
  const {deckId} = useParams();
  const initialDeckData = { name: deck.name, description: deck.description, id: deck.id, cards: deck.cards };
  const [formData, setFormData] = useState({...initialDeckData});

  useEffect(() => {
    if (deckId === undefined) return;
    async function loadDeck() {
      const response = await readDeck(deckId);
      setDeck(response);
    }
    loadDeck();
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