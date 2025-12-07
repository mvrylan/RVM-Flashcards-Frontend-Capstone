import React, { useId, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { createDeck } from "../../utils/api";

function CreateDeck() {
  // const uniqueId = useId();
  const navigate = useNavigate();
  const defaultForm = { name: "", description: "", id: 11 };
  const [formData, setFormData] = useState({...defaultForm});

  const handleNameChange = ({target}) => {
    setFormData({
      ...formData,
      [target.name]: target.value,
    })
  };

  const handleDescriptionChange = ({target}) => {
    setFormData({
      ...formData,
      [target.name]: target.value,
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    // console.log("Unique ID: ", uniqueId);
    console.log("Submitted", formData);
    createDeck(formData);
    setFormData({ ...defaultForm });
  }
  
  return (
    <div>
      <p><Link to="/">Home</Link> / Create Deck</p>
      <h1>Create Deck</h1>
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
        <Link to="/"><button>Cancel</button></Link>
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default CreateDeck;