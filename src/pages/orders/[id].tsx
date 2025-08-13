import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import { Spinner, ErrorMessage } from '../components/UI';
import { OrderDetails } from '../components/OrderDetails';
import { Order } from '../types';
import { useAuth } from '../hooks/useAuth';

const OrderDetailPage: React.FC = () => {
  const { query } = useRouter();
  const { id } = query;
  const { isAuthenticated } = useAuth();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      axios.get(`/api/orders/${id}`)
        .then(response => {
          setOrder(response.data);
          setLoading(false);
        })
        .catch(err => {
          setError('Failed to load order details.');
          setLoading(false);
        });
    }
  }, [id, isAuthenticated]);

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  return <OrderDetails order={order} />;
};

export default OrderDetailPage;