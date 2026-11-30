import CardYoutuber from '../components/CardYoutuber';
import styles from './Eras.module.css';

import foto1 from '../assets/gta5_1.jpg';
import foto2 from '../assets/gta5_2.jpg';
import foto3 from '../assets/gta5_3.jpg';

function EraGta5() {
  return (
    <section className={styles.container}>
      <h2 className={styles.titulo}>Era do GTA 5</h2>
      <p className={styles.subtitulo}>
        Criadores que marcaram geração com séries, mods e corridas.
      </p>

      <div className={styles.grade}>
        <CardYoutuber
          nome="Davy Jones"
          canal="Gameplayrj"
          epoca="Era GTA 5"
          descricao="Ficou marcado pelos vídeos diários de GTA Online, corridas com inscritos e séries clássicas."
          foto={foto1}
        />
        <CardYoutuber
          nome="Edu"
          canal="GamesEduUu"
          epoca="Era GTA 5"
          descricao="Fazia video de GTA 5 com muitos mods e comedia, tido por muitos como um dos maiores YouTubers de GTA 5."
          foto={foto2}
        />
        <CardYoutuber
          nome="Igor 3k"
          canal="3K"
          epoca="Era GTA 5"
          descricao="Apesar de não ser muito conhecido na época, gravava junto com Davy Jones e os Piratas na epoca de ouro do GTA Online."
          foto={foto3}
        />
      </div>
    </section>
  );
}

export default EraGta5;