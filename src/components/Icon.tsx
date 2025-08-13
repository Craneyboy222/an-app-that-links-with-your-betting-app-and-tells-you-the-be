import React from 'react';
import { CheckCircleIcon, XCircleIcon, ExclamationCircleIcon, InformationCircleIcon } from '@heroicons/react/solid';

interface IconProps {
  type: 'success' | 'error' | 'warning' | 'info';
  className?: string;
}

const Icon: React.FC<IconProps> = ({ type, className }) => {
  const icons = {
    success: <CheckCircleIcon className={className} aria-hidden="true" />,
    error: <XCircleIcon className={className} aria-hidden="true" />,
    warning: <ExclamationCircleIcon className={className} aria-hidden="true" />,
    info: <InformationCircleIcon className={className} aria-hidden="true" />,
  };

  return icons[type] || null;
};

export default Icon;