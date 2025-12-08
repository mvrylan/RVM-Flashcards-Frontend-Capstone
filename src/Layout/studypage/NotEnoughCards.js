import React from "react";
import { Link } from "react-router-dom";

function NotEnoughCards({ cards }) {
  return (
    <div>
      <h3>Not enough cards.</h3>
      <p>You need at least 3 cards to study. There are {cards.length} in this deck.</p>
      <Link to="/">
        <button>Add Cards (FIX THIS ROUTE)</button>
      </Link>

    </div>
  )
}

export default NotEnoughCards;