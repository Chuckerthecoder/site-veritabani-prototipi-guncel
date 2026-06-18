import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminRoute({ children }) {
  const { user } = useAuth();
  return user?.mail === 'admin@siteprototipi.com' ? children : <Navigate to="/" replace />;
}
