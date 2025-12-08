import React, { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Header from "./Header";
import NotFound from "./NotFound";
import Home from "./homepage/Home";
import Study from "./studypage/Study";
import CreateDeck from "./createdeckpage/CreateDeck";
import Deck from "./deckpage/Deck";
import AddCard from "./addcardpage/AddCard";
import EditCard from "./editcardpage/EditCard";
import EditDeck from "./editdeckpage/EditDeck";

import { createDeck, deleteDeck, listDecks } from "../utils/api";

function Layout() {
  const [decks, setDecks] = useState([]);
  const [deck, setDeck] = useState({});
  const [idCounter, setIdCounter] = useState(3);
  const navigate = useNavigate();
  
  useEffect(() => {
    async function loadDecks() {
      const response = await listDecks();
      setDecks(response);
    }
    loadDecks();
  }, [setDecks])

  const addDeck = (formData) => {
    const newDeck = { ...formData, id: idCounter };
    createDeck(newDeck);
    setDecks([...decks, newDeck]);
    setIdCounter(idCounter => idCounter + 1);
    navigate(`/decks/${newDeck.id}`);
  }
  
  const removeDeck = (idToDelete) => {
    if (window.confirm("Delete this deck?\n\nYou will not be able to recover it.")) {
      deleteDeck(idToDelete);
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
          <Route path="/" element={<Home decks={decks} deleteDeck={removeDeck} setDecks={setDecks}/>} />
          <Route path="/decks/:deckId/study" element={<Study deck={deck} setDeck={setDeck} />} />
          <Route path="/decks/new" element={<CreateDeck addDeck={addDeck} />} />
          <Route path="/decks/:deckId" element={<Deck deleteDeck={removeDeck} deck={deck} setDeck={setDeck} />} />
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
