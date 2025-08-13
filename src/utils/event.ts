import { useEffect } from 'react';

function useEventListener(eventName: string, handler: (event: Event) => void, element = window) {
  useEffect(() => {
    element.addEventListener(eventName, handler);
    return () => {
      element.removeEventListener(eventName, handler);
    };
  }, [eventName, handler, element]);
}

export { useEventListener };