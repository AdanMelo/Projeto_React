import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

function Navbar() {
  return (
    <header className={styles.header}>
      <h1 className={styles.logo}>Eras do GTA</h1>
      <nav>
        <ul className={styles.lista}>
          <li><Link to="/" className={styles.link}>Home</Link></li>
          <li><Link to="/era-gta-5" className={styles.link}>Era GTA 5</Link></li>
          <li><Link to="/era-gta-6" className={styles.link}>Era GTA 6</Link></li>
          <li><Link to="/sobre" className={styles.link}>Sobre</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;