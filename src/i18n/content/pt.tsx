import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import ContactForm from "@/components/ContactForm";
import { withRef } from "@/lib/ref";
import { localePath } from "../locales";
import type { Content } from "./types";

/**
 * Brazilian Portuguese pages. Written for how Brazilians search, not word for word from English:
 * "Paciência" (the everyday Brazilian word for solitaire) next to the English game names
 * (Solitaire, Spider Solitaire, Hearts...), Hearts as "Copas" (its Windows name in Brazil) and
 * Spades kept as "Spades". "Você", and the card terms used in i18n/ui.ts: monte, descarte,
 * fundações, colunas, naipes, vazas, trunfo, Ás/Valete/Dama/Rei.
 */
const p = (path: string) => localePath("pt", path);

export const pt: Content = {
  "/": {
    title: "Paciência 1 carta (Turn 1) – Klondike clássico",
    description:
      "Paciência clássica virando 1 carta (Solitaire Turn 1 ou Draw 1) numa mesa de feltro verde em tela cheia, sem distrações. Desfazer ilimitado e dicas, grátis.",
    name: "Paciência 1 carta (Klondike Turn 1)",
    faq: [
      {
        q: "Paciência é a mesma coisa que Klondike?",
        a: "Sim. Klondike é o nome próprio do jogo que quase todo mundo chama simplesmente de Paciência: sete colunas, um monte para comprar e quatro fundações para completar. Spider, FreeCell e Pirâmide também são paciências no sentido amplo, de jogos para uma pessoa, mas cada um tem as suas próprias regras.",
      },
      {
        q: "O que quer dizer virar 1 carta?",
        a: "Que cada clique no monte passa uma única carta para o descarte. Assim você alcança todas as cartas do monte, e por isso é o jeito mais fácil e tranquilo de jogar. Na Paciência 3 cartas, três cartas passam de uma vez e só a de cima pode ser jogada.",
      },
      {
        q: "Dá para ganhar todas as partidas de Paciência?",
        a: "Não. Algumas partidas não têm como ser ganhas, por melhor que você jogue, porque uma carta necessária fica enterrada embaixo de outras que não podem sair do lugar. Virar 1 carta com voltas ilimitadas pelo monte, como aqui, é o que dá a maior chance de vitória.",
      },
      {
        q: "Quantas vezes posso passar pelo monte?",
        a: "Quantas quiser. Quando o monte se esgota, um clique no lugar dele devolve o descarte, virado para baixo, para mais uma volta.",
      },
      {
        q: "Qualquer carta serve para preencher uma coluna vazia?",
        a: "Não. Apenas um Rei, sozinho ou à frente de uma sequência.",
      },
      {
        q: "Tem botão de desfazer?",
        a: "Tem, e é ilimitado. Você pode desfazer todas as jogadas até o começo da partida. Ctrl+Z (ou Cmd+Z no Mac) também funciona.",
      },
      {
        q: "Posso jogar de novo a mesma partida?",
        a: "Pode. Reiniciar recomeça a partida atual com as cartas nos mesmos lugares, para você testar outra estratégia.",
      },
      {
        q: "Preciso baixar alguma coisa ou fazer cadastro?",
        a: "Não. A Paciência roda no navegador do computador, do tablet ou do celular, sem instalar nada e sem criar conta.",
      },
    ],
    body: (
      <>
        <h1>Paciência clássica virando 1 carta</h1>
        <p className="lead">
          A Paciência virando 1 carta (Solitaire Turn 1 ou Draw 1, em inglês) é o Klondike no seu ritmo mais tranquilo: o monte sai de uma em uma, então todas as cartas ficam ao seu alcance. É o jogo que muita gente aprendeu no primeiro computador da casa, aqui numa mesa de feltro verde que ocupa a tela inteira, com cartas de desenho tradicional, voltas ilimitadas e desfazer ilimitado. Sem pressa e sem limite de tempo.
        </p>
        <p>
          Arraste uma carta para movê-la ou clique nela para mandá-la para o melhor lugar possível. Quando o monte
          acabar e todas as cartas estiverem viradas para cima, clique em <strong>Terminar sozinho</strong> e o resto
          sobe sozinho para as fundações. Quer mais desafio? Experimente a{" "}
          <Link href={p("/solitaire-turn-3")}>Paciência 3 cartas</Link>.
        </p>

        <h2>Como jogar Paciência</h2>
        <h3>Objetivo</h3>
        <p>
          Levar as 52 cartas para as quatro <strong>fundações</strong>, no alto à direita. Cada fundação fica reservada a um naipe e é preenchida em sequência, começando pelo Ás e terminando no Rei. Você vence quando as quatro fundações estão completas.
        </p>
        <h3>Preparação</h3>
        <p>
          As cartas são distribuídas em sete <strong>colunas</strong>. A primeira tem uma carta, a segunda duas, e
          assim por diante até sete. Em cada coluna, apenas a última carta aparece; as outras ficam viradas para baixo. As 24 cartas restantes
          formam o <strong>monte</strong>, no alto à esquerda.
        </p>
        <GuideFigure name="solitaire-layout" locale="pt" />
        <h3>Regras</h3>
        <ul>
          <li>Nas colunas, as cartas descem em ordem <strong>decrescente</strong> e <strong>alternando as cores</strong>: um 7 vermelho sobre um 8 preto, um 6 preto sobre esse 7 vermelho.</li>
          <li>Você pode mover uma carta virada para cima ou uma sequência inteira, desde que a primeira carta encaixe onde você a coloca.</li>
          <li>Quando você tira as cartas que cobrem uma carta virada para baixo, ela é desvirada.</li>
          <li>Uma coluna vazia só aceita um Rei, sozinho ou puxando uma sequência.</li>
          <li>Clique no monte para passar uma carta para o <strong>descarte</strong>. A carta de cima do descarte pode ser jogada nas colunas ou numa fundação.</li>
          <li>Quando o monte esvaziar, clique nele para virar o descarte. As voltas são ilimitadas.</li>
          <li>As fundações sobem <strong>por naipe</strong>, começando pelo Ás. Você também pode tirar uma carta de uma fundação se precisar dela nas colunas.</li>
        </ul>
        <h3>Controles</h3>
        <ul>
          <li><strong>Novo jogo</strong> distribui cartas novas. <strong>Reiniciar</strong> recomeça esta mesma partida.</li>
          <li><strong>Desfazer</strong> volta a última jogada, quantas vezes você quiser (Ctrl+Z / Cmd+Z).</li>
          <li><strong>Dica</strong> mostra uma jogada útil quando você não sabe o que fazer.</li>
          <li>O ícone do alto-falante liga e desliga o som.</li>
        </ul>

        <h2>Dicas rápidas</h2>
        <ol>
          <li><strong>Desvire primeiro as cartas viradas para baixo.</strong> Se duas jogadas parecem iguais, escolha a que revela uma carta.</li>
          <li><strong>Antes de esvaziar uma coluna, tenha um Rei à mão.</strong> Só um Rei pode ocupar esse espaço.</li>
          <li><strong>Não tenha pressa de subir cartas para as fundações.</strong> As cartas altas podem ser mais úteis nas colunas.</li>
          <li><strong>Use o Desfazer para explorar.</strong> Teste uma opção e desfaça se ela não levar a nada.</li>
        </ol>

        <h2>Paciência 1 carta ou 3 cartas</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 carta</th><th>3 cartas</th></tr>
          </thead>
          <tbody>
            <tr><td>Cartas que saem do monte</td><td>Uma por vez</td><td>Três de uma vez, só a de cima é jogada</td></tr>
            <tr><td>Cartas do monte ao seu alcance</td><td>Todas</td><td>Uma a cada três, até você jogar alguma</td></tr>
            <tr><td>Dificuldade</td><td>Mais fácil e tranquila</td><td>Mais difícil, exige planejamento</td></tr>
            <tr><td>Ideal para</td><td>Iniciantes e partidas rápidas</td><td>Jogadores experientes e o desafio clássico</td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/solitaire-turn-3": {
    title: "Paciência 3 cartas (Turn 3) – Jogar grátis",
    description:
      "Jogue grátis a Paciência 3 cartas (Solitaire Turn 3 ou Draw 3): o jeito clássico e mais difícil de jogar, com desfazer ilimitado e sem cadastro.",
    name: "Paciência 3 cartas (Klondike virando três)",
    faq: [
      {
        q: "O que é a Paciência 3 cartas?",
        a: "É a Paciência clássica (Klondike) em que o monte passa para o descarte de três em três. Só a carta de cima pode ser jogada, então as de baixo ficam fora do seu alcance até você jogar a que as cobre.",
      },
      {
        q: "É mais difícil do que virar 1 carta?",
        a: "Sim, bem mais. Virando 1 carta você alcança todas as cartas do monte. Com 3 cartas, você só alcança uma a cada três em cada volta, a não ser que jogar uma carta mude a ordem. Por isso mais partidas travam e é preciso planejar com mais antecedência.",
      },
      {
        q: "Draw 3 é a mesma coisa que Turn 3?",
        a: "Sim. Paciência 3 cartas, virar 3, Klondike 3 cartas e, em inglês, Turn 3 ou Draw 3 são nomes diferentes para a mesma regra: três cartas saem do monte de cada vez.",
      },
      {
        q: "Quantas voltas posso dar pelo monte?",
        a: "Ilimitadas. Quando o monte esvaziar, clique no espaço dele para virar o descarte e percorrê-lo de novo.",
      },
      {
        q: "Por que a ordem das cartas do monte mudou?",
        a: "Porque você jogou uma carta do descarte. Cada carta que você tira muda quais cartas ficam por cima na volta seguinte. Esse é o segredo da Paciência 3 cartas: jogar uma carta do descarte pode deixar outra carta ao seu alcance na próxima vez.",
      },
      {
        q: "A Paciência do Windows era de 1 ou de 3 cartas?",
        a: "A Paciência original do Windows virava 3 cartas por padrão, com a opção de virar 1. Por isso muita gente considera a de 3 cartas a Paciência “de verdade”.",
      },
      {
        q: "Posso desfazer jogadas?",
        a: "Pode. O Desfazer é ilimitado, inclusive quando você vira cartas do monte, então dá para voltar e tentar outro caminho. Ctrl+Z ou Cmd+Z também funcionam.",
      },
    ],
    body: (
      <>
        <h1>Jogue Paciência 3 cartas online</h1>
        <p className="lead">
          A Paciência 3 cartas (Solitaire Turn 3 ou Draw 3, em inglês) é o jeito tradicional de jogar: o monte sai de
          três em três e só a carta de cima pode ser jogada. É a versão com que muita gente cresceu no Windows, e a
          que recompensa a paciência e o planejamento.
        </p>
        <p>
          A mesa, as regras e os controles são os mesmos da{" "}
          <Link href={p("/")}>Paciência 1 carta</Link>. Só o monte muda, mas a diferença é enorme.
        </p>

        <h2>Como jogar Paciência 3 cartas</h2>
        <h3>Objetivo</h3>
        <p>Completar as quatro fundações por naipe, do Ás ao Rei, com as 52 cartas.</p>
        <h3>Preparação</h3>
        <p>
          Sete colunas de uma a sete cartas, com só a última de cada uma virada para cima. As outras 24 cartas formam
          o monte.
        </p>
        <h3>Regras</h3>
        <ul>
          <li>Clique no monte para passar <strong>três cartas</strong> para o descarte. Elas se abrem em leque para você ver as três, mas só a de cima (a da direita) pode ser jogada.</li>
          <li>Ao jogar a carta de cima, a de baixo fica disponível, e assim por diante.</li>
          <li>Se restarem menos de três cartas no monte, passam as que houver.</li>
          <li>Quando o monte esvaziar, clique nele para virar o descarte. As voltas são ilimitadas.</li>
          <li>Todo o resto é o Klondike clássico: nas colunas as cartas descem alternando as cores, só os Reis vão para colunas vazias e as fundações sobem por naipe a partir do Ás.</li>
        </ul>
        <GuideFigure name="solitaire-turn-3-waste" locale="pt" />

        <h2>Estratégia para a Paciência 3 cartas</h2>
        <ol>
          <li><strong>Memorize o monte na primeira volta.</strong> Repare em quais cartas ficam por cima em cada grupo de três. Se a ordem não mudar, as mesmas vão aparecer na próxima volta.</li>
          <li><strong>Jogar do descarte muda a ordem.</strong> Cada carta que você tira do descarte desloca os grupos de três na volta seguinte. Isso pode trazer para cima uma carta enterrada de que você precisa, ou esconder outra que faria falta.</li>
          <li><strong>Conte antes de jogar.</strong> Se a carta que você procura é a segunda do grupo dela, jogar uma carta do descarte antes, nessa volta, pode deixá-la por cima.</li>
          <li><strong>Desvire primeiro as colunas.</strong> Como na de 1 carta, revelar cartas viradas para baixo costuma valer mais do que qualquer outra jogada.</li>
          <li><strong>Deixe opções nas colunas.</strong> Manter uma carta nas colunas em vez de subi-la para a fundação pode abrir espaço para uma carta do descarte, o que ainda reorganiza o monte.</li>
          <li><strong>O Desfazer é seu aliado.</strong> Com 3 cartas, pequenos erros custam caro. Teste um caminho e volte se travar.</li>
        </ol>

        <h2>A Paciência 3 cartas é muito difícil?</h2>
        <p>
          É um salto claro em relação à de 1 carta. Em cada volta, duas de cada três cartas do monte ficam escondidas,
          então você pode travar mesmo com a carta de que precisa no monte. Você vai ganhar menos partidas do que
          virando 1 carta, e cada vitória vai parecer merecida. É o mesmo quebra-cabeça com menos informação e mais
          planejamento.
        </p>

        <h2>3 cartas x 1 carta</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>3 cartas</th><th>1 carta</th></tr>
          </thead>
          <tbody>
            <tr><td>Cartas que saem do monte</td><td>Três, joga-se a de cima</td><td>Uma</td></tr>
            <tr><td>Cartas do monte ao seu alcance</td><td>Uma a cada três, e muda quando você joga</td><td>Todas</td></tr>
            <tr><td>Dificuldade</td><td>Difícil</td><td>Mais fácil</td></tr>
            <tr><td>Jogar</td><td>Você está aqui</td><td><Link href={p("/")}>Paciência 1 carta</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/spider-solitaire": {
    title: "Paciência Spider (Spider Solitaire) grátis",
    description:
      "Jogue Paciência Spider (Spider Solitaire) grátis online: o clássico de 1 naipe, e também 2 e 4 naipes. Sequências do Rei ao Ás, desfazer e dicas.",
    name: "Paciência Spider",
    faq: [
      {
        q: "O Spider de 1 naipe é fácil?",
        a: "É a versão mais fácil do Spider. As 104 cartas são de espadas, então toda carta que encaixa pelo número também é do naipe certo, e a maioria das partidas pode ser ganha jogando com cuidado.",
      },
      {
        q: "Como se ganha na Paciência Spider?",
        a: "Montando nas colunas oito sequências completas, do Rei ao Ás. Cada sequência pronta sai da mesa, e quando as oito tiverem saído, você vence.",
      },
      {
        q: "Por que não consigo distribuir mais cartas?",
        a: "Todas as colunas precisam ter pelo menos uma carta antes de distribuir do monte. Mova uma carta ou uma sequência para a coluna vazia e depois distribua.",
      },
      {
        q: "Qualquer carta pode ir para uma coluna vazia?",
        a: "Pode. Ao contrário da Paciência clássica, no Spider você pode colocar qualquer carta ou sequência numa coluna vazia, não só um Rei.",
      },
      {
        q: "Dá para desfazer sem limite?",
        a: "Dá. O Desfazer volta quantas jogadas você quiser, inclusive as distribuições do monte. Ctrl+Z (ou Cmd+Z) também funciona.",
      },
    ],
    body: (
      <>
        <h1>Jogue Paciência Spider grátis online</h1>
        <p className="lead">
          A Paciência Spider (Spider Solitaire) é jogada com dois baralhos e dez colunas. Monte sequências do Rei ao Ás
          e cada sequência completa sai voando da mesa. Esta é a versão de 1 naipe, a melhor para começar. Quer mais?
          Experimente <Link href={p("/spider-solitaire-2-suits")}>2 naipes</Link> ou{" "}
          <Link href={p("/spider-solitaire-4-suits")}>4 naipes</Link>.
        </p>

        <h2>Como jogar Paciência Spider</h2>
        <h3>Objetivo</h3>
        <p>Montar oito sequências completas, do Rei ao Ás de um mesmo naipe. Tire as oito da mesa e você vence.</p>
        <h3>Preparação</h3>
        <p>
          São distribuídas 104 cartas em dez colunas: seis cartas em cada uma das quatro primeiras e cinco nas demais,
          com só a de cima virada para cima. As outras 50 cartas esperam no monte, em cinco distribuições de dez.
        </p>
        <GuideFigure name="spider-layout" locale="pt" />
        <h3>Regras</h3>
        <ul>
          <li>Coloque qualquer carta sobre outra de valor um ponto maior: um 6 sobre um 7.</li>
          <li>Uma sequência só se move inteira se for toda do mesmo naipe e estiver em ordem. No Spider de 1 naipe, todas cumprem essa regra.</li>
          <li>Qualquer carta ou sequência pode ir para uma coluna vazia.</li>
          <li>Quando uma carta virada para baixo fica descoberta, ela é desvirada.</li>
          <li>Sem jogadas? Clique no monte para distribuir uma carta em cada coluna. Antes, todas as colunas precisam ter uma carta.</li>
          <li>Uma sequência completa do Rei ao Ás sai da mesa automaticamente.</li>
        </ul>
        <h3>Controles</h3>
        <ul>
          <li>Arraste uma carta ou uma sequência, ou clique nela para mandá-la para o melhor lugar.</li>
          <li>O <strong>Desfazer</strong> é ilimitado, a <strong>Dica</strong> mostra uma boa jogada e <strong>Reiniciar</strong> repete a mesma partida.</li>
        </ul>

        <h2>Dicas rápidas</h2>
        <ol>
          <li><strong>Desvire primeiro as cartas escondidas.</strong> São elas que travam o jogo.</li>
          <li><strong>Esvazie uma coluna cedo.</strong> É o espaço mais valioso do jogo.</li>
          <li><strong>Organize antes de cada distribuição.</strong> As cartas novas caem sobre todas as colunas, então termine suas jogadas antes.</li>
        </ol>

        <h2>1 naipe, 2 naipes ou 4 naipes?</h2>
        <p>
          As regras não mudam; só muda o número de naipes. Com 1 naipe, toda carta que encaixa também é do naipe certo.
          Com 2 ou 4 naipes você continua podendo colocar uma carta sobre qualquer outra maior, mas só as sequências de
          um mesmo naipe se movem juntas e saem da mesa, então você precisa ir separando os naipes.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 naipe</th><th>2 naipes</th><th>4 naipes</th></tr>
          </thead>
          <tbody>
            <tr><td>Dificuldade</td><td>Fácil a média</td><td>Desafiadora</td><td>Difícil</td></tr>
            <tr><td>Jogar</td><td>Esta página</td><td><Link href={p("/spider-solitaire-2-suits")}>Spider 2 naipes</Link></td><td><Link href={p("/spider-solitaire-4-suits")}>Spider 4 naipes</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/spider-solitaire-2-suits": {
    title: "Paciência Spider 2 naipes (2 Suits) grátis",
    description:
      "Jogue grátis a Paciência Spider 2 naipes (Spider Solitaire 2 Suits): espadas e copas, dois baralhos e sequências do Rei ao Ás. Desfazer e dicas.",
    name: "Paciência Spider 2 naipes",
    faq: [
      {
        q: "O que é o Spider 2 naipes?",
        a: "É o Spider jogado só com espadas e copas: 52 cartas de cada naipe. As regras são as do Spider de 1 naipe, mas só as sequências de um mesmo naipe se movem juntas e saem da mesa.",
      },
      {
        q: "É muito mais difícil do que o de 1 naipe?",
        a: "É. Metade das vezes, a carta que encaixa pelo número é do naipe errado, então as sequências se misturam e precisam ser organizadas. Para muitos jogadores, 2 naipes é o nível mais gostoso: difícil, mas dá para ganhar muitas vezes.",
      },
      {
        q: "Posso colocar uma carta de copas sobre uma de espadas?",
        a: "Pode, qualquer carta vai sobre outra de valor um ponto maior. Mas uma sequência misturada não se move inteira, e só sai da mesa uma sequência do Rei ao Ás de um único naipe.",
      },
      {
        q: "Quantas sequências preciso para ganhar?",
        a: "Oito: quatro sequências completas de espadas e quatro de copas.",
      },
    ],
    body: (
      <>
        <h1>Paciência Spider 2 naipes</h1>
        <p className="lead">
          O Spider 2 naipes (Spider Solitaire 2 Suits) é o passo seguinte depois do de 1 naipe: espadas e copas, dois
          baralhos e dez colunas. Você continua podendo colocar qualquer carta sobre outra de valor um ponto maior, mas
          só as sequências do mesmo naipe se movem juntas, então o jogo é manter os naipes organizados.
        </p>

        <h2>Como jogar Spider 2 naipes</h2>
        <h3>Objetivo</h3>
        <p>Montar oito sequências do Rei ao Ás, cada uma toda de espadas ou toda de copas. Cada sequência completa sai da mesa.</p>
        <h3>Preparação</h3>
        <p>
          São distribuídas 104 cartas (52 de espadas e 52 de copas) em dez colunas: 54 na mesa, com a carta de cima de
          cada coluna virada para cima, e 50 no monte para cinco distribuições de dez.
        </p>
        <h3>Regras</h3>
        <ul>
          <li>Coloque qualquer carta sobre outra de valor um ponto maior, seja qual for o naipe.</li>
          <li>Você só pode mover uma sequência se ela for de um mesmo naipe e estiver em ordem.</li>
          <li>Qualquer carta ou sequência pode ir para uma coluna vazia.</li>
          <li>Distribua do monte quando travar; antes, todas as colunas precisam ter uma carta.</li>
          <li>Uma sequência completa do Rei ao Ás de um único naipe sai da mesa automaticamente.</li>
        </ul>

        <h2>Dicas para 2 naipes</h2>
        <ol>
          <li><strong>Monte no mesmo naipe sempre que puder.</strong> Copas sobre copas pode ser movida de novo; copas sobre espadas não se move como parte de uma sequência.</li>
          <li><strong>Use as colunas vazias para organizar.</strong> Estacione cartas numa coluna vazia para desmontar uma sequência misturada.</li>
          <li><strong>Aceite uma jogada misturada se ela revelar uma carta.</strong> Descobrir cartas escondidas costuma compensar uma sequência bagunçada.</li>
          <li><strong>Desfaça sem medo.</strong> Explore uma jogada e volte se não der certo.</li>
        </ol>


        <h2>Quando distribuir do monte</h2>
        <p>
          O monte guarda cinco distribuições de dez cartas, uma em cada coluna, e o contador Distribuições mostra
          quantas faltam. Uma distribuição pode enterrar uma sequência que você estava montando, então faça antes todas
          as jogadas úteis: revele cartas escondidas, junte sequências do mesmo naipe e preencha qualquer coluna vazia,
          já que não dá para distribuir enquanto houver uma.
        </p>

        <h2>Outros Spider</h2>
        <p>
          O Spider 2 naipes é o meio-termo dos três: um passo claro acima do de 1 naipe, sem os choques constantes de naipes do de 4.
          Novo no Spider? Comece com <Link href={p("/spider-solitaire")}>1 naipe</Link>. Quer a versão mais difícil?
          Experimente a <Link href={p("/spider-solitaire-4-suits")}>Paciência Spider 4 naipes</Link>.
        </p>
      </>
    ),
  },

  "/spider-solitaire-4-suits": {
    title: "Paciência Spider 4 naipes (4 Suits) grátis",
    description:
      "Jogue grátis a Paciência Spider 4 naipes (Spider Solitaire 4 Suits), a mais difícil: os quatro naipes e dois baralhos. Desfazer ilimitado e dicas.",
    name: "Paciência Spider 4 naipes",
    faq: [
      {
        q: "Qual é a dificuldade do Spider 4 naipes?",
        a: "É o mais difícil dos três Spider: mais que o de 2 naipes e muito mais que o de 1. Quase sempre, a carta que encaixa pelo número é de outro naipe, então as sequências travam. Jogadores experientes ganham uma boa parte das partidas, mas longe de todas.",
      },
      {
        q: "Dá para ganhar todas as partidas de Spider 4 naipes?",
        a: "Não. Algumas partidas não têm solução, mas com o desfazer ilimitado dá para ganhar muito mais do que você imagina.",
      },
      {
        q: "Qual é a diferença para o Spider de 1 naipe?",
        a: "Só as cartas. O Spider 4 naipes usa dois baralhos comuns; o de 1 naipe usa 104 cartas de espadas. As regras são as mesmas, mas só as sequências de um mesmo naipe se movem juntas e saem da mesa.",
      },
      {
        q: "Quantas sequências preciso para ganhar?",
        a: "Oito sequências completas, duas de cada naipe.",
      },
    ],
    body: (
      <>
        <h1>Paciência Spider 4 naipes</h1>
        <p className="lead">
          O Spider 4 naipes (Spider Solitaire 4 Suits) é o desafio completo: dois baralhos comuns, os quatro naipes e
          dez colunas. Cada jogada conta, e ganhar uma partida de Spider 4 naipes é motivo de orgulho.
        </p>

        <h2>Como jogar Spider 4 naipes</h2>
        <h3>Objetivo</h3>
        <p>Montar oito sequências do Rei ao Ás, cada uma de um único naipe. Cada sequência completa sai da mesa.</p>
        <h3>Preparação</h3>
        <p>
          Dois baralhos embaralhados: 54 cartas em dez colunas com a de cima virada para cima, e 50 no monte para cinco
          distribuições de dez.
        </p>
        <h3>O que muda com quatro naipes</h3>
        <p>
          As regras são as da <Link href={p("/spider-solitaire-2-suits")}>Paciência Spider de 2 naipes</Link>: qualquer carta vai sobre outra de valor um ponto maior, e qualquer carta ou sequência pode ocupar uma coluna vazia. O que muda é o baralho. Com dois baralhos comuns, três em cada quatro cartas que encaixam pelo valor são de outro naipe, então as sequências misturadas se acumulam rápido. Elas não podem ser movidas inteiras, e só sai da mesa uma sequência do Rei ao Ás de um único naipe.
        </p>

        <h2>Dicas para 4 naipes</h2>
        <ol>
          <li><strong>As colunas vazias são tudo.</strong> Com quatro naipes você vai precisar delas para desmontar sequências misturadas. Consiga uma cedo e use-a como espaço de trabalho.</li>
          <li><strong>Priorize o mesmo naipe.</strong> Se duas cartas encaixam, escolha sempre a do mesmo naipe.</li>
          <li><strong>Não distribua cedo demais.</strong> Cada distribuição enterra suas colunas sob dez cartas novas. Faça antes todas as jogadas úteis.</li>
          <li><strong>Pense várias jogadas à frente e desfaça.</strong> Com o desfazer ilimitado, o Spider 4 naipes deixa de ser sorte e vira um quebra-cabeça.</li>
        </ol>


        <h2>Um plano para vencer o Spider 4 naipes</h2>
        <ol>
          <li><strong>Abertura:</strong> revele o máximo de cartas escondidas que puder e tente abrir uma coluna vazia antes da primeira distribuição.</li>
          <li><strong>Meio do jogo:</strong> use as colunas vazias para desmontar sequências misturadas e remontá-las por naipe.</li>
          <li><strong>Antes de cada distribuição:</strong> deixe as sequências misturadas onde atrapalham menos, porque dez cartas novas vão cair por cima.</li>
          <li><strong>Final:</strong> quando o monte acabar, cada sequência que você completa libera espaço. Termine primeiro os naipes mais perto de se completar.</li>
        </ol>

        <h2>Outros Spider</h2>
        <p>
          Procurando algo mais leve? Jogue com <Link href={p("/spider-solitaire-2-suits")}>2 naipes</Link> ou o
          clássico <Link href={p("/spider-solitaire")}>Spider de 1 naipe</Link>.
        </p>
      </>
    ),
  },

  "/freecell": {
    title: "FreeCell – Paciência grátis online",
    description:
      "Jogue FreeCell grátis online, a paciência com as 52 cartas viradas para cima, quatro células livres e quase toda partida com solução. Sem download nem cadastro.",
    name: "FreeCell",
    faq: [
      {
        q: "Dá para ganhar todas as partidas de FreeCell?",
        a: "Quase todas. Praticamente qualquer partida pode ser ganha com o plano certo; das 32.000 partidas originais da Microsoft, só uma nunca foi resolvida.",
      },
      {
        q: "Quantas cartas posso mover de uma vez?",
        a: "Tantas quantas você conseguiria mover uma a uma usando as células livres e as colunas vazias: (células livres + 1) × 2 para cada coluna vazia. O Zolitaire deixa você arrastar a sequência inteira quando ela cabe.",
      },
      {
        q: "O que vai numa célula livre?",
        a: "Qualquer carta solta. As células livres são estacionamentos temporários: use uma para chegar à carta de baixo e depois jogue a carta estacionada.",
      },
      {
        q: "Por que as cartas sobem sozinhas para as fundações?",
        a: "As cartas sobem automaticamente quando não podem mais fazer falta nas colunas. Isso economiza cliques sem nunca custar uma jogada.",
      },
      {
        q: "Dá para jogar FreeCell com menos células livres?",
        a: "Dá, sim. As abas acima da mesa alternam entre 4, 3, 2 e 1 célula livre. As regras não mudam, mas cada célula a menos deixa o jogo mais difícil.",
      },
      {
        q: "FreeCell é a mesma coisa que Paciência?",
        a: "É uma paciência, mas diferente do Klondike: todas as cartas ficam viradas para cima, não há monte e você tem quatro células livres. Depende quase só de habilidade.",
      },
    ],
    body: (
      <>
        <h1>Jogue FreeCell grátis online</h1>
        <p className="lead">
          O FreeCell é a paciência em que nada fica escondido. As 52 cartas são distribuídas viradas para cima e quatro
          células livres dão espaço para manobrar. Quase toda partida tem solução, então cada uma é um quebra-cabeça
          que pode ser resolvido.
        </p>

        <h2>Como jogar FreeCell</h2>
        <h3>Objetivo</h3>
        <p>Levar as 52 cartas para as quatro fundações, por naipe e do Ás ao Rei.</p>
        <h3>Preparação</h3>
        <p>
          Todas as cartas são distribuídas viradas para cima em oito colunas, sete nas quatro primeiras e seis nas
          demais. As quatro células livres e as quatro fundações começam vazias.
        </p>
        <GuideFigure name="freecell-layout" locale="pt" />
        <h3>Regras</h3>
        <ul>
          <li>Nas colunas, as cartas descem alternando as cores: um 8 vermelho sobre um 9 preto.</li>
          <li>Qualquer carta solta pode ir para uma célula livre vazia.</li>
          <li>Qualquer carta ou sequência pode ir para uma coluna vazia.</li>
          <li>As fundações sobem por naipe, do Ás ao Rei.</li>
          <li>Você pode mover uma sequência de uma vez se tiver células livres e colunas vazias suficientes para movê-la carta a carta.</li>
        </ul>
        <h3>Controles</h3>
        <ul>
          <li>Arraste as cartas ou clique numa delas para mandá-la para o melhor lugar.</li>
          <li>O <strong>Desfazer</strong> é ilimitado, a <strong>Dica</strong> sugere uma jogada e <strong>Reiniciar</strong> repete a partida.</li>
        </ul>

        <h2>Dicas rápidas</h2>
        <ol>
          <li><strong>Olhe antes de mexer.</strong> Encontre os Ases e planeje como liberá-los.</li>
          <li><strong>Mantenha as células livres vazias.</strong> Cada célula ocupada reduz pela metade o tamanho das sequências que você pode mover.</li>
          <li><strong>Esvazie uma coluna.</strong> Vale mais do que duas células livres.</li>
        </ol>

        <h2>O FreeCell é difícil?</h2>
        <p>
          O FreeCell se aprende rápido e tem uma das melhores chances de vitória entre todas as paciências: quase toda
          partida pode ser ganha. O difícil é planejar. Uma jogada descuidada no começo pode lotar as células e deixar
          você sem saída. Se você gosta desse tipo de desafio, experimente depois o{" "}
          <Link href={p("/spider-solitaire-2-suits")}>Spider 2 naipes</Link>.
        </p>

        <h2>4, 3, 2 ou 1 célula livre?</h2>
        <p>
          O FreeCell clássico tem quatro células livres. Tire algumas e a mesma partida fica bem mais difícil: dá para
          mover menos cartas de uma vez e sobra menos espaço para organizar as colunas. Use as abas acima da mesa para
          trocar.
        </p>
        <table className="compare">
          <thead>
            <tr><th>Células livres</th><th>Dificuldade</th><th>Jogar</th></tr>
          </thead>
          <tbody>
            <tr><td>4</td><td>Clássico: quase toda partida tem solução</td><td>Esta página</td></tr>
            <tr><td>3</td><td>Um pouco mais difícil, a maioria tem solução</td><td><Link href={p("/freecell-3-cells")}>FreeCell 3 células</Link></td></tr>
            <tr><td>2</td><td>Difícil: muitas partidas têm solução, nem todas</td><td><Link href={p("/freecell-2-cells")}>FreeCell 2 células</Link></td></tr>
            <tr><td>1</td><td>Para especialistas: muitas partidas não têm solução</td><td><Link href={p("/freecell-1-cell")}>FreeCell 1 célula</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/freecell-3-cells": {
    title: "FreeCell 3 células (3 Cells) – Jogue grátis",
    description:
      "Jogue FreeCell com 3 células livres (3 Cells), grátis. Uma célula a menos que o clássico, então cada jogada pesa. Desfazer ilimitado e dicas, sem cadastro.",
    name: "FreeCell 3 células",
    faq: [
      {
        q: "O FreeCell com 3 células livres é muito difícil?",
        a: "Só um pouco mais que o FreeCell clássico. A maioria das partidas continua tendo solução, mas a margem de manobra encolhe e um erro na abertura custa mais caro.",
      },
      {
        q: "Por que consigo mover menos cartas de uma vez?",
        a: "Porque uma sequência passa pelas células livres carta por carta. Com três células e nenhuma coluna vazia, o limite é de quatro cartas; cada carta estacionada numa célula diminui esse número.",
      },
      {
        q: "As partidas com 3 células são contadas à parte?",
        a: "São. Cada versão do FreeCell guarda seus próprios jogos e vitórias, então o seu histórico no clássico não é afetado.",
      },
      {
        q: "Posso voltar para as 4 células?",
        a: "Pode. As abas acima da mesa trocam entre 4, 3, 2 e 1 célula livre a qualquer momento.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 3 células</h1>
        <p className="lead">
          É o FreeCell de sempre com uma célula livre a menos. É o degrau mais suave acima do original: quase todas as
          partidas ainda têm solução, mas a folga para uma jogada distraída desaparece, e lá pelo meio do jogo você
          sente falta daquela quarta célula.
        </p>

        <h2>O que muda no FreeCell 3 células em relação ao FreeCell</h2>
        <p>
          A distribuição, as oito colunas e todas as regras são idênticas às do FreeCell clássico; a única mudança é
          ter três células livres em vez de quatro. Essa célula pesa mais do que parece, porque limita o tamanho da
          sequência que você consegue mover de uma tacada. Ainda não conhece o jogo? As regras estão na página do{" "}
          <Link href={p("/freecell")}>FreeCell</Link>.
        </p>

        <h2>Quantas cartas dá para mover com 3 células?</h2>
        <p>
          Uma sequência só se move inteira se você pudesse levá-la carta por carta usando as células livres e as
          colunas vazias disponíveis. Com as 3 células desocupadas, este é o máximo que vai para outra coluna:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Colunas vazias</th><th>Cartas que você pode mover</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>4</td></tr>
            <tr><td>1</td><td>8</td></tr>
            <tr><td>2</td><td>16</td></tr>
            <tr><td>3</td><td>32</td></tr>
          </tbody>
        </table>
        <p>Cada carta parada numa célula reduz esses valores.</p>

        <h2>Estratégia para 3 células</h2>
        <ol>
          <li><strong>Conte as células antes de cada movimento longo.</strong> Sem coluna vazia, uma sequência de quatro cartas exige as três células desocupadas. Basta uma carta estacionada para o lance não sair.</li>
          <li><strong>Não estacione uma carta que não vai sair logo.</strong> No clássico, uma carta presa numa célula é só um incômodo; com três, ela ocupa um terço do seu espaço.</li>
          <li><strong>Busque uma coluna vazia cedo.</strong> Ela dobra o tamanho de qualquer sequência que você pode mover, o que compensa com folga a célula que falta.</li>
          <li><strong>Solte primeiro os Ases e os 2.</strong> Cartas baixas enterradas em colunas compridas são o que acaba lotando as células; desenterre-as antes de qualquer outra coisa.</li>
        </ol>

        <h2>Dá para ganhar no FreeCell 3 células?</h2>
        <p>
          Dá, na maioria das partidas. A diferença para o clássico aparece no meio do jogo, quando chega a hora de
          transportar sequências longas e a célula a menos obriga a quebrá-las em movimentos menores. Se você já vence
          o FreeCell tradicional com tranquilidade, este é o próximo desafio natural.
        </p>

        <h2>Outros jogos de FreeCell</h2>
        <p>
          Jogue o <Link href={p("/freecell")}>FreeCell clássico</Link> com quatro células livres ou experimente as
          versões com <Link href={p("/freecell-2-cells")}>2 células</Link> e{" "}
          <Link href={p("/freecell-1-cell")}>1 célula</Link>.
        </p>
      </>
    ),
  },

  "/freecell-2-cells": {
    title: "FreeCell 2 células (2 Cells) – Paciência grátis",
    description:
      "FreeCell 2 Cells grátis online: só 2 células livres, metade do clássico. Um teste de verdade para o seu planejamento. Desfazer ilimitado e dicas, sem cadastro.",
    name: "FreeCell 2 células",
    faq: [
      {
        q: "Toda partida de FreeCell 2 células tem solução?",
        a: "Não. A maioria exige um plano claro desde a primeira jogada, e em algumas as cartas baixas estão tão enterradas que não dá para alcançá-las com duas células, faça o que fizer.",
      },
      {
        q: "Qual é a melhor abertura no FreeCell com 2 células?",
        a: "Procure a coluna que dá para esvaziar com menos jogadas, principalmente se ela esconde Ases ou 2. Uma coluna vazia logo no início vale mais do que as duas células juntas.",
      },
      {
        q: "Quantas cartas posso mover de uma vez com 2 células?",
        a: "Até três sem nenhuma coluna vazia, seis com uma coluna vazia e doze com duas.",
      },
      {
        q: "Jogar com 2 células é mais difícil do que com 3?",
        a: "Bem mais. Com três células quase todas as partidas têm solução; com duas, você precisa pensar muitas jogadas à frente.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 2 células</h1>
        <p className="lead">
          Aqui você tem só metade do estacionamento de costume. Com duas células livres não há como consertar uma
          abertura ruim empurrando cartas de um lado para o outro: é preciso ler a mesa, escolher qual coluna limpar
          primeiro e seguir um plano até o fim. Muitas partidas ainda podem ser vencidas, mas não todas.
        </p>

        <h2>Como o FreeCell 2 células se diferencia do FreeCell</h2>
        <p>
          Tirando as células livres, tudo é FreeCell clássico: mesma distribuição, mesmas oito colunas, mesmas regras.
          Duas células em vez de quatro cortam pela metade o seu espaço para organizar as colunas e encurtam as
          sequências que você consegue deslocar. Primeira vez no jogo? Veja as regras na página do{" "}
          <Link href={p("/freecell")}>FreeCell</Link>.
        </p>

        <h2>Quantas cartas você move com 2 células?</h2>
        <p>
          O jogo deixa passar uma sequência inteira quando ela poderia ser levada carta a carta pelas células e colunas
          que estão vazias. Com as 2 células livres, o limite para outra coluna fica assim:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Colunas vazias</th><th>Máximo de cartas</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>3</td></tr>
            <tr><td>1</td><td>6</td></tr>
            <tr><td>2</td><td>12</td></tr>
            <tr><td>3</td><td>24</td></tr>
          </tbody>
        </table>
        <p>Qualquer carta guardada numa célula derruba esses números.</p>

        <h2>Estratégia para 2 células</h2>
        <ol>
          <li><strong>Escolha uma coluna para esvaziar e vá até o fim.</strong> Com duas células, a coluna vazia é a sua verdadeira área de trabalho e rende mais do que as duas células somadas. Prefira a mais curta ou a que esconde mais cartas baixas.</li>
          <li><strong>Segure uma célula livre pelo maior tempo possível.</strong> Com as duas ocupadas, só cartas avulsas se movem, e a partida pode travar em poucas jogadas.</li>
          <li><strong>Monte sequências longas só onde elas podem ficar.</strong> Levar uma sequência de cinco cartas com duas células exige uma coluna vazia. Construa nas colunas que você não vai precisar mexer.</li>
          <li><strong>Desfaça cedo, não tarde.</strong> Quando as duas células estiverem cheias e nenhuma carta puder subir, volte até a jogada que ocupou a segunda célula e tente outro caminho.</li>
        </ol>

        <h2>É possível vencer no FreeCell 2 células?</h2>
        <p>
          O FreeCell 2 células é praticamente outro jogo: muitas partidas saem com jogo cuidadoso, mas algumas não,
          porque não existe espaço suficiente para desenterrar as cartas de que você precisa. É uma paciência para quem
          gosta de traçar a partida inteira já na primeira olhada para a mesa.
        </p>

        <h2>Outros jogos de FreeCell</h2>
        <p>
          Volte ao <Link href={p("/freecell")}>FreeCell clássico</Link>, com quatro células livres, ou teste o{" "}
          <Link href={p("/freecell-3-cells")}>FreeCell 3 células</Link> e o{" "}
          <Link href={p("/freecell-1-cell")}>FreeCell 1 célula</Link>.
        </p>
      </>
    ),
  },

  "/freecell-1-cell": {
    title: "FreeCell 1 célula (1 Cell) – Nível expert",
    description:
      "FreeCell com uma única célula livre (1 Cell), grátis online: o FreeCell mais difícil, para experts. Mesmas regras, uma célula. Desfazer ilimitado e dicas.",
    name: "FreeCell 1 célula",
    faq: [
      {
        q: "Dá para vencer o FreeCell com 1 célula?",
        a: "Algumas partidas sim, com jogo muito preciso, mas muitas não têm solução nenhuma. É um desafio para jogadores experientes, não uma paciência para relaxar.",
      },
      {
        q: "Quantas cartas consigo mover de uma vez com 1 célula?",
        a: "Duas sem coluna vazia e quatro com uma coluna vazia. Com a célula ocupada, só se move uma carta por vez, a não ser que haja uma coluna vazia.",
      },
      {
        q: "O FreeCell de 1 célula é a versão mais difícil?",
        a: "Das quatro do Zolitaire, é. O clássico com quatro células é o mais fácil, seguido pelas versões de 3, 2 e 1 célula.",
      },
      {
        q: "Por onde começar se 1 célula estiver difícil demais?",
        a: "Experimente antes o FreeCell 2 células ou 3 células, pelas abas acima da mesa, e volte quando estiver vencendo essas com frequência.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 1 célula</h1>
        <p className="lead">
          O FreeCell mais difícil que existe: uma única célula livre e mais nada de sobra. Quase toda jogada precisa ser
          planejada com antecedência, muitas partidas simplesmente não têm saída e cada vitória aqui é uma conquista de
          verdade. É FreeCell para quem conhece o clássico de trás para frente.
        </p>

        <h2>Em que o FreeCell 1 célula difere do FreeCell</h2>
        <p>
          A distribuição e as regras são as do FreeCell clássico; muda apenas o número de células livres, que cai de
          quatro para uma. Com uma só célula, o desafio deixa de ser administrar espaço e passa a ser descobrir a ordem
          exata de jogadas que mantém esse espaço aberto. Está começando agora? As regras ficam na página do{" "}
          <Link href={p("/freecell")}>FreeCell</Link>.
        </p>

        <h2>Até quantas cartas se movem com 1 célula?</h2>
        <p>
          Para deslocar várias cartas juntas, precisa dar para fazer o mesmo trajeto uma a uma pela célula e pelas
          colunas vazias. Com a célula desocupada, os limites para outra coluna são estes:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Colunas vazias</th><th>Cartas por movimento</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>2</td></tr>
            <tr><td>1</td><td>4</td></tr>
            <tr><td>2</td><td>8</td></tr>
            <tr><td>3</td><td>16</td></tr>
          </tbody>
        </table>
        <p>Se a célula estiver ocupada, esses números caem.</p>

        <h2>Estratégia para 1 célula</h2>
        <ol>
          <li><strong>Use a célula como passagem, não como depósito.</strong> Só ponha uma carta lá quando isso destravar uma jogada na hora, e já saiba como ela vai sair.</li>
          <li><strong>Colunas vazias são tudo.</strong> Com uma célula só, a coluna vazia é o único espaço de trabalho de fato. A maioria das vitórias vem de abrir uma cedo e não abrir mão dela.</li>
          <li><strong>Estude a mesa inteira antes de começar.</strong> Localize os Ases e os 2 e conte quantas cartas estão por cima de cada um. Comece pela coluna que libera mais.</li>
          <li><strong>Use o Desfazer para investigar.</strong> Siga uma linha de jogo até o fim e depois volte à última escolha real. Com uma célula, é assim que as partidas se resolvem.</li>
        </ol>

        <h2>Tem como ganhar no FreeCell 1 célula?</h2>
        <p>
          O FreeCell 1 célula é um quebra-cabeça para especialistas. Algumas partidas se resolvem com jogo exato, mas
          muitas não têm vitória possível, por melhor que você jogue. Se uma mesa parece impossível depois de algumas
          tentativas, talvez seja mesmo: comece outra ou aqueça com 2 ou 3 células.
        </p>

        <h2>Outros jogos de FreeCell</h2>
        <p>
          Prefere algo mais leve? Jogue o <Link href={p("/freecell")}>FreeCell clássico</Link> com quatro células
          livres ou passe pelo <Link href={p("/freecell-3-cells")}>FreeCell 3 células</Link> e pelo{" "}
          <Link href={p("/freecell-2-cells")}>FreeCell 2 células</Link>.
        </p>
      </>
    ),
  },

  "/pyramid-solitaire": {
    title: "Paciência Pirâmide (Pyramid Solitaire) grátis",
    description:
      "Jogue grátis a Paciência Pirâmide (Pyramid Solitaire): forme pares de cartas que somam 13 para limpar a pirâmide, com 1, 3 ou infinitas voltas pelo monte.",
    name: "Paciência Pirâmide",
    faq: [
      {
        q: "Quais cartas somam 13?",
        a: "Ás (1) e Dama (12), 2 e Valete (11), 3 e 10, 4 e 9, 5 e 8, 6 e 7. O Rei vale 13 sozinho e sai sem par.",
      },
      {
        q: "Quantas voltas posso dar pelo monte?",
        a: "Você escolhe: 1 volta, 3 voltas (a regra mais comum) ou ilimitadas, nas abas acima da mesa.",
      },
      {
        q: "Preciso esvaziar o monte para ganhar?",
        a: "Não. Você vence assim que as 28 cartas da pirâmide saem da mesa.",
      },
      {
        q: "A Paciência Pirâmide é difícil?",
        a: "É uma das paciências mais duras, principalmente com uma volta só. Com voltas ilimitadas dá para ganhar muito mais partidas.",
      },
      {
        q: "Dá para ganhar todas as partidas de Paciência Pirâmide?",
        a: "Não. Em algumas partidas uma carta acaba em cima das próprias cartas de que precisa, jogue como jogar. O desfazer e mais voltas ajudam a ganhar mais vezes, mas não sempre.",
      },
    ],
    body: (
      <>
        <h1>Jogue Paciência Pirâmide grátis online</h1>
        <p className="lead">
          A Paciência Pirâmide (Pyramid Solitaire) é rápida, simples e surpreendentemente traiçoeira: tire pares de
          cartas que somam 13 até a pirâmide desaparecer. Escolha 1, 3 ou infinitas voltas pelo monte.
        </p>

        <h2>Como jogar Paciência Pirâmide</h2>
        <h3>Objetivo</h3>
        <p>Tirar as 28 cartas da pirâmide.</p>
        <h3>Preparação</h3>
        <p>
          São distribuídas 28 cartas viradas para cima numa pirâmide de sete fileiras, cada carta apoiada sobre duas da
          fileira de baixo. As outras 24 cartas formam o monte.
        </p>
        <GuideFigure name="pyramid-layout" locale="pt" />
        <h3>Regras</h3>
        <ul>
          <li>Tire duas cartas livres que somem 13. O Ás vale 1, o Valete 11 e a Dama 12.</li>
          <li>O Rei vale 13, então sai sozinho.</li>
          <li>Uma carta da pirâmide está livre quando não há mais nenhuma carta sobre ela.</li>
          <li>Clique no monte para passar uma carta para o descarte. A carta de cima do descarte pode formar par com uma carta livre da pirâmide.</li>
          <li>Quando o monte acabar, vire o descarte se ainda tiver voltas.</li>
        </ul>
        <h3>Controles</h3>
        <ul>
          <li>Clique em duas cartas para formar o par, ou arraste uma sobre a outra. Clique num Rei para tirá-lo.</li>
          <li>O <strong>Desfazer</strong> é ilimitado e a <strong>Dica</strong> mostra um par.</li>
        </ul>

        <h2>Dicas rápidas</h2>
        <ol>
          <li><strong>Escolha pares que liberem cartas novas.</strong> Um par da pirâmide vale mais do que um do descarte.</li>
          <li><strong>Trabalhe os dois lados.</strong> Cada carta fica presa por duas de baixo.</li>
          <li><strong>Lembre-se do monte.</strong> Ele sai na mesma ordem em cada volta.</li>
          <li><strong>Guarde uma carta do descarte se puder.</strong> Se a carta da pirâmide que forma par com ela vai ficar livre logo, espere por ela.</li>
        </ol>


        <h2>1 volta, 3 voltas ou ilimitadas</h2>
        <ul>
          <li><strong>1 volta:</strong> você passa pelo monte uma vez só. A regra mais rígida e a mais difícil de ganhar.</li>
          <li><strong>3 voltas:</strong> o descarte é virado duas vezes, para três passagens pelo monte. A regra mais comum.</li>
          <li><strong>Ilimitadas:</strong> vire o descarte quantas vezes quiser. A partida mais tranquila, e a melhor para aprender.</li>
        </ul>

        <h2>Por que algumas partidas não têm solução</h2>
        <p>
          A Pirâmide é um jogo de bloqueios escondidos. Uma carta fica presa de vez quando as cartas que formam par com
          ela estão embaixo dela: por exemplo, um 6 em cima de dois 7 quando os outros dois 7 já saíram. Nenhuma volta
          pelo monte consegue soltá-lo. Por isso a ordem em que você tira os pares importa tanto: antes de tirar um,
          veja quais cartas ele revela e se os pares delas ainda estão em jogo.
        </p>

        <h2>Pares que somam 13</h2>
        <table className="compare">
          <thead>
            <tr><th>Carta</th><th>Forma par com</th></tr>
          </thead>
          <tbody>
            <tr><td>Ás (1)</td><td>Dama (12)</td></tr>
            <tr><td>2</td><td>Valete (11)</td></tr>
            <tr><td>3</td><td>10</td></tr>
            <tr><td>4</td><td>9</td></tr>
            <tr><td>5</td><td>8</td></tr>
            <tr><td>6</td><td>7</td></tr>
            <tr><td>Rei (13)</td><td>Sai sozinho</td></tr>
          </tbody>
        </table>
        <p>
          Gosta de formar pares? Experimente o <Link href={p("/mahjong")}>Mahjong Solitário</Link>. Prefere algo mais rápido com picos de cartas? Jogue <Link href={p("/tripeaks-solitaire")}>Paciência TriPeaks</Link>, em que você limpa três picos com cartas uma acima ou abaixo.
        </p>
      </>
    ),
  },

  "/spades": {
    title: "Spades – Jogo de cartas grátis online",
    description:
      "Jogue Spades grátis online com um parceiro do computador contra dois adversários. Aposte, faça vazas e jogue até 250 ou 500 pontos. Sem cadastro.",
    name: "Spades",
    faq: [
      {
        q: "O que quer dizer Spades?",
        a: "Spades quer dizer “espadas” em inglês, o naipe que é sempre trunfo. No Brasil o jogo costuma ser chamado pelo nome original.",
      },
      {
        q: "O que significa apostar 0?",
        a: "Apostar 0 (chamado de Nil) é se comprometer a não fazer nenhuma vaza. Se conseguir, sua dupla ganha 100; se fizer pelo menos uma, perde 100.",
      },
      {
        q: "O que são as vazas a mais?",
        a: "São as vazas que sua dupla faz além do que apostou (em inglês, bags). Cada uma vale 1 ponto, mas a cada 10 vazas a mais sua dupla perde 100 pontos.",
      },
      {
        q: "Quem é meu parceiro?",
        a: "O jogador sentado à sua frente. Com o botão Personagens você escolhe quem senta em cada lugar.",
      },
      {
        q: "Posso abrir a vaza com espadas?",
        a: "Só depois que as espadas forem quebradas (alguém jogou uma espada sobre outro naipe), ou quando você só tiver espadas.",
      },
      {
        q: "Posso jogar contra outras pessoas?",
        a: "Ainda não. Você joga com um parceiro do computador contra dois adversários do computador.",
      },
      {
        q: "Quantos pontos são precisos para ganhar no Spades?",
        a: "500 é a partida padrão; escolha 250 para uma mais curta. Se as duas duplas passarem do objetivo na mesma mão, vence a maior pontuação, e se houver empate o jogo continua.",
      },
      {
        q: "Posso apostar Blind Nil?",
        a: "Não. O Blind Nil (apostar Nil antes de olhar as cartas) é uma regra da casa em algumas mesas. Aqui se joga só o Nil normal.",
      },
    ],
    body: (
      <>
        <h1>Jogue Spades grátis online</h1>
        <p className="lead">
          O Spades é o clássico jogo de cartas em duplas: aposte quantas vazas você e seu parceiro vão fazer, e cumpra
          a aposta. As espadas são sempre trunfo. Jogue com um parceiro do computador contra dois adversários, até 250
          ou 500 pontos.
        </p>

        <h2>Como jogar Spades</h2>
        <h3>Objetivo</h3>
        <p>Ser a primeira dupla a chegar a 500 pontos (ou 250 numa partida rápida) cumprindo suas apostas.</p>

        <h3>Cartas e trunfo</h3>
        <p>
          Um baralho comum de 52 cartas, 13 para cada jogador. O Ás é a carta mais alta e o 2 a mais baixa. As espadas
          são sempre trunfo: qualquer espada ganha de qualquer carta de outro naipe.
        </p>

        <h3>A aposta</h3>
        <ul>
          <li>Cada jogador recebe 13 cartas e aposta quantas vazas acha que vai fazer, de 0 a 13.</li>
          <li>A sua aposta e a do seu parceiro são somadas e formam o contrato da dupla.</li>
          <li>Apostar 0 (Nil) é se comprometer a não fazer nenhuma vaza: +100 se conseguir, −100 se não.</li>
        </ul>
        <h3>O jogo</h3>
        <ul>
          <li>Siga o naipe de saída se puder. Se não puder, jogue qualquer carta, inclusive uma de espadas.</li>
          <li>A espada mais alta leva a vaza; se ninguém jogou espadas, leva a carta mais alta do naipe de saída.</li>
          <li>Não se pode abrir com espadas até elas serem quebradas, a não ser que você só tenha espadas.</li>
        </ul>
        <h3>Pontuação</h3>
        <ul>
          <li>Se cumprir a aposta: 10 pontos por vaza apostada, +1 por cada vaza a mais.</li>
          <li>Se não cumprir: −10 pontos por vaza apostada.</li>
          <li>A cada 10 vazas a mais: −100.</li>
        </ul>


        <h2>Exemplos de pontuação</h2>
        <table className="compare">
          <thead>
            <tr><th>Sua dupla</th><th>Pontos</th></tr>
          </thead>
          <tbody>
            <tr><td>Aposta 5 (3 + 2) e faz 7 vazas</td><td>+52, e 2 vazas a mais</td></tr>
            <tr><td>Aposta 6 e faz 5 vazas</td><td>−60</td></tr>
            <tr><td>Você aposta Nil e não faz nenhuma; seu parceiro aposta 4 e faz 4</td><td>+140</td></tr>
            <tr><td>Você aposta Nil mas faz 2; seu parceiro aposta 4 e faz 4</td><td>−58, e 2 vazas a mais</td></tr>
          </tbody>
        </table>
        <p>As vazas de quem apostou Nil nunca contam para a aposta do parceiro: elas só viram vazas a mais.</p>

        <h2>Como funciona uma mão</h2>
        <p>
          A vez de dar as cartas passa um lugar para a esquerda a cada mão. Aposta primeiro o jogador à esquerda de
          quem deu as cartas, depois os outros na vez, e esse mesmo jogador abre a primeira vaza.
        </p>

        <h2>Dicas rápidas</h2>
        <ol>
          <li><strong>Conte suas vazas garantidas.</strong> Ases, Reis bem protegidos e espadas altas.</li>
          <li><strong>Ajude seu parceiro.</strong> Se ele apostar alto, não roube as vazas dele; se apostar 0, proteja-o.</li>
          <li><strong>Esconda-se depois de cumprir a aposta.</strong> As vazas extras viram vazas a mais.</li>
          <li><strong>Fique de olho nas vazas a mais.</strong> Com 7 ou 8 acumuladas, aposte uma vaza a mais em vez de arriscar a penalidade.</li>
        </ol>
        <p>
          Prefere que cada um jogue por si? Jogue <Link href={p("/hearts")}>Copas</Link>.
        </p>
      </>
    ),
  },

  "/hearts": {
    title: "Copas (Hearts) – Jogo de cartas grátis",
    description:
      "Jogue Copas (Hearts) grátis online contra três jogadores do computador. Passe três cartas, fuja das copas e da Dama de espadas, ou atire na lua.",
    name: "Copas (Hearts)",
    faq: [
      {
        q: "Como se ganha no Copas?",
        a: "Tendo a menor pontuação quando alguém chega ao limite (100 pontos, ou 50 numa partida curta). Cada carta de copas que você leva vale 1 ponto, e a Dama de espadas vale 13.",
      },
      {
        q: "O que é atirar na lua?",
        a: "Levar as 13 cartas de copas e a Dama de espadas na mesma mão (em inglês, shoot the moon). Você marca 0 e todos os outros marcam 26.",
      },
      {
        q: "Para que lado eu passo as cartas?",
        a: "Para a esquerda, depois para a direita, depois para a frente, depois não há troca, e começa tudo de novo.",
      },
      {
        q: "Quem abre a primeira vaza?",
        a: "Quem estiver com o 2 de paus depois da troca, e tem que abrir com ele.",
      },
      {
        q: "Quando se pode abrir a vaza com copas?",
        a: "Depois que uma carta de copas foi jogada sobre outro naipe, ou quando você só tem copas.",
      },
      {
        q: "Quantos jogadores tem o Copas?",
        a: "Quatro, cada um por si. Aqui você joga contra três jogadores do computador e escolhe quem eles são.",
      },
      {
        q: "Copas é a mesma coisa que Black Lady?",
        a: "É. Black Lady é outro nome do Copas (Hearts) em inglês, por causa da Dama de espadas. Black Maria é uma variante britânica com mais cartas de penalidade.",
      },
    ],
    body: (
      <>
        <h1>Jogue Copas grátis online</h1>
        <p className="lead">
          Copas (Hearts) é o jogo de vazas em que fazer vazas é má notícia. Fuja das copas e da Dama de espadas, ou leve
          todas de uma vez e atire na lua. Jogue contra três jogadores do computador, até 100 ou 50 pontos.
        </p>

        <h2>Como jogar Copas</h2>
        <h3>Objetivo</h3>
        <p>Ter a menor pontuação quando alguém chegar ao limite.</p>
        <h3>A troca</h3>
        <p>
          Em cada mão, escolha três cartas para passar: para a esquerda, depois para a direita, depois para a frente, e
          depois não há troca. Passe as cartas que podem prejudicar você, como a Dama de espadas ou as copas altas.
        </p>
        <h3>O jogo</h3>
        <ul>
          <li>O 2 de paus abre a primeira vaza.</li>
          <li>Siga o naipe se puder; se não, jogue qualquer carta.</li>
          <li>A carta mais alta do naipe de saída leva a vaza. Não há trunfo.</li>
          <li>Na primeira vaza não se jogam cartas que valem pontos, a não ser que você não tenha outra opção.</li>
          <li>Não se pode abrir com copas até elas serem quebradas.</li>
        </ul>
        <h3>Pontuação</h3>
        <ul>
          <li>Cada carta de copas: 1 ponto. A Dama de espadas: 13 pontos.</li>
          <li>Se você atirar na lua (levar os 26 pontos), cada um dos outros marca 26 no seu lugar.</li>
        </ul>

        <h2>Estratégia para a troca</h2>
        <p>As três cartas que você passa definem a mão inteira, então passe com um plano.</p>
        <ul>
          <li><strong>Passe o Ás e o Rei de espadas</strong> se tiver poucas espadas. Qualquer um dos dois pode levar a vaza em que a Dama cair.</li>
          <li><strong>Fique com a Dama de espadas</strong> se tiver quatro ou mais espadas menores para escondê-la atrás.</li>
          <li><strong>Zere um naipe.</strong> Passar as suas últimas duas ou três cartas de paus ou de ouros deixa você descartar copas mais cedo.</li>
          <li><strong>Leia o que você recebe.</strong> As cartas passadas para você ficam marcadas: elas mostram do que aquele jogador queria se livrar.</li>
        </ul>

        <h2>Dicas rápidas</h2>
        <ol>
          <li><strong>Conte os pontos.</strong> Cada mão tem 26. Depois que a Dama e quase todas as copas já saíram, fazer vazas é seguro.</li>
          <li><strong>Abra com espadas baixas para fazer a Dama cair</strong> quando ela não estiver com você.</li>
          <li><strong>Impeça quem quer atirar na lua</strong> levando você mesmo uma carta de copas.</li>
        </ol>

        <h2>Copas, Hearts e Black Lady</h2>
        <p>
          Copas é um dos jogos de cartas mais queridos do mundo: quatro jogadores, um baralho comum de 52 cartas e
          ninguém joga em dupla. Em inglês se chama Hearts, e também Black Lady, por causa da Dama de espadas; muita
          gente jogou pela primeira vez no Windows. As regras são as de sempre: passam-se três cartas, o 2 de paus abre
          e as copas precisam ser quebradas antes de abrir uma vaza com elas.
        </p>

        <h2>Seus adversários</h2>
        <p>
          Escolha contra quem você joga com o botão Personagens, entre oito jogadores como o Robert, professor
          aposentado, e a Margaret, campeã do clube de bridge. Jogue até 100 pontos numa partida completa ou até 50
          numa rápida.
        </p>
        <p>
          Quer jogar com parceiro? Experimente o <Link href={p("/spades")}>Spades</Link>.
        </p>
      </>
    ),
  },

  "/mahjong": {
    title: "Mahjong Solitário (Mahjong Solitaire) grátis",
    description:
      "Jogue Mahjong Solitário (Mahjong Solitaire), também chamado Shanghai, grátis: forme pares de peças livres iguais até limpar o tabuleiro. Todas têm solução.",
    name: "Mahjong Solitário",
    faq: [
      {
        q: "Quais peças posso pegar?",
        a: "As peças livres: as que não têm nenhuma peça por cima e estão com o lado esquerdo ou o direito livre.",
      },
      {
        q: "Dá para ganhar todas as partidas?",
        a: "Dá. Cada partida é montada para poder ser limpa, mas se você tirar os pares na ordem errada ainda pode ficar travado.",
      },
      {
        q: "E se não sobrar nenhum par?",
        a: "Desfaça para tentar outra ordem, ou clique em Embaralhar para reorganizar as peças restantes numa disposição que ainda tem solução.",
      },
      {
        q: "Quantas peças tem o Mahjong Solitário?",
        a: "136: quatro cópias de cada uma de 34 peças diferentes (27 dos naipes, 4 ventos e 3 dragões).",
      },
      {
        q: "Tem limite de tempo?",
        a: "Não. O relógio só registra quanto tempo a partida durou. Leve o tempo que quiser em cada jogada.",
      },
    ],
    body: (
      <>
        <h1>Jogue Mahjong Solitário grátis online</h1>
        <p className="lead">
          O Mahjong Solitário (Mahjong Solitaire) é um jogo relaxante de formar pares: encontre pares de peças livres
          iguais e limpe o tabuleiro camada por camada. Aqui todas as partidas têm solução.
        </p>

        <h2>Como jogar Mahjong Solitário</h2>
        <h3>Objetivo</h3>
        <p>Tirar do tabuleiro as 136 peças, em pares iguais.</p>
        <h3>Regras</h3>
        <ul>
          <li>Clique em duas peças livres idênticas para tirá-las.</li>
          <li>Uma peça está livre quando não tem nada por cima e o lado esquerdo ou o direito está desimpedido.</li>
          <li>As peças precisam ser exatamente iguais: o mesmo número e naipe, ou o mesmo vento ou dragão.</li>
          <li>Travou? Desfaça, peça uma dica ou embaralhe as peças que sobraram.</li>
        </ul>
        <h3>As peças</h3>
        <p>
          Três naipes numerados de 1 a 9 (círculos, bambu e caracteres), quatro ventos e três dragões, quatro de cada:
          136 peças no total.
        </p>


        <p>Não há peças de flores nem de estações, então cada peça só forma par com a sua gêmea exata.</p>
        <ul>
          <li><strong>Círculos</strong> (também chamados de bolas ou moedas): de um a nove círculos.</li>
          <li><strong>Bambu</strong> (ou varetas): de uma a nove varetas. O 1 de bambu é desenhado como um pássaro.</li>
          <li><strong>Caracteres</strong>: os números chineses 一 a 九 sobre o sinal vermelho 萬.</li>
          <li><strong>Ventos</strong>: Leste 東, Sul 南, Oeste 西 e Norte 北.</li>
          <li><strong>Dragões</strong>: vermelho 中, verde 發 e branco, uma peça lisa com moldura azul.</li>
        </ul>
        <p>
          O <Link href={p("/guides/how-to-play-mahjong")}>guia do Mahjong Solitário</Link> explica cada peça em detalhes.
        </p>

        <h2>O tabuleiro: quatro camadas, uma Lanterna</h2>
        <p>
          Todas as partidas usam a mesma disposição, a Lanterna: quatro camadas de peças, mais larga embaixo e com uma
          pequena torre no meio. O formato não muda, mas as peças são colocadas de novo a cada partida, então nenhuma é
          igual à outra.
        </p>
        <p>
          Dois contadores embaixo do tabuleiro ajudam você. <strong>Peças</strong> mostra quantas ainda faltam tirar.{" "}
          <strong>Pares</strong> mostra quantos pares iguais estão livres agora. Quando cair para um ou dois, vá com
          calma e escolha bem.
        </p>

        <h2>Mahjong Solitário, Shanghai e Mahjong</h2>
        <p>
          Esse quebra-cabeça tem vários nomes: Mahjong Solitário, Shanghai, Mahjong de pares ou simplesmente Mahjong.
          Todos querem dizer este jogo de pares para um jogador só. O Mahjong tradicional é outra coisa: um jogo chinês
          para quatro pessoas, em que se compram e descartam peças para formar uma mão vencedora, mais ou menos como no
          buraco. As peças são as mesmas; os jogos, não.
        </p>

        <h2>Dicas rápidas</h2>
        <ol>
          <li><strong>Libere primeiro as pilhas altas.</strong> As peças de baixo ficam bloqueadas até elas saírem.</li>
          <li><strong>Ataque as fileiras longas pelas duas pontas.</strong></li>
          <li><strong>Se houver três peças iguais livres, pense bem.</strong> Escolha o par que deixa a quarta ao seu alcance.</li>
          <li><strong>Prefira pares que revelem peças.</strong> Quando puder escolher, tire o par que libera alguma peça embaixo.</li>
          <li><strong>Sem pressa.</strong> Não há limite de tempo, e a partida calma e cuidadosa costuma ser a que vence.</li>
        </ol>
        <p>
          Gosta de formar pares? Experimente a <Link href={p("/pyramid-solitaire")}>Paciência Pirâmide</Link>, em que
          as cartas formam pares que somam 13.
        </p>
      </>
    ),
  },

  "/all-games": {
    title: "Todos os jogos – Paciências e cartas grátis",
    description:
      "Todos os jogos grátis do Zolitaire: Paciência 1 e 3 cartas, Spider, FreeCell, Pirâmide, TriPeaks, Golf, Spades, Copas e Mahjong. Sem download nem cadastro.",
    h1: "Todos os jogos",
    lede: "Todos os jogos são grátis e rodam no navegador, sem download e sem cadastro.",
  },

  "/about": {
    title: "Sobre",
    description:
      "O que é o Zolitaire, nossos outros sites de jogos grátis, quem criou todos eles e como falar com a gente pelo formulário de contato.",
    body: (
      <div className="page page-wide">
        <h1>Sobre</h1>
        <div className="about-columns">
          <div>
            <p>
              O Zolitaire é um site de paciências e jogos de cartas grátis construído em torno de uma ideia: o jogo vem
              primeiro. Cada página abre direto no jogo, pronto para jogar. Comece pela <Link href={p("/")}>Paciência</Link> ou veja{" "}
              <Link href={p("/all-games")}>todos os jogos</Link>.
            </p>
            <p>
              Queremos que pareça jogar com um baralho de verdade, não um jogo de fliperama. A mesa é de feltro verde e
              as cartas são as tradicionais. Tudo fica o mais próximo possível do jogo físico: só o jogo, do jeito que
              você jogaria na mesa da cozinha.
            </p>
            <p>
              O Zolitaire foi pensado para jogadores adultos: quem cresceu com um baralho na mesa e qualquer pessoa que
              prefira uma partida tranquila e realista a uma chamativa e carregada. Cartas nítidas, um ritmo calmo e nada
              que distraia você da próxima jogada.
            </p>

            <h2>Nossa visão</h2>
            <p>
              Começar uma partida não deve dar trabalho nenhum. Você abre o site e já está jogando: sem cadastro, sem
              download e sem nenhum menu para atravessar antes. As cartas são distribuídas assim que a página carrega.
            </p>
            <p>
              Muitos sites de jogos colocam etapas entre você e o jogo: criar uma conta, instalar um app, escolher um
              modo, fechar um pop-up. Nós deixamos essas etapas de fora. Tudo o que não é o jogo fica fora do caminho,
              para que você só precise pensar nas cartas e na sua próxima jogada. É só abrir e jogar.
            </p>

            <p>Se você gosta do Zolitaire, talvez curta também nossos outros sites de jogos grátis:</p>

            <h2>Os sites</h2>
            <ul>
              <li><a href={withRef("https://justplaycards.net", "about")}>justplaycards.net</a>: paciências, Copas e outros jogos de cartas num estilo de desenho animado alegre e colorido</li>
              <li><a href={withRef("https://justplay2048.com", "about")}>justplay2048.com</a>: o 2048 e suas variações</li>
              <li><a href={withRef("https://justplaysnake.net", "about")}>justplaysnake.net</a>: o clássico jogo da cobrinha</li>
              <li><a href={withRef("https://playwords.org", "about")}>playwords.org</a>: jogos de palavras como forca e caça-palavras</li>
            </ul>

            <h2>Informações sobre o proprietário e desenvolvedor</h2>
            <p>Dainiel Lim, engenheiro de software, criou e mantém vários sites de jogos.</p>

            <h3>Dados de contato do proprietário</h3>
            <address>
              Dainiel Lim
              <br />
              Sukuran St, Poblacion
              <br />
              Bongao, Tawi-Tawi
              <br />
              PH 7500
            </address>

            <h2>Créditos</h2>
            <p>
              As faces das cartas são do Vector Playing Cards, de Byron Knoll, publicadas em domínio público.
            </p>
            <p>Os avatares dos personagens das mesas de cartas são do pacote Spring Avatars, do Flaticon.</p>
          </div>

          <div>
            <h2 className="about-contact-title">Contato</h2>
            <p>
              Mande uma mensagem pelo <a href="#contact-form">formulário de contato</a> ou escreva para o endereço que
              aparece nos dados de contato do proprietário.
            </p>
            <p>
              Não há campo de e-mail e o nome é opcional, então você pode escrever sem dizer quem é. Isso também
              significa que não há como responder diretamente a você.
            </p>
            <div id="contact-form">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    ),
  },

  "/privacy": {
    title: "Política de privacidade",
    description:
      "Que dados o Zolitaire coleta: sem contas nem e-mail. Dados do jogo no seu navegador, registros do servidor, Cloudflare, Google Analytics, contato e AdSense.",
    body: (
      <div className="page">
        <h1>Política de privacidade</h1>
        <p><em>Última atualização: novembro de 2026</em></p>

        <h2>O que este site não faz</h2>
        <p>
          Não há contas nem cadastro, e nenhum endereço de e-mail é coletado em lugar nenhum do site. Nada do que você
          faz na mesa de jogo é enviado para lugar algum.
        </p>

        <h2>Seus dados de jogo</h2>
        <p>
          Quantas partidas você jogou e ganhou, se o som está ligado, o verso das suas cartas e quem senta com você nas
          mesas de Spades e Copas ficam guardados no armazenamento local do seu próprio navegador, para continuarem lá
          na próxima vez que você voltar. Eles nunca saem do seu dispositivo, e são apagados quando você limpa os dados
          do navegador. Outras configurações (como virar 1 ou 3 cartas) e a partida em andamento não são guardadas:
          duram enquanto você navega pelo site e, ao recarregar a página, tudo começa de novo.
        </p>

        <h2>O formulário de contato</h2>
        <p>
          Se você enviar uma mensagem pelo <Link href={p("/about") + "#contact-form"}>formulário de contato</Link>, a
          mensagem e o nome que você escrever, se escrever algum, são entregues por meio de um serviço do Google Apps
          Script à conta do Google do proprietário do site. O formulário não pede endereço de e-mail e o nome é
          opcional, então você decide se diz quem é. As mensagens são apenas lidas; nunca são vendidas nem
          compartilhadas.
        </p>

        <h2>Informações coletadas dos visitantes</h2>
        <p>
          Como a maioria dos sites, o provedor de hospedagem mantém registros padrão do servidor, como o endereço IP, o
          tipo de navegador, a página de origem e o horário da visita, para fazer o site funcionar e protegê-lo.
        </p>
        <p>
          Este site usa o{" "}
          <a href="https://www.cloudflare.com/web-analytics/" target="_blank" rel="noopener noreferrer">Cloudflare Web Analytics</a>{" "}
          para ver o tráfego agregado, como quais páginas são visitadas e com que frequência. Ele não usa cookies nem
          rastreia as pessoas em outros sites.
        </p>
        <p>
          Este site também usa o{" "}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Google Analytics</a>
          , que usa cookies para contar as visitas e ver como o site é usado. Você pode desativá-lo com o{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">complemento de desativação</a> do Google.
        </p>

        <h2>Publicidade</h2>
        <p>
          Este site exibe anúncios do Google AdSense. O Google, como fornecedor terceiro, usa cookies para exibir
          anúncios com base nas visitas anteriores de cada pessoa a este e a outros sites. Você pode desativar a
          publicidade personalizada nas{" "}
          <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">configurações de anúncios do Google</a>, ou
          desativar de forma geral os cookies de fornecedores terceiros em{" "}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">aboutads.info</a>.
        </p>

        <h2>Cookies</h2>
        <p>
          Além dos cookies de análise e de publicidade descritos acima, este site não cria cookies próprios. Seu
          navegador também pode guardar cookies do provedor de hospedagem ou da CDN para funções básicas.
        </p>

        <h2>Mudanças nesta política</h2>
        <p>Se o que este site coleta mudar algum dia, esta página será atualizada para refletir isso.</p>
      </div>
    ),
  },

  "/terms": {
    title: "Termos de uso",
    description:
      "As condições para usar as paciências e os jogos de cartas grátis do Zolitaire: uso pessoal, anúncios de terceiros e ausência de garantias.",
    body: (
      <div className="page">
        <h1>Termos de uso</h1>
        <p><em>Última atualização: novembro de 2026</em></p>
        <p>Ao usar este site, você aceita estes termos. Se não concordar, pedimos que não o utilize.</p>

        <h2>Uso do site</h2>
        <p>
          Os jogos deste site podem ser usados de graça para jogar de forma pessoal e não comercial. Não há contas.
          Pedimos que você não tente derrubar o site, sobrecarregá-lo com requisições automáticas nem interferir no
          funcionamento dele para outros visitantes.
        </p>

        <h2>Os jogos</h2>
        <p>
          Paciência, Spider, FreeCell, Pirâmide, Spades, Copas e Mahjong Solitário são jogos tradicionais
          compartilhados por muitos sites e aplicativos. O código, os gráficos e os textos deste site são obra
          original, exceto o material creditado abaixo, e não podem ser copiados nem republicados sem permissão.
        </p>

        <h2>Créditos</h2>
        <p>
          As faces das cartas são do Vector Playing Cards, de Byron Knoll, publicadas em domínio público. Os avatares
          dos personagens das mesas de cartas são do pacote Spring Avatars, do Flaticon. Veja a página{" "}
          <Link href={p("/about")}>Sobre</Link>.
        </p>

        <h2>Seu progresso</h2>
        <p>
          Suas estatísticas e preferências (como o verso das cartas) ficam guardadas no seu próprio navegador. Elas
          podem se perder se você limpar os dados do navegador ou usar uma janela anônima, e o site não tem como
          recuperá-las.
        </p>

        <h2>Conteúdo de terceiros</h2>
        <p>
          Este site exibe anúncios do Google AdSense. Esse conteúdo vem do Google e está sujeito aos termos e políticas
          do próprio Google. Os links para outros sites são oferecidos por conveniência; este site não é responsável
          pelo conteúdo deles.
        </p>

        <h2>Mensagens que você envia</h2>
        <p>
          Se você enviar uma mensagem pelo <Link href={p("/about") + "#contact-form"}>formulário de contato</Link>, não
          inclua nada ilegal nem nada que você não queira que seja lido. As sugestões que você enviar podem ser usadas
          para melhorar o site.
        </p>

        <h2>Sem garantia</h2>
        <p>
          O site é oferecido no estado em que se encontra, sem garantias de nenhum tipo. Na medida em que a lei
          permitir, o proprietário do site não se responsabiliza por nenhuma perda decorrente do seu uso.
        </p>

        <h2>Mudanças</h2>
        <p>
          Estes termos podem ser atualizados de tempos em tempos. A data acima indica quando mudaram pela última vez, e
          continuar usando o site significa aceitar a versão em vigor. O tratamento dos dados dos visitantes é
          explicado separadamente na <Link href={p("/privacy")}>política de privacidade</Link>.
        </p>
      </div>
    ),
  },
};
