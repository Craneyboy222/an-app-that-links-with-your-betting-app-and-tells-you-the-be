import React from 'react';
import PropTypes from 'prop-types';
import { GoogleMap, LoadScript } from '@react-google-maps/api';

interface MapProps {
  center: { lat: number; lng: number };
  zoom: number;
  className?: string;
}

const Map: React.FC<MapProps> = ({ center, zoom, className = '' }) => {
  return (
    <LoadScript googleMapsApiKey="YOUR_API_KEY">
      <GoogleMap mapContainerClassName={`${className} w-full h-64`} center={center} zoom={zoom}></GoogleMap>
    </LoadScript>
  );
};

Map.propTypes = {
  center: PropTypes.shape({
    lat: PropTypes.number.isRequired,
    lng: PropTypes.number.isRequired,
  }).isRequired,
  zoom: PropTypes.number.isRequired,
  className: PropTypes.string,
};

export default Map;