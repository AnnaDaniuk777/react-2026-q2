import Navigation from '../navigation/Navigation';
import styles from './Header.module.scss';

function Header() {
  return (
    <header className={styles.header}>
      <Navigation />
      <h1 className={styles.title}>⚡ PokeApp</h1>
      <p className={styles.subtitle}>Search and explore Pokemon</p>
    </header>
  );
}

export default Header;
