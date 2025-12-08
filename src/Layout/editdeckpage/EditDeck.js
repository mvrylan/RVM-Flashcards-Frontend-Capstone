import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { readDeck } from "../../utils/api";

function EditDeck({deck, setDeck, changeDeck}) {
  const {deckId} = useParams();
  const navigate = useNavigate();
  const initialDeckData = { name: deck.name, description: deck.description, id: deck.id, cards: deck.cards };
  const [formData, setFormData] = useState({...initialDeckData});

  useEffect(() => {
    if (deckId === undefined) return;
    async function loadDeck() {
      const response = await readDeck(deckId);
      setDeck(response);
    }
    loadDeck();
  }, [deckId, setDeck])

  const handleDescriptionChange = ({target}) => {
    setFormData({
      ...formData,
      [target.name]: target.value,
    })
  }

  const handleNameChange = ({target}) => {
    setFormData({
      ...formData,
      [target.name]: target.value,
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(formData);
    changeDeck(formData);
  }

  return (
    <div>
      <p><Link to="/">Home</Link> / <Link to={`/decks/${deckId}`}>{deck.name}</Link> / Edit Deck</p>
      <h1>Edit Deck</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="deckName">
          Name
          <br />
          <input
            id="deckName"
            type="text"
            name="name"
            onChange={handleNameChange}
            value={formData.name}
          />
        </label>
        <br />
        <label htmlFor="deckDescription">
          Description
          <br />
          <textarea
            id="deckDescription"
            name="description"
            rows="3"
            cols="30"
            onChange={handleDescriptionChange}
            value={formData.description}
          />
        </label>
        <br />
        <Link to={`/decks/${deckId}`}><button>Cancel</button></Link>
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default EditDeck;