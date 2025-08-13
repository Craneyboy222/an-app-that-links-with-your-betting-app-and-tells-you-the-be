import React from 'react';

interface SortProps {
  criteria: string[];
  onSortChange: (selectedCriteria: string) => void;
}

const Sort: React.FC<SortProps> = ({ criteria, onSortChange }) => {
  return (
    <div className="sort-container">
      <select onChange={(e) => onSortChange(e.target.value)} className="sort-select">
        {criteria.map((criterion) => (
          <option key={criterion} value={criterion}>
            {criterion}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Sort;
