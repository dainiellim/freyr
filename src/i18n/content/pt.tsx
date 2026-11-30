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
    title: "Jogar Paciência Grátis (Solitaire Klondike)",
    description:
      "Jogue Paciência grátis online, o Solitaire Klondike clássico virando 1 carta por vez, em tela cheia: desfazer ilimitado, dicas, sem download e sem cadastro.",
    name: "Paciência (Klondike, 1 carta)",
    faq: [
      {
        q: "Paciência é a mesma coisa que Klondike?",
        a: "Sim. Quando a maioria das pessoas fala em Paciência, está falando do Klondike: sete colunas, um monte e quatro fundações. Paciência também é o nome geral de qualquer jogo de cartas para uma pessoa só, por isso o Spider, o FreeCell e a Pirâmide também são paciências.",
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
        a: "Quantas quiser. Quando o monte acabar, clique no espaço vazio dele para virar o descarte e começar de novo.",
      },
      {
        q: "Posso colocar qualquer carta numa coluna vazia?",
        a: "Não. Só um Rei, ou uma sequência que comece com um Rei, pode ir para uma coluna vazia.",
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
        <h1>Jogue Paciência grátis online</h1>
        <p className="lead">
          A Paciência (Solitaire, em inglês), também chamada de Klondike, é o jogo de cartas que milhões de pessoas
          aprenderam no primeiro computador. Esta é a versão clássica virando 1 carta: uma carta por vez do monte,
          voltas ilimitadas e desfazer ilimitado, numa mesa que ocupa a tela inteira.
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
          Levar as 52 cartas para as quatro <strong>fundações</strong>, no alto à direita. Cada fundação é de um naipe
          e é montada em ordem, do Ás ao Rei. Você vence quando as quatro fundações estão completas.
        </p>
        <h3>Preparação</h3>
        <p>
          As cartas são distribuídas em sete <strong>colunas</strong>. A primeira tem uma carta, a segunda duas, e
          assim por diante até sete. Só a última carta de cada coluna fica virada para cima. As 24 cartas restantes
          formam o <strong>monte</strong>, no alto à esquerda.
        </p>
        <GuideFigure name="solitaire-layout" locale="pt" />
        <h3>Regras</h3>
        <ul>
          <li>Nas colunas, as cartas descem em ordem <strong>decrescente</strong> e <strong>alternando as cores</strong>: um 7 vermelho sobre um 8 preto, um 6 preto sobre esse 7 vermelho.</li>
          <li>Você pode mover uma carta virada para cima ou uma sequência inteira, desde que a primeira carta encaixe onde você a coloca.</li>
          <li>Quando você tira as cartas que cobrem uma carta virada para baixo, ela é desvirada.</li>
          <li>Só um Rei (ou uma sequência que comece com um Rei) pode ocupar uma coluna vazia.</li>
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
          <li><strong>Não esvazie uma coluna sem ter um Rei para ela.</strong> Só um Rei pode ocupar esse espaço.</li>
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
    title: "Paciência 3 Cartas (Turn 3) – Jogar Grátis",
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
    title: "Paciência Spider (Spider Solitaire) Grátis",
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
    title: "Paciência Spider 2 Naipes (2 Suits) Grátis",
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

        <h2>Outros Spider</h2>
        <p>
          Novo no Spider? Comece com <Link href={p("/spider-solitaire")}>1 naipe</Link>. Quer a versão mais difícil?
          Experimente a <Link href={p("/spider-solitaire-4-suits")}>Paciência Spider 4 naipes</Link>.
        </p>
      </>
    ),
  },

  "/spider-solitaire-4-suits": {
    title: "Paciência Spider 4 Naipes (4 Suits) Grátis",
    description:
      "Jogue grátis a Paciência Spider 4 naipes (Spider Solitaire 4 Suits), a mais difícil: os quatro naipes e dois baralhos. Desfazer ilimitado e dicas.",
    name: "Paciência Spider 4 naipes",
    faq: [
      {
        q: "Qual é a dificuldade do Spider 4 naipes?",
        a: "É a versão padrão mais difícil do Spider. Quase sempre, a carta que encaixa pelo número é de outro naipe, então as sequências travam. Jogadores experientes ganham uma boa parte das partidas, mas longe de todas.",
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
        <h3>Regras</h3>
        <ul>
          <li>Coloque qualquer carta sobre outra de valor um ponto maior, seja qual for o naipe.</li>
          <li>Você só pode mover uma sequência se ela for de um mesmo naipe e estiver em ordem.</li>
          <li>Qualquer carta ou sequência pode ir para uma coluna vazia.</li>
          <li>Distribua do monte quando travar; antes, todas as colunas precisam ter uma carta.</li>
          <li>Uma sequência completa do Rei ao Ás de um único naipe sai da mesa automaticamente.</li>
        </ul>

        <h2>Dicas para 4 naipes</h2>
        <ol>
          <li><strong>As colunas vazias são tudo.</strong> Com quatro naipes você vai precisar delas para desmontar sequências misturadas. Consiga uma cedo e use-a como espaço de trabalho.</li>
          <li><strong>Priorize o mesmo naipe.</strong> Se duas cartas encaixam, escolha sempre a do mesmo naipe.</li>
          <li><strong>Não distribua cedo demais.</strong> Cada distribuição enterra suas colunas sob dez cartas novas. Faça antes todas as jogadas úteis.</li>
          <li><strong>Pense várias jogadas à frente e desfaça.</strong> Com o desfazer ilimitado, o Spider 4 naipes deixa de ser sorte e vira um quebra-cabeça.</li>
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
    title: "FreeCell – Paciência Grátis Online",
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
      </>
    ),
  },

  "/pyramid-solitaire": {
    title: "Paciência Pirâmide (Pyramid Solitaire) Grátis",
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
        </ol>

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
          Gosta de formar pares? Experimente o <Link href={p("/mahjong")}>Mahjong Solitário</Link>.
        </p>
      </>
    ),
  },

  "/spades": {
    title: "Spades – Jogo de Cartas Grátis Online",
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

        <h2>Dicas rápidas</h2>
        <ol>
          <li><strong>Conte suas vazas garantidas.</strong> Ases, Reis bem protegidos e espadas altas.</li>
          <li><strong>Ajude seu parceiro.</strong> Se ele apostar alto, não roube as vazas dele; se apostar 0, proteja-o.</li>
          <li><strong>Esconda-se depois de cumprir a aposta.</strong> As vazas extras viram vazas a mais.</li>
        </ol>
        <p>
          Prefere que cada um jogue por si? Jogue <Link href={p("/hearts")}>Copas</Link>.
        </p>
      </>
    ),
  },

  "/hearts": {
    title: "Copas (Hearts) – Jogo de Cartas Grátis",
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

        <h2>Dicas rápidas</h2>
        <ol>
          <li><strong>Passe as espadas altas</strong>, a não ser que você tenha muitas espadas baixas para protegê-las.</li>
          <li><strong>Livre-se de um naipe curto</strong> para poder descartar pontos nas vazas dos outros.</li>
          <li><strong>Impeça quem quer atirar na lua</strong> levando você mesmo uma carta de copas.</li>
        </ol>
        <p>
          Quer jogar com parceiro? Experimente o <Link href={p("/spades")}>Spades</Link>.
        </p>
      </>
    ),
  },

  "/mahjong": {
    title: "Mahjong Solitário (Solitaire) Grátis Online",
    description:
      "Jogue Mahjong Solitário (Mahjong Solitaire) grátis online. Forme pares de peças livres iguais até limpar o tabuleiro; todas as partidas têm solução.",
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
        q: "É a mesma coisa que o Mahjong tradicional?",
        a: "Não. O Mahjong tradicional é um jogo para quatro pessoas. O Mahjong Solitário usa as mesmas peças num quebra-cabeça de pares para um jogador só.",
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

        <h2>Dicas rápidas</h2>
        <ol>
          <li><strong>Libere primeiro as pilhas altas.</strong> As peças de baixo ficam bloqueadas até elas saírem.</li>
          <li><strong>Ataque as fileiras longas pelas duas pontas.</strong></li>
          <li><strong>Se houver três peças iguais livres, pense bem.</strong> Escolha o par que deixa a quarta ao seu alcance.</li>
        </ol>
        <p>
          Gosta de formar pares? Experimente a <Link href={p("/pyramid-solitaire")}>Paciência Pirâmide</Link>, em que
          as cartas formam pares que somam 13.
        </p>
      </>
    ),
  },

  "/all-games": {
    title: "Todos os Jogos – Paciências e Cartas Grátis",
    description:
      "Todos os jogos grátis do Zolitaire: Paciência 1 e 3 cartas, Spider, FreeCell, Pirâmide, Spades, Copas e Mahjong. Sem download e sem cadastro.",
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
              primeiro. Cada página abre com uma mesa em tela cheia, pronta para jogar, sem download, sem conta e sem
              pop-ups. Comece pela <Link href={p("/")}>Paciência</Link> ou veja{" "}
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
            <p>Outros sites parecidos são estes:</p>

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
    title: "Política de Privacidade",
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
    title: "Termos de Uso",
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
