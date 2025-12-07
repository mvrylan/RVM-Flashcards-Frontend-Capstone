import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { listDecks } from "../utils/api";
import Header from "./Header";
import NotFound from "./NotFound";
import Home from "./homepage/Home";
import Study from "./studypage/Study";
import CreateDeck from "./createdeckpage/CreateDeck";
import Deck from "./deckpage/Deck";
import AddCard from "./addcardpage/AddCard";
import EditCard from "./editcardpage/EditCard";
import EditDeck from "./editdeckpage/EditDeck";

function Layout() {
  const [decks, setDecks] = useState([]);
  const [deck, setDeck] = useState({});
  
  useEffect(() => {
    async function loadDecks() {
      const response = await listDecks();
      setDecks(response);
    }
    loadDecks();
  }, [])

  const deleteDeck = (idToDelete) => {
    if (window.confirm("Delete this deck?\n\nYou will not be able to recover it.")) {
      setDecks((decks) => 
        decks.filter((deck) =>
          deck.id !== idToDelete
        )
      )
    }
  }

  return (
    <>
      <Header />
      <div className="container">
        {/* TODO: Implement the screen starting here */}
        <Routes>
          <Route path="/" element={<Home decks={decks} deleteDeck={deleteDeck} setDecks={setDecks}/>} />
          <Route path="/decks/:deckId/study" element={<Study deck={deck} setDeck={setDeck} />} />
          <Route path="/decks/new" element={<CreateDeck />} />
          <Route path="/decks/:deckId" element={<Deck deleteDeck={deleteDeck} deck={deck} setDeck={setDeck} />} />
          <Route path="/decks/:deckId/edit" element={<EditDeck deck={deck} setDeck={setDeck} />} />
          <Route path="/decks/:deckId/cards/new" element={<AddCard />} />
          <Route path="/decks/:deckId/cards/:cardId/edit" element={<EditCard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  );
}

export default Layout;
