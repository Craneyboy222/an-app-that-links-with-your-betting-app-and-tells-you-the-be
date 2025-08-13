import React from 'react';

interface ButtonProps {
  onClick: () => void;
  label: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ onClick, label, type = 'button', disabled = false }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600 ${disabled ? 'opacity-50' : ''}`}
    >
      {label}
    </button>
  );
};

export default Button;