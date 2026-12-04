import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * French TriPeaks: the game page and its guide. French sites and stores say "Solitaire TriPeaks"
 * or "Tri Peaks", so both lead, with Three Peaks and Tri Towers alongside ("trois pics" only
 * explains the name). Same vous and card terms as fr.tsx: pioche, défausse, As, Valet, Dame, Roi.
 */
const p = (path: string) => localePath("fr", path);

export const frTriPeaks: Content = {
  "/tripeaks-solitaire": {
    title: "Solitaire TriPeaks (Tri Peaks) gratuit en ligne",
    description:
      "Jouez gratuitement au Solitaire TriPeaks, aussi appelé Tri Peaks, Three Peaks ou Tri Towers : videz les trois pics, une carte au-dessus ou en dessous.",
    name: "Solitaire TriPeaks",
    faq: [
      {
        q: "Tri Peaks et TriPeaks, c'est le même jeu ?",
        a: "Oui. TriPeaks, Tri Peaks, Three Peaks, Triple Peaks et Tri Towers désignent le même solitaire : trois pics de cartes que l'on vide en jouant une carte juste au-dessus ou juste en dessous de celle de la défausse.",
      },
      {
        q: "Peut-on poser un Roi sur un As au TriPeaks ?",
        a: "Avec l'option « Roi–As : oui » (le réglage par défaut ici, et la règle de la plupart des versions), oui : le Roi et l'As se suivent, donc le Roi va sur l'As et l'As sur le Roi. Avec « non », c'est la règle classique plus stricte : la suite s'arrête à l'As et au Roi.",
      },
      {
        q: "La couleur des cartes compte-t-elle ?",
        a: "Non. Seule la valeur compte. Un 7 va sur n'importe quel 6 ou n'importe quel 8, quelle que soit sa couleur (pique, cœur, carreau ou trèfle).",
      },
      {
        q: "Combien de fois peut-on passer la pioche ?",
        a: "Une seule. Quand la pioche est vide et qu'aucune carte des pics n'est juste au-dessus ou en dessous de la défausse, la partie est finie. Avec Annuler, vous pouvez revenir en arrière et essayer un autre ordre.",
      },
      {
        q: "Le Solitaire TriPeaks est-il difficile ?",
        a: "Les règles s'apprennent en une minute et les parties sont rapides, mais beaucoup ne peuvent pas être gagnées, surtout avec « Roi–As : non ». Ce qui aide le plus : bien choisir quand deux cartes conviennent, et ne pas épuiser la pioche trop tôt.",
      },
      {
        q: "Le TriPeaks est-il gratuit ?",
        a: "Oui. Jouez autant de parties que vous voulez dans votre navigateur, sur téléphone, tablette ou ordinateur, sans téléchargement ni inscription.",
      },
    ],
    body: (
      <>
        <h1>Jouez au Solitaire TriPeaks (Tri Peaks) gratuitement</h1>
        <p className="lead">
          Le Solitaire TriPeaks est rapide et facile à prendre en main : videz trois pics de cartes en les jouant une
          valeur au-dessus ou en dessous de la carte de la défausse. Enchaînez de longues suites, ménagez la pioche et
          retirez les 28 cartes pour gagner.
        </p>

        <h2>Comment jouer au Solitaire TriPeaks</h2>
        <h3>But du jeu</h3>
        <p>Retirer les 28 cartes des trois pics.</p>
        <h3>Mise en place</h3>
        <p>
          28 cartes sont disposées en trois pics qui se touchent : trois rangées face cachée, en pointe pour chaque pic,
          au-dessus d'une rangée du bas de dix cartes face visible. Une carte est retournée pour commencer la défausse, et
          les 23 autres forment la pioche.
        </p>
        <GuideFigure name="tripeaks-layout" locale="fr" />
        <h3>Règles</h3>
        <ul>
          <li>Posez sur la défausse une carte visible des pics si elle vaut exactement un de plus ou un de moins que la carte du dessus de la défausse.</li>
          <li>Seule la valeur compte : ni la couleur ni le rouge ou le noir n'ont d'importance. Un 9 va sur n'importe quel 8 ou n'importe quel 10.</li>
          <li>Une carte face cachée se retourne dès que les deux cartes posées sur elle sont parties.</li>
          <li>Dans une même suite, vous pouvez monter et descendre : 6, 7, 8, 7, 6 est permis.</li>
          <li>Quand plus rien ne se joue, retournez la carte suivante de la pioche sur la défausse. La pioche ne se passe qu'une fois.</li>
          <li>Avec « Roi–As : oui », le Roi et l'As se suivent, donc une suite peut faire Dame, Roi, As, 2.</li>
        </ul>
        <h3>Commandes</h3>
        <ul>
          <li>Cliquez sur une carte pour la poser sur la défausse, ou faites-la glisser. Cliquez sur la pioche pour retourner une nouvelle carte.</li>
          <li><strong>Annuler</strong> est illimité et <strong>Indice</strong> vous montre une carte jouable.</li>
        </ul>

        <h2>Conseils rapides</h2>
        <ol>
          <li>
            <strong>Faites la suite la plus longue possible.</strong> Chaque carte jouée est une carte de moins à tirer de
            la pioche. Avant de commencer, cherchez la plus longue chaîne, pas seulement la première carte qui convient.
          </li>
          <li>
            <strong>Dégagez d'abord.</strong> Si deux cartes conviennent, jouez celle qui libère une carte face cachée.
            Chaque nouvelle carte est une chance de plus de prolonger la suite.
          </li>
          <li>
            <strong>Jouez sur les trois pics.</strong> Vider un pic en laissant les deux autres enfouis vous laissera peu
            de choix plus tard.
          </li>
          <li>
            <strong>Pensez à la carte suivante.</strong> Si vous pouvez poser un 5 ou un 7 sur un 6, regardez lequel vous
            laisse une carte pour continuer.
          </li>
          <li>
            <strong>Comptez la pioche.</strong> Avec 23 cartes et un seul passage, chaque carte tirée compte. Ne piochez
            que lorsque rien ne se joue sur les pics.
          </li>
        </ol>

        <h2>TriPeaks, Tri Peaks, Three Peaks ou Tri Towers ?</h2>
        <p>
          C'est le même jeu. Robert Hogue a inventé le TriPeaks en 1989 ; Windows l'a fait connaître à des millions de
          joueurs, et il fait aujourd'hui partie de la collection de solitaires de Microsoft. On le trouve aussi écrit Tri
          Peaks ou Tri-Peaks, et sous les noms Three Peaks, Triple Peaks ou Tri Towers, d'après ses trois tours de cartes,
          les « trois pics ». Les règles ne changent pas avec le nom : une carte au-dessus ou en dessous, trois pics à vider.
        </p>
        <p>
          C'est un proche cousin du <Link href={p("/golf-solitaire")}>Solitaire Golf</Link>, qui applique la même règle « un de plus ou un de moins » sur sept
          colonnes au lieu de pics, et du <Link href={p("/pyramid-solitaire")}>Solitaire Pyramide</Link>, qui a lui aussi
          une pyramide de cartes mais où l'on retire des paires qui font 13.
        </p>

        <h2>Roi–As : oui ou non</h2>
        <p>Choisissez avec les boutons au-dessus de la table comment se jouent le Roi et l'As. Changer de réglage lance une nouvelle partie.</p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Roi–As : oui</th><th>Roi–As : non</th></tr>
          </thead>
          <tbody>
            <tr><td>Roi sur As, As sur Roi</td><td>Permis</td><td>Interdit</td></tr>
            <tr><td>Exemple de suite</td><td>Valet, Dame, Roi, As, 2</td><td>Valet, Dame, Roi, puis fin</td></tr>
            <tr><td>Difficulté</td><td>Plus facile, la règle habituelle</td><td>Plus difficile, la règle classique stricte</td></tr>
          </tbody>
        </table>
        <p>
          Avec « oui », le Roi et l'As ne coupent jamais une suite, d'où le nom de TriPeaks facile qu'on lui donne parfois.
          Avec « non », ce sont des impasses : mieux vaut les retirer tôt, tant que leurs voisines sont encore en jeu.
        </p>

        <h2>Pourquoi certaines parties sont impossibles</h2>
        <p>
          Le TriPeaks cache 18 de ses 28 cartes face contre table, et la pioche ne se passe qu'une fois. Parfois, la carte
          dont vous avez besoin est enfouie sous celle qui en a besoin, ou les quatre cartes d'une même valeur sont parties
          avant que les pics soient vides. Aucun ordre de jeu n'y change rien, c'est pourquoi certaines parties sont perdues
          d'avance. Annuler reste le meilleur moyen d'apprendre : rejouez la donne, prenez l'autre carte quand vous aviez le
          choix, et voyez jusqu'où vous mène une autre suite.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-tripeaks-solitaire": {
    published: "2026-12-03",
    title: "Règles du Solitaire TriPeaks (Tri Peaks)",
    description:
      "Apprenez à jouer au Solitaire TriPeaks (Tri Peaks) : les trois pics, une carte au-dessus ou en dessous, le Roi et l'As, la pioche et nos stratégies.",
    h1: "Comment jouer au Solitaire TriPeaks : règles et stratégie",
    faq: [
      {
        q: "Quelles cartes peut-on poser sur la défausse ?",
        a: "N'importe quelle carte visible des pics qui vaut un de plus ou un de moins, quelle que soit sa couleur. Sur un 7, vous pouvez jouer n'importe quel 6 ou n'importe quel 8.",
      },
      {
        q: "Peut-on poser un Roi sur un As ?",
        a: "Seulement avec « Roi–As : oui », le réglage par défaut sur Zolitaire et la règle de la plupart des versions. Avec « non », la suite s'arrête au Roi et à l'As.",
      },
      {
        q: "Quand une carte face cachée se retourne-t-elle ?",
        a: "Dès que les deux cartes posées sur elle sont parties. La rangée du bas, de dix cartes, est visible dès le départ.",
      },
      {
        q: "Combien de fois peut-on passer la pioche ?",
        a: "Une seule. Les 23 cartes de la pioche se retournent une à une, et une fois la pioche vide, il n'y a pas de second passage.",
      },
      {
        q: "Le TriPeaks, c'est la même chose que Three Peaks ou Tri Towers ?",
        a: "Oui. TriPeaks, Tri Peaks, Three Peaks, Triple Peaks et Tri Towers sont des noms du même jeu, avec les mêmes règles.",
      },
      {
        q: "Le TriPeaks, c'est la même chose que le Solitaire Golf ?",
        a: "Non, mais ils sont cousins. Dans les deux, on pose une carte un cran au-dessus ou en dessous sur la défausse. Le Golf distribue sept colonnes de cinq cartes, toutes visibles ; le TriPeaks distribue trois pics dont la plupart des cartes sont face cachée.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Le Solitaire TriPeaks, aussi écrit Tri Peaks et connu sous les noms Three Peaks ou Tri Towers, est un jeu rapide
          et simple : videz trois pics de cartes en les jouant une valeur au-dessus ou en dessous de la carte de la
          défausse. Une partie dure quelques minutes, et tout l'art est de choisir quelle carte jouer.
        </p>

        <h2>Le but du jeu</h2>
        <p>Retirer les 28 cartes des trois pics. Les cartes qui restent dans la pioche ne comptent pas.</p>

        <h2>Mise en place du Solitaire TriPeaks</h2>
        <ol>
          <li>Mélangez un jeu de 52 cartes.</li>
          <li>
            Disposez trois pics côte à côte, face cachée : une carte au sommet de chacun, puis deux rangées qui
            s'élargissent, de 6 puis de 9 cartes. Cela fait 18 cartes face cachée.
          </li>
          <li>Disposez une rangée du bas de 10 cartes face visible, qui chevauche la rangée la plus basse des pics.</li>
          <li>Retournez une carte pour commencer la <strong>défausse</strong>. Les 23 autres cartes forment la <strong>pioche</strong>.</li>
        </ol>
        <GuideFigure name="tripeaks-layout" locale="fr" />

        <h2>Les règles</h2>
        <h3>Jouer une carte</h3>
        <p>
          Posez sur la défausse une carte visible des pics si elle vaut exactement un de plus ou un de moins que la carte du
          dessus de la défausse. La couleur ne compte pas. La carte jouée devient la nouvelle carte de la défausse, vous
          pouvez donc continuer : 5, 6, 7, 6, 5 est une suite parfaitement valable.
        </p>
        <h3>Retourner les cartes</h3>
        <p>
          Chaque carte des pics repose sur deux cartes en dessous. Quand les deux sont parties, elle se retourne et devient
          jouable. La carte au sommet de chaque pic est la dernière à se libérer.
        </p>
        <h3>La pioche</h3>
        <p>
          Quand aucune carte des pics ne se joue, retournez la carte suivante de la pioche sur la défausse. C'est sur elle
          que vous jouez désormais. La pioche ne se passe qu'une fois.
        </p>
        <h3>Le Roi et l'As</h3>
        <table className="compare">
          <thead>
            <tr><th></th><th>Roi–As : oui</th><th>Roi–As : non</th></tr>
          </thead>
          <tbody>
            <tr><td>Sur un Roi</td><td>Dame ou As</td><td>Dame seulement</td></tr>
            <tr><td>Sur un As</td><td>2 ou Roi</td><td>2 seulement</td></tr>
            <tr><td>Difficulté</td><td>Plus facile, la règle habituelle</td><td>Plus difficile, la règle classique stricte</td></tr>
          </tbody>
        </table>
        <h3>Gagner et perdre</h3>
        <p>
          Vous gagnez quand les trois pics sont vides. Vous perdez quand la pioche est épuisée et qu'aucune carte des pics
          ne vaut un de plus ou un de moins que la carte de la défausse.
        </p>

        <h2>Stratégies pour gagner au TriPeaks</h2>
        <h3>Préparez la plus longue suite, pas le premier coup</h3>
        <p>
          Avant de jouer, regardez toutes les cartes visibles et suivez la chaîne. Si la défausse est un 6 et que vous voyez
          7, 8, 9 d'un côté et un seul 5 de l'autre, montez d'abord. Chaque carte de la suite est une carte de pioche que
          vous n'avez pas eu à dépenser.
        </p>
        <h3>Choisissez la carte qui libère</h3>
        <p>
          Quand deux cartes conviennent, jouez celle qui retourne une carte face cachée. Une nouvelle carte visible est une
          chance de plus de garder la suite en vie ; une carte d'une rangée déjà ouverte ne vous apporte rien de neuf.
        </p>
        <h3>Gardez les pics équilibrés</h3>
        <p>
          Vider un pic entier pendant que les deux autres restent enfouis vous laisse moins de cartes parmi lesquelles
          choisir. Répartissez vos coups entre les trois pour avoir plus de cartes visibles à la fois.
        </p>
        <h3>Économisez la pioche</h3>
        <p>
          Avec 23 cartes et un seul passage, la pioche est votre chronomètre. Ne piochez que si rien ne se joue sur les pics,
          et après chaque carte tirée, regardez de nouveau toute la table avant de tirer la suivante.
        </p>
        <h3>Surveillez les valeurs qui s'épuisent</h3>
        <p>
          Il n'y a que quatre cartes de chaque valeur. Si trois 8 sont déjà sur la défausse, un 7 ou un 9 resté dans les pics
          risque d'être difficile à enchaîner. Jouez ces cartes tant que leurs voisines sont en jeu, surtout avec
          « Roi–As : non », où le Roi et l'As sont des impasses.
        </p>
        <h3>Apprenez avec Annuler</h3>
        <p>
          Quand une partie tourne mal, revenez au dernier moment où vous aviez le choix et prenez l'autre carte. Vous verrez
          vite comment un seul coup différent change toute la suite.
        </p>

        <h2>D'où vient le TriPeaks</h2>
        <p>
          Robert Hogue a inventé le TriPeaks en 1989, et Windows l'a fait découvrir à un très large public. Il fait
          aujourd'hui partie de la collection de solitaires de Microsoft, aux côtés du Klondike, du Spider, du FreeCell et
          de la Pyramide. Il appartient à la même famille que le <Link href={p("/golf-solitaire")}>Solitaire Golf</Link>, qui applique la même règle « un de plus ou
          un de moins » sur sept colonnes visibles.
        </p>

        <h2>D'autres jeux à essayer</h2>
        <p>
          Si vous aimez démonter une pyramide de cartes, essayez le <Link href={p("/pyramid-solitaire")}>Solitaire
          Pyramide</Link>, où l'on retire des paires qui font 13. Pour un classique, jouez au <Link href={p("/")}>Solitaire</Link>.
        </p>
      </>
    ),
  },
};
