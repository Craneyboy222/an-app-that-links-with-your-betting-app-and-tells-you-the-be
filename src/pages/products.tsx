import React from 'react';
import { GetServerSideProps } from 'next';
import ProductList from '../components/ProductList';

const ProductsPage: React.FC = () => {
  // Assuming products data is fetched from server
  const products = [];

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Products</h1>
      <ProductList products={products} />
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  // Fetch products
  // ...
  return { props: { /* initial data */ } };
};

export default ProductsPage;
