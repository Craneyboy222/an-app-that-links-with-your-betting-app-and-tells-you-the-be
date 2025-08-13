import React from 'react';
import { GetServerSideProps } from 'next';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import BetHistory from '../components/BetHistory';
import DataAnalysis from '../components/DataAnalysis';

const DashboardPage: React.FC = () => {
  const { betHistory, analysisData } = useSelector((state: RootState) => state.user);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <BetHistory betHistory={betHistory} />
      <DataAnalysis analysisData={analysisData} />
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  // Fetch user's bet history and analysis data
  // ...
  return { props: { /* initial data */ } };
};

export default DashboardPage;
