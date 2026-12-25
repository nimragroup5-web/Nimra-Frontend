import { useNavigate } from 'react-router-dom';
import BrandMark from '../components/BrandMark.jsx';
import useAuth from '../hooks/useAuth.js';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleSignOut() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <div className="dashboard-brand">
          <BrandMark />
          <span>Plotline Admin</span>
        </div>
        <button className="sign-out-button" type="button" onClick={handleSignOut}>
          Sign out
        </button>
      </header>
      <section className="dashboard-content">
        <p className="dashboard-eyebrow">ADMIN WORKSPACE</p>
        <h1>Welcome{user?.name ? `, ${user.name}` : ''}</h1>
        <p>
          Your dashboard is ready for projects, inventory, employees, and bookings.
        </p>
        <p className="dashboard-email">{user?.email}</p>
      </section>
    </main>
  );
}
