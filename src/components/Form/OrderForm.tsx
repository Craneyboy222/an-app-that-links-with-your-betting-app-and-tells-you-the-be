import React from 'react';
import { useForm } from 'react-hook-form';

interface OrderFormInputs {
  orderId: string;
  productName: string;
  quantity: number;
}

const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<OrderFormInputs>();

  const onSubmit = async (data: OrderFormInputs) => {
    try {
      // Handle order submission logic here
      console.log('Order data submitted:', data);
    } catch (error) {
      console.error('Error submitting order:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\