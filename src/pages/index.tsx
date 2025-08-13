import React from 'react';
import { GetServerSideProps } from 'next';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import BetList from '../components/BetList';
import RecommendationList from '../components/RecommendationList';

const HomePage: React.FC = () => {
  const { bets, recommendations } = useSelector((state: RootState) => state.user);
  
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Active Bets</h1>
      <BetList bets={bets} />
      <h2 className="text-2xl font-bold mt-8 mb-4">Recommendations</h2>
      <RecommendationList recommendations={recommendations} />
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  // Fetch user's bets and recommendations
  // ...
  return { props: { /* initial data */ } };
};

export default HomePage;
