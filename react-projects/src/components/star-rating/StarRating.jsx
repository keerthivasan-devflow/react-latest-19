import { useState } from "react";

const StarRating = () => {
  const stars = [1, 2, 3, 4, 5];
  const [ratings, setRatings] = useState(0);

  return (
    <div className="star-container">
      {stars.map((star) => (
        <span
          className={`stars ${star <= ratings ? "active" : ""}`}
          onClick={() => setRatings(star)}
          onMouseEnter={() => setHoverRating(star)}
        >
          ★
        </span>
      ))}

      <p>Ratings - {`${ratings} / 5`}</p>
    </div>
  );
};

export default StarRating;
