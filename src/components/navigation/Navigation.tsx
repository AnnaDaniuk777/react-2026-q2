import { Link } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';
import styles from './Navigation.module.scss';

function Navigation() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.navLink}>
        Home
      </Link>
      <Link to="/about" className={styles.navLink}>
        About
      </Link>
      <button onClick={toggleTheme} className={styles.themeButton}>
        {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
      </button>
    </nav>
  );
}

export default Navigation;
