import { createBrowserRouter, Navigate } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import ProtectedRoute from '../components/layout/ProtectedRoute';

// Pages
import Dashboard from '../pages/Dashboard';
import Orders from '../pages/Orders';
import Invoices from '../pages/Invoices';
import Licenses from '../pages/Licenses';
import Downloads from '../pages/Downloads';
import Profile from '../pages/Profile';
import Settings from '../pages/Settings';

// Auth Pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';

// Support Pages
import Documentation from '../pages/support/Documentation';
import Terms from '../pages/support/Terms';
import RefundPolicy from '../pages/support/RefundPolicy';

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/forgot-password',
    element: <ForgotPassword />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: 'orders',
        element: <Orders />,
      },
      {
        path: 'invoices',
        element: <Invoices />,
      },
      {
        path: 'licenses',
        element: <Licenses />,
      },
      {
        path: 'downloads',
        element: <Downloads />,
      },
      {
        path: 'profile',
        element: <Profile />,
      },
      {
        path: 'settings',
        element: <Settings />,
      },
      {
        path: 'documentation',
        element: <Documentation />,
      },
      {
        path: 'terms',
        element: <Terms />,
      },
      {
        path: 'refund',
        element: <RefundPolicy />,
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);

export default router;
