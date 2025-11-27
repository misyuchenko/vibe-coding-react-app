import { Link } from 'react-router-dom';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.headerContent}>
          {/* Logo */}
          <Link to="/" className={styles.logo}>
            <h1>E-Shop</h1>
          </Link>

          {/* Navigation */}
          <nav className={styles.nav}>
            <Link to="/" className={styles.navLink}>Home</Link>
            <Link to="/products" className={styles.navLink}>Products</Link>
            <Link to="/about" className={styles.navLink}>About</Link>
            <Link to="/contact" className={styles.navLink}>Contact</Link>
          </nav>

          {/* Actions */}
          <div className={styles.headerActions}>
            <button className={styles.iconBtn} aria-label="Search">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="9" r="7" />
                <path d="M14 14l5 5" />
              </svg>
            </button>

            <Link to="/cart" className={styles.iconBtn} aria-label="Cart">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 5M17 13l1.5 5M9 18a1 1 0 100 2 1 1 0 000-2zm8 0a1 1 0 100 2 1 1 0 000-2z" />
              </svg>
              <span className={`badge badge-primary ${styles.cartBadge}`}>0</span>
            </Link>

            <button className={styles.iconBtn} aria-label="Account">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="10" cy="7" r="4" />
                <path d="M3 21v-2a4 4 0 014-4h6a4 4 0 014 4v2" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
