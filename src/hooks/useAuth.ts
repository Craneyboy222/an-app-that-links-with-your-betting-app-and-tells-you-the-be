import { useState, useEffect } from 'react';
import axios from 'axios';

interface User {
  userId: number;
  username: string;
  email: string;
}

const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const login = async (username: string, password: string) => {
    try {
      setLoading(true);
      const response = await axios.post('/api/v1/auth/login', { username, password });
      setUser(response.data);
    } catch (err) {
      setError('Failed to login. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const register = async (username: string, password: string, email: string) => {
    try {
      setLoading(true);
      const response = await axios.post('/api/v1/auth/register', { username, password, email });
      setUser(response.data);
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    // Implement token removal logic here
  };

  return { user, loading, error, login, register, logout };
};

export default useAuth;
