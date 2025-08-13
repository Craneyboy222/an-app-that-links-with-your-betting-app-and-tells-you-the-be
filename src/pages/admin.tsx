import React from 'react';
import Link from 'next/link';
import { useAuth } from '../hooks/useAuth';

const AdminDashboard: React.FC = () => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated || !user?.isAdmin) {
    return <p>You do not have access to this page.</p>;
  }

  return (
    <div className="admin-dashboard">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <nav>
        <ul>
          <li><Link href="/admin/users"><a>Manage Users</a></Link></li>
          <li><Link href="/admin/products"><a>Manage Products</a></Link></li>
          <li><Link href="/admin/orders"><a>Manage Orders</a></Link></li>
          <li><Link href="/admin/analytics"><a>Analytics</a></Link></li>
        </ul>
      </nav>
    </div>
  );
};

export default AdminDashboard;