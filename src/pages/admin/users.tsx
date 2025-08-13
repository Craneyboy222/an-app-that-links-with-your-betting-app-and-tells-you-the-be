import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Spinner, ErrorMessage } from '../components/UI';
import { UserList } from '../components/UserList';
import { useAuth } from '../hooks/useAuth';

const AdminUsersPage: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated && user?.isAdmin) {
      axios.get('/api/admin/users')
        .then(response => {
          setUsers(response.data);
          setLoading(false);
        })
        .catch(err => {
          setError('Failed to load users.');
          setLoading(false);
        });
    }
  }, [isAuthenticated, user]);

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  return <UserList users={users} />;
};

export default AdminUsersPage;