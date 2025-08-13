import React from 'react';

interface RatingProps {
  value: number;
  max: number;
  onRate: (value: number) => void;
}

const Rating: React.FC<RatingProps> = ({ value, max, onRate }) => {
  return (
    <div className="rating">
      {[...Array(max)].map((_, i) => (
        <button
          key={i}
          className={`rating-star ${i < value ? 'rated' : ''}`}
          onClick={() => onRate(i + 1)}
          aria-label={`Rate ${i + 1} out of ${max}`}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default Rating;
