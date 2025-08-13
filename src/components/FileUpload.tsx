import React, { useState } from 'react';
import PropTypes from 'prop-types';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, className = '' }) => {
  const [fileName, setFileName] = useState('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      setFileName(file.name);
      onFileSelect(file);
    }
  };

  return (
    <div className={`border p-2 ${className}`}>
      <input type="file" onChange={handleFileChange} aria-label="File upload" />
      {fileName && <p>Selected file: {fileName}</p>}
    </div>
  );
};

FileUpload.propTypes = {
  onFileSelect: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default FileUpload;