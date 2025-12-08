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

import { createDeck, deleteDeck, listDecks, updateDeck } from "../utils/api";

function Layout() {
  const [decks, setDecks] = useState([]);
  const [deck, setDeck] = useState({});
  const [idCounter, setIdCounter] = useState(50);
  
  const navigate = useNavigate();

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;
    async function loadDecks() {
      try {
        const response = await listDecks(signal);
        setDecks(response);
      } catch (error) {
        if (error.name === "AbortError") {
          console.log("Aborted")
        } else {
          throw error;
        }
      }
    }
    loadDecks();

    return () => abortController.abort();
  }, [setDecks])

  const addDeck = async (formData) => {
    const newDeck = { ...formData, id: idCounter };
    await createDeck(newDeck);
    setDecks([...decks, newDeck]);
    setIdCounter(idCounter => idCounter + 1);
    navigate(`/decks/${newDeck.id}`);
  }

  const changeDeck = async (formData) => {
    await updateDeck(formData);
    setDeck(formData);
    console.log(formData);
    setDecks(prevDecks =>
      prevDecks.map(deck =>
        deck.id === formData.id ? (
          { ...deck, name: formData.name, description: formData.description }
        ) : (
          deck
        )
      )
    )
    navigate(`/decks/${formData.id}`);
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
          <Route path="/decks/:deckId/edit" element={<EditDeck deck={deck} setDeck={setDeck} changeDeck={changeDeck} />} />
          <Route path="/decks/:deckId/cards/new" element={<AddCard deck={deck} setDeck={setDeck} idCounter={idCounter} setIdCounter={setIdCounter} />} />
          <Route path="/decks/:deckId/cards/:cardId/edit" element={<EditCard deck={deck} setDeck={setDeck} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  );
}

export default Layout;
