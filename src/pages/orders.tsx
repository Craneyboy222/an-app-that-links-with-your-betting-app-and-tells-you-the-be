import React from 'react';
import { GetServerSideProps } from 'next';
import OrderList from '../components/OrderList';

const OrdersPage: React.FC = () => {
  // Assuming orders data is fetched from server
  const orders = [];

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Orders</h1>
      <OrderList orders={orders} />
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  // Fetch orders
  // ...
  return { props: { /* initial data */ } };
};

export default OrdersPage;
