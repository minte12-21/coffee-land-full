// components/Admin/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';

// Simple client-side gate: no token → bounce to login. The real
// enforcement still happens server-side (requireAdminAuth), this
// just avoids flashing the dashboard UI before that check runs.
export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem('admin_token');
  return token ? children : <Navigate to="/admin/login" replace />;
}
