import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { readDeck } from "../../utils/api";
import StudyCard from "./StudyCard";
import NotEnoughCards from "./NotEnoughCards";

function Study() {
  const [deck, setDeck] = useState({});

  const { deckId } = useParams();

  useEffect(() => {
    if (deckId === undefined) return;
    async function loadDeck() {
      const response = await readDeck(deckId);
      setDeck(response);
    }
    loadDeck();
  }, [deckId])

  if (Object.keys(deck).length === 0) return <p>Loading...</p>
  return (
    <div>
      <p>
        <Link to="/">Home</Link> / <Link to={`/decks/${deckId}`}>{deck.name}</Link> / Study
      </p>
      <h1>Study: {deck.name}</h1>
      {deck.cards.length >= 3 ? (
        <StudyCard cards={deck.cards} />
      ) : (
        <NotEnoughCards cards={deck.cards} />
      )}
    </div>
  )
}

export default Study;