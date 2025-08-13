import React from 'react';

interface FilterProps {
  options: string[];
  onFilterChange: (selectedOption: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, onFilterChange }) => {
  return (
    <div className="filter-container">
      <select onChange={(e) => onFilterChange(e.target.value)} className="filter-select">
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Filter;
