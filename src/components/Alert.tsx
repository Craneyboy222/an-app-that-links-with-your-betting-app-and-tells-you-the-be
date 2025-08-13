import React from 'react';
import classNames from 'classnames';
import { ExclamationCircleIcon } from '@heroicons/react/solid';

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  const alertStyles = classNames('flex items-center p-4 mb-4 text-sm rounded-lg', {
    'bg-green-100 text-green-700': type === 'success',
    'bg-red-100 text-red-700': type === 'error',
    'bg-yellow-100 text-yellow-700': type === 'warning',
    'bg-blue-100 text-blue-700': type === 'info',
  });

  return (
    <div role="alert" className={alertStyles}>
      <ExclamationCircleIcon className="w-5 h-5 mr-2" aria-hidden="true" />
      <span className="sr-only">{type}</span>
      <span>{message}</span>
      {onClose && (
        <button
          type="button"
          className="ml-auto -mx-1.5 -my-1.5 bg-transparent text-current hover:text-opacity-75 rounded-lg focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-indigo-500"
          aria-label="Close"
          onClick={onClose}
        >
          <span aria-hidden="true">&times;</span>
        </button>
      )}
    </div>
  );
};

export default Alert;