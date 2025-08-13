import React, { useEffect } from 'react';
import { Transition } from '@headlessui/react';

interface ToastProps {
  message: string;
  duration?: number;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, duration = 3000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <Transition
      appear={true}
      show={true}
      enter="transform ease-out duration-300 transition"
      enterFrom="opacity-0 scale-95"
      enterTo="opacity-100 scale-100"
      leave="transition ease-in duration-100"
      leaveFrom="opacity-100 scale-100"
      leaveTo="opacity-0 scale-95"
    >
      <div className="fixed bottom-5 right-5 max-w-xs w-full bg-white border border-gray-300 shadow-lg rounded-lg p-4">
        <div className="flex items-center">
          <div className="flex-1 text-sm font-medium text-gray-900">{message}</div>
        </div>
      </div>
    </Transition>
  );
};

export default Toast;