import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * Portuguese (Brazil) TriPeaks: the game page and its guide. Brazilian sites call it "Paciência
 * Tri Peaks" (FRVR) or just "Tri Peaks" (Poki), so "Paciência TriPeaks" leads, with "Tri Peaks",
 * "Três Picos" and "Tri Towers" alongside. Same você and card terms as pt.tsx: monte, descarte,
 * Ás, Valete, Dama, Rei.
 */
const p = (path: string) => localePath("pt", path);

export const ptTriPeaks: Content = {
  "/tripeaks-solitaire": {
    title: "Paciência TriPeaks (Tri Peaks) grátis online",
    description:
      "Jogue Paciência TriPeaks grátis, também chamada Tri Peaks, Três Picos ou Tri Towers: limpe os três picos com cartas uma acima ou uma abaixo.",
    name: "Paciência TriPeaks",
    faq: [
      {
        q: "Tri Peaks e TriPeaks são o mesmo jogo?",
        a: "Sim. TriPeaks, Tri Peaks, Três Picos, Triple Peaks e Tri Towers são nomes da mesma paciência: três picos de cartas que você limpa jogando uma carta acima ou abaixo da carta do descarte.",
      },
      {
        q: "Dá para jogar um Rei sobre um Ás no TriPeaks?",
        a: "Com a opção Rei–Ás em \"sim\" (o padrão aqui e a regra da maioria das versões), dá: Rei e Ás contam como vizinhos, então o Rei vai sobre o Ás e o Ás sobre o Rei. Com \"não\" vale a regra clássica mais rígida, em que a sequência para no Ás e no Rei.",
      },
      {
        q: "Naipes e cores importam?",
        a: "Não. Só o valor conta. Um 7 vai sobre qualquer 6 ou qualquer 8, seja de que naipe ou cor for.",
      },
      {
        q: "Quantas vezes posso passar pelo monte?",
        a: "Uma. Quando o monte acaba e nenhuma carta dos picos é uma acima ou abaixo da carta do descarte, o jogo termina. Com Desfazer você volta e tenta outra ordem.",
      },
      {
        q: "A Paciência TriPeaks é difícil?",
        a: "Dá para aprender em um minuto e as partidas são rápidas, mas muitas não têm solução, principalmente com Rei–Ás em \"não\". O que mais ajuda é escolher bem quando duas cartas servem e não gastar o monte cedo demais.",
      },
      {
        q: "O TriPeaks é grátis?",
        a: "Sim. Jogue quantas partidas quiser no navegador, no celular, no tablet ou no computador, sem download e sem cadastro.",
      },
    ],
    body: (
      <>
        <h1>Jogue Paciência TriPeaks (Tri Peaks) grátis online</h1>
        <p className="lead">
          A Paciência TriPeaks é rápida e fácil de aprender: limpe três picos de cartas jogando-as uma acima ou uma abaixo
          da carta do descarte. Faça sequências longas, use bem o monte e tire as 28 cartas para vencer.
        </p>

        <h2>Como jogar Paciência TriPeaks</h2>
        <h3>Objetivo</h3>
        <p>Tirar as 28 cartas dos três picos.</p>
        <h3>Preparação</h3>
        <p>
          São distribuídas 28 cartas em três picos encostados: três fileiras viradas para baixo, que terminam em ponta em
          cada pico, sobre uma fileira de baixo com dez cartas viradas para cima. Uma carta é virada para começar o
          descarte, e as outras 23 formam o monte.
        </p>
        <GuideFigure name="tripeaks-layout" locale="pt" />
        <h3>Regras</h3>
        <ul>
          <li>Passe para o descarte uma carta virada para cima dos picos se ela for uma acima ou uma abaixo da carta de cima do descarte.</li>
          <li>Naipes e cores não importam. Um 9 vai sobre qualquer 8 ou qualquer 10.</li>
          <li>Uma carta virada para baixo se vira quando as duas cartas que a cobrem saem.</li>
          <li>Na mesma sequência você pode subir e descer: 6, 7, 8, 7, 6 vale.</li>
          <li>Quando não houver jogada, vire a próxima carta do monte no descarte. O monte é percorrido uma só vez.</li>
          <li>Com Rei–Ás em "sim", Rei e Ás são vizinhos, então uma sequência pode ser Dama, Rei, Ás, 2.</li>
        </ul>
        <h3>Controles</h3>
        <ul>
          <li>Clique em uma carta para passá-la ao descarte, ou arraste-a até ele. Clique no monte para virar uma carta nova.</li>
          <li><strong>Desfazer</strong> é ilimitado e <strong>Dica</strong> mostra uma carta que você pode jogar.</li>
        </ul>

        <h2>Dicas rápidas</h2>
        <ol>
          <li>
            <strong>Faça a sequência mais longa possível.</strong> Cada carta jogada é uma carta a menos que você precisa
            tirar do monte. Antes de começar, procure a corrente mais longa, não só a primeira carta que serve.
          </li>
          <li>
            <strong>Desvire cartas primeiro.</strong> Se duas cartas servem, jogue a que libera uma carta virada para
            baixo. Cada carta nova é mais uma chance de continuar a sequência.
          </li>
          <li>
            <strong>Trabalhe os três picos.</strong> Limpar um pico e deixar os outros enterrados deixa você com poucas
            opções depois.
          </li>
          <li>
            <strong>Pense na próxima carta.</strong> Se sobre um 6 dá para jogar um 5 ou um 7, veja qual deixa outra carta
            para continuar.
          </li>
          <li>
            <strong>Conte o monte.</strong> Com 23 cartas e uma passada só, cada carta virada conta. Vire só quando nada dos
            picos puder ser jogado.
          </li>
        </ol>

        <h2>TriPeaks, Tri Peaks, Três Picos ou Tri Towers?</h2>
        <p>
          É tudo o mesmo jogo. O TriPeaks foi criado por Robert Hogue em 1989, chegou a milhões de jogadores pelo Windows
          e hoje é um dos jogos da coleção de paciências da Microsoft. Você também vai encontrá-lo escrito Tri Peaks ou
          Tri-Peaks, e com os nomes Três Picos, Triple Peaks ou Tri Towers, por causa das três torres de cartas. As regras
          não mudam com o nome: uma carta acima ou abaixo e três picos para limpar.
        </p>
        <p>
          É parente próximo da <Link href={p("/golf-solitaire")}>Paciência Golf</Link>, que usa a mesma regra de uma carta acima ou abaixo com sete colunas em vez
          de picos, e da <Link href={p("/pyramid-solitaire")}>Paciência Pirâmide</Link>, que também tem uma pirâmide de
          cartas, mas se joga tirando pares que somam 13.
        </p>

        <h2>Rei–Ás: sim ou não</h2>
        <p>Escolha nos botões acima da mesa como funcionam o Rei e o Ás. Ao mudar, começa um jogo novo.</p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Rei–Ás: sim</th><th>Rei–Ás: não</th></tr>
          </thead>
          <tbody>
            <tr><td>Rei sobre Ás, Ás sobre Rei</td><td>Pode</td><td>Não pode</td></tr>
            <tr><td>Sequência de exemplo</td><td>Valete, Dama, Rei, Ás, 2</td><td>Valete, Dama, Rei e para</td></tr>
            <tr><td>Dificuldade</td><td>Mais fácil, a regra comum</td><td>Mais difícil, a regra clássica rígida</td></tr>
          </tbody>
        </table>
        <p>
          Com "sim", o Rei e o Ás nunca interrompem uma sequência, por isso às vezes isso é chamado de TriPeaks fácil. Com
          "não", eles viram becos sem saída, então vale tirá-los cedo, enquanto os vizinhos ainda estão em jogo.
        </p>

        <h2>Por que alguns jogos não têm solução</h2>
        <p>
          O TriPeaks esconde 18 das suas 28 cartas viradas para baixo, e o monte só é percorrido uma vez. Às vezes a carta
          de que você precisa está enterrada embaixo da carta que precisa dela, ou as quatro cartas de um valor já saíram
          antes de os picos ficarem limpos. Nenhuma ordem de jogadas resolve isso, e por isso alguns jogos estão perdidos
          desde o começo. Desfazer é o melhor jeito de aprender: repita o jogo, jogue a outra carta quando teve de
          escolher e veja até onde chega outra sequência.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-tripeaks-solitaire": {
    published: "2026-12-03",
    title: "Como jogar Paciência TriPeaks: regras e dicas",
    description:
      "Aprenda a jogar Paciência TriPeaks (Tri Peaks): os três picos, cartas uma acima ou abaixo, Rei e Ás, o monte e estratégias para vencer mais jogos.",
    h1: "Como jogar Paciência TriPeaks: regras e estratégia",
    faq: [
      {
        q: "Que cartas posso jogar sobre a carta do descarte?",
        a: "Qualquer carta virada para cima dos picos que seja uma acima ou uma abaixo, não importa o naipe nem a cor. Sobre um 7 você pode jogar qualquer 6 ou qualquer 8.",
      },
      {
        q: "Dá para jogar um Rei sobre um Ás?",
        a: "Só com a opção Rei–Ás em \"sim\", que é o padrão no Zolitaire e a regra da maioria das versões. Com \"não\", a sequência para no Rei e no Ás.",
      },
      {
        q: "Quando uma carta virada para baixo se vira?",
        a: "Assim que as duas cartas que a cobrem saem. A fileira de baixo, com dez cartas, já começa virada para cima.",
      },
      {
        q: "Quantas vezes posso passar pelo monte?",
        a: "Uma. As 23 cartas do monte são viradas uma a uma, e quando o monte acaba não há segunda passada.",
      },
      {
        q: "TriPeaks é o mesmo que Três Picos ou Tri Towers?",
        a: "Sim. TriPeaks, Tri Peaks, Três Picos, Triple Peaks e Tri Towers são nomes do mesmo jogo, com as mesmas regras.",
      },
      {
        q: "TriPeaks é o mesmo que Paciência Golf?",
        a: "Não, mas são parentes. Nos dois você joga uma carta acima ou abaixo sobre o descarte. O Golf distribui sete colunas de cinco cartas, todas viradas para cima; o TriPeaks distribui três picos com a maioria das cartas virada para baixo.",
      },
    ],
    body: (
      <>
        <p className="lead">
          A Paciência TriPeaks, também escrita Tri Peaks e conhecida como Três Picos ou Tri Towers, é um jogo rápido e
          simples: limpe três picos de cartas jogando-as uma acima ou uma abaixo da carta do descarte. Uma partida leva
          poucos minutos, e a habilidade está em escolher qual carta jogar.
        </p>

        <h2>O objetivo</h2>
        <p>Tirar as 28 cartas dos três picos. As cartas que sobrarem no monte não contam.</p>

        <h2>Como preparar a Paciência TriPeaks</h2>
        <ol>
          <li>Embaralhe um baralho de 52 cartas.</li>
          <li>
            Distribua três picos lado a lado, virados para baixo: uma carta na ponta de cada pico e, embaixo, duas fileiras
            que vão se alargando, de 6 e depois de 9 cartas. São 18 cartas viradas para baixo.
          </li>
          <li>Distribua uma fileira de baixo com 10 cartas viradas para cima, sobre a fileira mais baixa dos picos.</li>
          <li>Vire uma carta para começar o <strong>descarte</strong>. As outras 23 cartas são o <strong>monte</strong>.</li>
        </ol>
        <GuideFigure name="tripeaks-layout" locale="pt" />

        <h2>As regras</h2>
        <h3>Jogar uma carta</h3>
        <p>
          Passe para o descarte uma carta virada para cima dos picos se ela for uma acima ou uma abaixo da carta de cima do
          descarte. Naipes e cores não importam. A carta jogada vira a nova carta do descarte, então você pode continuar:
          5, 6, 7, 6, 5 é uma sequência perfeitamente válida.
        </p>
        <h3>Desvirar cartas</h3>
        <p>
          Cada carta dos picos se apoia em duas cartas de baixo. Quando as duas saem, ela se vira e pode ser jogada. A
          carta da ponta de cada pico é a última a ficar livre.
        </p>
        <h3>O monte</h3>
        <p>
          Quando nenhuma carta dos picos pode ser jogada, vire a próxima carta do monte no descarte. Ela passa a ser a carta
          sobre a qual você joga. O monte é percorrido uma só vez.
        </p>
        <h3>O Rei e o Ás</h3>
        <table className="compare">
          <thead>
            <tr><th></th><th>Rei–Ás: sim</th><th>Rei–Ás: não</th></tr>
          </thead>
          <tbody>
            <tr><td>Sobre um Rei</td><td>Dama ou Ás</td><td>Só Dama</td></tr>
            <tr><td>Sobre um Ás</td><td>2 ou Rei</td><td>Só 2</td></tr>
            <tr><td>Dificuldade</td><td>Mais fácil, a regra comum</td><td>Mais difícil, a regra clássica rígida</td></tr>
          </tbody>
        </table>
        <h3>Vencer e perder</h3>
        <p>
          Você vence quando os três picos ficam vazios. Perde quando o monte acabou e nenhuma carta dos picos é uma acima ou
          abaixo da carta do descarte.
        </p>

        <h2>Estratégias para vencer no TriPeaks</h2>
        <h3>Planeje a sequência mais longa, não a primeira jogada</h3>
        <p>
          Antes de jogar, olhe todas as cartas viradas para cima e siga a corrente. Se o descarte é um 6 e você vê 7, 8, 9
          de um lado e um único 5 do outro, suba primeiro. Cada carta da sequência é uma carta do monte que você não
          precisou gastar.
        </p>
        <h3>Escolha a carta que libera outra</h3>
        <p>
          Quando duas cartas servem, jogue a que desvira uma carta virada para baixo. Uma carta nova virada para cima é
          mais uma chance de manter a sequência viva; uma carta de uma fileira já aberta não traz nada novo.
        </p>
        <h3>Mantenha os picos equilibrados</h3>
        <p>
          Limpar um pico inteiro enquanto os outros dois continuam enterrados deixa você com menos cartas para escolher.
          Espalhe as jogadas pelos três para ter mais cartas viradas para cima ao mesmo tempo.
        </p>
        <h3>Economize o monte</h3>
        <p>
          Com 23 cartas e uma passada só, o monte é o seu relógio. Vire uma carta só quando nada dos picos puder ser jogado
          e, quando virar, olhe a mesa toda de novo antes de virar a próxima.
        </p>
        <h3>Fique de olho nos valores que acabam</h3>
        <p>
          De cada valor só existem quatro cartas. Se três 8 já estão no descarte, um 7 ou um 9 que sobrar nos picos pode
          ficar difícil de seguir. Jogue essas cartas enquanto as vizinhas ainda estão em jogo, principalmente com Rei–Ás
          em "não", em que o Rei e o Ás são becos sem saída.
        </p>
        <h3>Aprenda com o Desfazer</h3>
        <p>
          Quando um jogo dá errado, desfaça até a última vez em que você teve de escolher e jogue a outra carta. Você logo
          vê como uma única jogada diferente muda a sequência inteira.
        </p>

        <h2>De onde vem o TriPeaks</h2>
        <p>
          O TriPeaks foi criado por Robert Hogue em 1989 e chegou a um público enorme pelo Windows. Hoje faz parte da
          coleção de paciências da Microsoft, ao lado de Klondike, Spider, FreeCell e Pirâmide. É da mesma família da <Link href={p("/golf-solitaire")}>Paciência Golf</Link>, que usa a mesma regra de uma carta acima ou abaixo com sete colunas abertas.
        </p>

        <h2>Outros jogos para experimentar</h2>
        <p>
          Se você gosta de limpar uma pirâmide de cartas, experimente a <Link href={p("/pyramid-solitaire")}>Paciência
          Pirâmide</Link>, em que você tira pares que somam 13. Para um clássico, jogue <Link href={p("/")}>Paciência</Link>.
        </p>
      </>
    ),
  },
};
