import React from 'react';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <div className="flex items-center justify-between">
      {steps.map((step, index) => (
        <div key={index} className={`flex items-center ${index !== steps.length - 1 ? 'mr-4' : ''}`}>          
          <div className={`flex items-center justify-center w-10 h-10 rounded-full ${index <= currentStep ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-500'}`}>{index + 1}</div>
          {index !== steps.length - 1 && <div className="h-1 w-8 bg-gray-300"></div>}
        </div>
      ))}
    </div>
  );
};

export default Stepper;
