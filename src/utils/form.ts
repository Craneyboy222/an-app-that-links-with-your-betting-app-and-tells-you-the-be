import { useState } from 'react';

function useFormFields<T>(initialValues: T): [T, (event: React.ChangeEvent<HTMLInputElement>) => void] {
  const [fields, setValues] = useState<T>(initialValues);

  return [
    fields,
    (event) => {
      setValues({
        ...fields,
        [event.target.name]: event.target.value
      });
    }
  ];
}

export { useFormFields };