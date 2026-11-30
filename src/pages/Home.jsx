import { Link } from 'react-router-dom';
import styles from './Home.module.css';

function Home() {
  return (
    <section className={styles.container}>
      <h2 className={styles.titulo}>A Evolução dos Criadores de GTA</h2>
      <p className={styles.texto}>
        De corridas malucas e mods em Los Santos até a nova geração em Vice City.
        Explore os YouTubers que marcaram a Era do GTA 5 e os criadores que lideram a Era do GTA 6.
      </p>
      <div className={styles.botoes}>
        <Link to="/era-gta-5" className={styles.botao}>Ver Era GTA 5</Link>
        <Link to="/era-gta-6" className={styles.botao}>Ver Era GTA 6</Link>
      </div>
    </section>
  );
}

export default Home;