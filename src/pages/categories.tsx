import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { CategoryList } from '../components/CategoryList';
import { Spinner, ErrorMessage } from '../components/UI';
import { Category } from '../types';
import { useAuth } from '../hooks/useAuth';

const CategoriesPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      axios.get('/api/categories')
        .then(response => {
          setCategories(response.data);
          setLoading(false);
        })
        .catch(err => {
          setError('Failed to load categories.');
          setLoading(false);
        });
    }
  }, [isAuthenticated]);

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  return <CategoryList categories={categories} />;
};

export default CategoriesPage;