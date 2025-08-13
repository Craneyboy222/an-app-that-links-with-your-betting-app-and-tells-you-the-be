import React from 'react';
import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';

const ProductDetailPage: React.FC = ({ product }) => {
  const router = useRouter();
  const { id } = router.query;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Product Detail - {id}</h1>
      <div>{JSON.stringify(product)}</div>
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params;
  // Fetch product details by id
  // ...
  return { props: { product: {} } };
};

export default ProductDetailPage;
