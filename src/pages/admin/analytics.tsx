import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Spinner, ErrorMessage } from '../components/UI';
import { AnalyticsDashboard } from '../components/AnalyticsDashboard';
import { useAuth } from '../hooks/useAuth';

const AdminAnalyticsPage: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const [analyticsData, setAnalyticsData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated && user?.isAdmin) {
      axios.get('/api/admin/analytics')
        .then(response => {
          setAnalyticsData(response.data);
          setLoading(false);
        })
        .catch(err => {
          setError('Failed to load analytics data.');
          setLoading(false);
        });
    }
  }, [isAuthenticated, user]);

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  return <AnalyticsDashboard data={analyticsData} />;
};

export default AdminAnalyticsPage;