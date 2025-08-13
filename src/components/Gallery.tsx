import React from 'react';

interface GalleryProps {
  images: string[];
}

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  return (
    <div className="gallery">
      {images.map((image, index) => (
        <img key={index} src={image} alt={`Gallery item ${index}`} className="gallery-image" />
      ))}
    </div>
  );
};

export default Gallery;
