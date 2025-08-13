import React from 'react';

interface TimelineEvent {
  date: string;
  description: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  return (
    <div className="relative">
      <div className="border-l-2 border-gray-200">
        {events.map((event, index) => (
          <div key={index} className="mb-8 ml-4">
            <div className="flex items-center mb-1">
              <div className="bg-blue-500 w-4 h-4 rounded-full"></div>
              <span className="ml-4 text-gray-600">{event.date}</span>
            </div>
            <p className="ml-8 text-gray-700">{event.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
