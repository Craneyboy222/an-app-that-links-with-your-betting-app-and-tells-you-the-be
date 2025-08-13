import { useState } from 'react';

interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

const useValidation = <T>(validate: (values: T) => ValidationResult) => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateValues = (values: T) => {
    const validation = validate(values);
    setErrors(validation.errors);
    return validation.isValid;
  };

  return { errors, validateValues };
};

export default useValidation;
