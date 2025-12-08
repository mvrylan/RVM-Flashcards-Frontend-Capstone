import React, { useState } from "react";
import { Link } from "react-router-dom";
import DeckForm from "../DeckForm";

function CreateDeck({ addDeck }) {
  const defaultForm = { name: "", description: "", cards: [] };
  const [formData, setFormData] = useState({...defaultForm});

  const handleSubmit = (event) => {
    event.preventDefault();
    // console.log(formData);
    addDeck(formData);
    setFormData({ ...defaultForm });
  }
  
  return (
    <div>
      <p><Link to="/">Home</Link> / Create Deck</p>
      <h1>Create Deck</h1>
      <DeckForm handleSubmit={handleSubmit} formData={formData} setFormData={setFormData} />
    </div>
  )
}

export default CreateDeck;