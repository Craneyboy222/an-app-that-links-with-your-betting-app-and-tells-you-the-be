import React from 'react';
import TimePicker from 'react-time-picker';
import PropTypes from 'prop-types';

interface TimePickerProps {
  value: string;
  onChange: (time: string) => void;
  className?: string;
}

const CustomTimePicker: React.FC<TimePickerProps> = ({ value, onChange, className = '' }) => {
  return <TimePicker onChange={onChange} value={value} className={className} />;
};

CustomTimePicker.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default CustomTimePicker;