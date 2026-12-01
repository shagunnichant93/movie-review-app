import { useState } from "react";

// value   = number of stars to fill (e.g. 4)
// onRate  = function to call when user clicks a star (optional)
export default function StarRating({ value = 0, onRate }) {
  const [hover, setHover] = useState(0);
  const interactive = Boolean(onRate);
  const shown = hover || value;

  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={() => interactive && onRate(star)}
          onMouseEnter={() => interactive && setHover(star)}
          onMouseLeave={() => interactive && setHover(0)}
          className={`text-2xl ${interactive ? "cursor-pointer" : ""} ${
            star <= Math.round(shown) ? "text-yellow-400" : "text-gray-600"
          }`}
        >
          ★
        </span>
      ))}
    </div>
  );
}