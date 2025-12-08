import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { readDeck } from "../../utils/api";
import StudyCard from "./StudyCard";
import NotEnoughCards from "./NotEnoughCards";

function Study({ deck, setDeck }) {
  const { deckId } = useParams();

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