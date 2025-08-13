import React from 'react';
import { useForm } from 'react-hook-form';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { updateUserProfile } from '../store/actions/userActions';

const ProfilePage: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { user } = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();

  const onSubmit = data => {
    dispatch(updateUserProfile(data));
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Profile</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded shadow-md">
        <div className="mb-4">
          <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
          <input type="text" id="username" defaultValue={user.username} {...register('username', { required: true })} className="mt-1 block w-full border border-gray-300 rounded-md"/>
          {errors.username && <span className="text-red-500 text-sm">This field is required</span>}
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
          <input type="email" id="email" defaultValue={user.email} {...register('email', { required: true })} className="mt-1 block w-full border border-gray-300 rounded-md"/>
          {errors.email && <span className="text-red-500 text-sm">This field is required</span>}
        </div>
        <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Update Profile</button>
      </form>
    </div>
  );
};

export default ProfilePage;
