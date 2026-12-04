import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * French Golf: the classic game page, the Putt Putt page and the guide. French sites say "Solitaire
 * Golf" or keep the English "Golf Solitaire", and "réussite" is the traditional word, so all three
 * appear; Putt Putt keeps its name, with "Golf facile" beside it. Same vous and card terms as fr.tsx
 * and the TriPeaks pages: pioche, défausse, suite, As, Valet, Dame, Roi.
 */
const p = (path: string) => localePath("fr", path);

export const frGolf: Content = {
  "/golf-solitaire": {
    title: "Solitaire Golf : jouer gratuitement en ligne",
    description:
      "Jouez gratuitement au Solitaire Golf (Golf Solitaire), la réussite où l'on vide sept colonnes en posant une carte au-dessus ou en dessous. Sans inscription.",
    name: "Solitaire Golf",
    faq: [
      {
        q: "Comment jouer au Solitaire Golf ?",
        a: "Posez sur la défausse la dernière carte de n'importe quelle colonne si elle est d'un cran au-dessus ou en dessous de la carte de la défausse, quelle que soit sa couleur. Quand rien ne va, retournez la carte suivante de la pioche. Vous gagnez en vidant les 35 cartes des sept colonnes.",
      },
      {
        q: "Peut-on poser un Roi sur un As au Solitaire Golf ?",
        a: "Pas au Golf classique : la suite s'arrête au Roi et à l'As. Sur un Roi, on peut quand même poser une Dame, et sur un As un 2. Pour que le Roi et l'As s'enchaînent, jouez au Solitaire Putt Putt, la version plus facile.",
      },
      {
        q: "Pourquoi ce jeu s'appelle-t-il Golf ?",
        a: "Parce que, comme au golf, c'est le score le plus bas qui gagne. Chaque carte qui reste sur la table quand vous êtes bloqué compte comme un coup, et la tradition veut qu'on joue neuf donnes, ou neuf trous, en additionnant les coups.",
      },
      {
        q: "Le Solitaire Golf est-il difficile ?",
        a: "Le Golf classique fait partie des réussites simples les plus difficiles : la pioche ne passe qu'une fois et le Roi et l'As coupent les suites, donc beaucoup de donnes ne peuvent pas être vidées entièrement. Finir avec peu de cartes reste une bonne partie.",
      },
      {
        q: "Est-ce le jeu de cartes Golf auquel on joue entre amis ?",
        a: "Non. C'est un autre jeu, à deux joueurs ou plus, où chacun a une grille de quatre ou six cartes et cherche à les échanger contre des cartes basses. Le Solitaire Golf se joue seul, avec sept colonnes.",
      },
      {
        q: "Le Solitaire Golf est-il gratuit ?",
        a: "Oui. Jouez autant de parties que vous voulez dans votre navigateur, sur téléphone, tablette ou ordinateur, sans téléchargement ni compte.",
      },
    ],
    body: (
      <>
        <h1>Jouez au Solitaire Golf gratuitement en ligne</h1>
        <p className="lead">
          Le Solitaire Golf, aussi appelé réussite Golf, est un jeu rapide où tout se joue sur l'anticipation : toutes les cartes sont visibles dès le
          départ. Posez sur la défausse des cartes d'un cran au-dessus ou en dessous, videz les sept colonnes et gardez un
          score bas, exactement comme sur un parcours de golf.
        </p>

        <h2>Comment jouer au Solitaire Golf</h2>
        <h3>Objectif</h3>
        <p>Vider les 35 cartes des sept colonnes, ou en laisser le moins possible.</p>
        <h3>Mise en place</h3>
        <p>
          35 cartes sont distribuées face visible en sept colonnes de cinq. La carte suivante est retournée pour former la
          première carte de la défausse, et 16 cartes face cachée restent dans la pioche.
        </p>
        <GuideFigure name="golf-layout" locale="fr" />
        <h3>Règles</h3>
        <ul>
          <li>Seule la dernière carte de chaque colonne, celle que rien ne recouvre, peut être jouée.</li>
          <li>Elle va sur la défausse si sa valeur est exactement d'un cran au-dessus ou en dessous de la carte de la défausse : un 9 peut suivre n'importe quel 8 ou n'importe quel 10.</li>
          <li>Les couleurs ne comptent pas, et dans une même suite vous pouvez monter et descendre : 4, 5, 6, 5, 4.</li>
          <li>Le Roi et l'As ne s'enchaînent pas : sur un Roi, seule une Dame peut aller, et sur un As seul un 2.</li>
          <li>Bloqué ? Retournez la première carte de la pioche sur la défausse et repartez de celle-ci. La pioche ne repasse pas une deuxième fois.</li>
        </ul>
        <h3>Commandes</h3>
        <ul>
          <li>Touchez ou cliquez sur la dernière carte d'une colonne pour l'envoyer sur la défausse, ou faites-la glisser. Touchez la pioche pour retourner une carte.</li>
          <li><strong>Annuler</strong> est illimité, et <strong>Indice</strong> vous montre une carte jouable, ou la pioche quand rien ne va.</li>
          <li>Le compteur <strong>Restantes</strong> indique les cartes encore sur la table : c'est votre score, et plus il est bas, mieux c'est.</li>
        </ul>

        <h2>Conseils rapides</h2>
        <ol>
          <li>
            <strong>Lisez toute la table avant de commencer.</strong> Toutes les cartes sont visibles, vous pouvez donc
            prévoir une suite avant de déplacer la moindre carte. Le Golf récompense l'anticipation plus que toute autre
            réussite simple.
          </li>
          <li>
            <strong>Cherchez la suite la plus longue.</strong> Si la défausse montre un 7 et que vous voyez 8, 9 et 10 au
            pied de trois colonnes, montez. Chaque carte de la suite vous évite d'en tirer une de la pioche.
          </li>
          <li>
            <strong>Creusez vers les cartes dont vous avez besoin.</strong> Si deux cartes conviennent, jouez celle de la
            colonne qui cache les cartes que vous cherchez. La carte du haut d'une colonne ne se libère qu'une fois les
            quatre du dessous parties.
          </li>
          <li>
            <strong>Débarrassez-vous tôt des Rois et des As.</strong> Au Golf classique, ce sont des impasses : après un
            Roi ne vient qu'une Dame, après un As qu'un 2. Jouez-les tant que leurs voisines sont encore sur la table.
          </li>
          <li>
            <strong>Ne gaspillez pas la pioche.</strong> Avec 16 cartes et un seul passage, ne tirez que lorsque rien ne
            peut être joué sur la table.
          </li>
        </ol>

        <h2>Golf classique ou Putt Putt ?</h2>
        <p>
          Changez de règle avec les onglets au-dessus de la table. Sur cette page, vous jouez le Golf classique, la version
          stricte. Au <Link href={p("/putt-putt-solitaire")}>Solitaire Putt Putt</Link>, le Roi et l'As s'enchaînent : une
          suite peut aller Dame, Roi, As, 2, et bien plus de donnes deviennent gagnables. Certains sites appellent ces deux
          versions Golf difficile et Golf facile.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Golf classique</th><th>Putt Putt</th></tr>
          </thead>
          <tbody>
            <tr><td>Sur un Roi</td><td>Dame seulement</td><td>Dame ou As</td></tr>
            <tr><td>Sur un As</td><td>2 seulement</td><td>2 ou Roi</td></tr>
            <tr><td>Difficulté</td><td>Plus difficile, la règle classique</td><td>Plus facile</td></tr>
          </tbody>
        </table>
        <p>
          Il existe une version encore plus stricte, le Golf du Roi mort (Dead King Golf), où rien ne peut aller sur un
          Roi, pas même une Dame. Ici, une Dame peut toujours suivre un Roi.
        </p>

        <h2>Un score comme au golf</h2>
        <p>
          Le Solitaire Golf doit son nom à son score. Quand la pioche est vide et que vous êtes bloqué, chaque carte encore
          dans les colonnes est un coup contre vous. Si vous videz la table, vous passez sous le par : selon les règles
          traditionnelles, chaque carte restée dans la pioche retire un coup. Beaucoup jouent neuf donnes comme neuf trous
          et additionnent le tout, pour qu'une mauvaise donne ne gâche pas le parcours. Notre{" "}
          <Link href={p("/guides/how-to-play-golf-solitaire")}>guide pour jouer au Solitaire Golf</Link> détaille le score
          avec des exemples.
        </p>

        <h2>Le Golf et sa famille</h2>
        <p>
          Le Golf est une réussite traditionnelle, jouée avec de vraies cartes bien avant les ordinateurs. D'autres jeux
          utilisent la même règle « un de plus ou un de moins » : le <Link href={p("/tripeaks-solitaire")}>Solitaire
          TriPeaks</Link> l'applique à trois pics de cartes presque toutes face cachée, et le Trou noir (Black Hole) envoie
          toutes les cartes sur une seule pile centrale. Si vous aimez la table ouverte et l'anticipation du Golf, essayez
          le <Link href={p("/pyramid-solitaire")}>Solitaire Pyramide</Link> ou <Link href={p("/freecell")}>FreeCell</Link>,
          où toutes les cartes sont aussi visibles dès le départ.
        </p>
      </>
    ),
  },

  "/putt-putt-solitaire": {
    title: "Solitaire Putt Putt – Golf facile gratuit",
    description:
      "Jouez gratuitement au Solitaire Putt Putt : le Solitaire Golf où le Roi et l'As s'enchaînent, pour des suites qui font le tour. Le Golf facile, avec indices.",
    name: "Solitaire Putt Putt",
    faq: [
      {
        q: "Qu'est-ce que le Solitaire Putt Putt ?",
        a: "C'est le Solitaire Golf avec une règle différente : le Roi et l'As se suivent. Vous pouvez poser un Roi sur un As et un As sur un Roi, donc les suites ne s'arrêtent jamais aux extrémités du jeu.",
      },
      {
        q: "Le Putt Putt est-il plus facile que le Solitaire Golf ?",
        a: "Oui. Au Golf classique, les Rois et les As sont des impasses qui coupent les suites. Au Putt Putt, ce sont des cartes ordinaires : vous faites des suites plus longues, utilisez moins la pioche et videz la table bien plus souvent.",
      },
      {
        q: "Le Putt Putt, c'est la même chose que le Golf facile ?",
        a: "En général, oui. Beaucoup de sites appellent Golf facile la règle où le Roi et l'As s'enchaînent, et Golf difficile la règle stricte. La table, la pioche et le score sont les mêmes dans les deux.",
      },
      {
        q: "Les couleurs comptent-elles au Solitaire Putt Putt ?",
        a: "Non. Seule la valeur compte : sur un 5, vous pouvez jouer n'importe quel 4 ou 6, et sur un Roi n'importe quelle Dame ou n'importe quel As.",
      },
      {
        q: "Comment compte-t-on les points au Putt Putt ?",
        a: "Comme au golf : les cartes qui restent sur la table sont vos coups, donc moins il y en a, mieux c'est. Si vous videz la table, les cartes encore dans la pioche retirent des coups et vous passez sous le par.",
      },
      {
        q: "Le Solitaire Putt Putt est-il gratuit ?",
        a: "Oui. Il est gratuit dans n'importe quel navigateur, sur téléphone, tablette ou ordinateur, sans téléchargement ni compte.",
      },
    ],
    body: (
      <>
        <h1>Solitaire Putt Putt : le Golf facile, gratuit en ligne</h1>
        <p className="lead">
          Le Solitaire Putt Putt est la façon la plus détendue de jouer au Solitaire Golf. La table, la pioche et le score
          ne changent pas, mais le Roi et l'As s'enchaînent : une suite peut passer de la Dame au Roi, à l'As puis au 2
          sans s'arrêter.
        </p>

        <h2>Comment fonctionne le Putt Putt</h2>
        <p>
          Sept colonnes de cinq cartes sont distribuées face visible, avec une carte sur la défausse et 16 dans la pioche.
          La dernière carte de n'importe quelle colonne peut aller sur la défausse si sa valeur touche celle de la carte du
          dessus ; les couleurs sont ignorées. Quand rien ne va, vous retournez une carte de la pioche, qui ne passe qu'une
          fois. La seule différence avec le <Link href={p("/golf-solitaire")}>Solitaire Golf</Link>, c'est que les deux
          bouts se rejoignent :
        </p>
        <ul>
          <li>Sur un Roi, vous pouvez poser une Dame <strong>ou un As</strong>.</li>
          <li>Sur un As, vous pouvez poser un 2 <strong>ou un Roi</strong>.</li>
          <li>Les suites comme Valet, Dame, Roi, As, 2, 3 ou 3, 2, As, Roi, Dame sont donc permises.</li>
        </ul>
        <p>
          Touchez la dernière carte d'une colonne pour la jouer, ou faites-la glisser sur la défausse, et touchez la pioche
          pour tirer. <strong>Annuler</strong> est illimité, <strong>Indice</strong> montre une carte jouable (ou la pioche
          quand rien ne va) et le compteur <strong>Restantes</strong> donne votre score.
        </p>

        <h2>Pourquoi relier le Roi et l'As change tout</h2>
        <p>
          Le jeu compte huit Rois et As. Au Golf classique, chacun est un mur : quand un Roi arrive sur la défausse, seule
          une Dame peut suivre, et après un As seul un 2. Un seul Roi malchanceux sorti de la pioche peut mettre fin à une
          longue suite. Au Putt Putt, ces murs disparaissent : c'est pour cela que beaucoup plus de donnes se vident, et que
          c'est la version préférée de ceux qui jouent pour se détendre.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Putt Putt</th><th>Golf classique</th></tr>
          </thead>
          <tbody>
            <tr><td>Roi et As</td><td>S'enchaînent</td><td>Ne s'enchaînent pas</td></tr>
            <tr><td>Exemple de suite</td><td>Dame, Roi, As, 2</td><td>Dame, Roi, puis une Dame seulement</td></tr>
            <tr><td>Idéal pour</td><td>Se détendre, gagner plus</td><td>Un vrai défi</td></tr>
          </tbody>
        </table>
        <p>Les onglets au-dessus de la table mènent d'une version à l'autre, et chacune garde ses propres statistiques.</p>

        <h2>Une suite de Putt Putt, pas à pas</h2>
        <p>
          Imaginons que la défausse montre un Valet et que les dernières cartes des sept colonnes soient Q♠, 5♥, K♦, 9♣,
          A♥, 2♣ et 7♦. Voyez jusqu'où va une seule suite :
        </p>
        <ol>
          <li>Q♠ (Dame) sur le Valet.</li>
          <li>K♦ (Roi) sur la Dame.</li>
          <li>A♥ sur le Roi. Ce coup n'est permis qu'au Putt Putt.</li>
          <li>2♣ sur l'As.</li>
        </ol>
        <p>
          Cela fait quatre cartes à partir d'une seule carte de défausse, et chaque coup découvre une nouvelle carte dans sa
          colonne, qui peut prolonger la suite. Au Golf classique, la même table s'arrête au Roi, à moins qu'une autre Dame
          n'apparaisse, et le coup suivant passe par la pioche.
        </p>

        <h2>Putt Putt ou Golf classique : lequel choisir ?</h2>
        <p>
          Choisissez le Putt Putt pour une partie tranquille et pour vider la table plus souvent. C'est aussi la meilleure
          façon d'apprendre le Golf, car les longues suites montrent à quel point l'anticipation compte. Choisissez le Golf
          classique quand vous voulez que chaque décision pèse : avec le Roi et l'As qui coupent les suites, l'ordre de vos
          coups décide de bien plus de parties. Comme toutes les cartes sont visibles dans les deux, ce que vous apprenez
          sert partout, et notre <Link href={p("/guides/how-to-play-golf-solitaire")}>guide du Solitaire Golf</Link>{" "}
          explique la stratégie de chacun.
        </p>

        <h2>Conseils pour le Putt Putt</h2>
        <ol>
          <li>
            <strong>Pensez en boucle.</strong> Avec les deux bouts reliés, les valeurs forment un cercle. Un Roi sur la
            défausse devient une bonne carte : cherchez les Dames et les As au pied des colonnes.
          </li>
          <li>
            <strong>Prévoyez toute la suite.</strong> Toutes les cartes sont visibles, alors suivez la chaîne avant de
            commencer. Choisissez la direction, vers le haut ou vers le bas, qui utilise le plus de cartes.
          </li>
          <li>
            <strong>Libérez les hautes colonnes.</strong> Entre deux choix équivalents, préférez celui qui découvre des cartes utiles pour la suite.
          </li>
          <li>
            <strong>Gardez la pioche pour les moments de blocage.</strong> 16 cartes partent vite. Ne tirez que lorsque
            aucune carte de la table ne peut être jouée.
          </li>
          <li>
            <strong>Utilisez Annuler pour trouver une meilleure voie.</strong> Si une partie se termine avec quelques cartes
            sur la table, revenez au dernier choix et essayez l'autre direction.
          </li>
        </ol>

        <h2>D'où vient le nom</h2>
        <p>
          Le Solitaire Golf doit son nom à son score : les cartes restées sur la table sont des coups, et le score le plus
          bas gagne. Putt Putt est un autre nom anglais du minigolf, le parcours le plus facile. Si vous aimez jouer une
          carte au-dessus ou en dessous, essayez le <Link href={p("/tripeaks-solitaire")}>Solitaire TriPeaks</Link>, qui
          applique la même règle, avec le Roi et l'As reliés, sur trois pics de cartes.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-golf-solitaire": {
    published: "2026-12-04",
    title: "Règles du Solitaire Golf : comment jouer",
    description:
      "Apprenez à jouer au Solitaire Golf : les sept colonnes, poser une carte au-dessus ou en dessous, la pioche, la règle Putt Putt, le score et la stratégie.",
    h1: "Comment jouer au Solitaire Golf : règles et stratégie",
    faq: [
      {
        q: "Quelles cartes peut-on jouer au Solitaire Golf ?",
        a: "Seulement la dernière carte de chaque colonne, et seulement si sa valeur est exactement d'un cran au-dessus ou en dessous de la carte du dessus de la défausse. La couleur n'a aucune importance.",
      },
      {
        q: "Que se passe-t-il avec le Roi au Solitaire Golf ?",
        a: "Au Golf classique, seule une Dame peut suivre un Roi, donc les Rois terminent souvent une suite. Au Putt Putt, un As peut aussi suivre. Dans la variante stricte du Roi mort, rien ne peut être joué sur un Roi.",
      },
      {
        q: "Combien de cartes compte la pioche ?",
        a: "Seize, après les 35 cartes du tableau et la première carte de la défausse. On les retourne une par une, et il n'y a pas de deuxième passage.",
      },
      {
        q: "Comment compte-t-on les points au Solitaire Golf ?",
        a: "Chaque carte qui reste dans les colonnes vaut un coup. Si vous videz le tableau, chaque carte encore dans la pioche est un coup sous le par. Le total le plus bas sur neuf ou dix-huit donnes l'emporte.",
      },
      {
        q: "Quelle est la différence entre le Golf et le Solitaire Putt Putt ?",
        a: "Uniquement la règle du Roi et de l'As. Au Putt Putt, ils s'enchaînent, donc les suites peuvent faire le tour ; au Golf classique, non. Le Putt Putt est le plus facile des deux.",
      },
      {
        q: "Le Solitaire Golf, c'est la même chose que le TriPeaks ?",
        a: "Non, même si dans les deux une pile se construit en montant ou en descendant d'un cran. Au Golf, toutes les cartes commencent face visible en sept colonnes de cinq ; au TriPeaks, 18 des 28 cartes de la table commencent face cachée dans trois pics.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Le Solitaire Golf est une réussite à un joueur : vous videz sept colonnes ouvertes en construisant une seule pile,
          une carte au-dessus ou en dessous. Il s'apprend vite, toutes les cartes sont visibles et, comme au vrai golf, le
          but est d'avoir le score le plus bas.
        </p>

        <h2>Le but du jeu</h2>
        <p>
          Faire passer les 35 cartes du tableau sur la défausse. Si vous n'y arrivez pas, finir avec le moins de cartes
          possible : chacune est un coup sur votre carte de score.
        </p>

        <h2>Comment installer le Solitaire Golf</h2>
        <ol>
          <li>Mélangez un jeu classique de 52 cartes.</li>
          <li>Distribuez sept colonnes de cinq cartes, toutes face visible et décalées pour qu'on voie chaque carte. Cela fait 35 cartes.</li>
          <li>Retournez la carte suivante à côté du paquet. Elle commence la <strong>défausse</strong> (certains livres parlent de fondation).</li>
          <li>Les 16 cartes restantes, face cachée, forment la <strong>pioche</strong>.</li>
        </ol>
        <GuideFigure name="golf-layout" locale="fr" />

        <h2>Les règles</h2>
        <h3>Quelle carte vous pouvez jouer</h3>
        <p>
          À tout moment, sept cartes sont disponibles : la carte découverte au pied de chaque colonne. L'une d'elles peut
          aller sur la défausse quand sa valeur est exactement d'un cran au-dessus ou en dessous de la carte de la défausse.
          Sur un 6, n'importe quel 5 ou 7 convient, quelle que soit sa couleur. Jouer une carte libère celle du dessus dans
          la même colonne.
        </p>
        <h3>Construire une suite</h3>
        <p>
          La carte jouée devient la nouvelle carte de la défausse : vous pouvez donc continuer et changer de direction quand
          vous voulez. Avec un 4 sur la défausse, la suite 5, 6, 5, 4, 3 est parfaitement valable.
        </p>
        <h3>Tirer dans la pioche</h3>
        <p>
          Quand aucune des sept cartes disponibles ne convient, retournez la première carte de la pioche sur la défausse et
          continuez à partir de là. Il n'y a qu'un seul passage dans la pioche.
        </p>
        <h3>Le Roi et l'As</h3>
        <table className="compare">
          <thead>
            <tr><th></th><th>Golf classique</th><th>Putt Putt</th><th>Golf du Roi mort</th></tr>
          </thead>
          <tbody>
            <tr><td>Sur un Roi</td><td>Dame</td><td>Dame ou As</td><td>Rien</td></tr>
            <tr><td>Sur un As</td><td>2</td><td>2 ou Roi</td><td>2</td></tr>
            <tr><td>Difficulté</td><td>Difficile</td><td>Plus facile</td><td>La plus difficile</td></tr>
          </tbody>
        </table>
        <p>
          Sur Zolitaire, vous pouvez jouer au <Link href={p("/golf-solitaire")}>Golf classique</Link> ou au{" "}
          <Link href={p("/putt-putt-solitaire")}>Solitaire Putt Putt</Link>, et passer de l'un à l'autre avec les onglets
          au-dessus de la table.
        </p>
        <h3>Fin de la partie</h3>
        <p>
          La partie se termine quand le tableau est vide, et vous avez gagné, ou quand la pioche est épuisée et qu'aucune
          carte disponible ne va sur la défausse. Il ne reste plus qu'à compter.
        </p>

        <h2>Le score au Solitaire Golf</h2>
        <p>
          Le Golf se compte comme le sport. Une donne est un trou, et un parcours compte en général neuf trous, même si
          certains jouent les dix-huit.
        </p>
        <ul>
          <li><strong>Cartes restées dans le tableau :</strong> un coup chacune. Finir avec 4 cartes donne 4.</li>
          <li><strong>Tableau vidé :</strong> chaque carte encore dans la pioche est un coup sous le par. Vider le tableau avec 3 cartes de pioche en réserve donne −3.</li>
          <li><strong>Le parcours :</strong> additionnez les trous. Le total le plus bas gagne, et un bon parcours de neuf trous peut finir près de zéro, voire en dessous.</li>
        </ul>
        <p>
          Compter ainsi fait qu'une donne difficile n'est pas une défaite, juste un bogey, et c'est en partie ce qui rend le
          Golf si reposant.
        </p>

        <h2>Stratégie pour le Solitaire Golf</h2>
        <h3>Repérez les suites avant le premier coup</h3>
        <p>
          Avec toutes les cartes visibles, le Golf ressemble plus à un casse-tête que la plupart des réussites. Avant de
          jouer, suivez les chaînes possibles depuis la carte de la défausse à travers les sept cartes disponibles et celles
          juste au-dessus. Le meilleur premier coup est le début de la plus longue chaîne que vous trouvez.
        </p>
        <h3>Choisissez la colonne, pas seulement la carte</h3>
        <p>
          Souvent, deux colonnes proposent une carte de même valeur. Prenez celle de la colonne la plus fournie, ou de celle
          qui cache une valeur qui vous manque. Les colonnes courtes peuvent attendre : leurs cartes se libèrent vite de
          toute façon.
        </p>
        <h3>Traitez le Roi et l'As comme des murs</h3>
        <p>
          Au Golf classique, un Roi sur la défausse ne laisse passer qu'une Dame. Essayez de jouer les Rois quand une Dame
          est prête à suivre, ou en fin de suite, quand vous alliez tirer de toute façon. Même chose pour les As et les 2.
        </p>
        <h3>Comptez les valeurs</h3>
        <p>
          Chaque valeur n'existe qu'en quatre exemplaires. Si trois 9 sont déjà partis, les derniers 8 et 10 de la table ont
          moins de chemins pour s'enchaîner. Repérez les valeurs qui se raréfient et jouez-les tant qu'elles se relient
          encore.
        </p>
        <h3>Ne tirez qu'en dernier recours</h3>
        <p>
          La pioche de 16 cartes est votre réserve. Chaque carte économisée est un coup de moins si vous videz le tableau,
          alors ne tirez que lorsqu'aucune des sept cartes disponibles ne peut être jouée.
        </p>
        <h3>Rejouez avec Annuler</h3>
        <p>
          Quand une donne se termine avec des cartes sur la table, annulez jusqu'à un choix antérieur et essayez l'autre
          voie. Dans un jeu ouvert comme le Golf, c'est le moyen le plus rapide d'apprendre jusqu'où regarder devant soi.
        </p>

        <h2>Le Golf, le jeu de cartes et ses cousins</h2>
        <p>
          Le Solitaire Golf n'est pas le jeu de cartes Golf à plusieurs, où chacun a une grille de quatre ou six cartes et
          les échange contre des cartes basses. La réussite est un classique à un joueur, et partage sa règle « un de plus
          ou un de moins » avec le <Link href={p("/tripeaks-solitaire")}>Solitaire TriPeaks</Link>, qui cache presque toutes
          ses cartes face cachée dans trois pics, et avec le Trou noir, où les cartes d'éventails de trois vont sur une
          seule pile centrale.
        </p>

        <h2>D'autres jeux à essayer</h2>
        <p>
          Pour un autre jeu ouvert où l'anticipation paie, essayez <Link href={p("/freecell")}>FreeCell</Link>, ou
          démontez une pyramide de cartes par paires qui font 13 au{" "}
          <Link href={p("/pyramid-solitaire")}>Solitaire Pyramide</Link>.
        </p>
      </>
    ),
  },
};
