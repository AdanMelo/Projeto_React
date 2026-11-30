import styles from './Home.module.css';

function Sobre() {
  return (
    <section className={styles.container}>
      <h2 className={styles.titulo}>Sobre o Projeto</h2>
      <p className={styles.texto}>
        Este projeto é o projeto do segundo bimestre de Desenvolvimento Web, feito com React, CSS e HTML.
      </p>
    </section>
  );
}

export default Sobre;