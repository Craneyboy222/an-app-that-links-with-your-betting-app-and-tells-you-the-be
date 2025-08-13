import React from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { registerUser } from '../store/actions/userActions';

const RegisterPage: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const dispatch = useDispatch();

  const onSubmit = data => {
    dispatch(registerUser(data));
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form className="bg-white p-6 rounded shadow-md w-full max-w-sm" onSubmit={handleSubmit(onSubmit)} aria-label="Registration Form">
        <h1 className="text-xl font-bold mb-4">Register</h1>
        <div className="mb-4">
          <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
          <input type="text" id="username" {...register('username', { required: true })} className="mt-1 block w-full border border-gray-300 rounded-md"/>
          {errors.username && <span className="text-red-500 text-sm">This field is required</span>}
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
          <input type="email" id="email" {...register('email', { required: true })} className="mt-1 block w-full border border-gray-300 rounded-md"/>
          {errors.email && <span className="text-red-500 text-sm">This field is required</span>}
        </div>
        <div className="mb-4">
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
          <input type="password" id="password" {...register('password', { required: true })} className="mt-1 block w-full border border-gray-300 rounded-md"/>
          {errors.password && <span className="text-red-500 text-sm">This field is required</span>}
        </div>
        <button type="submit" className="w-full bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">Register</button>
      </form>
    </div>
  );
};

export default RegisterPage;
