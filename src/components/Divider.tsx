import React from 'react';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal', className }) => {
  return (
    <hr
      className={`${orientation === 'vertical' ? 'h-full w-px' : 'w-full h-px'} bg-gray-300 ${className}`}
      aria-orientation={orientation}
    />
  );
};

export default Divider;