import React from 'react';

interface StatsProps {
  title: string;
  value: number | string;
  description: string;
}

const Stats: React.FC<StatsProps> = ({ title, value, description }) => {
  return (
    <div className="p-4 bg-white shadow rounded-lg">
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <span className="text-lg font-semibold text-gray-700">{title}</span>
        </div>
        <div className="ml-auto">
          <span className="text-2xl font-bold text-blue-500">{value}</span>
        </div>
      </div>
      <p className="mt-2 text-sm text-gray-500">{description}</p>
    </div>
  );
};

export default Stats;
