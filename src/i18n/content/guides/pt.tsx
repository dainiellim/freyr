import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * Brazilian Portuguese how-to-play guides. Same facts and structure as the English guides, written
 * for how Brazilians search: "como jogar Paciência", "Paciência Spider", "Copas (Hearts)". Card
 * terms match i18n/ui.ts and content/pt.tsx: monte, descarte, fundações, colunas, células livres,
 * naipes, vazas, trunfo, dupla, Ás/Valete/Dama/Rei.
 */
const p = (path: string) => localePath("pt", path);

export const ptGuides: Content = {
  "/guides": {
    title: "Como jogar: guias de jogos de cartas",
    description:
      "Guias passo a passo de Paciência, Spider, FreeCell, Pirâmide, TriPeaks, Golf, Spades, Copas e Mahjong: preparação, regras, pontuação e estratégia.",
    h1: "Como jogar: guias",
    lede: "Regras, preparação, pontuação e estratégia de todos os jogos do Zolitaire, da primeira distribuição até ganhar mais vezes.",
  },

  "/guides/how-to-play-solitaire": {
    title: "Como jogar Paciência: virar 1 ou 3 cartas",
    description:
      "Regras da Paciência (Klondike) virando 1 ou 3 cartas (Turn 1 / Draw 1 e Turn 3 / Draw 3): a distribuição, cada regra, o monte, a pontuação e a estratégia.",
    h1: "Como jogar Paciência virando 1 ou 3 cartas: regras e estratégia",
    faq: [
      {
        q: "Quais são as regras básicas da Paciência?",
        a: "Monte as quatro fundações por naipe, do Ás ao Rei. Nas sete colunas, as cartas descem alternando as cores (um 6 vermelho sobre um 7 preto). Só os Reis vão para colunas vazias, e você vira cartas do monte quando acabam as jogadas.",
      },
      {
        q: "Quantas cartas são distribuídas na Paciência?",
        a: "28 cartas vão para as colunas: uma na primeira, duas na segunda, até sete na última, com só a última carta de cada coluna virada para cima. As outras 24 cartas formam o monte.",
      },
      {
        q: "Dá para tirar cartas de volta da fundação?",
        a: "Dá. A carta de cima de uma fundação pode voltar para as colunas se encaixar lá. Às vezes é o único jeito de dar lugar a uma carta mais baixa.",
      },
      {
        q: "Qual a porcentagem de partidas de Paciência que podem ser ganhas?",
        a: "As estimativas para o Klondike virando 1 carta com voltas ilimitadas falam em 80% ou mais de partidas com solução, embora quem joga sem desfazer costume ganhar bem menos. Com 3 cartas é mais difícil, e menos partidas são ganhas.",
      },
      {
        q: "Paciência é um jogo de habilidade ou de sorte?",
        a: "Dos dois. A distribuição decide se a partida pode ser ganha, mas numa partida com solução as boas escolhas fazem muita diferença: qual carta liberar primeiro, quando esvaziar uma coluna e qual Rei colocar nela.",
      },
      {
        q: "Por que o jogo se chama Paciência?",
        a: "Na Grã-Bretanha e em boa parte da Europa, os jogos de cartas para um jogador são chamados de jogos de paciência (patience). O Klondike é o mais conhecido deles, por isso muita gente o chama simplesmente de Paciência.",
      },
    ],
    body: (
      <>
        <p className="lead">
          A Paciência (Solitaire, em inglês, também chamada de Klondike) tem dois modos: virando 1 carta, o mais tranquilo, ou virando 3, o desafio clássico. Este guia explica a distribuição, cada regra, o que muda no monte de um modo para o outro e as estratégias que transformam uma partida perdida numa vitória.
        </p>

        <h2>O objetivo</h2>
        <p>
          Levar as 52 cartas para as quatro <strong>fundações</strong>. Cada fundação é de um naipe e é montada em
          ordem, do Ás até o Rei. Quando as quatro fundações estão completas, você vence.
        </p>

        <h2>Como preparar a Paciência</h2>
        <p>Você precisa de um baralho comum de 52 cartas, sem os curingas. Embaralhe bem e depois:</p>
        <ol>
          <li>Distribua sete cartas numa fileira, da esquerda para a direita. Vire a primeira para cima e deixe as outras seis viradas para baixo.</li>
          <li>A partir da segunda coluna, distribua outra fileira de seis cartas por cima da primeira: virada para cima na segunda coluna e para baixo nas demais.</li>
          <li>Continue assim, com uma carta a menos em cada fileira, virando para cima a primeira carta de cada uma. No fim você tem sete colunas de uma a sete cartas, 28 cartas ao todo, cada uma com uma carta virada para cima na ponta.</li>
          <li>Coloque as 24 cartas restantes viradas para baixo no alto à esquerda. Esse é o <strong>monte</strong>.</li>
          <li>Deixe espaço para o <strong>descarte</strong> ao lado do monte e para as quatro fundações no alto à direita.</li>
        </ol>
        <GuideFigure name="solitaire-layout" locale="pt" />

        <h2>As partes da mesa</h2>
        <ul>
          <li><strong>Colunas:</strong> as sete pilhas onde acontece a maior parte do jogo.</li>
          <li><strong>Monte:</strong> a pilha virada para baixo de onde você tira cartas quando acabam as jogadas.</li>
          <li><strong>Descarte:</strong> onde caem as cartas tiradas do monte. Só a carta de cima pode ser jogada.</li>
          <li><strong>Fundações:</strong> quatro pilhas, uma por naipe, montadas do Ás ao Rei.</li>
        </ul>

        <h2>As regras, passo a passo</h2>
        <h3>1. Desça alternando as cores</h3>
        <p>
          Nas colunas, uma carta pode ir sobre outra um número acima e da cor oposta: um 9 vermelho sobre um 10 preto,
          depois um 8 preto sobre o 9 vermelho. Aqui o naipe não importa, só a cor.
        </p>
        <h3>2. Mova sequências inteiras</h3>
        <p>
          Uma sequência de cartas viradas para cima, na ordem certa, pode ser movida de uma vez, desde que a primeira
          carta dela encaixe onde você a coloca. Você também pode mover só a parte de baixo de uma sequência.
        </p>
        <h3>3. Desvire as cartas escondidas</h3>
        <p>
          Quando você tira a última carta virada para cima de uma coluna, desvire a carta que estava embaixo dela.
          Liberar essas cartas escondidas é o coração do jogo.
        </p>
        <h3>4. Só os Reis ocupam colunas vazias</h3>
        <p>Uma coluna vazia aceita um Rei, ou uma sequência que comece com um Rei, e nada mais.</p>
        <h3>5. Tire cartas do monte</h3>
        <p>
          Quando travar, vire cartas do monte para o descarte. A carta de cima do descarte pode ser jogada nas colunas
          ou numa fundação. Quando o monte acabar, vire o descarte para formar um novo monte.
        </p>
        <h3>6. Monte as fundações por naipe</h3>
        <p>
          Cada Ás começa uma fundação. Depois vem o 2 do mesmo naipe, o 3 e assim por diante até o Rei. Uma carta da
          fundação também pode voltar para as colunas se você precisar dela lá.
        </p>

        <h2>1 carta x 3 cartas</h2>
        <p>
          A regra que mais muda de uma versão para outra é quantas cartas você vira do monte. Na{" "}
          <Link href={p("/")}>Paciência 1 carta</Link> você vira uma carta por vez e todas as cartas do monte podem ser
          jogadas. Na <Link href={p("/solitaire-turn-3")}>Paciência 3 cartas</Link> você vira três de uma vez e só a de
          cima pode ser jogada, então as duas de baixo ficam fora do seu alcance até você jogá-la. A de 3 cartas é o
          desafio clássico; a de 1 carta é o jogo mais tranquilo.
        </p>
        <GuideFigure name="solitaire-turn-3-waste" locale="pt" />

        <h2>Pontuação</h2>
        <p>
          O Klondike não tem uma pontuação oficial única. A maioria das versões de computador conta jogadas e tempo, e a
          versão clássica do Windows dava pontos por cada carta jogada numa fundação. No Zolitaire a gente simplifica:
          vitória é vitória, e suas jogadas, seu tempo e sua taxa de vitórias aparecem na tela para você bater seu
          próprio recorde.
        </p>

        <h2>Estratégias para ganhar mais partidas</h2>
        <h3>Libere primeiro as cartas escondidas</h3>
        <p>
          Cada carta virada para baixo é uma informação que você não tem. Quando duas jogadas parecerem iguais,
          escolha a que desvira uma carta. As colunas mais longas, à direita, escondem mais cartas, então comece a
          trabalhar nelas cedo.
        </p>
        <h3>Não esvazie uma coluna sem ter um Rei para ela</h3>
        <p>
          Uma coluna vazia só aceita um Rei. Se você esvaziar uma sem ter um Rei pronto, gastou jogadas num espaço que
          ainda não pode usar.
        </p>
        <h3>Escolha o Rei certo</h3>
        <p>
          Se você puder escolher entre vários Reis para uma coluna vazia, veja o que está esperando. Uma Dama vermelha
          precisa de um Rei preto; uma Dama preta precisa de um vermelho.
        </p>
        <h3>Não tenha pressa de subir cartas para as fundações</h3>
        <p>
          Ases e 2 devem subir na hora. As cartas mais altas podem ser mais úteis nas colunas, onde dão lugar a cartas
          mais baixas da outra cor. Suba essas cartas quando nada mais precisar delas.
        </p>
        <h3>Mantenha as duas cores ao seu alcance</h3>
        <p>
          Montar uma coluna longa alternando as cores é ótimo, mas evite enterrar todas as cartas de uma mesma cor. Se
          todos os 7 pretos estiverem presos, nenhum 6 vermelho pode se mexer.
        </p>
        <h3>Saiba o que tem no monte</h3>
        <p>
          Virando 1 carta, percorra o monte uma vez antes de desmanchar uma coluna: assim você sabe quais cartas vêm
          por aí. Virando 3 cartas, jogue do descarte com cuidado, porque cada carta que você joga muda quais cartas
          ficam por cima na próxima volta.
        </p>
        <h3>Use o Desfazer para explorar</h3>
        <p>
          Quando uma escolha pode dar certo ou errado, teste uma opção e desfaça se ela não levar a nada. Aqui o
          Desfazer é ilimitado, e saber usá-lo bem faz parte de jogar bem.
        </p>

        <h2>Uma breve história da Paciência</h2>
        <p>
          Os jogos de paciência já eram jogados na Europa pelo menos desde o fim do século XVIII. Costuma-se dizer que o
          Klondike tirou o nome da Corrida do Ouro do Klondike, no Canadá, no fim da década de 1890, e no século XX ele
          já era o jogo de paciência mais conhecido de todos. Chegou a um público enorme em 1990, quando a Microsoft
          incluiu a Paciência no Windows 3.0, em parte para ensinar as pessoas a usar o mouse arrastando e soltando
          cartas.
        </p>

        <h2>Outras paciências para experimentar</h2>
        <ul>
          <li><Link href={p("/spider-solitaire")}>Paciência Spider</Link>: dois baralhos, dez colunas e naipes completos montados do Rei ao Ás.</li>
          <li><Link href={p("/freecell")}>FreeCell</Link>: todas as cartas viradas para cima e quatro células livres para manobrar.</li>
          <li><Link href={p("/pyramid-solitaire")}>Paciência Pirâmide</Link>: tire pares de cartas que somam 13.</li>
        </ul>
      </>
    ),
  },

  "/guides/how-to-play-spider-solitaire": {
    title: "Como jogar Paciência Spider (Spider Solitaire)",
    description:
      "Aprenda a jogar Paciência Spider: a preparação com dois baralhos, todas as regras, as diferenças entre 1, 2 e 4 naipes e estratégias para vencer mais.",
    h1: "Como jogar Paciência Spider: regras e estratégia",
    faq: [
      {
        q: "Quantas cartas tem a Paciência Spider?",
        a: "104: dois baralhos completos. No Spider de 1 naipe as 104 cartas são de espadas, no de 2 naipes são de espadas e copas, e no de 4 naipes são dois baralhos comuns.",
      },
      {
        q: "Dá para distribuir do monte com uma coluna vazia?",
        a: "Não. Todas as colunas precisam ter pelo menos uma carta antes de você distribuir a próxima fileira de dez. Preencha o espaço com qualquer carta ou sequência antes.",
      },
      {
        q: "As sequências completas precisam ser de um naipe só?",
        a: "Precisam. Uma sequência só sai da mesa quando vai do Rei ao Ás num único naipe. Dá para montar sequências de naipes misturados, mas elas nunca saem da mesa.",
      },
      {
        q: "Dá para mover uma sequência de naipes misturados?",
        a: "Não. Você pode colocar qualquer carta sobre outra um número acima, seja qual for o naipe, mas só pode pegar uma sequência que seja toda do mesmo naipe.",
      },
      {
        q: "Quais são as chances de ganhar na Paciência Spider?",
        a: "A maioria das partidas de 1 naipe pode ser ganha jogando com cuidado, a de 2 naipes é um desafio de verdade e a de 4 naipes é difícil até para jogadores experientes. O Desfazer ilimitado, como aqui, aumenta muito as chances.",
      },
      {
        q: "Por que o jogo se chama Spider?",
        a: "Spider quer dizer aranha em inglês. A aranha tem oito patas, e você vence montando oito naipes completos.",
      },
    ],
    body: (
      <>
        <p className="lead">
          A Paciência Spider (Spider Solitaire) é jogada com dois baralhos e dez colunas. Em vez de levar as cartas para
          as fundações, você monta naipes completos dentro das próprias colunas, do Rei ao Ás, e cada naipe pronto sai
          da mesa. Aqui está tudo o que você precisa saber, da distribuição até ganhar uma partida de 4 naipes.
        </p>

        <h2>O objetivo</h2>
        <p>
          Montar oito sequências completas, cada uma do Rei ao Ás num único naipe. Uma sequência pronta sai da mesa na
          hora. Tire as oito e você venceu.
        </p>

        <h2>Como preparar a Paciência Spider</h2>
        <ol>
          <li>Embaralhe dois baralhos juntos: 104 cartas.</li>
          <li>Distribua dez colunas. As quatro primeiras recebem seis cartas cada e as outras seis recebem cinco cada: 54 cartas ao todo.</li>
          <li>Vire para cima a última carta de cada coluna. As outras ficam viradas para baixo.</li>
          <li>As 50 cartas restantes formam o <strong>monte</strong>: cinco distribuições de dez cartas.</li>
        </ol>
        <GuideFigure name="spider-layout" locale="pt" />

        <h2>As regras</h2>
        <h3>Colocar cartas</h3>
        <p>
          Qualquer carta pode ir sobre outra um número acima, seja qual for o naipe: um 7 de copas sobre um 8 de
          espadas, sem problema. Só o Ás não aceita nada em cima.
        </p>
        <h3>Mover sequências</h3>
        <p>
          Você pode pegar uma carta sozinha, ou uma sequência de cartas que seja <strong>toda do mesmo naipe</strong> e
          desça de um em um. Uma sequência de naipes misturados precisa ser desmontada carta a carta. É por isso que
          montar no mesmo naipe importa tanto.
        </p>
        <h3>Colunas vazias</h3>
        <p>Qualquer carta ou sequência pode ir para uma coluna vazia, não só um Rei. As colunas vazias são o recurso mais valioso do jogo.</p>
        <h3>Desvirar cartas</h3>
        <p>Quando as cartas viradas para cima saem de uma coluna, a carta virada para baixo que estava embaixo é desvirada.</p>
        <h3>Distribuir do monte</h3>
        <p>
          Quando acabarem as jogadas, distribua do monte: uma carta nova virada para cima em cada uma das dez colunas.
          Você só pode distribuir quando todas as colunas tiverem pelo menos uma carta.
        </p>
        <h3>Completar um naipe</h3>
        <p>
          Quando uma coluna termina numa sequência completa do Rei ao Ás de um só naipe, a sequência sai da mesa. No
          Zolitaire ela voa sozinha para a fileira de naipes completos.
        </p>

        <h2>1 naipe, 2 naipes e 4 naipes</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 naipe</th><th>2 naipes</th><th>4 naipes</th></tr>
          </thead>
          <tbody>
            <tr><td>Naipes em jogo</td><td>Só espadas</td><td>Espadas e copas</td><td>Os quatro</td></tr>
            <tr><td>Cartas de cada naipe</td><td>104</td><td>52</td><td>26</td></tr>
            <tr><td>Dificuldade</td><td>Fácil a média</td><td>Desafiadora</td><td>Difícil</td></tr>
            <tr><td>Ideal para</td><td>Aprender o jogo</td><td>A maioria dos jogadores habituais</td><td>Especialistas</td></tr>
          </tbody>
        </table>
        <p>
          As regras são as mesmas nas três versões. O que muda é a frequência com que uma carta que encaixa pelo número
          também é do naipe certo. Com um naipe, todo encaixe é no mesmo naipe; com quatro, a maioria não é, então as
          sequências travam e precisam ser reorganizadas. Jogue com{" "}
          <Link href={p("/spider-solitaire")}>1 naipe</Link>, <Link href={p("/spider-solitaire-2-suits")}>2 naipes</Link> ou{" "}
          <Link href={p("/spider-solitaire-4-suits")}>4 naipes</Link>.
        </p>

        <h2>Estratégias para ganhar na Paciência Spider</h2>
        <h3>Monte no mesmo naipe sempre que puder</h3>
        <p>
          Se um 6 pode ir para dois 7 diferentes, escolha o do mesmo naipe. Uma sequência do mesmo naipe pode ser
          movida inteira depois; uma sequência misturada fica presa onde está.
        </p>
        <h3>Desvire as cartas escondidas cedo</h3>
        <p>
          As 44 cartas viradas para baixo são o que torna o jogo difícil. Prefira jogadas que revelam uma carta e
          trabalhe nas colunas com mais cartas escondidas.
        </p>
        <h3>Esvazie uma coluna e use-a bem</h3>
        <p>
          Uma coluna vazia permite desmontar uma sequência misturada, trocar a ordem das cartas ou estacionar um Rei.
          Não a preencha com a primeira carta que aparecer: use-a como espaço de trabalho e depois coloque nela uma
          sequência que comece com um Rei.
        </p>
        <h3>Arrume as cartas altas antes da próxima distribuição</h3>
        <p>
          Cada distribuição joga uma carta em cada coluna, talvez em cima de uma sequência que você estava montando.
          Antes de distribuir, faça as jogadas que puder, para que as cartas novas caiam onde fazem menos estrago.
        </p>
        <h3>Não tenha medo de usar o monte</h3>
        <p>
          Se acabaram as jogadas úteis, distribuir costuma ser melhor do que ficar mexendo cartas de um lado para o
          outro. Mas preencha antes todas as colunas vazias, porque você vai ter que fazer isso de qualquer jeito.
        </p>
        <h3>O Desfazer é seu aliado</h3>
        <p>
          Principalmente com 4 naipes, não dá para enxergar longe o bastante para saber se cada jogada está certa.
          Teste um caminho; se ele travar, desfaça e tente outro.
        </p>

        <h2>Uma breve história</h2>
        <p>
          O Spider é jogado pelo menos desde a década de 1940 e era o preferido de quem achava o Klondike dependente
          demais da sorte. Ficou popularíssimo quando a Microsoft o incluiu no Windows no fim dos anos 1990, e hoje é
          uma das paciências mais jogadas na internet.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-freecell": {
    title: "Como jogar FreeCell: regras e estratégia",
    description:
      "Aprenda a jogar FreeCell: a preparação, como funcionam as células livres, como mover sequências de cartas e estratégias para ganhar quase toda partida.",
    h1: "Como jogar FreeCell: regras, preparação e estratégia para vencer",
    faq: [
      {
        q: "Dá para ganhar todas as partidas de FreeCell?",
        a: "Quase. Das 32.000 partidas originais da Microsoft, só uma, a nº 11982, nunca foi resolvida. Com quatro células livres, quase toda partida aleatória pode ser ganha com o plano certo.",
      },
      {
        q: "Quantas cartas posso mover de uma vez no FreeCell?",
        a: "A rigor, uma por vez. Mas uma sequência pode ser movida pelas células livres e colunas vazias passo a passo, então os jogos deixam você movê-la de uma vez quando isso daria certo: até (células livres + 1) × 2 para cada coluna vazia.",
      },
      {
        q: "Qualquer carta pode ir para uma coluna vazia?",
        a: "Pode. No FreeCell qualquer carta, ou sequência de cartas, pode ocupar uma coluna vazia. Ao contrário do Klondike, não precisa ser um Rei.",
      },
      {
        q: "Posso tirar uma carta de volta da fundação?",
        a: "As regras variam: algumas versões dizem que a carta que foi para a fundação fica lá. No Zolitaire você pode arrastar a carta de cima de uma fundação de volta para uma coluna se precisar dela. As cartas só sobem sozinhas para as fundações quando nada mais pode precisar delas.",
      },
      {
        q: "Qual a diferença entre FreeCell e Paciência?",
        a: "No FreeCell as 52 cartas são distribuídas viradas para cima, não há monte e você tem quatro células livres para estacionar cartas. Quase tudo está sob seu controle, então é um jogo de planejamento, não de sorte.",
      },
    ],
    body: (
      <>
        <p className="lead">
          O FreeCell é a paciência em que nada fica escondido. Todas as cartas são distribuídas viradas para cima, não
          há monte para tirar cartas e quatro células livres dão espaço para manobrar. Quase toda partida pode ser
          ganha, então o FreeCell depende de planejamento, não de sorte.
        </p>

        <h2>O objetivo</h2>
        <p>
          Levar as 52 cartas para as quatro <strong>fundações</strong>, uma por naipe, montadas do Ás ao Rei.
        </p>

        <h2>Como preparar o FreeCell</h2>
        <ol>
          <li>Embaralhe um baralho de 52 cartas.</li>
          <li>Distribua todas as cartas viradas para cima em oito colunas, da esquerda para a direita: as quatro primeiras colunas recebem sete cartas e as quatro últimas, seis.</li>
          <li>Deixe quatro <strong>células livres</strong> vazias no alto à esquerda e espaço para as quatro fundações no alto à direita.</li>
        </ol>
        <GuideFigure name="freecell-layout" locale="pt" />

        <h2>As regras</h2>
        <h3>Montar nas colunas</h3>
        <p>
          Uma carta pode ir sobre outra um número acima e da cor oposta: um 5 vermelho sobre um 6 preto. Só a última
          carta de cada coluna pode ser movida.
        </p>
        <h3>Células livres</h3>
        <p>
          Cada célula livre guarda uma carta, qualquer carta. Estacione uma carta ali para chegar à carta de baixo e
          depois jogue-a de volta numa coluna ou numa fundação quando puder.
        </p>
        <h3>Colunas vazias</h3>
        <p>Qualquer carta ou sequência pode ir para uma coluna vazia.</p>
        <h3>Fundações</h3>
        <p>Cada fundação começa com um Ás e sobe no mesmo naipe até o Rei.</p>
        <h3>Mover várias cartas</h3>
        <p>
          Oficialmente, você move uma carta por vez. Mas uma sequência em ordem pode ser movida passando as cartas
          pelas células livres e colunas vazias, então os jogos de FreeCell deixam você mover a sequência inteira de uma
          vez quando há espaço. Com <em>f</em> células livres vazias e <em>c</em> colunas vazias, você pode mover
          (<em>f</em> + 1) × 2<sup><em>c</em></sup> cartas: 5 cartas com quatro células vazias, 10 com quatro células
          e uma coluna vazia.
        </p>

        <h2>Estratégias para ganhar no FreeCell</h2>
        <h3>Planeje antes de mexer</h3>
        <p>
          Está tudo virado para cima, então olhe primeiro. Encontre os Ases e os 2 e veja o que está em cima deles. Suas
          primeiras jogadas devem começar a desenterrá-los.
        </p>
        <h3>Mantenha as células livres vazias</h3>
        <p>
          Cada carta numa célula livre é uma célula a menos para trabalhar, e corta pela metade quantas cartas você pode
          mover de uma vez. Use as células por pouco tempo para liberar alguma coisa e depois esvazie-as de novo.
        </p>
        <h3>Esvazie uma coluna</h3>
        <p>
          Uma coluna vazia vale mais do que uma célula livre: ela guarda uma sequência inteira e dobra o tamanho das
          sequências que você pode mover. Muitas vezes vale a pena esvaziar cedo uma coluna curta.
        </p>
        <h3>Não ocupe a última célula</h3>
        <p>Encher as quatro células sem ter como esvaziá-las é o jeito mais comum de perder. Deixe sempre uma saída.</p>
        <h3>Monte sequências longas</h3>
        <p>Sequências longas alternando as cores podem ser movidas juntas depois, e mantêm as cartas em ordem para as fundações.</p>
        <h3>Leve as cartas baixas para casa</h3>
        <p>
          Cartas baixas enterradas no fundo de uma coluna bloqueiam tudo. O Zolitaire sobe as cartas para as fundações
          automaticamente quando nada mais pode precisar delas, para você se concentrar na parte difícil.
        </p>

        <h2>Uma breve história</h2>
        <p>
          O FreeCell foi popularizado por Paul Alfille, que o programou em 1978, e ficou famoso quando a Microsoft o
          incluiu no Windows 95. Suas 32.000 partidas numeradas viraram um desafio coletivo, e os jogadores provaram que
          todas, menos uma, podiam ser ganhas.
        </p>

        <h2>Outras paciências</h2>
        <p>
          Gosta de um jogo em que dá para ver todas as cartas? Experimente a{" "}
          <Link href={p("/pyramid-solitaire")}>Paciência Pirâmide</Link>. Para um desafio mais longo, jogue o{" "}
          <Link href={p("/spider-solitaire-2-suits")}>Spider 2 naipes</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-pyramid-solitaire": {
    title: "Como jogar Paciência Pirâmide: regras e dicas",
    description:
      "Aprenda a jogar Paciência Pirâmide (Pyramid Solitaire): a pirâmide de 28 cartas, os pares que somam 13, o monte e o descarte, e estratégias para vencer.",
    h1: "Como jogar Paciência Pirâmide: regras e estratégia",
    faq: [
      {
        q: "Quanto valem as figuras na Paciência Pirâmide?",
        a: "O Valete vale 11, a Dama 12 e o Rei 13. O Ás vale 1. O Rei soma 13 sozinho, então sai sem par.",
      },
      {
        q: "Quais pares somam 13?",
        a: "Ás e Dama, 2 e Valete, 3 e 10, 4 e 9, 5 e 8, 6 e 7. Os Reis saem sozinhos.",
      },
      {
        q: "Quando uma carta da pirâmide está livre?",
        a: "Quando nenhuma das duas cartas apoiadas sobre ela (as que a cobrem, da fileira de baixo) está mais lá. A fileira de baixo já começa livre.",
      },
      {
        q: "Quantas vezes posso percorrer o monte?",
        a: "Depende das regras que você escolher. O Zolitaire tem 1 volta, 3 voltas (a regra mais comum) e voltas ilimitadas.",
      },
      {
        q: "A Paciência Pirâmide é difícil de ganhar?",
        a: "É, é uma das paciências mais difíceis. Com uma volta só, apenas uma pequena parte das partidas pode ser limpa. Três voltas ou voltas ilimitadas deixam o jogo bem mais amigável.",
      },
      {
        q: "Preciso esvaziar o monte para ganhar?",
        a: "Não. Você vence ao tirar as 28 cartas da pirâmide. As cartas que sobram no monte ou no descarte não importam.",
      },
    ],
    body: (
      <>
        <p className="lead">
          A Paciência Pirâmide (Pyramid Solitaire) é um jogo rápido de contas simples: tire pares de cartas que somam 13
          até a pirâmide desaparecer. As regras se aprendem em um minuto, mas ganhar exige planejamento de verdade.
        </p>

        <h2>O objetivo</h2>
        <p>Tirar as 28 cartas da pirâmide formando pares que somam 13, e os Reis sozinhos.</p>

        <h2>Valor das cartas</h2>
        <table className="compare">
          <thead>
            <tr><th>Carta</th><th>Valor</th><th>Forma par com</th></tr>
          </thead>
          <tbody>
            <tr><td>Ás</td><td>1</td><td>Dama</td></tr>
            <tr><td>2</td><td>2</td><td>Valete</td></tr>
            <tr><td>3</td><td>3</td><td>10</td></tr>
            <tr><td>4</td><td>4</td><td>9</td></tr>
            <tr><td>5</td><td>5</td><td>8</td></tr>
            <tr><td>6</td><td>6</td><td>7</td></tr>
            <tr><td>Rei</td><td>13</td><td>Sai sozinho</td></tr>
          </tbody>
        </table>

        <h2>Como preparar a Paciência Pirâmide</h2>
        <ol>
          <li>Embaralhe um baralho de 52 cartas.</li>
          <li>Distribua uma pirâmide de sete fileiras, com as cartas viradas para cima: uma carta no topo, depois duas, e assim por diante até sete na fileira de baixo. Cada carta cobre parte das duas cartas acima dela. São 28 cartas.</li>
          <li>Coloque as outras 24 cartas viradas para baixo como <strong>monte</strong>, com espaço ao lado para o <strong>descarte</strong>.</li>
        </ol>
        <GuideFigure name="pyramid-layout" locale="pt" />

        <h2>As regras</h2>
        <h3>Cartas livres</h3>
        <p>
          Uma carta da pirâmide pode ser jogada quando as duas cartas que a cobrem já saíram. No começo, só as sete
          cartas da fileira de baixo estão livres.
        </p>
        <h3>Tirar pares</h3>
        <p>
          Escolha duas cartas livres que somem 13 e elas saem da mesa. Um par pode ser de duas cartas da pirâmide, ou de
          uma carta da pirâmide e a carta de cima do descarte. Os Reis saem sozinhos.
        </p>
        <h3>O monte e o descarte</h3>
        <p>
          Clique no monte para virar uma carta para o descarte. A carta de cima do descarte pode formar par com qualquer
          carta livre da pirâmide. Quando o monte acabar, você pode virar o descarte para percorrê-lo de novo, quantas
          vezes suas voltas permitirem: 1, 3 ou ilimitadas.
        </p>
        <h3>Ganhar e perder</h3>
        <p>
          Você ganha quando a pirâmide fica vazia. Você perde quando não há mais pares para formar nem voltas pelo monte.
        </p>

        <h2>Estratégias para ganhar na Paciência Pirâmide</h2>
        <h3>Olhe antes de formar o par</h3>
        <p>
          Muitas vezes uma carta pode formar par com mais de uma parceira. Escolha o par que libera uma carta nova na
          pirâmide, e não um que só gasta o descarte.
        </p>
        <h3>Pense de cima para baixo</h3>
        <p>
          O topo da pirâmide é a parte mais difícil de alcançar. Veja quais cartas são necessárias para liberar as
          fileiras de cima e guarde as parceiras delas para elas.
        </p>
        <h3>Limpe os dois lados por igual</h3>
        <p>
          Cada carta fica presa por duas cartas de baixo. Se você trabalhar só de um lado, as cartas do meio continuam
          bloqueadas. Distribua seus pares pela pirâmide toda.
        </p>
        <h3>Acompanhe o monte</h3>
        <p>
          O monte volta na mesma ordem em cada volta. Na primeira volta, repare onde estão as cartas úteis, para na
          próxima você reservar as cartas certas da pirâmide para elas.
        </p>
        <h3>Prefira pares da pirâmide aos do descarte</h3>
        <p>
          Um par de duas cartas da pirâmide limpa o dobro da pirâmide. Quando puder escolher, prefira esse par e guarde
          a carta do descarte para depois.
        </p>

        <h2>Outros jogos para experimentar</h2>
        <p>
          Se você gosta de fazer contas, provavelmente vai gostar do <Link href={p("/mahjong")}>Mahjong Solitário</Link>,
          outro jogo de formar pares. Para um clássico, experimente a <Link href={p("/")}>Paciência</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-spades": {
    title: "Como jogar Spades: regras, apostas e pontos",
    description:
      "Aprenda a jogar Spades: a distribuição, as apostas com o parceiro, a aposta 0 (Nil), as vazas, a pontuação e as vazas a mais, com estratégias para vencer.",
    h1: "Como jogar Spades: regras, apostas, pontuação e estratégia",
    faq: [
      {
        q: "O que significa apostar 0 (Nil) no Spades?",
        a: "Uma aposta de 0, chamada Nil, é o compromisso de não fazer nenhuma vaza na mão. Se não fizer nenhuma, sua dupla marca +100; se fizer uma que seja, sua dupla perde 100. A aposta do seu parceiro é contada à parte.",
      },
      {
        q: "O que são as vazas a mais no Spades?",
        a: "As vazas a mais (em inglês, bags, overtricks ou sandbags) são as vazas que sua dupla faz além da aposta. Cada uma vale 1 ponto, mas toda vez que sua dupla junta 10 vazas a mais, ela perde 100 pontos.",
      },
      {
        q: "Posso abrir a vaza com espadas a qualquer momento?",
        a: "Não. Você não pode abrir com espadas até que elas sejam quebradas, ou seja, até alguém jogar uma espada sobre outro naipe por não ter cartas dele. A exceção é quando você só tem espadas.",
      },
      {
        q: "O que acontece se a dupla não cumprir a aposta?",
        a: "Sua dupla perde 10 pontos por vaza apostada, e as vazas que vocês fizeram não valem nada.",
      },
      {
        q: "Até quantos pontos se joga Spades?",
        a: "500 é o limite mais comum, e 250 dá uma partida mais curta. O Zolitaire deixa você escolher qualquer um dos dois.",
      },
      {
        q: "Quem é meu parceiro no Spades?",
        a: "O jogador sentado à sua frente. No Zolitaire você joga com um parceiro do computador contra dois adversários do computador, e pode escolher quem senta em cada lugar com o botão Personagens.",
      },
    ],
    body: (
      <>
        <p className="lead">
          O Spades é um jogo de vazas para quatro jogadores em duas duplas. Antes de cada mão, você e seu parceiro
          apostam quantas vazas vão fazer e depois tentam fazer exatamente isso. As espadas são sempre trunfo, e é daí
          que vem o nome do jogo (spades quer dizer espadas em inglês).
        </p>

        <h2>O objetivo</h2>
        <p>
          Ser a primeira dupla a chegar à pontuação-alvo (500 ou 250 pontos). Você marca pontos cumprindo a aposta da
          sua dupla, e perde pontos se não cumprir ou se fizer vazas extras demais.
        </p>

        <h2>Jogadores e preparação</h2>
        <ul>
          <li>Quatro jogadores: você e o jogador à sua frente formam uma dupla contra os outros dois.</li>
          <li>Um baralho comum de 52 cartas. O Ás é a carta mais alta: A, K, Q, J, 10 até o 2.</li>
          <li>Quem dá as cartas distribui o baralho inteiro, uma carta por vez, girando para a esquerda, e cada um fica com 13. A cada mão, quem dá as cartas passa a ser o jogador da esquerda.</li>
        </ul>

        <h2>A aposta</h2>
        <p>
          Depois de olhar as cartas, cada jogador aposta, na sua vez, quantas vazas espera fazer, de 0 a 13, começando
          pelo jogador à esquerda de quem deu as cartas. A sua aposta e a do seu parceiro são somadas e formam o contrato
          da dupla.
        </p>
        <h3>Apostar 0 (Nil)</h3>
        <p>
          Uma aposta de 0, chamada <strong>Nil</strong>, é especial: é o compromisso de não fazer nenhuma vaza. Vale 100
          pontos se você conseguir e custa 100 se falhar. A aposta do seu parceiro é contada à parte, e as vazas que você
          fizer não contam para ela.
        </p>
        <h3>Como contar suas vazas</h3>
        <p>
          Conte os Ases e Reis dos outros naipes como vazas prováveis, as espadas altas como vazas, e cada espada a mais
          de uma sequência longa como uma possível vaza extra. Um naipe curto (duas cartas ou nenhuma) pode render vazas
          cortando com espadas quando você ficar sem cartas dele.
        </p>

        <h2>O jogo das vazas</h2>
        <ol>
          <li>O jogador à esquerda de quem deu as cartas abre a primeira vaza com qualquer carta, menos espadas.</li>
          <li>Todos precisam seguir o naipe se puderem. Se você não puder, jogue qualquer carta, inclusive uma de espadas.</li>
          <li>A vaza é levada pela espada mais alta jogada nela ou, se não houver espadas, pela carta mais alta do naipe de saída.</li>
          <li>Quem leva a vaza abre a seguinte.</li>
          <li>Não se pode abrir com espadas até elas serem <strong>quebradas</strong> (jogadas sobre outro naipe), a não ser que você só tenha espadas.</li>
        </ol>

        <h2>Pontuação</h2>
        <table className="compare">
          <thead>
            <tr><th>Resultado</th><th>Pontos</th></tr>
          </thead>
          <tbody>
            <tr><td>A dupla cumpre a aposta</td><td>+10 por vaza apostada</td></tr>
            <tr><td>Cada vaza extra (vaza a mais)</td><td>+1</td></tr>
            <tr><td>A dupla não cumpre a aposta</td><td>−10 por vaza apostada</td></tr>
            <tr><td>Aposta 0 (Nil) cumprida</td><td>+100</td></tr>
            <tr><td>Aposta 0 (Nil) perdida</td><td>−100</td></tr>
            <tr><td>A cada 10 vazas a mais</td><td>−100</td></tr>
          </tbody>
        </table>
        <p>
          Por exemplo, se sua dupla aposta 5 e faz 7 vazas, vocês marcam 50 + 2 = 52 pontos e juntam 2 vazas a mais. Se
          fizerem só 4, perdem 50.
        </p>

        <h2>Estratégia no Spades</h2>
        <h3>Aposte com honestidade e cumpra</h3>
        <p>
          Não cumprir a aposta custa muito mais do que uma vaza a mais. Na dúvida, aposte um pouco abaixo, mas não tão
          baixo que você acumule vazas a mais.
        </p>
        <h3>Preste atenção na aposta do seu parceiro</h3>
        <p>
          Se seu parceiro apostou alto, ajude não levando vazas que ele pode ganhar. Se ele apostou Nil, proteja-o: jogue
          cartas altas para levar as vazas que ele seria obrigado a fazer.
        </p>
        <h3>Conte as espadas</h3>
        <p>
          São 13 espadas. Acompanhe quantas já foram jogadas, para saber quando sua espada baixa virou uma vencedora.
        </p>
        <h3>Livre-se dos naipes curtos para cortar depois</h3>
        <p>
          Jogar cedo um naipe curto significa que você vai poder cortar esse naipe com uma espada quando ele for aberto
          de novo.
        </p>
        <h3>Esconda-se depois de cumprir</h3>
        <p>
          Quando sua dupla já cumpriu a aposta, jogue baixo e evite fazer mais vazas do que precisa, principalmente
          perto de 10 vazas a mais.
        </p>
        <h3>Derrube os adversários</h3>
        <p>
          Se a outra dupla apostou alto, cada vaza que você tirar dela pode fazê-la não cumprir a aposta. Às vezes isso
          vale mais do que evitar uma vaza a mais.
        </p>

        <h2>Outros jogos de cartas</h2>
        <p>
          Prefere jogar por conta própria? Experimente o <Link href={p("/hearts")}>Copas</Link>, outro jogo de vazas
          para quatro em que cada um joga por si, ou a clássica <Link href={p("/")}>Paciência</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-hearts": {
    title: "Como jogar Copas (Hearts): regras e estratégia",
    description:
      "Aprenda a jogar Copas (Hearts): a troca de cartas, quebrar copas, a Dama de espadas, atirar na lua e estratégias para manter sua pontuação baixa.",
    h1: "Como jogar Copas (Hearts): regras, troca, pontuação e estratégia",
    faq: [
      {
        q: "O que é atirar na lua no Copas?",
        a: "Levar todas as cartas de copas e a Dama de espadas numa mesma mão (em inglês, shoot the moon). Em vez de você marcar 26, cada um dos outros jogadores marca 26 e você marca 0.",
      },
      {
        q: "Quanto vale a Dama de espadas no Copas?",
        a: "13 pontos, o mesmo que todas as cartas de copas juntas. Cada carta de copas vale 1 ponto.",
      },
      {
        q: "Quem abre a primeira vaza no Copas?",
        a: "Quem estiver com o 2 de paus depois da troca de cartas. É obrigado a abrir com ele.",
      },
      {
        q: "Quando se pode abrir a vaza com copas?",
        a: "Só depois que as copas forem quebradas, ou seja, depois que alguém jogou uma carta de copas numa vaza de outro naipe por não poder seguir o naipe. Se você só tiver copas, pode abrir com uma mesmo assim.",
      },
      {
        q: "Para que lado se passam as cartas no Copas?",
        a: "O sentido muda: para a esquerda na primeira mão, para a direita na segunda, para a frente na terceira e sem troca na quarta. Depois tudo recomeça.",
      },
      {
        q: "Como termina uma partida de Copas?",
        a: "Quando alguém chega à pontuação-limite (100 pontos, ou 50 numa partida curta). Vence o jogador com a menor pontuação.",
      },
    ],
    body: (
      <>
        <p className="lead">
          O Copas (Hearts) é um jogo de vazas em que você quer ganhar o mínimo possível. Cada carta de copas que você
          leva custa um ponto e a Dama de espadas custa 13, então a ideia é fugir delas ou, se você for ousado, levar
          todas e atirar na lua.
        </p>

        <h2>O objetivo</h2>
        <p>
          Ter a menor pontuação quando alguém chegar ao limite (100 pontos, ou 50 numa partida curta). No Copas, pontos
          são uma coisa ruim.
        </p>

        <h2>Jogadores e preparação</h2>
        <ul>
          <li>Quatro jogadores, cada um jogando por si.</li>
          <li>Um baralho comum de 52 cartas. O Ás é a carta mais alta. Não há trunfo.</li>
          <li>Todas as cartas são distribuídas, então cada um fica com 13.</li>
        </ul>

        <h2>A troca de cartas</h2>
        <p>
          Antes de cada mão, todos escolhem três cartas para passar a outro jogador. O sentido muda a cada mão:
        </p>
        <ol>
          <li>Passe para a esquerda.</li>
          <li>Passe para a direita.</li>
          <li>Passe para quem está à sua frente.</li>
          <li>Sem troca: fique com suas cartas.</li>
        </ol>
        <p>Depois o ciclo se repete. Passe as cartas que podem prejudicar você, como espadas altas ou copas altas.</p>

        <h2>O jogo das vazas</h2>
        <ol>
          <li>Quem tem o <strong>2 de paus</strong> abre a primeira vaza com ele.</li>
          <li>Todos precisam seguir o naipe se puderem. Se você não puder, jogue qualquer carta.</li>
          <li>A carta mais alta do naipe de saída leva a vaza. Quem leva abre a seguinte.</li>
          <li>Na primeira vaza não se jogam cartas que valem pontos (nem copas, nem a Dama de espadas), a não ser que você não tenha outra opção.</li>
          <li>Não se pode abrir com copas até elas serem <strong>quebradas</strong>: até alguém jogar uma carta de copas sobre outro naipe. Se você só tiver copas, pode abrir com uma.</li>
        </ol>

        <h2>Pontuação</h2>
        <table className="compare">
          <thead>
            <tr><th>Carta</th><th>Pontos</th></tr>
          </thead>
          <tbody>
            <tr><td>Cada carta de copas</td><td>1</td></tr>
            <tr><td>Dama de espadas</td><td>13</td></tr>
            <tr><td>Todas as outras cartas</td><td>0</td></tr>
          </tbody>
        </table>
        <p>
          Há 26 pontos em cada mão. No fim da mão, cada jogador soma os pontos das vazas que levou.
        </p>
        <h3>Atirar na lua</h3>
        <p>
          Se um jogador levar <strong>as 13 cartas de copas e a Dama de espadas</strong>, ele marca 0 e cada um dos
          outros marca 26. É arriscado: se faltar uma carta de copas, você mesmo leva 25 pontos.
        </p>

        <h2>Estratégia no Copas</h2>
        <h3>Passe as cartas perigosas</h3>
        <p>
          O Ás e o Rei de espadas são perigosos: podem ser obrigados a pegar a Dama. A não ser que você tenha muitas
          espadas baixas para protegê-los, passe-os. As copas altas também são boas para passar.
        </p>
        <h3>Fique sem cartas de um naipe</h3>
        <p>
          Passar todas as cartas de um naipe curto permite que você jogue pontos nas vazas dos outros quando esse naipe
          for aberto.
        </p>
        <h3>Guarde cartas baixas para o fim</h3>
        <p>
          As cartas baixas deixam você passar por baixo de uma carta vencedora. Guarde algumas em cada naipe para não
          ser obrigado a levar uma vaza cheia de copas no fim da mão.
        </p>
        <h3>Faça a Dama aparecer</h3>
        <p>
          Se você não tem a Dama de espadas nem as cartas acima dela, abra com espadas baixas. Quem estiver com a Dama
          pode ser obrigado a jogá-la na vaza de outra pessoa, ou na sua, se você não tomar cuidado.
        </p>
        <h3>Fique de olho em quem quer atirar na lua</h3>
        <p>
          Se um jogador está levando todas as copas, leve você mesmo uma carta de copas para impedi-lo. Um ponto só é
          muito melhor do que 26.
        </p>

        <h2>Outros jogos de cartas</h2>
        <p>
          Quer um parceiro? Experimente o <Link href={p("/spades")}>Spades</Link>, em que você aposta suas vazas em dupla.
          Para um jogo tranquilo sozinho, jogue <Link href={p("/freecell")}>FreeCell</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-mahjong": {
    title: "Como jogar Mahjong Solitário: regras e dicas",
    description:
      "Aprenda a jogar Mahjong Solitário: quais peças estão livres, como formar pares, os naipes, ventos e dragões, e estratégias para limpar o tabuleiro.",
    h1: "Como jogar Mahjong Solitário: regras, peças e estratégia",
    faq: [
      {
        q: "Mahjong Solitário é a mesma coisa que Mahjong?",
        a: "Não. O Mahjong tradicional é um jogo para quatro jogadores, parecido com o rummy (ou o buraco). O Mahjong Solitário usa as mesmas peças num quebra-cabeça de pares para um jogador só. Na internet, “Mahjong” costuma querer dizer a versão solitário.",
      },
      {
        q: "Quando uma peça de Mahjong está livre?",
        a: "Quando não há nenhuma peça por cima dela e o lado esquerdo ou o lado direito (ou os dois) está livre. Uma peça com vizinhas dos dois lados está bloqueada.",
      },
      {
        q: "Quantas peças tem o Mahjong Solitário?",
        a: "144 nos jogos com flores e estações; aqui são 136, usando os 34 tipos padrão quatro vezes cada: três naipes de 1 a 9, quatro ventos e três dragões.",
      },
      {
        q: "Dá para ganhar todas as partidas de Mahjong Solitário?",
        a: "Toda partida do Zolitaire pode ser ganha: as peças são colocadas jogando uma partida vencedora de trás para a frente. Mesmo assim você pode travar se tirar os pares na ordem errada, e aí pode desfazer ou embaralhar.",
      },
      {
        q: "O que acontece quando não sobra nenhum par?",
        a: "Você pode desfazer jogadas para tentar outra ordem, ou embaralhar as peças que sobraram numa nova disposição que ainda pode ser limpa.",
      },
    ],
    body: (
      <>
        <p className="lead">
          O Mahjong Solitário (Mahjong Solitaire, também chamado de Mahjong Connect, Shanghai ou simplesmente Mahjong) é
          um quebra-cabeça para um jogador com as peças tradicionais do Mahjong chinês. As peças são empilhadas numa
          disposição de várias camadas, e você limpa o tabuleiro formando pares de peças livres.
        </p>

        <h2>O objetivo</h2>
        <p>Tirar todas as peças do tabuleiro formando pares idênticos.</p>

        <h2>As peças</h2>
        <p>O jogo usa 136 peças: 34 tipos diferentes, quatro de cada.</p>
        <ul>
          <li><strong>Círculos</strong> (bolas), numerados de 1 a 9.</li>
          <li><strong>Bambu</strong> (varetas), numerados de 1 a 9.</li>
          <li><strong>Caracteres</strong> (números chineses), de 1 a 9.</li>
          <li><strong>Ventos</strong>: leste, sul, oeste e norte.</li>
          <li><strong>Dragões</strong>: vermelho, verde e branco.</li>
        </ul>
        <p>Duas peças formam par quando são exatamente do mesmo tipo: um 5 de círculos com um 5 de círculos, o vento leste com o vento leste.</p>

        <h2>A disposição</h2>
        <p>
          O Zolitaire usa uma disposição que chamamos de Lanterna: quatro camadas de peças, larga na base e subindo até
          uma pequena pilha no meio. As peças de cima cobrem partes das peças de baixo, então você vai precisar
          trabalhar de cima para baixo e das bordas para dentro.
        </p>

        <h2>As regras</h2>
        <h3>Peças livres</h3>
        <p>Uma peça está livre, e pode ser pega, quando:</p>
        <ul>
          <li>não há nenhuma peça por cima dela, nem mesmo em parte, e</li>
          <li>o lado esquerdo ou o lado direito está livre (sem nenhuma peça encostada daquele lado, na mesma camada).</li>
        </ul>
        <h3>Formar pares</h3>
        <p>Clique em duas peças livres do mesmo tipo e as duas saem do tabuleiro.</p>
        <h3>Quando você trava</h3>
        <p>
          Se não houver mais pares livres, você pode desfazer e tentar outra ordem, ou embaralhar as peças que sobraram
          numa nova disposição que ainda pode ser limpa.
        </p>

        <h2>Estratégias para ganhar no Mahjong Solitário</h2>
        <h3>Tire as peças que liberam mais</h3>
        <p>
          Quando houver escolha, tire as peças que estão bloqueando outras: as do alto de uma pilha e as das pontas das
          fileiras longas.
        </p>
        <h3>Abra as fileiras longas</h3>
        <p>As fileiras mais longas têm mais peças bloqueadas. Trabalhe nelas pelas duas pontas.</p>
        <h3>Conte de quatro em quatro</h3>
        <p>
          Cada tipo tem exatamente quatro peças. Se três estiverem livres, escolha com cuidado quais duas tirar: a
          terceira pode ser necessária para a última, enterrada em outro lugar.
        </p>
        <h3>Não enterre um par</h3>
        <p>
          Se duas peças iguais estiverem empilhadas uma sobre a outra, a de baixo não pode ser liberada até outra do
          mesmo tipo sair. Tire antes a de cima com outra parceira.
        </p>
        <h3>Use a dica quando travar</h3>
        <p>A dica sugere o par que deixa o maior número de pares abertos depois.</p>

        <h2>Outros jogos para experimentar</h2>
        <p>
          Gosta de formar pares? Experimente a <Link href={p("/pyramid-solitaire")}>Paciência Pirâmide</Link>, em que
          as cartas formam pares que somam 13. Ou relaxe com a <Link href={p("/")}>Paciência clássica</Link>.
        </p>
      </>
    ),
  },
};
