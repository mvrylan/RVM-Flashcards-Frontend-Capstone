import React, { useState } from "react";
import { Link } from "react-router-dom";

function CreateDeck({ addDeck }) {
  const defaultForm = { name: "", description: "", cards: [] };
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
    // console.log(formData);
    addDeck(formData);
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