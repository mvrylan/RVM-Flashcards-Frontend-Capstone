import React from "react";
import { Link, useParams } from "react-router-dom"

function DeckForm({formData, setFormData, handleSubmit}) {
  const {deckId} = useParams();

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


  return (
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
  )
}

export default DeckForm;