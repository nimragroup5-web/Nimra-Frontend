import BrandMark from '../BrandMark.jsx';

export default function AuthHeader() {
  return (
    <header className="auth-header">
      <BrandMark />
      <h1>Plotline Admin</h1>
      <p>Sign in to manage projects, inventory, employees, and bookings.</p>
    </header>
  );
}
