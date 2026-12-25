import { Navigate, useLocation } from 'react-router-dom';
import AuthHeader from '../components/auth/AuthHeader.jsx';
import AuthLayout from '../components/auth/AuthLayout.jsx';
import SignInForm from '../components/auth/SignInForm.jsx';
import useAuth from '../hooks/useAuth.js';
import '../styles/login.css';

export default function LoginPage() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const destination = location.state?.from?.pathname || '/dashboard';

  if (isAuthenticated) {
    return <Navigate to={destination} replace />;
  }

  return (
    <AuthLayout>
      <div className="auth-content">
        <AuthHeader />
        <section className="auth-card" aria-label="Admin sign in">
          <SignInForm />
        </section>
      </div>
    </AuthLayout>
  );
}
