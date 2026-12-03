// @ts-nocheck
import { Link } from '@tanstack/react-router';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-shell">
        <Link className="brand-mark" to="/" aria-label="Owyn Smith home">
          Owyn Smith
        </Link>
        <p>Designed and built by Owyn Smith.</p>
      </div>
    </footer>
  );
}
