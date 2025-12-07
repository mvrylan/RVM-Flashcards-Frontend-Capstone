import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { readDeck } from "../../utils/api";
import DeckCard from "./DeckCard";

function Deck({deleteDeck}) {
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
        <Link to="/">Home</Link> / {deck.name}
      </p>
      <h4>{deck.name}</h4>
      <p>{deck.description}</p>
      <Link to={`/decks/${deckId}/edit`}><button>Edit</button></Link>
      <Link to={`/decks/${deckId}/study`}><button>Study</button></Link>
      <Link to={`/decks/${deckId}/cards/new`}><button>Add Cards</button></Link>
      <button onClick={() => deleteDeck(parseInt(deckId))}>Delete {deckId} (STILL NEEDS WORK)</button>
      <h3>Cards</h3>
      <table>
        <tbody>
          {deck.cards.map((card, index) => (
            <DeckCard key={index} card={card} deckId={deckId} />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Deck;