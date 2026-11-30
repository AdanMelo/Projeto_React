import CardYoutuber from '../components/CardYoutuber';
import styles from './Eras.module.css';

import foto1 from '../assets/gta6_1.jpg';
import foto2 from '../assets/gta6_2.jpg';
import foto3 from '../assets/gta6_3.jpg';

function EraGta6() {
  return (
    <section className={styles.container}>
      <h2 className={styles.titulo}>Era do GTA 6</h2>
      <p className={styles.subtitulo}>
        A Evolução dos GOATS.
      </p>

      <div className={styles.grade}>
        <CardYoutuber
          nome="Davy Jones"
          canal="Gameplayrj"
          epoca="Era GTA 6"
          descricao="Hoje Davy Jones é casado e já é pai, e anunciou que GTA 6 é sua 'Last Dance', onde ele planeja se aposentar após GTA 6."
          foto={foto1}
        />
        <CardYoutuber
          nome="Edu"
          canal="GamesEduUu"
          epoca="Era GTA 6"
          descricao="Edu agora mostra o rosto com maior frequência, e seus videos já não são tão escraxados como antes, alguns diriam que o humor se perdeu, mas a grande maioria acha que apenas evoluiu."
          foto={foto2}
        />
        <CardYoutuber
          nome="Igor 3k"
          canal="FlowPodcast"
          epoca="Era GTA 6"
          descricao="Atualmente Igor 3K rarameente aparece jogando algo, esta mais focado em seu novo canal de PodCast, onde ele mudou seu foco de um público gamer para um público mais geral, seu conteudo agora foca mais em opinião."
          foto={foto3}
        />
      </div>
    </section>
  );
}

export default EraGta6;