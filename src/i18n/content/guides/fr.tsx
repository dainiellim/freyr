import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * French how-to-play guides. Same facts and structure as the English guides, written in French
 * with vous and the card terms of i18n/ui.ts: pioche, défausse, fondations, colonnes, couleurs,
 * plis, atout, annonce, plis en trop, grand chelem, cellules libres, tuiles libres.
 */
const p = (path: string) => localePath("fr", path);

export const frGuides: Content = {
  "/guides": {
    title: "Comment jouer : guides des jeux de cartes",
    description:
      "Guides pas à pas du Solitaire, du Spider, du FreeCell, de la Pyramide, du Spades, de la Dame de pique et du Mahjong : mise en place, règles et stratégie.",
    h1: "Comment jouer : les guides",
    lede: "Règles, mise en place, décompte et stratégie pour chaque jeu de Zolitaire, de votre première donne jusqu’à des victoires plus fréquentes.",
  },

  "/guides/how-to-play-solitaire": {
    title: "Comment jouer au Solitaire (Klondike) : règles",
    description:
      "Apprenez à jouer au Solitaire (Klondike) pas à pas : mise en place, toutes les règles, 1 carte ou 3 cartes, décompte et stratégies pour gagner plus souvent.",
    h1: "Comment jouer au Solitaire : règles, mise en place et stratégie",
    faq: [
      {
        q: "Quelles sont les règles de base du Solitaire ?",
        a: "Montez les quatre fondations par couleur, de l’As au Roi. Dans les sept colonnes, empilez les cartes dans l’ordre décroissant en alternant rouge et noir (un 6 rouge sur un 7 noir). Seuls les Rois vont dans les colonnes vides, et vous retournez des cartes de la pioche quand vous n’avez plus de coup.",
      },
      {
        q: "Combien de cartes distribue-t-on au Solitaire ?",
        a: "28 cartes vont dans les colonnes : une dans la première, deux dans la deuxième, jusqu’à sept dans la dernière, et seule la carte du bas de chaque colonne est face visible. Les 24 autres cartes forment la pioche.",
      },
      {
        q: "Peut-on reprendre une carte posée sur une fondation ?",
        a: "Oui. La carte du dessus d’une fondation peut redescendre dans les colonnes si elle s’y emboîte. C’est parfois le seul moyen de donner une place à une carte plus basse.",
      },
      {
        q: "Quel pourcentage de parties de Solitaire peut-on gagner ?",
        a: "Pour le Klondike 1 carte avec passages illimités, on estime qu’environ 80 % des donnes ou plus sont gagnables, mais les joueurs qui n’annulent jamais en gagnent généralement bien moins. Le mode 3 cartes est plus difficile, et l’on gagne moins de donnes.",
      },
      {
        q: "Le Solitaire est-il un jeu d’adresse ou de hasard ?",
        a: "Les deux. La donne décide si la partie peut être gagnée, mais dans une donne gagnable, les bons choix font une grande différence : quelle carte dégager en premier, quand vider une colonne et quel Roi y placer.",
      },
      {
        q: "Pourquoi le Solitaire s’appelle-t-il aussi la patience ?",
        a: "En Grande-Bretagne et dans une grande partie de l’Europe, les jeux de cartes qui se jouent seul s’appellent des patiences. Le Klondike est la plus connue d’entre elles, si bien que beaucoup de gens l’appellent simplement la patience.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Le Solitaire (aussi appelé Klondike ou patience) est le jeu de cartes en solo le plus joué au monde. Ce guide
          couvre tout : comment disposer les cartes, chaque règle, la différence entre le mode 1 carte et le mode 3
          cartes, et les stratégies qui transforment une donne perdante en victoire.
        </p>

        <h2>Le but du jeu</h2>
        <p>
          Placez les 52 cartes sur les quatre <strong>fondations</strong>. Chaque fondation accueille une couleur,
          montée dans l’ordre de l’As au Roi. Quand les quatre fondations sont complètes, vous avez gagné.
        </p>

        <h2>Mise en place du Solitaire</h2>
        <p>Il vous faut un jeu classique de 52 cartes, sans les jokers. Mélangez bien, puis :</p>
        <ol>
          <li>Distribuez sept cartes en ligne, de gauche à droite. Retournez la première face visible et laissez les six autres face cachée.</li>
          <li>À partir de la deuxième colonne, distribuez une nouvelle rangée de six cartes par-dessus la première : face visible sur la deuxième colonne, face cachée sur les autres.</li>
          <li>Continuez avec une carte de moins à chaque rangée, en retournant face visible la première carte de chaque rangée. Vous obtenez sept colonnes de une à sept cartes, 28 cartes en tout, chacune terminée par une carte face visible.</li>
          <li>Posez les 24 cartes restantes face cachée en haut à gauche. C’est la <strong>pioche</strong>.</li>
          <li>Laissez de la place pour une <strong>défausse</strong> à côté de la pioche et pour quatre fondations en haut à droite.</li>
        </ol>
        <GuideFigure name="solitaire-layout" locale="fr" />

        <h2>Les éléments de la table</h2>
        <ul>
          <li><strong>Colonnes :</strong> les sept colonnes où se déroule l’essentiel du jeu.</li>
          <li><strong>Pioche :</strong> le paquet face cachée dans lequel vous piochez quand vous n’avez plus de coup.</li>
          <li><strong>Défausse :</strong> l’endroit où arrivent les cartes tirées de la pioche. Seule la carte du dessus peut être jouée.</li>
          <li><strong>Fondations :</strong> quatre piles, une par couleur, montées de l’As au Roi.</li>
        </ul>

        <h2>Les règles, étape par étape</h2>
        <h3>1. Descendez en alternant les couleurs</h3>
        <p>
          Dans les colonnes, une carte peut se poser sur une carte de valeur immédiatement supérieure et de couleur
          opposée : un 9 rouge sur un 10 noir, puis un 8 noir sur ce 9 rouge. Ici, peu importe que ce soit du cœur ou
          du carreau, du pique ou du trèfle : seul compte le rouge ou le noir.
        </p>
        <h3>2. Déplacez les suites d’un bloc</h3>
        <p>
          Une suite de cartes face visible dans le bon ordre peut se déplacer d’un seul coup, à condition que sa
          première carte s’emboîte à l’endroit où vous la posez. Vous pouvez aussi ne déplacer que le bas d’une suite.
        </p>
        <h3>3. Retournez les cartes cachées</h3>
        <p>
          Quand vous retirez la dernière carte face visible d’une colonne, retournez la carte face cachée qui se trouve
          en dessous. Dégager ces cartes cachées, c’est le cœur du jeu.
        </p>
        <h3>4. Seuls les Rois occupent les colonnes vides</h3>
        <p>Une colonne vide peut accueillir un Roi, ou une suite qui commence par un Roi, et rien d’autre.</p>
        <h3>5. Piochez</h3>
        <p>
          Quand vous êtes bloqué, retournez des cartes de la pioche sur la défausse. La carte du dessus de la défausse
          peut être jouée sur les colonnes ou sur une fondation. Quand la pioche est épuisée, retournez la défausse pour
          former une nouvelle pioche.
        </p>
        <h3>6. Montez les fondations par couleur</h3>
        <p>
          Chaque As commence une fondation. Viennent ensuite le 2 de la même couleur, puis le 3, et ainsi de suite
          jusqu’au Roi. Une carte d’une fondation peut aussi redescendre dans les colonnes si vous en avez besoin.
        </p>

        <h2>1 carte ou 3 cartes</h2>
        <p>
          La règle qui change le plus d’une version à l’autre, c’est le nombre de cartes retournées depuis la pioche. En{" "}
          <Link href={p("/")}>Solitaire 1 carte</Link> (Turn 1), vous retournez une carte à la fois et chaque carte de la
          pioche peut être jouée. En <Link href={p("/solitaire-turn-3")}>Solitaire 3 cartes</Link> (Turn 3), vous en
          retournez trois à la fois et seule celle du dessus est jouable : les deux cartes du dessous restent hors de
          portée tant que vous ne l’avez pas jouée. Le 3 cartes est le défi classique ; le 1 carte, la partie détendue.
        </p>
        <GuideFigure name="solitaire-turn-3-waste" locale="fr" />

        <h2>Le décompte des points</h2>
        <p>
          Le Klondike n’a pas de système de points officiel unique. La plupart des versions informatiques comptent les
          coups et le temps, et la version classique de Windows donnait des points pour chaque carte posée sur une
          fondation. Sur Zolitaire, on reste simple : une victoire est une victoire, et vos coups, votre temps et votre
          taux de victoire s’affichent pour que vous puissiez battre votre propre record.
        </p>

        <h2>Stratégies pour gagner plus souvent</h2>
        <h3>Dégagez d’abord les cartes cachées</h3>
        <p>
          Chaque carte face cachée est une information qui vous manque. Quand deux coups se valent, choisissez celui qui
          retourne une carte. Les colonnes les plus longues, à droite, cachent le plus de cartes : attaquez-les tôt.
        </p>
        <h3>Ne videz pas une colonne sans Roi pour l’occuper</h3>
        <p>
          Une colonne vide n’accepte qu’un Roi. Si vous en libérez une sans Roi disponible, vous avez dépensé des coups
          pour une place dont vous ne pouvez pas encore vous servir.
        </p>
        <h3>Choisissez le bon Roi</h3>
        <p>
          Si plusieurs Rois peuvent aller dans une colonne vide, regardez ce qui attend. Une Dame rouge a besoin d’un Roi
          noir ; une Dame noire, d’un Roi rouge.
        </p>
        <h3>Ne vous précipitez pas vers les fondations</h3>
        <p>
          Les As et les 2 doivent y monter tout de suite. Les cartes plus hautes peuvent être plus utiles dans les
          colonnes, où elles offrent une place aux cartes plus basses de l’autre couleur. Montez-les quand plus rien
          n’en a besoin.
        </p>
        <h3>Gardez les deux couleurs à portée</h3>
        <p>
          Construire une longue colonne en alternant rouge et noir, c’est très bien, mais évitez d’enfouir toutes les
          cartes d’une même couleur. Si tous les 7 noirs sont bloqués, aucun 6 rouge ne peut bouger.
        </p>
        <h3>Sachez ce que contient la pioche</h3>
        <p>
          En 1 carte, parcourez la pioche une fois avant de défaire une colonne : vous saurez quelles cartes arrivent. En
          3 cartes, jouez depuis la défausse avec prudence, car chaque carte jouée change celles qui apparaîtront au
          passage suivant.
        </p>
        <h3>Servez-vous d’Annuler pour explorer</h3>
        <p>
          Quand un choix peut tourner dans un sens comme dans l’autre, essayez-en un et annulez s’il ne mène nulle part.
          L’annulation est illimitée ici, et bien s’en servir fait partie du bon jeu.
        </p>

        <h2>Une brève histoire du Solitaire</h2>
        <p>
          On joue aux patiences en Europe depuis au moins la fin du XVIII<sup>e</sup> siècle. On dit généralement que le
          Klondike doit son nom à la ruée vers l’or du Klondike, au Canada, à la fin des années 1890, et au
          XX<sup>e</sup> siècle, c’était la patience la plus connue de toutes. Il a touché un immense public en 1990,
          quand Microsoft a intégré le Solitaire à Windows 3.0, en partie pour apprendre aux gens à se servir d’une souris
          en faisant glisser et déposer des cartes.
        </p>

        <h2>D’autres solitaires à essayer</h2>
        <ul>
          <li><Link href={p("/spider-solitaire")}>Spider Solitaire</Link> : deux jeux, dix colonnes, et des suites complètes à former du Roi à l’As.</li>
          <li><Link href={p("/freecell")}>FreeCell</Link> : toutes les cartes face visible, avec quatre cellules libres pour manœuvrer.</li>
          <li><Link href={p("/pyramid-solitaire")}>Solitaire Pyramide</Link> : retirez les paires dont la somme fait 13.</li>
        </ul>
      </>
    ),
  },

  "/guides/how-to-play-spider-solitaire": {
    title: "Comment jouer au Spider Solitaire : règles",
    description:
      "Apprenez à jouer au Spider Solitaire : mise en place à deux jeux, toutes les règles, ce qui change entre 1, 2 et 4 couleurs, et stratégies pour vider la table.",
    h1: "Comment jouer au Spider Solitaire : règles et stratégie",
    faq: [
      {
        q: "Combien de cartes compte le Spider Solitaire ?",
        a: "104 : deux jeux complets. En Spider 1 couleur, les 104 cartes sont des piques ; en 2 couleurs, des piques et des cœurs ; en 4 couleurs, ce sont deux jeux classiques.",
      },
      {
        q: "Peut-on distribuer depuis la pioche avec une colonne vide ?",
        a: "Non. Chaque colonne doit contenir au moins une carte avant que vous puissiez distribuer la rangée suivante de dix. Comblez d’abord le vide avec n’importe quelle carte ou suite.",
      },
      {
        q: "Les suites terminées doivent-elles être d’une seule couleur ?",
        a: "Oui. Une suite n’est retirée que si elle va du Roi à l’As dans une seule couleur. Vous pouvez former des suites de couleurs mélangées, mais elles ne quittent jamais la table.",
      },
      {
        q: "Peut-on déplacer une suite de couleurs mélangées ?",
        a: "Non. Vous pouvez poser n’importe quelle carte sur une carte de valeur immédiatement supérieure, quelle que soit sa couleur, mais vous ne pouvez prendre qu’une suite entièrement d’une même couleur.",
      },
      {
        q: "Quelles sont les chances de gagner au Spider Solitaire ?",
        a: "La plupart des parties en 1 couleur se gagnent en jouant avec soin, le 2 couleurs est un vrai défi, et le 4 couleurs est difficile même pour les joueurs expérimentés. L’annulation illimitée, comme ici, augmente beaucoup vos chances.",
      },
      {
        q: "Pourquoi l’appelle-t-on Spider (araignée) ?",
        a: "Une araignée a huit pattes, et l’on gagne en formant huit suites complètes.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Le Spider Solitaire se joue avec deux jeux de cartes et dix colonnes. Au lieu de ranger les cartes sur des
          fondations, vous formez des suites complètes dans les colonnes, du Roi à l’As, et chaque suite terminée quitte
          la table. Voici tout ce qu’il faut savoir, de la donne jusqu’à la victoire en 4 couleurs.
        </p>

        <h2>Le but du jeu</h2>
        <p>
          Formez huit suites complètes, chacune allant du Roi à l’As dans une seule couleur. Une suite terminée est
          retirée immédiatement. Retirez-en huit et vous avez gagné.
        </p>

        <h2>Mise en place du Spider Solitaire</h2>
        <ol>
          <li>Mélangez deux jeux ensemble : 104 cartes.</li>
          <li>Distribuez dix colonnes. Les quatre premières reçoivent six cartes chacune et les six autres cinq chacune : 54 cartes en tout.</li>
          <li>Retournez face visible la carte du dessus de chaque colonne. Les autres restent face cachée.</li>
          <li>Les 50 cartes restantes forment la <strong>pioche</strong> : cinq donnes de dix cartes.</li>
        </ol>
        <GuideFigure name="spider-layout" locale="fr" />

        <h2>Les règles</h2>
        <h3>Poser des cartes</h3>
        <p>
          N’importe quelle carte peut se poser sur une carte de valeur immédiatement supérieure, quelle que soit sa
          couleur : un 7 de cœur sur un 8 de pique, c’est permis. Seul l’As ne peut rien recevoir.
        </p>
        <h3>Déplacer des suites</h3>
        <p>
          Vous pouvez prendre une carte seule, ou une suite de cartes <strong>toutes de la même couleur</strong> qui
          descend d’un rang à la fois. Une suite de couleurs mélangées doit être défaite carte par carte. Voilà pourquoi
          il est si important de construire dans la même couleur.
        </p>
        <h3>Colonnes vides</h3>
        <p>
          N’importe quelle carte ou suite peut aller dans une colonne vide, pas seulement un Roi. Les colonnes vides sont
          ce qu’il y a de plus précieux dans le jeu.
        </p>
        <h3>Retourner les cartes</h3>
        <p>Quand les cartes face visible quittent une colonne, la carte face cachée du dessous se retourne.</p>
        <h3>Distribuer depuis la pioche</h3>
        <p>
          Quand vous n’avez plus de coup, distribuez depuis la pioche : une nouvelle carte face visible sur chacune des
          dix colonnes. Vous ne pouvez distribuer que si chaque colonne contient au moins une carte.
        </p>
        <h3>Terminer une suite</h3>
        <p>
          Quand une colonne se termine par une suite complète du Roi à l’As d’une seule couleur, la suite est retirée de
          la table. Sur Zolitaire, elle s’envole toute seule vers la rangée des suites terminées.
        </p>

        <h2>1 couleur, 2 couleurs et 4 couleurs</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 couleur</th><th>2 couleurs</th><th>4 couleurs</th></tr>
          </thead>
          <tbody>
            <tr><td>Couleurs en jeu</td><td>Pique uniquement</td><td>Pique et cœur</td><td>Les quatre</td></tr>
            <tr><td>Cartes de chaque couleur</td><td>104</td><td>52</td><td>26</td></tr>
            <tr><td>Difficulté</td><td>Facile à moyenne</td><td>Exigeante</td><td>Difficile</td></tr>
            <tr><td>Idéal pour</td><td>Apprendre le jeu</td><td>La plupart des habitués</td><td>Les experts</td></tr>
          </tbody>
        </table>
        <p>
          Les règles sont les mêmes dans les trois versions. Ce qui change, c’est la fréquence à laquelle une carte qui
          s’emboîte par sa valeur est aussi de la bonne couleur. Avec une seule couleur, chaque emboîtement est dans la
          couleur ; avec quatre, la plupart ne le sont pas, si bien que les suites se bloquent et doivent être
          réorganisées. Jouez en <Link href={p("/spider-solitaire")}>1 couleur</Link>,{" "}
          <Link href={p("/spider-solitaire-2-suits")}>2 couleurs</Link> ou{" "}
          <Link href={p("/spider-solitaire-4-suits")}>4 couleurs</Link>.
        </p>

        <h2>Stratégies pour gagner au Spider Solitaire</h2>
        <h3>Construisez dans la couleur dès que possible</h3>
        <p>
          Si un 6 peut aller sur deux 7 différents, choisissez celui de la même couleur. Une suite d’une même couleur
          pourra se déplacer d’un bloc plus tard ; une suite mélangée reste coincée où elle est.
        </p>
        <h3>Retournez tôt les cartes cachées</h3>
        <p>
          Ce sont les 44 cartes face cachée qui rendent le jeu difficile. Privilégiez les coups qui révèlent une carte,
          et travaillez les colonnes qui cachent le plus de cartes.
        </p>
        <h3>Videz une colonne, puis servez-vous-en bien</h3>
        <p>
          Une colonne vide vous permet de défaire une suite mélangée, d’intervertir des cartes ou de garer un Roi. Ne la
          comblez pas avec la première carte venue : servez-vous-en comme espace de travail, puis placez-y une suite qui
          commence par un Roi.
        </p>
        <h3>Mettez les cartes hautes en place avant la donne suivante</h3>
        <p>
          Chaque donne fait tomber une carte sur chaque colonne, parfois sur une suite que vous étiez en train de
          construire. Avant de distribuer, jouez tous les coups possibles, pour que les nouvelles cartes tombent là où
          elles gênent le moins.
        </p>
        <h3>N’ayez pas peur de la pioche</h3>
        <p>
          Si vous n’avez plus de coup utile, distribuer vaut souvent mieux que déplacer des cartes dans un sens puis dans
          l’autre. Mais comblez d’abord chaque colonne vide, puisque vous devrez le faire de toute façon.
        </p>
        <h3>Annuler est votre allié</h3>
        <p>
          En 4 couleurs surtout, impossible de voir assez loin pour savoir si chaque coup est le bon. Essayez une piste ;
          si elle vous bloque, annulez et essayez-en une autre.
        </p>

        <h2>Une brève histoire</h2>
        <p>
          On joue au Spider depuis au moins les années 1940, et c’était le jeu préféré de ceux qui trouvaient le Klondike
          trop dépendant de la chance. Il est devenu extrêmement populaire quand Microsoft l’a ajouté à Windows à la fin
          des années 1990, et c’est aujourd’hui l’un des solitaires les plus joués en ligne.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-freecell": {
    title: "Comment jouer au FreeCell : règles et stratégie",
    description:
      "Apprenez à jouer au FreeCell : la mise en place, le rôle des cellules libres, le déplacement des suites et les stratégies pour gagner presque toutes les donnes.",
    h1: "Comment jouer au FreeCell : règles, mise en place et stratégie gagnante",
    faq: [
      {
        q: "Toutes les parties de FreeCell sont-elles gagnables ?",
        a: "Presque. Sur les 32 000 donnes d’origine de Microsoft, une seule, la n° 11982, n’a jamais été résolue. Avec quatre cellules libres, presque toutes les donnes aléatoires peuvent se gagner avec le bon plan.",
      },
      {
        q: "Combien de cartes peut-on déplacer à la fois au FreeCell ?",
        a: "En principe, une seule à la fois. Mais une suite peut transiter étape par étape par les cellules libres et les colonnes vides, donc les jeux vous laissent la déplacer d’un coup quand ce serait possible : jusqu’à (cellules libres + 1) × 2 pour chaque colonne vide.",
      },
      {
        q: "N’importe quelle carte peut-elle aller dans une colonne vide ?",
        a: "Oui. Au FreeCell, n’importe quelle carte, ou suite de cartes, peut occuper une colonne vide. Contrairement au Klondike, il n’est pas nécessaire que ce soit un Roi.",
      },
      {
        q: "Puis-je reprendre une carte posée sur une fondation ?",
        a: "Les règles varient : dans certaines versions, une carte posée sur une fondation y reste. Sur Zolitaire, vous pouvez faire glisser la carte du dessus d’une fondation vers une colonne si vous en avez besoin. Les cartes ne montent automatiquement sur les fondations que lorsque plus rien ne peut en avoir besoin.",
      },
      {
        q: "Quelle est la différence entre le FreeCell et le Solitaire ?",
        a: "Au FreeCell, les 52 cartes sont distribuées face visible, il n’y a pas de pioche et vous disposez de quatre cellules libres pour garer des cartes. Presque tout est entre vos mains : c’est un jeu de réflexion plus que de chance.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Le FreeCell, c’est le solitaire sans rien de caché. Toutes les cartes sont distribuées face visible, il n’y a
          pas de pioche, et quatre cellules libres vous donnent de la marge de manœuvre. Presque toutes les donnes se
          gagnent : le FreeCell est une affaire de réflexion plutôt que de chance.
        </p>

        <h2>Le but du jeu</h2>
        <p>
          Placez les 52 cartes sur les quatre <strong>fondations</strong>, une par couleur, montées de l’As au Roi.
        </p>

        <h2>Mise en place du FreeCell</h2>
        <ol>
          <li>Mélangez un jeu de 52 cartes.</li>
          <li>Distribuez toutes les cartes face visible en huit colonnes, de gauche à droite : les quatre premières colonnes reçoivent sept cartes, les quatre dernières six.</li>
          <li>Laissez quatre <strong>cellules libres</strong> vides en haut à gauche et de la place pour quatre fondations en haut à droite.</li>
        </ol>
        <GuideFigure name="freecell-layout" locale="fr" />

        <h2>Les règles</h2>
        <h3>Construire dans les colonnes</h3>
        <p>
          Une carte peut se poser sur une carte de valeur immédiatement supérieure et de couleur opposée : un 5 rouge sur
          un 6 noir. Seule la carte du bas d’une colonne peut être déplacée.
        </p>
        <h3>Les cellules libres</h3>
        <p>
          Chaque cellule libre contient une carte, n’importe laquelle. Garez-y une carte pour atteindre celle du dessous,
          puis rejouez-la sur une colonne ou une fondation dès que vous le pouvez.
        </p>
        <h3>Les colonnes vides</h3>
        <p>N’importe quelle carte ou suite peut aller dans une colonne vide.</p>
        <h3>Les fondations</h3>
        <p>Chaque fondation commence par un As et se monte dans la même couleur jusqu’au Roi.</p>
        <h3>Déplacer plusieurs cartes</h3>
        <p>
          Officiellement, on déplace une carte à la fois. Mais une suite de cartes dans l’ordre peut se déplacer en la
          faisant transiter par les cellules libres et les colonnes vides, c’est pourquoi les jeux de FreeCell vous
          laissent déplacer toute la suite d’un coup quand il y a la place. Avec <em>f</em> cellules libres vides et{" "}
          <em>c</em> colonnes vides, vous pouvez déplacer (<em>f</em> + 1) × 2<sup><em>c</em></sup> cartes : 5 cartes
          avec quatre cellules vides, 10 avec quatre cellules et une colonne vide.
        </p>

        <h2>Stratégies pour gagner au FreeCell</h2>
        <h3>Réfléchissez avant de jouer</h3>
        <p>
          Tout est face visible, alors regardez d’abord. Repérez les As et les 2, et voyez ce qui les recouvre. Vos
          premiers coups doivent commencer à les dégager.
        </p>
        <h3>Gardez les cellules libres vides</h3>
        <p>
          Chaque carte dans une cellule, c’est une cellule de moins pour manœuvrer, et cela divise par deux le nombre de
          cartes que vous pouvez déplacer d’un coup. Utilisez les cellules brièvement pour dégager quelque chose, puis
          videz-les à nouveau.
        </p>
        <h3>Videz une colonne</h3>
        <p>
          Une colonne vide vaut plus qu’une cellule libre : elle accueille une suite entière et double la longueur des
          suites que vous pouvez déplacer. Une colonne courte vaut souvent la peine d’être vidée tôt.
        </p>
        <h3>Ne remplissez pas la dernière cellule</h3>
        <p>
          Remplir les quatre cellules sans moyen de les vider est la façon la plus courante de perdre. Gardez toujours
          une porte de sortie.
        </p>
        <h3>Construisez de longues suites</h3>
        <p>
          Les longues suites en alternant rouge et noir pourront se déplacer ensemble plus tard, et elles gardent les
          cartes dans l’ordre pour les fondations.
        </p>
        <h3>Faites monter les petites cartes</h3>
        <p>
          Les petites cartes enfouies en haut d’une colonne bloquent tout. Zolitaire monte automatiquement les cartes sur
          les fondations dès que plus rien ne peut en avoir besoin, pour que vous puissiez vous concentrer sur le plus
          difficile.
        </p>

        <h2>Une brève histoire</h2>
        <p>
          Le FreeCell a été popularisé par Paul Alfille, qui l’a programmé en 1978, et est devenu célèbre quand Microsoft
          l’a intégré à Windows 95. Ses 32 000 donnes numérotées sont devenues un défi collectif, et les joueurs ont
          prouvé que toutes sauf une pouvaient être gagnées.
        </p>

        <h2>D’autres solitaires</h2>
        <p>
          Vous aimez voir toutes les cartes ? Essayez le <Link href={p("/pyramid-solitaire")}>Solitaire Pyramide</Link>.
          Pour un défi plus long, jouez au <Link href={p("/spider-solitaire-2-suits")}>Spider 2 couleurs</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-pyramid-solitaire": {
    title: "Règles du Solitaire Pyramide (Pyramid)",
    description:
      "Apprenez à jouer au Solitaire Pyramide : la pyramide de 28 cartes, les paires qui font 13, la pioche et la défausse, et les stratégies pour dégager la pyramide.",
    h1: "Comment jouer au Solitaire Pyramide : règles et stratégie",
    faq: [
      {
        q: "Combien valent les figures au Solitaire Pyramide ?",
        a: "Le Valet vaut 11, la Dame 12 et le Roi 13. L’As vaut 1. Le Roi fait 13 à lui seul, il se retire donc sans partenaire.",
      },
      {
        q: "Quelles paires font 13 ?",
        a: "As et Dame, 2 et Valet, 3 et 10, 4 et 9, 5 et 8, 6 et 7. Les Rois partent seuls.",
      },
      {
        q: "Quand une carte de la pyramide est-elle libre ?",
        a: "Quand aucune des deux cartes posées sur elle (celles de la rangée du dessous qui la chevauchent) n’est encore là. La rangée du bas est libre dès le départ.",
      },
      {
        q: "Combien de fois puis-je parcourir la pioche ?",
        a: "Cela dépend des règles que vous choisissez. Zolitaire propose 1 passage, 3 passages (la règle la plus courante) et des passages illimités.",
      },
      {
        q: "Le Solitaire Pyramide est-il difficile à gagner ?",
        a: "Oui, c’est l’un des solitaires les plus durs. Avec un seul passage, seule une petite part des donnes peut être résolue. Trois passages ou des passages illimités le rendent bien plus accommodant.",
      },
      {
        q: "Faut-il vider la pioche pour gagner ?",
        a: "Non. Vous gagnez en retirant les 28 cartes de la pyramide. Les cartes qui restent dans la pioche ou la défausse ne comptent pas.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Le Solitaire Pyramide (Pyramid Solitaire) est un jeu rapide de calcul simple : retirez les paires de cartes dont
          la somme fait 13 jusqu’à faire disparaître la pyramide. Les règles s’apprennent en une minute, mais gagner
          demande une vraie réflexion.
        </p>

        <h2>Le but du jeu</h2>
        <p>
          Retirez les 28 cartes de la pyramide en formant des paires dont la somme fait 13, et en retirant les Rois
          seuls.
        </p>

        <h2>La valeur des cartes</h2>
        <table className="compare">
          <thead>
            <tr><th>Carte</th><th>Valeur</th><th>S’associe avec</th></tr>
          </thead>
          <tbody>
            <tr><td>As</td><td>1</td><td>Dame</td></tr>
            <tr><td>2</td><td>2</td><td>Valet</td></tr>
            <tr><td>3</td><td>3</td><td>10</td></tr>
            <tr><td>4</td><td>4</td><td>9</td></tr>
            <tr><td>5</td><td>5</td><td>8</td></tr>
            <tr><td>6</td><td>6</td><td>7</td></tr>
            <tr><td>Roi</td><td>13</td><td>Retiré seul</td></tr>
          </tbody>
        </table>

        <h2>Mise en place du Solitaire Pyramide</h2>
        <ol>
          <li>Mélangez un jeu de 52 cartes.</li>
          <li>Distribuez une pyramide de sept rangées, face visible : une carte au sommet, puis deux, et ainsi de suite jusqu’à sept sur la rangée du bas. Chaque carte chevauche les deux cartes situées au-dessus d’elle. Cela fait 28 cartes.</li>
          <li>Posez les 24 autres cartes face cachée pour former la <strong>pioche</strong>, avec de la place à côté pour une <strong>défausse</strong>.</li>
        </ol>
        <GuideFigure name="pyramid-layout" locale="fr" />

        <h2>Les règles</h2>
        <h3>Les cartes libres</h3>
        <p>
          Une carte de la pyramide peut être jouée dès que les deux cartes qui la recouvrent ont disparu. Au départ,
          seule la rangée du bas, soit sept cartes, est libre.
        </p>
        <h3>Retirer des paires</h3>
        <p>
          Choisissez deux cartes libres dont la somme fait 13 et elles sont retirées. Une paire peut être formée de deux
          cartes de la pyramide, ou d’une carte de la pyramide et de la carte du dessus de la défausse. Les Rois se
          retirent seuls.
        </p>
        <h3>La pioche et la défausse</h3>
        <p>
          Cliquez sur la pioche pour retourner une carte sur la défausse. La carte du dessus de la défausse peut former
          une paire avec n’importe quelle carte libre de la pyramide. Quand la pioche est épuisée, vous pouvez retourner
          la défausse pour la parcourir à nouveau, autant de fois que vos passages le permettent : 1, 3 ou illimité.
        </p>
        <h3>Gagner et perdre</h3>
        <p>
          Vous gagnez quand la pyramide est vide. Vous perdez quand il ne reste plus aucune paire à former ni aucun
          passage dans la pioche.
        </p>

        <h2>Stratégies pour gagner au Solitaire Pyramide</h2>
        <h3>Regardez avant d’associer</h3>
        <p>
          Souvent, une carte pourrait s’associer avec plusieurs partenaires. Choisissez la paire qui libère une nouvelle
          carte de la pyramide, plutôt qu’une paire qui ne fait qu’écouler la défausse.
        </p>
        <h3>Raisonnez du sommet vers le bas</h3>
        <p>
          Le sommet de la pyramide est la partie la plus difficile à atteindre. Repérez les cartes nécessaires pour
          libérer les rangées du haut, et gardez-leur leurs partenaires.
        </p>
        <h3>Dégagez les deux côtés à parts égales</h3>
        <p>
          Chaque carte est retenue par deux cartes en dessous. Si vous ne travaillez qu’un seul côté, les cartes du
          milieu restent bloquées. Répartissez vos paires sur toute la pyramide.
        </p>
        <h3>Suivez la pioche</h3>
        <p>
          La pioche revient dans le même ordre à chaque passage. Au premier passage, repérez où se trouvent les cartes
          utiles : au passage suivant, vous pourrez leur réserver les bonnes cartes de la pyramide.
        </p>
        <h3>Préférez les paires de la pyramide à celles de la défausse</h3>
        <p>
          Une paire de deux cartes de la pyramide en dégage deux fois plus. Quand vous avez le choix, préférez-la, et
          gardez la carte de la défausse pour plus tard.
        </p>

        <h2>D’autres jeux à essayer</h2>
        <p>
          Si vous aimez compter, vous apprécierez sans doute le <Link href={p("/mahjong")}>Mahjong Solitaire</Link>, un
          autre jeu de paires. Pour un classique, essayez le <Link href={p("/")}>Solitaire</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-spades": {
    title: "Comment jouer au Spades : règles et annonces",
    description:
      "Apprenez à jouer au Spades : la donne, les annonces avec votre partenaire, l’annonce 0 (Nil), les plis, le décompte et les plis en trop, plus des conseils.",
    h1: "Comment jouer au Spades : règles, annonces, décompte et stratégie",
    faq: [
      {
        q: "Que signifie annoncer 0 (Nil) au Spades ?",
        a: "Une annonce de 0, appelée Nil, est le pari de ne faire aucun pli de toute la manche. Si vous n’en faites aucun, votre équipe marque +100 ; si vous en faites ne serait-ce qu’un, elle perd 100. L’annonce de votre partenaire est comptée à part.",
      },
      {
        q: "Que sont les plis en trop au Spades ?",
        a: "Les plis en trop (en anglais bags, overtricks ou sandbags) sont les plis que votre équipe fait au-delà de son annonce. Chacun vaut 1 point, mais chaque fois que votre équipe en accumule 10, elle perd 100 points.",
      },
      {
        q: "Peut-on entamer à pique à tout moment ?",
        a: "Non. On ne peut pas entamer à pique tant que les piques ne sont pas ouverts, c’est-à-dire tant que personne n’a joué un pique sur une autre couleur faute de pouvoir la fournir. Exception : quand vous n’avez plus que des piques en main.",
      },
      {
        q: "Que se passe-t-il si votre équipe ne réalise pas son annonce ?",
        a: "Votre équipe chute : vous perdez 10 points par pli annoncé, et les plis que vous avez faits ne rapportent rien.",
      },
      {
        q: "En combien de points se joue une partie de Spades ?",
        a: "500 points est l’objectif le plus courant, et 250 donne une partie plus courte. Zolitaire vous laisse choisir l’un ou l’autre.",
      },
      {
        q: "Qui est mon partenaire au Spades ?",
        a: "Le joueur assis en face de vous. Sur Zolitaire, vous jouez avec un partenaire de l’ordinateur contre deux adversaires de l’ordinateur, et vous pouvez choisir qui s’assoit où avec le bouton Personnages.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Le Spades est un jeu de plis pour quatre joueurs répartis en deux équipes. Avant chaque manche, votre partenaire
          et vous annoncez combien de plis vous allez faire, puis vous essayez d’en faire exactement autant. Le pique
          (spade en anglais) est toujours atout, d’où le nom du jeu.
        </p>

        <h2>Le but du jeu</h2>
        <p>
          Être la première équipe à atteindre le score visé (500 ou 250 points). Vous marquez en réalisant l’annonce de
          votre équipe, et vous perdez des points si vous la manquez ou si vous faites trop de plis en trop.
        </p>

        <h2>Joueurs et mise en place</h2>
        <ul>
          <li>Quatre joueurs : vous et le joueur assis en face de vous formez une équipe contre les deux autres.</li>
          <li>Un jeu classique de 52 cartes. L’As est la carte la plus forte : A, R, D, V, 10 et ainsi de suite jusqu’au 2.</li>
          <li>Le donneur distribue toutes les cartes une par une, vers la gauche, si bien que chacun en a 13. La donne passe d’une place vers la gauche à chaque manche.</li>
        </ul>

        <h2>Les annonces</h2>
        <p>
          Après avoir regardé ses cartes, chaque joueur annonce à son tour le nombre de plis qu’il pense faire, de 0 à 13,
          en commençant par le joueur à gauche du donneur. Votre annonce et celle de votre partenaire s’additionnent pour
          former le contrat de votre équipe.
        </p>
        <h3>Annoncer 0 (Nil)</h3>
        <p>
          Une annonce de 0, appelée <strong>Nil</strong>, est particulière : c’est le pari de ne faire aucun pli. Elle
          rapporte 100 points si vous réussissez et en coûte 100 si vous échouez. L’annonce de votre partenaire est
          comptée séparément, et les plis que vous faites ne comptent pas pour elle.
        </p>
        <h3>Comment compter vos plis</h3>
        <p>
          Comptez les As et les Rois des couleurs secondaires comme des plis probables, les gros piques comme des plis,
          et chaque pique supplémentaire d’une longue série comme un pli possible en plus. Une couleur secondaire courte
          (deux cartes ou aucune) peut rapporter des plis en coupant avec un pique une fois que vous n’en avez plus.
        </p>

        <h2>Jouer les plis</h2>
        <ol>
          <li>Le joueur à gauche du donneur entame le premier pli avec n’importe quelle carte, sauf un pique.</li>
          <li>Chacun doit fournir la couleur demandée s’il le peut. Sinon, vous pouvez jouer n’importe quelle carte, y compris un pique.</li>
          <li>Le pli est remporté par le pique le plus fort, ou, s’il n’y a pas de pique, par la carte la plus forte de la couleur demandée.</li>
          <li>Le gagnant d’un pli entame le suivant.</li>
          <li>On ne peut pas entamer à pique tant que les piques ne sont pas <strong>ouverts</strong> (joués sur une autre couleur), sauf s’il ne vous reste que des piques.</li>
        </ol>

        <h2>Le décompte des points</h2>
        <table className="compare">
          <thead>
            <tr><th>Résultat</th><th>Points</th></tr>
          </thead>
          <tbody>
            <tr><td>L’équipe réalise son annonce</td><td>+10 par pli annoncé</td></tr>
            <tr><td>Chaque pli supplémentaire (pli en trop)</td><td>+1</td></tr>
            <tr><td>L’équipe manque son annonce (chute)</td><td>−10 par pli annoncé</td></tr>
            <tr><td>Annonce 0 (Nil) réussie</td><td>+100</td></tr>
            <tr><td>Annonce 0 (Nil) ratée</td><td>−100</td></tr>
            <tr><td>Tous les 10 plis en trop</td><td>−100</td></tr>
          </tbody>
        </table>
        <p>
          Par exemple, si votre équipe annonce 5 et fait 7 plis, vous marquez 50 + 2 = 52 points et accumulez 2 plis en
          trop. Si vous n’en faites que 4, vous perdez 50.
        </p>

        <h2>Stratégie au Spades</h2>
        <h3>Annoncez honnêtement, puis tenez votre contrat</h3>
        <p>
          Chuter coûte bien plus cher qu’un pli en trop. Dans le doute, annoncez un peu bas, mais pas au point
          d’accumuler les plis en trop.
        </p>
        <h3>Tenez compte de l’annonce de votre partenaire</h3>
        <p>
          Si votre partenaire a annoncé haut, aidez-le en ne lui prenant pas les plis qu’il peut faire. S’il a annoncé
          Nil, protégez-le : jouez vos grosses cartes pour remporter les plis qu’il serait sinon obligé de prendre.
        </p>
        <h3>Comptez les piques</h3>
        <p>
          Il y a 13 piques. Suivez combien ont été joués, pour savoir quand votre petit pique est devenu maître.
        </p>
        <h3>Entamez vos couleurs courtes pour couper plus tard</h3>
        <p>
          Vous débarrasser tôt d’une couleur secondaire courte vous permet de couper cette couleur avec un pique quand
          elle sera de nouveau demandée.
        </p>
        <h3>Passez sous les plis une fois le contrat rempli</h3>
        <p>
          Quand votre équipe a réalisé son annonce, jouez petit et évitez de faire plus de plis que nécessaire, surtout
          à l’approche des 10 plis en trop.
        </p>
        <h3>Faites chuter l’adversaire</h3>
        <p>
          Si l’autre équipe a annoncé haut, chaque pli que vous lui prenez peut la faire chuter. Cela vaut parfois plus
          que d’éviter un pli en trop.
        </p>

        <h2>D’autres jeux de cartes</h2>
        <p>
          Vous préférez jouer chacun pour soi ? Essayez la <Link href={p("/hearts")}>Dame de pique</Link>, un autre jeu
          de plis à quatre où chaque joueur joue pour lui-même, ou le <Link href={p("/")}>Solitaire</Link> classique.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-hearts": {
    title: "Comment jouer à la Dame de pique (Hearts)",
    description:
      "Apprenez à jouer à la Dame de pique (Hearts) : le passage des cartes, l’ouverture des cœurs, la Dame de pique, le grand chelem et la stratégie pour marquer peu.",
    h1: "Comment jouer à la Dame de pique : règles, passage, décompte et stratégie",
    faq: [
      {
        q: "Qu’est-ce que le grand chelem à la Dame de pique ?",
        a: "C’est ramasser tous les cœurs et la Dame de pique dans une même manche (en anglais, shoot the moon). Au lieu de marquer vous-même 26 points, chacun des autres joueurs marque 26 et vous marquez 0.",
      },
      {
        q: "Combien vaut la Dame de pique ?",
        a: "13 points, autant que tous les cœurs réunis. Chaque cœur vaut 1 point.",
      },
      {
        q: "Qui entame en premier à la Dame de pique ?",
        a: "Le joueur qui a le 2 de trèfle, une fois les cartes passées. Il doit l’entamer.",
      },
      {
        q: "Quand peut-on entamer à cœur ?",
        a: "Seulement quand les cœurs sont ouverts, c’est-à-dire quand quelqu’un a joué un cœur sur un pli d’une autre couleur faute de pouvoir fournir. Si vous n’avez que des cœurs en main, vous pouvez quand même en entamer un.",
      },
      {
        q: "Dans quel sens passe-t-on les cartes ?",
        a: "Le sens change à chaque manche : à gauche à la première, à droite à la deuxième, en face à la troisième, et pas de passage à la quatrième. Puis on recommence.",
      },
      {
        q: "Comment se termine une partie de Dame de pique ?",
        a: "Quand quelqu’un atteint le score limite (100 points, ou 50 pour une partie courte). Le joueur qui a le score le plus bas gagne.",
      },
    ],
    body: (
      <>
        <p className="lead">
          La Dame de pique (Hearts en anglais) est un jeu de plis où l’on veut remporter le moins possible. Chaque cœur
          ramassé coûte un point et la Dame de pique en coûte 13 : le but est donc de les esquiver, ou, si vous êtes
          audacieux, de les prendre tous pour réussir le grand chelem.
        </p>

        <h2>Le but du jeu</h2>
        <p>
          Avoir le score le plus bas quand quelqu’un atteint la limite (100 points, ou 50 pour une partie courte). À la
          Dame de pique, les points sont une mauvaise chose.
        </p>

        <h2>Joueurs et mise en place</h2>
        <ul>
          <li>Quatre joueurs, chacun jouant pour soi.</li>
          <li>Un jeu classique de 52 cartes. L’As est la carte la plus forte. Il n’y a pas d’atout.</li>
          <li>Toutes les cartes sont distribuées, si bien que chacun en a 13.</li>
        </ul>

        <h2>Le passage des cartes</h2>
        <p>
          Avant chaque manche, chacun choisit trois cartes à passer à un autre joueur. Le sens change à chaque manche :
        </p>
        <ol>
          <li>Passage à gauche.</li>
          <li>Passage à droite.</li>
          <li>Passage en face.</li>
          <li>Pas de passage : vous gardez vos cartes.</li>
        </ol>
        <p>
          Puis le cycle recommence. Passez les cartes qui pourraient vous nuire, comme les gros piques ou les gros cœurs.
        </p>

        <h2>Jouer les plis</h2>
        <ol>
          <li>Le joueur qui a le <strong>2 de trèfle</strong> l’entame pour commencer le premier pli.</li>
          <li>Chacun doit fournir la couleur demandée s’il le peut. Sinon, jouez n’importe quelle carte.</li>
          <li>La carte la plus forte de la couleur demandée remporte le pli. Le gagnant entame le pli suivant.</li>
          <li>Aucun point ne peut être joué au premier pli (ni cœur ni Dame de pique), sauf si vous n’avez rien d’autre.</li>
          <li>On ne peut pas entamer à cœur tant que les cœurs ne sont pas <strong>ouverts</strong>, c’est-à-dire tant que personne n’a joué un cœur sur une autre couleur. Si vous n’avez que des cœurs, vous pouvez en entamer un.</li>
        </ol>

        <h2>Le décompte des points</h2>
        <table className="compare">
          <thead>
            <tr><th>Carte</th><th>Points</th></tr>
          </thead>
          <tbody>
            <tr><td>Chaque cœur</td><td>1</td></tr>
            <tr><td>Dame de pique</td><td>13</td></tr>
            <tr><td>Toutes les autres cartes</td><td>0</td></tr>
          </tbody>
        </table>
        <p>
          Chaque manche contient 26 points. À la fin de la manche, chaque joueur additionne les points des plis qu’il a
          remportés.
        </p>
        <h3>Le grand chelem</h3>
        <p>
          Si un joueur ramasse <strong>les 13 cœurs et la Dame de pique</strong>, il marque 0 et chacun des autres
          joueurs marque 26. C’est risqué : s’il vous manque un seul cœur, vous avez pris 25 points vous-même.
        </p>

        <h2>Stratégie à la Dame de pique</h2>
        <h3>Passez les cartes dangereuses</h3>
        <p>
          L’As et le Roi de pique sont dangereux : ils peuvent être forcés à ramasser la Dame. À moins d’avoir
          suffisamment de petits piques pour les protéger, passez-les. Les gros cœurs sont aussi de bonnes cartes à
          passer.
        </p>
        <h3>Créez-vous une chicane</h3>
        <p>
          Passer toutes les cartes d’une couleur courte vous permet de vous défausser de cartes à points sur les plis des
          autres joueurs quand cette couleur est demandée.
        </p>
        <h3>Gardez des petites cartes pour la fin</h3>
        <p>
          Les petites cartes vous permettent de passer sous une carte maîtresse. Gardez-en quelques-unes dans chaque
          couleur pour ne pas être obligé de remporter, en fin de manche, un pli rempli de cœurs.
        </p>
        <h3>Débusquez la Dame</h3>
        <p>
          Si vous n’avez ni la Dame de pique ni les cartes au-dessus d’elle, entamez de petits piques. Le joueur qui la
          détient peut être forcé de la jouer sur le pli de quelqu’un d’autre, ou sur le vôtre si vous n’y prenez pas
          garde.
        </p>
        <h3>Surveillez les tentatives de grand chelem</h3>
        <p>
          Si un joueur remporte tous les cœurs, prenez vous-même un cœur pour l’arrêter. Un seul point vaut bien mieux
          que 26.
        </p>

        <h2>D’autres jeux de cartes</h2>
        <p>
          Envie d’un partenaire ? Essayez le <Link href={p("/spades")}>Spades</Link>, où vous annoncez vos plis en
          équipe. Pour une partie tranquille en solo, jouez au <Link href={p("/freecell")}>FreeCell</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-mahjong": {
    title: "Comment jouer au Mahjong Solitaire : règles",
    description:
      "Apprenez à jouer au Mahjong Solitaire : quelles tuiles sont libres, comment les associer, les familles, les vents et les dragons, et comment vider le plateau.",
    h1: "Comment jouer au Mahjong Solitaire : règles, tuiles et stratégie",
    faq: [
      {
        q: "Le Mahjong Solitaire est-il la même chose que le Mahjong ?",
        a: "Non. Le Mahjong traditionnel se joue à quatre, un peu comme le rami. Le Mahjong Solitaire utilise les mêmes tuiles pour un casse-tête de paires à un seul joueur. En ligne, « Mahjong » désigne généralement la version solitaire.",
      },
      {
        q: "Quand une tuile de Mahjong est-elle libre ?",
        a: "Quand aucune tuile ne repose sur elle et que son côté gauche ou son côté droit (ou les deux) est dégagé. Une tuile entourée de voisines des deux côtés est bloquée.",
      },
      {
        q: "Combien de tuiles compte le Mahjong Solitaire ?",
        a: "144 dans les jeux avec fleurs et saisons ; 136 ici, avec les 34 sortes classiques en quatre exemplaires chacune : trois familles de 1 à 9, quatre vents et trois dragons.",
      },
      {
        q: "Toutes les parties de Mahjong Solitaire peuvent-elles être gagnées ?",
        a: "Toutes les donnes de Zolitaire peuvent être gagnées : les tuiles sont placées en jouant une partie gagnante à l’envers. Vous pouvez quand même vous retrouver bloqué en prenant les paires dans le mauvais ordre ; vous pouvez alors annuler ou mélanger.",
      },
      {
        q: "Que se passe-t-il quand il n’y a plus de paires ?",
        a: "Vous pouvez annuler des coups pour essayer un autre ordre, ou mélanger les tuiles restantes en une nouvelle disposition qui peut encore être résolue.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Le Mahjong Solitaire (aussi appelé Mahjong Connect, Shanghai ou simplement Mahjong) est un casse-tête pour un
          joueur qui utilise les tuiles du Mahjong chinois traditionnel. Les tuiles sont empilées en une disposition de
          plusieurs couches, et vous la videz en associant des paires de tuiles libres.
        </p>

        <h2>Le but du jeu</h2>
        <p>Retirez toutes les tuiles du plateau en associant des paires identiques.</p>

        <h2>Les tuiles</h2>
        <p>Le jeu utilise 136 tuiles : 34 sortes différentes, en quatre exemplaires chacune.</p>
        <ul>
          <li><strong>Cercles</strong> (des ronds), numérotés de 1 à 9.</li>
          <li><strong>Bambous</strong> (des bâtonnets), numérotés de 1 à 9.</li>
          <li><strong>Caractères</strong> (des chiffres chinois), de 1 à 9.</li>
          <li><strong>Vents</strong> : est, sud, ouest et nord.</li>
          <li><strong>Dragons</strong> : rouge, vert et blanc.</li>
        </ul>
        <p>
          Deux tuiles s’associent quand elles sont exactement de la même sorte : un 5 de Cercles avec un 5 de Cercles, le
          vent d’est avec le vent d’est.
        </p>

        <h2>La disposition</h2>
        <p>
          Zolitaire utilise une disposition que nous appelons la Lanterne : quatre couches de tuiles, large à la base et
          s’élevant jusqu’à une petite pile au centre. Les tuiles du dessus recouvrent en partie celles du dessous, il
          faudra donc travailler depuis le haut et depuis les bords vers l’intérieur.
        </p>

        <h2>Les règles</h2>
        <h3>Les tuiles libres</h3>
        <p>Une tuile est libre, et peut être prise, quand :</p>
        <ul>
          <li>aucune tuile ne repose sur elle, même en partie, et</li>
          <li>son côté gauche ou son côté droit est dégagé (aucune tuile juste à côté d’elle de ce côté, sur la même couche).</li>
        </ul>
        <h3>Associer</h3>
        <p>Cliquez sur deux tuiles libres de la même sorte et elles sont retirées toutes les deux.</p>
        <h3>Quand vous êtes bloqué</h3>
        <p>
          S’il ne reste plus de paire libre, vous pouvez annuler et essayer un autre ordre, ou mélanger les tuiles
          restantes en une nouvelle disposition qui peut encore être résolue.
        </p>

        <h2>Stratégies pour gagner au Mahjong Solitaire</h2>
        <h3>Prenez les tuiles qui en libèrent le plus</h3>
        <p>
          Quand vous avez le choix, retirez les tuiles qui en bloquent d’autres : celles qui sont au sommet d’une pile et
          celles qui sont au bout des longues rangées.
        </p>
        <h3>Ouvrez les longues rangées</h3>
        <p>Les rangées les plus longues contiennent le plus de tuiles bloquées. Attaquez-les par les deux bouts.</p>
        <h3>Comptez par quatre</h3>
        <p>
          Chaque sorte compte exactement quatre tuiles. Si trois sont libres, choisissez avec soin les deux que vous
          prenez : la troisième peut être nécessaire pour la dernière, enfouie ailleurs.
        </p>
        <h3>N’enterrez pas une paire</h3>
        <p>
          Si deux tuiles identiques sont empilées l’une sur l’autre, celle du dessous ne pourra pas être libérée tant
          qu’une autre tuile de sa sorte n’aura pas été prise. Prenez d’abord celle du dessus avec un autre partenaire.
        </p>
        <h3>Demandez un indice quand vous êtes bloqué</h3>
        <p>L’indice suggère une paire qui laisse ensuite le plus de paires possibles ouvertes.</p>

        <h2>D’autres jeux à essayer</h2>
        <p>
          Vous aimez associer des paires ? Essayez le <Link href={p("/pyramid-solitaire")}>Solitaire Pyramide</Link>, où
          les cartes s’associent pour faire 13. Ou détendez-vous avec le <Link href={p("/")}>Solitaire classique</Link>.
        </p>
      </>
    ),
  },
};
