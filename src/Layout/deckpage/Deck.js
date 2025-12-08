import React, { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { readDeck } from "../../utils/api";
import DeckCard from "./DeckCard";

function Deck({deleteDeck, deck, setDeck}) {
  const { deckId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;
    if (deckId === undefined) return;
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

  function deleteDeckHandler() {
    deleteDeck(deck.id);
    navigate("/");
  }
  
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
      <button onClick={deleteDeckHandler}>Delete</button>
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