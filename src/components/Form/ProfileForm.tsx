import React from 'react';
import { useForm } from 'react-hook-form';

interface ProfileFormInputs {
  displayName: string;
  bio: string;
  email: string;
}

const ProfileForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProfileFormInputs>();

  const onSubmit = async (data: ProfileFormInputs) => {
    try {
      // Handle profile update logic here
      console.log('Profile data submitted:', data);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\