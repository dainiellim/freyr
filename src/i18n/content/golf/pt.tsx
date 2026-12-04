import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * Portuguese (Brazil) Golf: the classic game page, the Putt Putt page and the guide. Brazilian
 * sites say "Paciência Golf" (Playgama) and keep the English "Golf Solitaire", so both lead; Putt
 * Putt keeps its name, with "Golf fácil" beside it. Same você and card terms as pt.tsx and the
 * TriPeaks pages: monte, descarte, sequência, Ás, Valete, Dama, Rei.
 */
const p = (path: string) => localePath("pt", path);

export const ptGolf: Content = {
  "/golf-solitaire": {
    title: "Paciência Golf (Golf Solitaire) grátis online",
    description:
      "Jogue Paciência Golf grátis: limpe sete colunas jogando cartas uma acima ou abaixo da carta do descarte. Regras clássicas, desfazer e dicas, sem cadastro.",
    name: "Paciência Golf",
    faq: [
      {
        q: "Como se joga Paciência Golf?",
        a: "Passe para o descarte a última carta de qualquer coluna se ela for uma acima ou uma abaixo da carta do descarte, de qualquer naipe. Quando não der para jogar nada, vire a próxima carta do monte. Você vence ao limpar as 35 cartas das sete colunas.",
      },
      {
        q: "Dá para colocar um Rei sobre um Ás na Paciência Golf?",
        a: "No Golf clássico, não: a sequência para no Rei e no Ás. Sobre um Rei ainda dá para colocar uma Dama, e sobre um Ás um 2. Se você quer que Rei e Ás se liguem, jogue Paciência Putt Putt, a versão mais fácil.",
      },
      {
        q: "Por que se chama Golf?",
        a: "Porque, como no golfe, vence a menor pontuação. Cada carta que sobra na mesa quando acabam as jogadas conta como uma tacada, e o tradicional é jogar nove partidas, ou nove buracos, e somar as tacadas.",
      },
      {
        q: "Paciência Golf é difícil?",
        a: "O Golf clássico é uma das paciências simples mais difíceis: o monte só passa uma vez e o Rei e o Ás cortam as sequências, então muitas partidas não podem ser limpas por completo. Mesmo assim, terminar com poucas cartas é uma boa partida.",
      },
      {
        q: "É o mesmo jogo de cartas Golf que se joga com os amigos?",
        a: "Não. Esse é outro jogo, para duas ou mais pessoas, em que cada jogador tem uma grade de quatro ou seis cartas e tenta trocá-las por cartas baixas. A Paciência Golf é um jogo para uma pessoa, com sete colunas.",
      },
      {
        q: "A Paciência Golf é grátis?",
        a: "Sim. Jogue quantas partidas quiser no navegador, no celular, no tablet ou no computador, sem download e sem criar conta.",
      },
    ],
    body: (
      <>
        <h1>Jogue Paciência Golf grátis online</h1>
        <p className="lead">
          A Paciência Golf, também escrita Paciência Golfe, é um jogo rápido e de puro planejamento: todas as cartas ficam viradas para cima desde o
          início. Passe para o descarte cartas uma acima ou uma abaixo, limpe as sete colunas e mantenha a pontuação
          baixa, como numa partida de golfe.
        </p>

        <h2>Como jogar Paciência Golf</h2>
        <h3>Objetivo</h3>
        <p>Limpar as 35 cartas das sete colunas, ou deixar o menor número possível.</p>
        <h3>Preparação</h3>
        <p>
          São distribuídas 35 cartas viradas para cima em sete colunas de cinco. A carta seguinte é virada como primeira
          carta do descarte, e sobram 16 cartas viradas para baixo no monte.
        </p>
        <GuideFigure name="golf-layout" locale="pt" />
        <h3>Regras</h3>
        <ul>
          <li>Só a última carta de cada coluna, a que não tem nada por cima, pode ser jogada.</li>
          <li>Ela vai para o descarte quando o valor é exatamente um a mais ou um a menos que o da carta do descarte: um 9 pode vir depois de qualquer 8 ou de qualquer 10.</li>
          <li>Naipes e cores não contam, e na mesma sequência você pode subir e descer: 4, 5, 6, 5, 4.</li>
          <li>Rei e Ás não se ligam: sobre um Rei só vai uma Dama, e sobre um Ás só um 2.</li>
          <li>Sem jogadas? Vire a primeira carta do monte sobre o descarte e continue a partir dela. O monte não passa uma segunda vez.</li>
        </ul>
        <h3>Comandos</h3>
        <ul>
          <li>Toque ou clique na última carta de uma coluna para mandá-la ao descarte, ou arraste-a. Para tirar uma carta nova, toque no monte.</li>
          <li><strong>Desfazer</strong> não tem limite, e <strong>Dica</strong> aponta uma carta jogável, ou o monte quando nenhuma serve.</li>
          <li>O contador <strong>Restam</strong> mostra as cartas que ainda estão na mesa: é a sua pontuação, e quanto menor, melhor.</li>
        </ul>

        <h2>Dicas rápidas</h2>
        <ol>
          <li>
            <strong>Leia a mesa inteira antes de começar.</strong> Todas as cartas estão à vista, então você pode planejar
            uma sequência antes de mexer em qualquer uma. O Golf recompensa pensar adiante mais do que qualquer outra
            paciência simples.
          </li>
          <li>
            <strong>Procure a sequência mais longa.</strong> Se o descarte tem um 7 e você vê 8, 9 e 10 no pé de três
            colunas, suba. Cada carta da sequência poupa uma carta do monte.
          </li>
          <li>
            <strong>Ataque as colunas que escondem o que você precisa.</strong> Quando duas cartas servem, jogue a da
            coluna que cobre as cartas que você procura. A carta do topo de uma coluna só fica livre quando as quatro de
            baixo saem.
          </li>
          <li>
            <strong>Tire cedo os Reis e os Ases.</strong> No Golf clássico eles são becos sem saída: depois de um Rei só
            vem uma Dama, e depois de um Ás só um 2. Jogue-os enquanto as vizinhas ainda estão na mesa.
          </li>
          <li>
            <strong>Não gaste o monte com pressa.</strong> Com 16 cartas e uma só passada, vire carta apenas quando nada
            da mesa puder ser jogado.
          </li>
        </ol>

        <h2>Golf clássico ou Putt Putt?</h2>
        <p>
          Troque de regra com as abas acima da mesa. Nesta página você joga o Golf clássico, o mais rígido. Na{" "}
          <Link href={p("/putt-putt-solitaire")}>Paciência Putt Putt</Link>, Rei e Ás se ligam, então uma sequência pode
          ir Dama, Rei, Ás, 2, e muito mais partidas podem ser vencidas. Alguns sites chamam as duas versões de Golf
          difícil e Golf fácil.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Golf clássico</th><th>Putt Putt</th></tr>
          </thead>
          <tbody>
            <tr><td>Sobre um Rei</td><td>Só uma Dama</td><td>Dama ou Ás</td></tr>
            <tr><td>Sobre um Ás</td><td>Só um 2</td><td>2 ou Rei</td></tr>
            <tr><td>Dificuldade</td><td>Mais difícil, a regra clássica</td><td>Mais fácil</td></tr>
          </tbody>
        </table>
        <p>
          Existe uma versão ainda mais rígida, o Golf do Rei morto (Dead King Golf), em que nada pode ir sobre um Rei, nem
          mesmo uma Dama. Aqui uma Dama sempre pode vir depois de um Rei.
        </p>

        <h2>Pontuação como no golfe</h2>
        <p>
          A Paciência Golf tem esse nome por causa da pontuação. Quando o monte acaba e você fica sem jogadas, cada carta
          que sobra nas colunas é uma tacada contra você. Se você limpa a mesa, fica abaixo do par: nas regras
          tradicionais, cada carta que ainda está no monte desconta uma tacada. Muita gente joga nove partidas como nove
          buracos e soma tudo, para que uma partida ruim não estrague a rodada. O nosso{" "}
          <Link href={p("/guides/how-to-play-golf-solitaire")}>guia de como jogar Paciência Golf</Link> explica a
          pontuação com exemplos.
        </p>

        <h2>O Golf e a sua família</h2>
        <p>
          O Golf é uma paciência tradicional, jogada com cartas de verdade muito antes dos computadores. Outros jogos usam
          a mesma regra de uma carta acima ou abaixo: a <Link href={p("/tripeaks-solitaire")}>Paciência TriPeaks</Link> a
          aplica a três picos com quase todas as cartas viradas para baixo, e o Buraco Negro (Black Hole) leva todas as
          cartas para um único monte central. Se você gosta da mesa aberta do Golf e de planejar, experimente a{" "}
          <Link href={p("/pyramid-solitaire")}>Paciência Pirâmide</Link> ou o <Link href={p("/freecell")}>FreeCell</Link>,
          em que todas as cartas também ficam à vista desde o início.
        </p>
      </>
    ),
  },

  "/putt-putt-solitaire": {
    title: "Paciência Putt Putt – Golf fácil e grátis",
    description:
      "Jogue Paciência Putt Putt grátis: a Paciência Golf em que Rei e Ás se ligam e as sequências dão a volta. O Golf fácil, com desfazer e dicas, sem cadastro.",
    name: "Paciência Putt Putt",
    faq: [
      {
        q: "O que é a Paciência Putt Putt?",
        a: "É a Paciência Golf com uma regra diferente: Rei e Ás contam como vizinhos. Você pode jogar um Rei sobre um Ás e um Ás sobre um Rei, então as sequências nunca param nas pontas do baralho.",
      },
      {
        q: "A Putt Putt é mais fácil que a Paciência Golf?",
        a: "Sim. No Golf clássico, Reis e Ases são becos sem saída que cortam as sequências. Na Putt Putt eles são cartas normais, então você faz sequências mais longas, gasta menos monte e limpa a mesa muito mais vezes.",
      },
      {
        q: "A Putt Putt é o mesmo que o Golf fácil?",
        a: "Normalmente, sim. Muitos sites chamam de Golf fácil a regra em que Rei e Ás se ligam, e de Golf difícil a regra rígida. A mesa, o monte e a pontuação são iguais nas duas.",
      },
      {
        q: "Os naipes importam na Paciência Putt Putt?",
        a: "Não. Só o valor conta: sobre um 5 você pode jogar qualquer 4 ou qualquer 6, e sobre um Rei qualquer Dama ou qualquer Ás.",
      },
      {
        q: "Como é a pontuação da Putt Putt?",
        a: "Como no golfe: as cartas que sobram na mesa são as suas tacadas, então quanto menos, melhor. Se você limpa a mesa, as cartas que ainda estão no monte descontam tacadas e você fica abaixo do par.",
      },
      {
        q: "A Paciência Putt Putt é grátis?",
        a: "Sim. É grátis em qualquer navegador, no celular, no tablet ou no computador, sem download e sem criar conta.",
      },
    ],
    body: (
      <>
        <h1>Paciência Putt Putt: o Golf fácil, grátis online</h1>
        <p className="lead">
          A Paciência Putt Putt é o jeito mais tranquilo de jogar Paciência Golf. A mesa, o monte e a pontuação são os
          mesmos, mas Rei e Ás se ligam, então uma sequência pode ir da Dama ao Rei, ao Ás e ao 2 sem parar.
        </p>

        <h2>Como funciona a Putt Putt</h2>
        <p>
          São distribuídas sete colunas de cinco cartas viradas para cima, com uma carta no descarte e 16 no monte. A
          última carta de qualquer coluna pode ir para o descarte se estiver a um valor de distância da carta de cima; os
          naipes não importam. Quando nada serve, você vira uma carta do monte, que passa uma vez só. A única diferença
          para a <Link href={p("/golf-solitaire")}>Paciência Golf</Link> é que as pontas se ligam:
        </p>
        <ul>
          <li>Sobre um Rei você pode jogar uma Dama <strong>ou um Ás</strong>.</li>
          <li>Sobre um Ás você pode jogar um 2 <strong>ou um Rei</strong>.</li>
          <li>Então valem sequências como Valete, Dama, Rei, Ás, 2, 3 ou 3, 2, Ás, Rei, Dama.</li>
        </ul>
        <p>
          Toque na última carta de uma coluna para jogá-la, ou arraste-a até o descarte, e toque no monte para virar uma
          carta. Volte quantas jogadas quiser com <strong>Desfazer</strong>; se travar, <strong>Dica</strong> mostra o que jogar, e o contador <strong>Restam</strong> marca a sua pontuação.
        </p>

        <h2>Por que ligar o Rei e o Ás faz tanta diferença</h2>
        <p>
          O baralho tem oito Reis e Ases. No Golf clássico cada um é um muro: quando um Rei cai no descarte, só uma Dama
          pode vir depois, e depois de um Ás só um 2. Um único Rei azarado vindo do monte pode acabar com uma sequência
          longa. Na Putt Putt esses muros somem, por isso muito mais partidas são limpas e por isso é a versão que mais
          gente curte para relaxar.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Putt Putt</th><th>Golf clássico</th></tr>
          </thead>
          <tbody>
            <tr><td>Rei e Ás</td><td>Se ligam</td><td>Não se ligam</td></tr>
            <tr><td>Sequência de exemplo</td><td>Dama, Rei, Ás, 2</td><td>Dama, Rei e só outra Dama</td></tr>
            <tr><td>Melhor para</td><td>Relaxar e vencer mais</td><td>Um desafio de verdade</td></tr>
          </tbody>
        </table>
        <p>As abas sobre a mesa levam de uma versão à outra, e cada uma guarda as próprias estatísticas.</p>

        <h2>Uma sequência de Putt Putt, passo a passo</h2>
        <p>
          Imagine que o descarte mostra um Valete e que as últimas cartas das sete colunas são Q♠, 5♥, K♦, 9♣, A♥, 2♣ e
          7♦. Veja até onde vai uma única sequência:
        </p>
        <ol>
          <li>Q♠ sobre o Valete.</li>
          <li>K♦ sobre a Dama.</li>
          <li>A♥ sobre o Rei. Essa jogada só é permitida na Putt Putt.</li>
          <li>2♣ sobre o Ás.</li>
        </ol>
        <p>
          São quatro cartas a partir de uma única carta do descarte, e cada jogada revela uma carta nova na coluna que pode
          esticar ainda mais a sequência. No Golf clássico, a mesma mesa para no Rei, a não ser que apareça outra Dama, e o
          próximo passo é ir ao monte.
        </p>

        <h2>Putt Putt ou Golf clássico: qual jogar?</h2>
        <p>
          Escolha a Putt Putt quando quiser uma partida tranquila e limpar a mesa com mais frequência. Ela também é a melhor
          forma de aprender Golf, porque as sequências longas mostram o quanto planejar faz diferença. Escolha o Golf
          clássico quando quiser que cada decisão conte: com Rei e Ás cortando sequências, a ordem das jogadas decide muito
          mais partidas. Como nas duas todas as cartas ficam à vista, o que você aprende vale para ambas, e o nosso{" "}
          <Link href={p("/guides/how-to-play-golf-solitaire")}>guia da Paciência Golf</Link> explica a estratégia de cada
          uma.
        </p>

        <h2>Dicas para a Putt Putt</h2>
        <ol>
          <li>
            <strong>Pense em círculo.</strong> Com as pontas ligadas, os valores formam um ciclo. Um Rei no descarte agora
            é uma boa carta: procure Damas e Ases no pé das colunas.
          </li>
          <li>
            <strong>Planeje a sequência inteira.</strong> Todas as cartas estão à vista, então siga a corrente antes de
            começar. Escolha a direção, para cima ou para baixo, que usa mais cartas.
          </li>
          <li>
            <strong>Libere as colunas altas.</strong> Diante de duas opções iguais, fique com a que revela cartas de que você vai precisar logo.
          </li>
          <li>
            <strong>Guarde o monte para quando travar.</strong> 16 cartas acabam rápido. Vire carta só quando nenhuma
            carta da mesa puder ser jogada.
          </li>
          <li>
            <strong>Use Desfazer para achar outro caminho.</strong> Se a partida termina com poucas cartas na mesa, volte
            até a última escolha e tente a outra direção.
          </li>
        </ol>

        <h2>De onde vem o nome</h2>
        <p>
          A Paciência Golf tem esse nome por causa da pontuação: as cartas que sobram na mesa são tacadas, e vence a menor
          pontuação. Putt Putt é outro nome para o minigolfe, o percurso mais tranquilo. Se você gosta de jogar uma carta
          acima ou abaixo, experimente a <Link href={p("/tripeaks-solitaire")}>Paciência TriPeaks</Link>, que usa a mesma
          regra, com Rei e Ás ligados, em três picos de cartas.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-golf-solitaire": {
    published: "2026-12-04",
    title: "Como jogar Paciência Golf: regras e dicas",
    description:
      "Aprenda a jogar Paciência Golf: as sete colunas, como jogar uma carta acima ou abaixo, o monte, as regras da Putt Putt, a pontuação e estratégias para vencer.",
    h1: "Como jogar Paciência Golf: regras e estratégia",
    faq: [
      {
        q: "Quais cartas podem ser jogadas na Paciência Golf?",
        a: "Só a última carta de cada coluna, e só se o valor dela for exatamente um acima ou um abaixo da carta de cima do descarte. Naipe e cor não importam.",
      },
      {
        q: "O que acontece com o Rei na Paciência Golf?",
        a: "No Golf clássico, só uma Dama pode vir depois de um Rei, então os Reis costumam encerrar as sequências. Na Putt Putt um Ás também pode vir. Na variante rígida do Rei morto, nada pode ser jogado sobre um Rei.",
      },
      {
        q: "Quantas cartas tem o monte?",
        a: "Dezesseis, depois das 35 da mesa e da primeira carta do descarte. Elas são viradas uma a uma e não há segunda passada.",
      },
      {
        q: "Como é a pontuação da Paciência Golf?",
        a: "Cada carta que sobra nas colunas é uma tacada. Se você limpa a mesa, cada carta que ainda está no monte é uma tacada abaixo do par. Vence o menor total em nove ou dezoito partidas.",
      },
      {
        q: "Qual a diferença entre o Golf e a Paciência Putt Putt?",
        a: "Só a regra do Rei e do Ás. Na Putt Putt eles se ligam, então as sequências podem dar a volta; no Golf clássico, não. A Putt Putt é a mais fácil das duas.",
      },
      {
        q: "A Paciência Golf é o mesmo que a TriPeaks?",
        a: "Não, embora as duas formem uma pilha subindo ou descendo de um em um. No Golf todas as cartas começam viradas para cima em sete colunas de cinco; na TriPeaks, 18 das 28 cartas da mesa começam viradas para baixo em três picos.",
      },
    ],
    body: (
      <>
        <p className="lead">
          A Paciência Golf é um jogo de cartas para uma pessoa em que você limpa sete colunas abertas formando uma única
          pilha, uma carta acima ou abaixo. É fácil de aprender, todas as cartas ficam à vista e, como no golfe de verdade,
          o objetivo é a menor pontuação.
        </p>

        <h2>O objetivo</h2>
        <p>
          Passar para o descarte as 35 cartas da mesa. Se não der, terminar com o menor número de cartas possível: cada
          uma é uma tacada no seu cartão.
        </p>

        <h2>Como preparar a Paciência Golf</h2>
        <ol>
          <li>Embaralhe bem as 52 cartas de um baralho comum.</li>
          <li>Distribua sete colunas de cinco cartas, todas viradas para cima e sobrepostas de um jeito que dê para ver cada carta. São 35 cartas.</li>
          <li>Vire a carta seguinte ao lado do baralho. Ela começa o <strong>descarte</strong> (alguns livros chamam de fundação).</li>
          <li>As 16 cartas restantes, viradas para baixo, formam o <strong>monte</strong>.</li>
        </ol>
        <GuideFigure name="golf-layout" locale="pt" />

        <h2>As regras</h2>
        <h3>Qual carta você pode jogar</h3>
        <p>
          A cada momento há sete cartas disponíveis: a que fica descoberta no pé de cada coluna. Uma delas pode ir para o
          descarte quando o valor está exatamente um acima ou um abaixo da carta do descarte. Sobre um 6 serve qualquer 5
          ou qualquer 7, de qualquer naipe. Ao jogar uma carta, a de cima naquela coluna fica livre.
        </p>
        <h3>Formar uma sequência</h3>
        <p>
          A carta que você joga vira a nova carta do descarte, então dá para continuar e mudar de direção quando quiser.
          Com um 4 no descarte, a sequência 5, 6, 5, 4, 3 é perfeitamente válida.
        </p>
        <h3>Virar do monte</h3>
        <p>
          Quando nenhuma das sete cartas disponíveis serve, vire a primeira carta do monte sobre o descarte e continue dali.
          O monte é usado uma vez só.
        </p>
        <h3>Rei e Ás</h3>
        <table className="compare">
          <thead>
            <tr><th></th><th>Golf clássico</th><th>Putt Putt</th><th>Golf do Rei morto</th></tr>
          </thead>
          <tbody>
            <tr><td>Sobre um Rei</td><td>Dama</td><td>Dama ou Ás</td><td>Nada</td></tr>
            <tr><td>Sobre um Ás</td><td>2</td><td>2 ou Rei</td><td>2</td></tr>
            <tr><td>Dificuldade</td><td>Difícil</td><td>Mais fácil</td><td>A mais difícil</td></tr>
          </tbody>
        </table>
        <p>
          No Zolitaire você pode jogar o <Link href={p("/golf-solitaire")}>Golf clássico</Link> ou a{" "}
          <Link href={p("/putt-putt-solitaire")}>Paciência Putt Putt</Link>, e trocar entre eles com as abas acima da
          mesa.
        </p>
        <h3>Fim da partida</h3>
        <p>
          A partida termina quando a mesa fica vazia, e você venceu, ou quando o monte acabou e nenhuma carta disponível
          serve no descarte. Aí você conta o que sobrou.
        </p>

        <h2>Como pontuar a Paciência Golf</h2>
        <p>
          O Golf é pontuado como o esporte. Cada partida é um buraco, e uma rodada costuma ter nove buracos, embora haja quem jogue os dezoito.
        </p>
        <ul>
          <li><strong>Cartas que sobram na mesa:</strong> uma tacada cada. Terminar com 4 cartas vale 4.</li>
          <li><strong>Mesa limpa:</strong> cada carta que ainda está no monte é uma tacada abaixo do par. Limpar a mesa com 3 cartas de sobra no monte vale −3.</li>
          <li><strong>A rodada:</strong> some os buracos. Vence o menor total, então uma boa rodada de nove pode ficar perto de zero ou abaixo.</li>
        </ul>
        <p>
          Contar assim faz com que uma partida difícil não seja uma derrota, só um bogey, e isso é parte do que torna o Golf
          tão relaxante.
        </p>

        <h2>Estratégia para a Paciência Golf</h2>
        <h3>Desenhe as sequências antes da primeira jogada</h3>
        <p>
          Com todas as cartas viradas para cima, o Golf se parece mais com um quebra-cabeça do que a maioria das
          paciências. Antes de jogar, siga as correntes possíveis a partir da carta do descarte pelas sete cartas
          disponíveis e pelas que estão logo acima delas. A melhor primeira jogada é o começo da corrente mais longa que
          você encontrar.
        </p>
        <h3>Escolha a coluna, não só a carta</h3>
        <p>
          Muitas vezes duas colunas oferecem uma carta do mesmo valor. Pegue a da coluna com mais cartas, ou a que esconde
          um valor que está em falta. As colunas curtas podem esperar, porque as cartas delas ficam livres logo de qualquer
          jeito.
        </p>
        <h3>Trate o Rei e o Ás como muros</h3>
        <p>
          No Golf clássico, um Rei no descarte só deixa passar uma Dama. Tente jogar os Reis quando houver uma Dama pronta
          para vir depois, ou no fim de uma sequência, quando você ia virar do monte de qualquer forma. O mesmo vale para
          os Ases e os 2.
        </p>
        <h3>Conte os valores</h3>
        <p>
          Cada valor tem apenas quatro cartas. Se três 9 já saíram, os últimos 8 e 10 da mesa têm menos caminhos para se
          ligar. Repare quais valores estão acabando e use-os enquanto ainda se conectam.
        </p>
        <h3>Vire do monte só quando não houver saída</h3>
        <p>
          O monte de 16 cartas é a sua reserva. Cada carta que você poupa é uma tacada a menos se limpar a mesa, então vire
          só quando nenhuma das sete cartas disponíveis puder ser jogada.
        </p>
        <h3>Jogue de novo com Desfazer</h3>
        <p>
          Quando uma partida termina com cartas na mesa, desfaça até uma escolha anterior e tente o outro caminho. Num jogo
          aberto como o Golf, é o jeito mais rápido de aprender o quanto é preciso olhar adiante.
        </p>

        <h2>O Golf, o jogo de cartas e os parentes</h2>
        <p>
          A Paciência Golf não é o mesmo que o Golf de cartas para vários jogadores, em que cada um tem uma grade de quatro
          ou seis cartas e troca por outras baixas. A paciência é um clássico para uma pessoa, e divide a regra de uma carta
          acima ou abaixo com a <Link href={p("/tripeaks-solitaire")}>Paciência TriPeaks</Link>, que esconde quase todas as
          cartas viradas para baixo em três picos, e com o Buraco Negro, em que as cartas de leques de três vão para uma
          única pilha central.
        </p>

        <h2>Outros jogos para experimentar</h2>
        <p>
          Para outro jogo aberto em que planejar compensa, experimente o <Link href={p("/freecell")}>FreeCell</Link>, ou
          desmonte uma pirâmide de cartas em pares que somam 13 na{" "}
          <Link href={p("/pyramid-solitaire")}>Paciência Pirâmide</Link>.
        </p>
      </>
    ),
  },
};
