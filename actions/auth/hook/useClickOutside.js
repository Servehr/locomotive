import { useEffect, useRef } from 'react';

export const useClickOutside = (callback) => {
  const domNodeRef = useRef(null);

  useEffect(() => 
  {
    const handler = (event) => {
      if (domNodeRef.current && !domNodeRef.current.contains(event.target)) {
        callback();
      }
    };

    document.addEventListener('mousedown', handler);
    return () => {
      document.removeEventListener('mousedown', handler);
    };
  }, [callback]);

  return domNodeRef;
};
