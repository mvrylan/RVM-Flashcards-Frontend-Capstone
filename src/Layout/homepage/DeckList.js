import React from "react";
import { Link } from "react-router-dom";

function DeckList({ deck, deleteDeck }) {
  if (deck.cards === undefined) return;

  return (
    <li style={{ listStyleType:"none" }}>
      <h3>{deck.name}</h3>
      <p>{deck.cards.length} cards</p>
      <p>{deck.description}</p>
      <Link to={`/decks/${deck.id}`}>
        <button>View</button>
      </Link>
      <Link to={`/decks/${deck.id}/study`}>
        <button>Study</button>
      </Link>
      <button onClick={deleteDeck}>Delete</button>
    </li>
  )
}

export default DeckList;