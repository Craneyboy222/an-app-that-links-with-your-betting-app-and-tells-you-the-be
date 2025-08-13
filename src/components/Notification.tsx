import React from 'react';
import { Transition } from '@headlessui/react';
import { XIcon } from '@heroicons/react/solid';

interface NotificationProps {
  title: string;
  message: string;
  onClose: () => void;
  show: boolean;
}

const Notification: React.FC<NotificationProps> = ({ title, message, onClose, show }) => {
  return (
    <Transition
      show={show}
      enter="transform ease-out duration-300 transition"
      enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:translate-x-4"
      enterTo="opacity-100 translate-y-0 sm:translate-x-0"
      leave="transition ease-in duration-100"
      leaveFrom="opacity-100"
      leaveTo="opacity-0"
    >
      <div className="max-w-sm w-full bg-white shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden">
        <div className="p-4">
          <div className="flex items-start">
            <div className="flex-1 w-0">
              <p className="text-sm font-medium text-gray-900">{title}</p>
              <p className="mt-1 text-sm text-gray-500">{message}</p>
            </div>
            <div className="flex-shrink-0 ml-4">
              <button
                onClick={onClose}
                className="inline-flex text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                <span className="sr-only">Close</span>
                <XIcon className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  );
};

export default Notification;