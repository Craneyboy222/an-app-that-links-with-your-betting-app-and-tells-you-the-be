import { useState, useEffect } from 'react';

interface Geolocation {
  latitude: number | null;
  longitude: number | null;
  error: string | null;
}

function useGeolocation() {
  const [position, setPosition] = useState<Geolocation>({
    latitude: null,
    longitude: null,
    error: null,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setPosition((prev) => ({ ...prev, error: 'Geolocation not supported' }));
      return;
    }

    const handleSuccess = ({ coords }: GeolocationPosition) => {
      setPosition({
        latitude: coords.latitude,
        longitude: coords.longitude,
        error: null,
      });
    };

    const handleError = (error: GeolocationPositionError) => {
      setPosition((prev) => ({ ...prev, error: error.message }));
    };

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError);
  }, []);

  return position;
}

export default useGeolocation;
