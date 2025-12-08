import React from "react";
import { Link } from "react-router-dom";

function DeckCard({card, deckId}) {

  return (
    <>
      <tr>
        <td>{card.front}</td>
        <td>
          {card.back}

        </td>
      </tr>
      <tr>
        <td></td>
        <td>
          <Link to={`/decks/${deckId}/cards/${card.id}/edit`}>
            <button>Edit</button>
          </Link>
          <button>Delete</button>
        </td>
      </tr>
    </>
  )
}

export default DeckCard;