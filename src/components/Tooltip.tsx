import React from 'react';

interface TooltipProps {
  text: string;
  children: React.ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ text, children }) => {
  return (
    <div className="relative group">
      {children}
      <div className="absolute z-10 hidden px-2 py-1 text-xs text-white bg-black rounded-md group-hover:block">
        {text}
      </div>
    </div>
  );
};

export default Tooltip;