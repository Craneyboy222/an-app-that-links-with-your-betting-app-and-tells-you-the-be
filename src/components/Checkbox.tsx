import React, { InputHTMLAttributes } from 'react';

type CheckboxProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

const Checkbox: React.FC<CheckboxProps> = ({ label, ...props }) => {
  return (
    <div className="flex items-center mb-4">
      <input 
        type="checkbox"
        className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring focus:ring-offset-0 focus:ring-blue-500"
        {...props}
      />
      <label className="ml-2 text-sm font-medium text-gray-700" htmlFor={props.id}>{label}</label>
    </div>
  );
};

export default Checkbox;
