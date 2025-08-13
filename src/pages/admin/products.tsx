import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Spinner, ErrorMessage } from '../components/UI';
import { ProductList } from '../components/ProductList';
import { useAuth } from '../hooks/useAuth';

const AdminProductsPage: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated && user?.isAdmin) {
      axios.get('/api/admin/products')
        .then(response => {
          setProducts(response.data);
          setLoading(false);
        })
        .catch(err => {
          setError('Failed to load products.');
          setLoading(false);
        });
    }
  }, [isAuthenticated, user]);

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  return <ProductList products={products} />;
};

export default AdminProductsPage;