import React from 'react';
import { useForm } from 'react-hook-form';

interface ProductFormInputs {
  name: string;
  description: string;
  price: number;
}

const ProductForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProductFormInputs>();

  const onSubmit = async (data: ProductFormInputs) => {
    try {
      // Handle product creation logic here
      console.log('Product data submitted:', data);
    } catch (error) {
      console.error('Error submitting product:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\