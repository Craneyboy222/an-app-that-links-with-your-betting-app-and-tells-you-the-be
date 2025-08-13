import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Spinner, ErrorMessage } from '../components/UI';
import { OrderList } from '../components/OrderList';
import { useAuth } from '../hooks/useAuth';

const AdminOrdersPage: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated && user?.isAdmin) {
      axios.get('/api/admin/orders')
        .then(response => {
          setOrders(response.data);
          setLoading(false);
        })
        .catch(err => {
          setError('Failed to load orders.');
          setLoading(false);
        });
    }
  }, [isAuthenticated, user]);

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  return <OrderList orders={orders} />;
};

export default AdminOrdersPage;