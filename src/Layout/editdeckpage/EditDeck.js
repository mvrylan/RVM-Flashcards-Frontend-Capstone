import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { readDeck } from "../../utils/api";

function EditDeck() {
  const [deck, setDeck] = useState({});
  
  const {deckId} = useParams();

  useEffect(() => {
    if (deckId === undefined) return;
    async function loadDeck() {
      const response = await readDeck(deckId);
      setDeck(response);
    }
    loadDeck();
  }, [deckId])

  return (
    <div>
      <p><Link to="/">Home</Link> / <Link to={`/decks/${deckId}`}>{deck.name}</Link> / Edit Deck</p>
      <h1>Edit Deck</h1>
      <p>FORM HERE</p>
      <button>Cancel</button>
      <button>Submit</button>
    </div>
  )
}

export default EditDeck;