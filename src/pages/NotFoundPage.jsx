import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="not-found-page">
      <div>
        <p className="dashboard-eyebrow">404 — PAGE NOT FOUND</p>
        <h1>This page doesn’t exist.</h1>
        <Link to="/login">Return to sign in</Link>
      </div>
    </main>
  );
}
