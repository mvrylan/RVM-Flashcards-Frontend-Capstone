import React from "react";
import DeckList from "./DeckList";
import { Link } from "react-router-dom";

function Home({decks, deleteDeck}) {

  return (
    <div>
      <h1>HOME</h1>
      <Link to="/decks/new"><button>Create Deck</button></Link>
      <ul>
        {decks.map((deck, index) => (
          <DeckList key={index} deck={deck} deleteDeck={() => deleteDeck(deck.id)} />
        ))}
      </ul>
    </div>
  )
}

export default Home;