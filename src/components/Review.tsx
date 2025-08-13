import React from 'react';
import { StarIcon } from '@heroicons/react/solid';

interface ReviewProps {
  rating: number;
  count: number;
}

const Review: React.FC<ReviewProps> = ({ rating, count }) => {
  return (
    <div className="flex items-center">
      {[0, 1, 2, 3, 4].map((index) => (
        <StarIcon
          key={index}
          className={`h-5 w-5 ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`}
          aria-hidden="true"
        />
      ))}
      <span className="ml-3 text-sm font-medium text-gray-500">{count} reviews</span>
    </div>
  );
};

export default Review;