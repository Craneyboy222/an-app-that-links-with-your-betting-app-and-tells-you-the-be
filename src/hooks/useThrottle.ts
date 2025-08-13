import { useState, useRef } from 'react';

function useThrottle<T>(value: T, limit: number): T {
  const [throttledValue, setThrottledValue] = useState(value);
  const lastRan = useRef(Date.now());

  const updateValue = () => {
    if (Date.now() - lastRan.current >= limit) {
      setThrottledValue(value);
      lastRan.current = Date.now();
    }
  };

  setTimeout(updateValue, limit - (Date.now() - lastRan.current));

  return throttledValue;
}

export default useThrottle;
