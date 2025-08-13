import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import { Spinner, ErrorMessage } from '../components/UI';
import { CategoryDetail } from '../components/CategoryDetail';
import { Category } from '../types';
import { useAuth } from '../hooks/useAuth';

const CategoryDetailPage: React.FC = () => {
  const { query } = useRouter();
  const { id } = query;
  const { isAuthenticated } = useAuth();
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      axios.get(`/api/categories/${id}`)
        .then(response => {
          setCategory(response.data);
          setLoading(false);
        })
        .catch(err => {
          setError('Failed to load category details.');
          setLoading(false);
        });
    }
  }, [id, isAuthenticated]);

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  return <CategoryDetail category={category} />;
};

export default CategoryDetailPage;