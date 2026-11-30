import styles from './CardYoutuber.module.css';

function CardYoutuber({ nome, canal, epoca, descricao, foto }) {
  return (
    <article className={styles.card}>
      <img src={foto} alt={`Foto de ${nome}`} className={styles.foto} />
      <div className={styles.conteudo}>
        <span className={styles.epoca}>{epoca}</span>
        <h3 className={styles.nome}>{nome}</h3>
        <p className={styles.canal}>{canal}</p>
        <p className={styles.descricao}>{descricao}</p>
      </div>
    </article>
  );
}

export default CardYoutuber;