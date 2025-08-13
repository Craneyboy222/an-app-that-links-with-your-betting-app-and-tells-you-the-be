import React, { useState } from 'react';

interface WizardProps {
  steps: React.ReactNode[];
}

const Wizard: React.FC<WizardProps> = ({ steps }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => setCurrentStep((prevStep) => Math.min(prevStep + 1, steps.length - 1));
  const prevStep = () => setCurrentStep((prevStep) => Math.max(prevStep - 1, 0));

  return (
    <div>
      <div className="mb-4">{steps[currentStep]}</div>
      <div className="flex justify-between">
        <button disabled={currentStep === 0} onClick={prevStep} className="bg-blue-500 text-white px-4 py-2 rounded">Back</button>
        <button disabled={currentStep === steps.length - 1} onClick={nextStep} className="bg-blue-500 text-white px-4 py-2 rounded">Next</button>
      </div>
    </div>
  );
};

export default Wizard;
