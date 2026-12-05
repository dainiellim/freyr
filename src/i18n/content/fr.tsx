import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import ContactForm from "@/components/ContactForm";
import { withRef } from "@/lib/ref";
import { localePath } from "../locales";
import type { Content } from "./types";

/**
 * French pages. Written for how French speakers search, not word for word from English:
 * "Solitaire" and "Klondike" (plus "patience") on the home page, "Spider Solitaire", FreeCell,
 * "Solitaire Pyramide", Spades with "Pique" and Hearts as "Dame de pique", each next to the
 * English name. French with vous, and the card terms used in i18n/ui.ts: pioche, défausse,
 * fondations, colonnes, couleurs, plis, atout, annonce.
 */
const p = (path: string) => localePath("fr", path);

export const fr: Content = {
  "/": {
    title: "Solitaire 1 carte (Turn 1) – Klondike classique",
    description:
      "Le Solitaire classique en pioche 1 carte (Turn 1 ou Draw 1), sur un tapis vert en plein écran et sans distraction : annulation illimitée et indices, gratuit.",
    name: "Solitaire 1 carte (Klondike Turn 1)",
    faq: [
      {
        q: "Le Solitaire, c’est la même chose que le Klondike ?",
        a: "Oui. Klondike est le vrai nom du jeu que presque tout le monde appelle simplement Solitaire : sept colonnes, une pioche dans laquelle tirer et quatre fondations à remplir. Le Spider, le FreeCell et la Pyramide sont eux aussi des solitaires au sens large, puisqu’on y joue seul, mais chacun a ses propres règles.",
      },
      {
        q: "Que veut dire « 1 carte » ?",
        a: "Cela signifie que l’on retourne une seule carte à la fois de la pioche vers la défausse (en anglais Turn 1 ou Draw 1). Toutes les cartes de la pioche sont accessibles : c’est la façon la plus facile et la plus détendue de jouer. En Solitaire 3 cartes, on en retourne trois à la fois et seule celle du dessus est jouable.",
      },
      {
        q: "Toutes les donnes de Solitaire ont-elles une solution ?",
        a: "Non. Certaines donnes sont impossibles à gagner, même en jouant parfaitement, parce qu’une carte nécessaire reste enfouie sous des cartes qui ne peuvent pas bouger. Le mode 1 carte avec passages illimités dans la pioche, comme ici, vous donne les meilleures chances.",
      },
      {
        q: "À combien de passages dans la pioche ai-je droit ?",
        a: "Autant de fois que vous le voulez. Une fois la pioche épuisée, un clic sur son emplacement remet la défausse face cachée pour un nouveau tour.",
      },
      {
        q: "Une colonne vide accepte-t-elle n’importe quelle carte ?",
        a: "Non. Uniquement un Roi, seul ou suivi d’une suite déjà rangée.",
      },
      {
        q: "Y a-t-il un bouton Annuler ?",
        a: "Oui, et il est illimité. Vous pouvez annuler tous les coups jusqu’au début de la donne. Ctrl+Z (ou Cmd+Z sur Mac) fonctionne aussi.",
      },
      {
        q: "Puis-je rejouer la même donne ?",
        a: "Oui. Recommencer relance la donne en cours depuis le début, avec les cartes aux mêmes places, pour essayer une autre stratégie.",
      },
      {
        q: "Faut-il télécharger quelque chose ou s’inscrire ?",
        a: "Non. Le Solitaire fonctionne dans le navigateur de votre ordinateur, tablette ou téléphone, sans rien installer et sans créer de compte.",
      },
    ],
    body: (
      <>
        <h1>Solitaire classique, pioche 1 carte</h1>
        <p className="lead">
          Le Solitaire en pioche 1 carte (Solitaire Turn 1 ou Draw 1, en anglais) est le Klondike dans sa version la plus paisible : la pioche se retourne carte par carte, donc chaque carte reste accessible. Beaucoup l’ont découvert sur le premier ordinateur familial ; on le retrouve ici sur un tapis vert qui occupe tout l’écran, avec des cartes au dessin traditionnel, des passages illimités et l’annulation illimitée. Sans précipitation ni limite de temps.
        </p>
        <p>
          Faites glisser une carte pour la déplacer, ou cliquez dessus pour l’envoyer au meilleur endroit possible.
          Quand la pioche est épuisée et que toutes les cartes sont face visible, appuyez sur{" "}
          <strong>Finir automatiquement</strong> et le reste montera tout seul sur les fondations. Envie de plus de
          difficulté ? Passez au <Link href={p("/solitaire-turn-3")}>Solitaire 3 cartes</Link>.
        </p>

        <h2>Comment jouer au Solitaire</h2>
        <h3>But du jeu</h3>
        <p>
          Placez les 52 cartes sur les quatre <strong>fondations</strong>, en haut à droite. Chaque fondation
          correspond à une couleur et se monte dans l’ordre, de l’As au Roi. Vous gagnez quand les quatre fondations
          sont complètes.
        </p>
        <h3>Mise en place</h3>
        <p>
          Les cartes sont distribuées en sept <strong>colonnes</strong>. La première contient une carte, la deuxième
          deux, et ainsi de suite jusqu’à sept. Dans chaque colonne, seule la dernière carte est retournée ; les autres attendent face cachée. Les 24
          cartes restantes forment la <strong>pioche</strong>, en haut à gauche.
        </p>
        <GuideFigure name="solitaire-layout" locale="fr" />
        <h3>Règles</h3>
        <ul>
          <li>Dans les colonnes, on descend dans l’ordre <strong>décroissant</strong> en <strong>alternant rouge et noir</strong> : un 7 rouge sur un 8 noir, un 6 noir sur ce 7 rouge.</li>
          <li>Vous pouvez déplacer une carte face visible ou toute une suite, à condition que sa première carte s’emboîte à l’endroit où vous la posez.</li>
          <li>Quand une carte face cachée est dégagée, elle se retourne.</li>
          <li>Une colonne vide n’accepte qu’un Roi, seul ou en tête d’une suite.</li>
          <li>Cliquez sur la pioche pour retourner une carte sur la <strong>défausse</strong>. La carte du dessus de la défausse peut être jouée sur les colonnes ou sur une fondation.</li>
          <li>Quand la pioche est vide, cliquez dessus pour retourner la défausse. Les passages sont illimités.</li>
          <li>Les fondations se montent <strong>par couleur</strong>, en commençant par l’As. Vous pouvez aussi reprendre une carte d’une fondation si vous en avez besoin dans les colonnes.</li>
        </ul>
        <h3>Commandes</h3>
        <ul>
          <li><strong>Nouvelle partie</strong> distribue de nouvelles cartes. <strong>Recommencer</strong> rejoue cette même donne depuis le début.</li>
          <li><strong>Annuler</strong> revient sur le dernier coup, autant de fois que vous le voulez (Ctrl+Z / Cmd+Z).</li>
          <li><strong>Indice</strong> vous montre un coup utile quand vous ne savez plus quoi faire.</li>
          <li>L’icône du haut-parleur active ou coupe le son.</li>
        </ul>

        <h2>Conseils rapides</h2>
        <ol>
          <li><strong>Dégagez d’abord les cartes face cachée.</strong> Si deux coups se valent, choisissez celui qui retourne une carte.</li>
          <li><strong>Ne videz pas une colonne sans Roi pour l’occuper.</strong> Seul un Roi peut combler ce vide.</li>
          <li><strong>Ne montez pas les cartes sur les fondations trop vite.</strong> Les cartes hautes peuvent être plus utiles dans les colonnes.</li>
          <li><strong>Servez-vous d’Annuler pour explorer.</strong> Essayez une piste et annulez-la si elle ne mène nulle part.</li>
        </ol>

        <h2>Solitaire 1 carte ou 3 cartes</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 carte</th><th>3 cartes</th></tr>
          </thead>
          <tbody>
            <tr><td>Cartes retournées de la pioche</td><td>Une à la fois</td><td>Trois à la fois, seule celle du dessus est jouable</td></tr>
            <tr><td>Cartes de la pioche accessibles</td><td>Toutes</td><td>Une sur trois, jusqu’à ce que vous en jouiez une</td></tr>
            <tr><td>Difficulté</td><td>Plus facile et détendu</td><td>Plus difficile, demande de l’anticipation</td></tr>
            <tr><td>Idéal pour</td><td>Débutants et parties rapides</td><td>Joueurs confirmés et le défi classique</td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/solitaire-turn-3": {
    title: "Solitaire 3 cartes (Turn 3) – Jeu gratuit",
    description:
      "Jouez gratuitement au Solitaire 3 cartes (Solitaire Turn 3 ou Draw 3) : la version classique et plus difficile du Klondike, sans téléchargement.",
    name: "Solitaire 3 cartes (Klondike en retournant trois cartes)",
    faq: [
      {
        q: "Qu’est-ce que le Solitaire 3 cartes ?",
        a: "C’est le Solitaire classique (Klondike) dans lequel on retourne la pioche trois cartes à la fois sur la défausse. Seule la carte du dessus est jouable : celles du dessous restent hors de portée tant que vous n’avez pas joué celle qui les recouvre.",
      },
      {
        q: "Est-ce plus difficile que le mode 1 carte ?",
        a: "Oui, nettement. En mode 1 carte, toutes les cartes de la pioche sont accessibles. En 3 cartes, vous n’en atteignez qu’une sur trois à chaque passage, sauf si le fait de jouer une carte décale l’ordre. Plus de parties se bloquent, et il faut anticiper davantage.",
      },
      {
        q: "Turn 3, Draw 3 et Solitaire 3 cartes, c’est pareil ?",
        a: "Oui. Solitaire 3 cartes, Klondike 3 cartes et, en anglais, Turn 3 ou Draw 3 désignent tous la même règle : on retourne trois cartes de la pioche à la fois.",
      },
      {
        q: "Combien de passages dans la pioche puis-je faire ?",
        a: "Autant que vous voulez. Quand la pioche est vide, cliquez sur son emplacement pour retourner la défausse et la parcourir à nouveau.",
      },
      {
        q: "Pourquoi l’ordre des cartes de la pioche a-t-il changé ?",
        a: "Parce que vous avez joué une carte de la défausse. Chaque carte retirée change les cartes qui se retrouvent au-dessus au passage suivant. C’est tout l’art du Solitaire 3 cartes : jouer une carte de la défausse peut rendre accessible une autre carte la fois suivante.",
      },
      {
        q: "Le Solitaire de Windows était-il en 1 carte ou en 3 cartes ?",
        a: "Le Solitaire d’origine de Windows retournait 3 cartes par défaut, avec une option pour 1 carte. C’est pourquoi beaucoup considèrent le 3 cartes comme le « vrai » Solitaire.",
      },
      {
        q: "Puis-je annuler mes coups ?",
        a: "Oui. L’annulation est illimitée, y compris quand vous retournez des cartes de la pioche : vous pouvez revenir en arrière et tenter un autre chemin. Ctrl+Z ou Cmd+Z fonctionne aussi.",
      },
    ],
    body: (
      <>
        <h1>Jouez au Solitaire 3 cartes en ligne</h1>
        <p className="lead">
          Le Solitaire 3 cartes (Solitaire Turn 3 ou Draw 3, en anglais) est la façon traditionnelle de jouer : la
          pioche se retourne trois cartes à la fois et seule celle du dessus est jouable. C’est la version avec laquelle
          beaucoup ont grandi sous Windows, celle qui récompense la patience et l’anticipation.
        </p>
        <p>
          La table, les règles et les commandes sont les mêmes qu’au{" "}
          <Link href={p("/")}>Solitaire 1 carte</Link>. Seule la pioche change, mais la différence est énorme.
        </p>

        <h2>Comment jouer au Solitaire 3 cartes</h2>
        <h3>But du jeu</h3>
        <p>Complétez les quatre fondations par couleur, de l’As au Roi, avec les 52 cartes.</p>
        <h3>Mise en place</h3>
        <p>
          Sept colonnes de une à sept cartes, dont seule la dernière est face visible. Les 24 autres cartes forment la
          pioche.
        </p>
        <h3>Règles</h3>
        <ul>
          <li>Cliquez sur la pioche pour retourner <strong>trois cartes</strong> sur la défausse. Elles s’étalent en éventail pour que vous voyiez les trois, mais seule celle du dessus (celle de droite) est jouable.</li>
          <li>Quand vous jouez la carte du dessus, celle d’en dessous devient disponible, et ainsi de suite.</li>
          <li>S’il reste moins de trois cartes dans la pioche, on retourne celles qui restent.</li>
          <li>Quand la pioche est vide, cliquez dessus pour retourner la défausse. Les passages sont illimités.</li>
          <li>Tout le reste est du Klondike classique : dans les colonnes, on descend en alternant rouge et noir, seuls les Rois vont dans les colonnes vides et les fondations se montent par couleur à partir de l’As.</li>
        </ul>
        <GuideFigure name="solitaire-turn-3-waste" locale="fr" />

        <h2>Stratégie pour le Solitaire 3 cartes</h2>
        <ol>
          <li><strong>Mémorisez la pioche au premier passage.</strong> Repérez les cartes qui se retrouvent au-dessus de chaque groupe de trois. Si l’ordre ne change pas, ce seront les mêmes au passage suivant.</li>
          <li><strong>Jouer depuis la défausse change l’ordre.</strong> Chaque carte retirée de la défausse décale les groupes de trois au passage suivant. Cela peut faire remonter une carte enfouie dont vous avez besoin, ou en cacher une autre qui vous manquait.</li>
          <li><strong>Comptez avant de jouer.</strong> Si la carte que vous cherchez est la deuxième de son groupe, jouer une carte de la défausse plus tôt dans ce passage peut la faire arriver au-dessus.</li>
          <li><strong>Dégagez d’abord les colonnes.</strong> Comme en 1 carte, retourner les cartes face cachée vaut généralement plus que tout autre coup.</li>
          <li><strong>Gardez des options dans les colonnes.</strong> Laisser une carte dans les colonnes au lieu de la monter sur une fondation peut offrir une place à une carte de la défausse, ce qui réorganise aussi la pioche.</li>
          <li><strong>Annuler est votre allié.</strong> En 3 cartes, les petites erreurs coûtent cher. Essayez une piste et revenez en arrière si vous êtes bloqué.</li>
        </ol>

        <h2>Le Solitaire 3 cartes est-il difficile ?</h2>
        <p>
          C’est un vrai cran au-dessus du 1 carte. À chaque passage, deux cartes de la pioche sur trois restent
          cachées : vous pouvez donc être bloqué alors que la carte qu’il vous faut est dans la pioche. Vous gagnerez
          moins de parties qu’en 1 carte, et chaque victoire sera bien méritée. C’est le même casse-tête, avec moins
          d’informations et plus d’anticipation.
        </p>

        <h2>3 cartes ou 1 carte</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>3 cartes</th><th>1 carte</th></tr>
          </thead>
          <tbody>
            <tr><td>Cartes retournées de la pioche</td><td>Trois, celle du dessus se joue</td><td>Une</td></tr>
            <tr><td>Cartes de la pioche accessibles</td><td>Une sur trois, et ça change quand vous jouez</td><td>Toutes</td></tr>
            <tr><td>Difficulté</td><td>Difficile</td><td>Plus facile</td></tr>
            <tr><td>Jouer</td><td>Vous y êtes</td><td><Link href={p("/")}>Solitaire 1 carte</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/spider-solitaire": {
    title: "Spider Solitaire gratuit en ligne (1 couleur)",
    description:
      "Jouez gratuitement au Spider Solitaire en ligne : le Spider classique 1 couleur, plus 2 et 4 couleurs. Suites du Roi à l’As, annulation et indices.",
    name: "Spider Solitaire",
    faq: [
      {
        q: "Le Spider 1 couleur est-il facile ?",
        a: "C’est la version la plus facile du Spider. Les 104 cartes sont des piques : toute carte qui s’emboîte par sa valeur est donc aussi de la bonne couleur, et la plupart des parties se gagnent en jouant avec soin.",
      },
      {
        q: "Comment gagner au Spider Solitaire ?",
        a: "En formant dans les colonnes huit suites complètes, du Roi à l’As. Chaque suite terminée quitte la table, et quand les huit sont parties, vous avez gagné.",
      },
      {
        q: "Pourquoi ne puis-je pas distribuer d’autres cartes ?",
        a: "Chaque colonne doit contenir au moins une carte avant de distribuer depuis la pioche. Déplacez une carte ou une suite dans la colonne vide, puis distribuez.",
      },
      {
        q: "N’importe quelle carte peut-elle aller dans une colonne vide ?",
        a: "Oui. Contrairement au Solitaire classique, le Spider vous permet de poser n’importe quelle carte ou suite dans une colonne vide, pas seulement un Roi.",
      },
      {
        q: "L’annulation est-elle illimitée ?",
        a: "Oui. Annuler revient sur autant de coups que vous voulez, y compris les donnes tirées de la pioche. Ctrl+Z (ou Cmd+Z) fonctionne aussi.",
      },
    ],
    body: (
      <>
        <h1>Jouez au Spider Solitaire gratuitement en ligne</h1>
        <p className="lead">
          Le Spider Solitaire (ou Solitaire Spider, la patience « araignée ») se joue avec deux jeux de cartes et dix
          colonnes. Formez des suites du Roi à l’As et chaque suite complète s’envole de la table. Voici la version 1
          couleur, la meilleure pour débuter. Envie de plus ? Essayez{" "}
          <Link href={p("/spider-solitaire-2-suits")}>2 couleurs</Link> ou{" "}
          <Link href={p("/spider-solitaire-4-suits")}>4 couleurs</Link>.
        </p>

        <h2>Comment jouer au Spider Solitaire</h2>
        <h3>But du jeu</h3>
        <p>Formez huit suites complètes, du Roi à l’As d’une même couleur. Retirez-les toutes les huit et vous gagnez.</p>
        <h3>Mise en place</h3>
        <p>
          104 cartes sont distribuées en dix colonnes : six cartes dans chacune des quatre premières et cinq dans les
          autres, avec seulement celle du dessus face visible. Les 50 autres cartes attendent dans la pioche, en cinq
          donnes de dix.
        </p>
        <GuideFigure name="spider-layout" locale="fr" />
        <h3>Règles</h3>
        <ul>
          <li>Posez n’importe quelle carte sur une carte de valeur immédiatement supérieure : un 6 sur un 7.</li>
          <li>Une suite ne se déplace en bloc que si elle est entièrement de la même couleur et dans l’ordre. En Spider 1 couleur, elles le sont toutes.</li>
          <li>N’importe quelle carte ou suite peut aller dans une colonne vide.</li>
          <li>Quand une carte face cachée est dégagée, elle se retourne.</li>
          <li>Plus de coups ? Cliquez sur la pioche pour distribuer une carte sur chaque colonne. Avant cela, chaque colonne doit contenir une carte.</li>
          <li>Une suite complète du Roi à l’As quitte automatiquement la table.</li>
        </ul>
        <h3>Commandes</h3>
        <ul>
          <li>Faites glisser une carte ou une suite, ou cliquez dessus pour l’envoyer au meilleur endroit.</li>
          <li><strong>Annuler</strong> est illimité, <strong>Indice</strong> vous montre un bon coup et <strong>Recommencer</strong> rejoue la même donne.</li>
        </ul>

        <h2>Conseils rapides</h2>
        <ol>
          <li><strong>Retournez d’abord les cartes cachées.</strong> Ce sont elles qui vous bloquent.</li>
          <li><strong>Videz une colonne tôt.</strong> C’est l’espace le plus précieux du jeu.</li>
          <li><strong>Mettez de l’ordre avant chaque donne.</strong> Les nouvelles cartes tombent sur toutes les colonnes : terminez vos coups avant.</li>
        </ol>

        <h2>1 couleur, 2 couleurs ou 4 couleurs ?</h2>
        <p>
          Les règles ne changent pas ; seul le nombre de couleurs change. Avec 1 couleur, toute carte qui s’emboîte est
          aussi de la bonne couleur. Avec 2 ou 4 couleurs, vous pouvez toujours poser une carte sur n’importe quelle
          carte immédiatement supérieure, mais seules les suites d’une même couleur se déplacent ensemble et quittent la
          table : il faut donc trier les couleurs au fur et à mesure.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 couleur</th><th>2 couleurs</th><th>4 couleurs</th></tr>
          </thead>
          <tbody>
            <tr><td>Difficulté</td><td>Facile à moyenne</td><td>Exigeante</td><td>Difficile</td></tr>
            <tr><td>Jouer</td><td>Cette page</td><td><Link href={p("/spider-solitaire-2-suits")}>Spider 2 couleurs</Link></td><td><Link href={p("/spider-solitaire-4-suits")}>Spider 4 couleurs</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/spider-solitaire-2-suits": {
    title: "Spider 2 couleurs (2 Suits) – Solitaire gratuit",
    description:
      "Jouez gratuitement au Spider Solitaire 2 couleurs (Spider 2 Suits) : piques et cœurs, deux jeux et des suites du Roi à l’As. Annulation et indices.",
    name: "Spider Solitaire 2 couleurs",
    faq: [
      {
        q: "Qu’est-ce que le Spider 2 couleurs ?",
        a: "C’est le Spider joué uniquement avec des piques et des cœurs : 52 cartes de chaque couleur. Les règles sont celles du Spider 1 couleur, mais seules les suites d’une même couleur se déplacent ensemble et quittent la table.",
      },
      {
        q: "Est-ce beaucoup plus difficile que le 1 couleur ?",
        a: "Oui. Une fois sur deux, la carte qui s’emboîte par sa valeur n’est pas de la bonne couleur : les suites se mélangent et il faut les trier. Pour beaucoup de joueurs, le 2 couleurs est le niveau le plus satisfaisant : difficile, mais tout à fait gagnable.",
      },
      {
        q: "Puis-je poser un cœur sur un pique ?",
        a: "Oui, n’importe quelle carte peut aller sur une carte de valeur immédiatement supérieure. Mais une suite mélangée ne peut pas être déplacée en bloc, et seule une suite du Roi à l’As d’une seule couleur quitte la table.",
      },
      {
        q: "Combien de suites faut-il pour gagner ?",
        a: "Huit : quatre suites complètes de pique et quatre de cœur.",
      },
    ],
    body: (
      <>
        <h1>Spider Solitaire 2 couleurs</h1>
        <p className="lead">
          Le Spider 2 couleurs (Spider Solitaire 2 Suits) est l’étape suivante après le 1 couleur : piques et cœurs,
          deux jeux de cartes et dix colonnes. Vous pouvez toujours poser n’importe quelle carte sur une carte de valeur
          immédiatement supérieure, mais seules les suites de même couleur se déplacent ensemble : tout l’enjeu est de
          garder les couleurs triées.
        </p>

        <h2>Comment jouer au Spider 2 couleurs</h2>
        <h3>But du jeu</h3>
        <p>Formez huit suites du Roi à l’As, chacune entièrement en pique ou entièrement en cœur. Chaque suite complète quitte la table.</p>
        <h3>Mise en place</h3>
        <p>
          104 cartes (52 piques et 52 cœurs) sont distribuées en dix colonnes : 54 sur la table, avec la carte du dessus
          de chaque colonne face visible, et 50 dans la pioche pour cinq donnes de dix.
        </p>
        <h3>Règles</h3>
        <ul>
          <li>Posez n’importe quelle carte sur une carte de valeur immédiatement supérieure, quelle que soit sa couleur.</li>
          <li>Vous ne pouvez déplacer une suite que si elle est d’une même couleur et dans l’ordre.</li>
          <li>N’importe quelle carte ou suite peut aller dans une colonne vide.</li>
          <li>Distribuez depuis la pioche quand vous êtes bloqué ; avant cela, chaque colonne doit contenir une carte.</li>
          <li>Une suite complète du Roi à l’As d’une seule couleur quitte automatiquement la table.</li>
        </ul>

        <h2>Conseils pour le 2 couleurs</h2>
        <ol>
          <li><strong>Construisez dans la même couleur dès que possible.</strong> Un cœur sur un cœur pourra être redéplacé ; un cœur sur un pique ne bouge pas avec la suite.</li>
          <li><strong>Utilisez les colonnes vides pour trier.</strong> Garez des cartes dans une colonne vide pour défaire une suite mélangée.</li>
          <li><strong>Acceptez un coup mélangé s’il retourne une carte.</strong> Découvrir des cartes cachées vaut souvent une suite en désordre.</li>
          <li><strong>Annulez sans crainte.</strong> Explorez un coup et revenez en arrière s’il ne donne rien.</li>
        </ol>


        <h2>Quand distribuer la pioche</h2>
        <p>
          La pioche contient cinq donnes de dix cartes, une par colonne, et le compteur Donnes indique combien il en
          reste. Une donne peut recouvrir une suite que vous étiez en train de construire : jouez donc d’abord tous les
          coups utiles. Retournez les cartes cachées, réunissez les suites de même couleur et remplissez les colonnes
          vides, car on ne peut pas distribuer tant qu’il en reste une.
        </p>

        <h2>Les autres Spider</h2>
        <p>
          Le 2 couleurs est le juste milieu des trois Spider : un vrai cran au-dessus du 1 couleur, sans les conflits de couleurs permanents du 4.
          Nouveau au Spider ? Commencez par le <Link href={p("/spider-solitaire")}>1 couleur</Link>. Vous voulez la
          version la plus difficile ? Essayez le <Link href={p("/spider-solitaire-4-suits")}>Spider Solitaire 4 couleurs</Link>.
        </p>
      </>
    ),
  },

  "/spider-solitaire-4-suits": {
    title: "Spider 4 couleurs (4 Suits) – Solitaire gratuit",
    description:
      "Jouez gratuitement au Spider Solitaire 4 couleurs (Spider 4 Suits), le plus difficile : les quatre couleurs et deux jeux. Annulation illimitée, indices.",
    name: "Spider Solitaire 4 couleurs",
    faq: [
      {
        q: "Le Spider 4 couleurs est-il difficile ?",
        a: "C’est le plus difficile des trois Spider : plus que le 2 couleurs, et bien plus que le 1 couleur. La plupart du temps, la carte qui convient par son rang est de la mauvaise couleur, et les suites se bloquent. Les bons joueurs en gagnent une bonne part, mais loin de toutes.",
      },
      {
        q: "Peut-on gagner toutes les parties de Spider 4 couleurs ?",
        a: "Non. Certaines donnes n’ont pas de solution, mais avec l’annulation illimitée, vous en gagnerez bien plus que vous ne l’imaginez.",
      },
      {
        q: "Quelle différence avec le Spider 1 couleur ?",
        a: "Uniquement les cartes. Le Spider 4 couleurs utilise deux jeux classiques ; le 1 couleur utilise 104 piques. Les règles sont les mêmes, mais seules les suites d’une même couleur se déplacent ensemble et quittent la table.",
      },
      {
        q: "Combien de suites faut-il pour gagner ?",
        a: "Huit suites complètes, deux de chaque couleur.",
      },
    ],
    body: (
      <>
        <h1>Spider Solitaire 4 couleurs</h1>
        <p className="lead">
          Le Spider 4 couleurs (Spider Solitaire 4 Suits) est le défi complet : deux jeux de cartes classiques, les
          quatre couleurs et dix colonnes. Chaque coup compte, et gagner une partie de Spider 4 couleurs, c’est une vraie
          fierté.
        </p>

        <h2>Comment jouer au Spider 4 couleurs</h2>
        <h3>But du jeu</h3>
        <p>Formez huit suites du Roi à l’As, chacune d’une seule couleur. Chaque suite complète quitte la table.</p>
        <h3>Mise en place</h3>
        <p>
          Deux jeux mélangés : 54 cartes en dix colonnes avec celle du dessus face visible, et 50 dans la pioche pour
          cinq donnes de dix.
        </p>
        <h3>Ce qui change avec quatre couleurs</h3>
        <p>
          Les règles sont celles du <Link href={p("/spider-solitaire-2-suits")}>Spider 2 couleurs</Link> : n’importe quelle carte se pose sur une carte de rang supérieur, et n’importe quelle carte ou suite peut occuper une colonne vide. Ce qui change, c’est le jeu de cartes. Avec deux jeux ordinaires, trois cartes sur quatre qui conviennent par leur rang sont de la mauvaise couleur, et les suites mélangées s’accumulent vite. Elles ne se déplacent pas d’un bloc, et seule une suite du Roi à l’As d’une même couleur quitte la table.
        </p>

        <h2>Conseils pour le 4 couleurs</h2>
        <ol>
          <li><strong>Les colonnes vides sont essentielles.</strong> Avec quatre couleurs, vous en aurez besoin pour défaire les suites mélangées. Libérez-en une tôt et servez-vous-en comme espace de travail.</li>
          <li><strong>Privilégiez la même couleur.</strong> Si deux cartes s’emboîtent, choisissez toujours celle de la même couleur.</li>
          <li><strong>Ne distribuez pas trop tôt.</strong> Chaque donne recouvre vos colonnes de dix nouvelles cartes. Jouez d’abord tous les coups utiles.</li>
          <li><strong>Anticipez plusieurs coups et annulez.</strong> Avec l’annulation illimitée, le Spider 4 couleurs n’est plus une affaire de chance mais un casse-tête.</li>
        </ol>


        <h2>Un plan pour gagner au Spider 4 couleurs</h2>
        <ol>
          <li><strong>Ouverture :</strong> retournez le plus de cartes cachées possible et visez une colonne vide avant la première donne.</li>
          <li><strong>Milieu de partie :</strong> servez-vous des colonnes vides pour défaire les suites mélangées et les reconstruire par couleur.</li>
          <li><strong>Avant chaque donne :</strong> placez les suites mélangées là où elles gênent le moins, car dix nouvelles cartes vont tomber dessus.</li>
          <li><strong>Fin de partie :</strong> une fois la pioche épuisée, chaque suite terminée libère de la place. Finissez d’abord les couleurs les plus avancées.</li>
        </ol>

        <h2>Les autres Spider</h2>
        <p>
          Vous cherchez plus doux ? Jouez en <Link href={p("/spider-solitaire-2-suits")}>2 couleurs</Link> ou au
          classique <Link href={p("/spider-solitaire")}>Spider 1 couleur</Link>.
        </p>
      </>
    ),
  },

  "/freecell": {
    title: "FreeCell gratuit – Jeu de solitaire en ligne",
    description:
      "Jouez gratuitement au FreeCell en ligne : 52 cartes face visible, quatre cellules libres et presque toutes les donnes gagnables. Sans téléchargement.",
    name: "FreeCell",
    faq: [
      {
        q: "Est-ce le même FreeCell que dans Windows ?",
        a: "Oui. Le FreeCell est le solitaire livré avec Windows sous ce même nom. Les règles sont exactement les mêmes.",
      },
      {
        q: "Peut-on gagner toutes les parties de FreeCell ?",
        a: "Presque toutes. Pratiquement chaque donne peut être gagnée avec le bon plan ; sur les 32 000 donnes d’origine de Microsoft, une seule n’a jamais été résolue.",
      },
      {
        q: "Combien de cartes puis-je déplacer à la fois ?",
        a: "Autant que vous pourriez en déplacer une par une grâce aux cellules libres et aux colonnes vides : (cellules libres + 1) × 2 pour chaque colonne vide. Zolitaire vous laisse faire glisser toute la suite quand c’est possible.",
      },
      {
        q: "Que peut-on mettre dans une cellule libre ?",
        a: "N’importe quelle carte seule. Les cellules libres sont des places de stationnement temporaires : utilisez-en une pour atteindre la carte du dessous, puis jouez la carte garée.",
      },
      {
        q: "Pourquoi les cartes montent-elles toutes seules sur les fondations ?",
        a: "Les cartes montent automatiquement dès qu’elles ne peuvent plus servir dans les colonnes. Cela vous épargne des clics sans jamais vous coûter un coup.",
      },
      {
        q: "Peut-on jouer au FreeCell avec moins de cellules libres ?",
        a: "Oui. Les onglets au-dessus de la table permettent de passer de 4 à 3, 2 ou 1 cellule libre. Les règles ne changent pas, mais chaque cellule retirée rend la partie plus difficile.",
      },
      {
        q: "Le FreeCell, est-ce la même chose que le Solitaire ?",
        a: "C’est un solitaire, mais différent du Klondike : toutes les cartes sont face visible, il n’y a pas de pioche et vous disposez de quatre cellules libres. Le jeu repose presque entièrement sur l’habileté.",
      },
    ],
    body: (
      <>
        <h1>Jouez au FreeCell gratuitement en ligne</h1>
        <p className="lead">
          Le FreeCell est le solitaire où rien n’est caché. Les 52 cartes sont distribuées face visible et quatre
          cellules libres vous donnent de la marge de manœuvre. Presque toutes les donnes sont gagnables : chacune est un
          casse-tête qui a sa solution.
        </p>

        <h2>Comment jouer au FreeCell</h2>
        <h3>But du jeu</h3>
        <p>Placez les 52 cartes sur les quatre fondations, par couleur et de l’As au Roi.</p>
        <h3>Mise en place</h3>
        <p>
          Toutes les cartes sont distribuées face visible en huit colonnes, sept dans les quatre premières et six dans
          les autres. Les quatre cellules libres et les quatre fondations sont vides au départ.
        </p>
        <GuideFigure name="freecell-layout" locale="fr" />
        <h3>Règles</h3>
        <ul>
          <li>Dans les colonnes, on descend en alternant rouge et noir : un 8 rouge sur un 9 noir.</li>
          <li>N’importe quelle carte seule peut aller dans une cellule libre vide.</li>
          <li>N’importe quelle carte ou suite peut aller dans une colonne vide.</li>
          <li>Les fondations se montent par couleur, de l’As au Roi.</li>
          <li>Vous pouvez déplacer une suite d’un coup si vous avez assez de cellules libres et de colonnes vides pour la déplacer carte par carte.</li>
        </ul>
        <h3>Commandes</h3>
        <ul>
          <li>Faites glisser les cartes ou cliquez sur l’une d’elles pour l’envoyer au meilleur endroit.</li>
          <li><strong>Annuler</strong> est illimité, <strong>Indice</strong> suggère un coup et <strong>Recommencer</strong> rejoue la donne.</li>
        </ul>

        <h2>Conseils rapides</h2>
        <ol>
          <li><strong>Regardez avant de jouer.</strong> Repérez les As et prévoyez comment les dégager.</li>
          <li><strong>Gardez les cellules libres vides.</strong> Chaque cellule occupée divise par deux la longueur des suites que vous pouvez déplacer.</li>
          <li><strong>Videz une colonne.</strong> Elle vaut plus que deux cellules libres.</li>
        </ol>

        <h2>Le FreeCell est-il difficile ?</h2>
        <p>
          Le FreeCell s’apprend en un instant et offre l’une des meilleures chances de victoire de tous les
          solitaires : presque toutes les donnes sont gagnables. La difficulté, c’est la planification. Un coup
          irréfléchi en début de partie peut remplir vos cellules et vous laisser sans issue. Si ce genre de défi vous
          plaît, essayez ensuite le <Link href={p("/spider-solitaire-2-suits")}>Spider 2 couleurs</Link>.
        </p>

        <h2>4, 3, 2 ou 1 cellule libre ?</h2>
        <p>
          Le FreeCell classique compte quatre cellules libres. Retirez-en et la même donne devient nettement plus
          ardue : moins de cartes se déplacent d’un coup et il reste moins de place pour trier les colonnes. Changez de
          version avec les onglets au-dessus de la table.
        </p>
        <table className="compare">
          <thead>
            <tr><th>Cellules libres</th><th>Difficulté</th><th>Jouer</th></tr>
          </thead>
          <tbody>
            <tr><td>4</td><td>Classique : presque toutes les donnes sont gagnables</td><td>Cette page</td></tr>
            <tr><td>3</td><td>Un peu plus difficile, la plupart des donnes gagnables</td><td><Link href={p("/freecell-3-cells")}>FreeCell 3 cellules</Link></td></tr>
            <tr><td>2</td><td>Difficile : beaucoup de donnes gagnables, pas toutes</td><td><Link href={p("/freecell-2-cells")}>FreeCell 2 cellules</Link></td></tr>
            <tr><td>1</td><td>Expert : beaucoup de donnes impossibles à gagner</td><td><Link href={p("/freecell-1-cell")}>FreeCell 1 cellule</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/freecell-3-cells": {
    title: "FreeCell 3 cellules (3 Cells) – Jeu gratuit",
    description:
      "Jouez au FreeCell 3 cellules (3 Cells) gratuit en ligne : une cellule libre de moins que le classique, chaque coup compte. Annulation et indices illimités.",
    name: "FreeCell 3 cellules",
    faq: [
      {
        q: "Le FreeCell à 3 cellules libres est-il difficile ?",
        a: "À peine plus que le FreeCell classique. La plupart des donnes restent gagnables, mais votre marge de manœuvre se réduit : une erreur d’ouverture se paie plus cher.",
      },
      {
        q: "Pourquoi puis-je déplacer moins de cartes à la fois ?",
        a: "Parce qu’une suite transite par les cellules libres une carte après l’autre. Avec trois cellules et aucune colonne vide, vous déplacez jusqu’à quatre cartes ; chaque carte garée dans une cellule réduit ce nombre.",
      },
      {
        q: "Mes parties à 3 cellules sont-elles comptées à part ?",
        a: "Oui. Chaque version du FreeCell tient ses propres statistiques de parties jouées et gagnées : votre bilan au FreeCell classique reste intact.",
      },
      {
        q: "Puis-je revenir à 4 cellules ?",
        a: "Oui, quand vous voulez : cliquez simplement sur l’onglet « 4 cellules » au-dessus de la table.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 3 cellules</h1>
        <p className="lead">
          Le FreeCell classique, privé d’une de ses cellules libres. C’est la marche la plus douce au-dessus de
          l’original : la plupart des donnes se gagnent encore, mais un coup distrait ne pardonne plus, et la cellule
          manquante se fait sentir dès le milieu de partie.
        </p>

        <h2>En quoi le FreeCell 3 cellules diffère-t-il du FreeCell ?</h2>
        <p>
          La donne, les huit colonnes et toutes les règles sont celles du FreeCell classique ; seul change le nombre de
          cellules libres, trois au lieu de quatre. Cette cellule en moins pèse plus lourd qu’il n’y paraît, car elle
          limite la longueur des suites que vous pouvez déplacer en une fois. Vous découvrez le jeu ? Les règles sont
          expliquées sur la page <Link href={p("/freecell")}>FreeCell</Link>.
        </p>

        <h2>Combien de cartes peut-on déplacer avec 3 cellules ?</h2>
        <p>
          Une suite se déplace d’un bloc uniquement si vous pourriez la déplacer carte par carte en passant par vos
          cellules libres et vos colonnes vides. Avec 3 cellules vides, voici le maximum que vous pouvez poser sur une
          autre colonne :
        </p>
        <table className="compare">
          <thead>
            <tr><th>Colonnes vides</th><th>Cartes déplaçables</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>4</td></tr>
            <tr><td>1</td><td>8</td></tr>
            <tr><td>2</td><td>16</td></tr>
            <tr><td>3</td><td>32</td></tr>
          </tbody>
        </table>
        <p>Chaque carte garée dans une cellule libre fait baisser ces chiffres.</p>

        <h2>Stratégie avec 3 cellules</h2>
        <ol>
          <li><strong>Comptez vos cellules avant chaque long déplacement.</strong> Sans colonne vide, une suite de quatre cartes exige vos trois cellules vides. Une seule carte garée, et le coup tombe à l’eau.</li>
          <li><strong>Ne garez pas une carte que vous ne libérerez pas bientôt.</strong> Au FreeCell classique, une carte coincée en cellule est une simple gêne ; avec trois cellules, elle vous prive d’un tiers de votre espace.</li>
          <li><strong>Visez une colonne vide tôt.</strong> Elle double la longueur de chaque suite déplaçable, ce qui compense largement la cellule perdue.</li>
          <li><strong>Dégagez d’abord les As et les 2.</strong> Ce sont les petites cartes enfouies dans les longues colonnes qui finissent par remplir vos cellules : sortez-les avant tout le reste.</li>
        </ol>

        <h2>Peut-on gagner au FreeCell 3 cellules ?</h2>
        <p>
          Oui, la plupart des donnes du FreeCell 3 cellules sont gagnables. L’écart avec le classique apparaît en milieu
          de partie, quand il faut déplacer de longues suites et que la cellule manquante oblige à les découper en petits
          morceaux. Si vous gagnez sans peine au FreeCell classique, voilà le défi suivant tout trouvé.
        </p>

        <h2>Les autres jeux de FreeCell</h2>
        <p>
          Jouez au <Link href={p("/freecell")}>FreeCell classique</Link> avec ses quatre cellules libres, ou essayez les
          versions <Link href={p("/freecell-2-cells")}>2 cellules</Link> et <Link href={p("/freecell-1-cell")}>1 cellule</Link>.
        </p>
      </>
    ),
  },

  "/freecell-2-cells": {
    title: "FreeCell 2 cellules (2 Cells) gratuit en ligne",
    description:
      "FreeCell 2 cellules (2 Cells) gratuit en ligne : deux fois moins de cellules libres que le classique, un vrai test d’anticipation. Annulation et indices.",
    name: "FreeCell 2 cellules",
    faq: [
      {
        q: "Toutes les parties de FreeCell 2 cellules sont-elles gagnables ?",
        a: "Non. La plupart demandent un plan clair dès le premier coup, et dans certaines, les petites cartes sont trop enfouies pour être atteintes avec deux cellules, quoi que vous fassiez.",
      },
      {
        q: "Quelle est la meilleure ouverture au FreeCell à 2 cellules ?",
        a: "Cherchez la colonne qui se vide en un minimum de coups, surtout si elle cache des As ou des 2. Une colonne vide obtenue tôt vaut mieux que vos deux cellules réunies.",
      },
      {
        q: "Combien de cartes puis-je déplacer d’un coup avec 2 cellules ?",
        a: "Jusqu’à trois sans colonne vide, six avec une colonne vide et douze avec deux.",
      },
      {
        q: "Le 2 cellules est-il plus difficile que le 3 cellules ?",
        a: "Oui, nettement. Avec trois cellules, la plupart des donnes sont gagnables ; avec deux, il faut voir beaucoup plus loin.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 2 cellules</h1>
        <p className="lead">
          Le FreeCell avec deux fois moins de place pour garer vos cartes. Avec deux cellules libres seulement,
          impossible de rattraper une mauvaise ouverture en déplaçant des cartes au petit bonheur : il faut lire la
          donne, choisir la colonne à vider en premier et s’en tenir à un plan. Beaucoup de donnes restent gagnables,
          mais pas toutes.
        </p>

        <h2>Ce qui change au FreeCell 2 cellules</h2>
        <p>
          Hormis les cellules libres, tout est identique au FreeCell classique : même donne, mêmes huit colonnes, mêmes
          règles. Passer de quatre cellules à deux réduit de moitié votre espace pour trier les colonnes et raccourcit
          les suites que vous pouvez déplacer. Première partie ? Commencez par les règles détaillées sur la
          page <Link href={p("/freecell")}>FreeCell</Link>.
        </p>

        <h2>Déplacer des suites avec 2 cellules libres</h2>
        <p>
          Le principe reste le même : une suite ne bouge en bloc que si elle pourrait passer carte à carte par les
          cellules et les colonnes vides. Avec deux cellules disponibles, voici les limites :
        </p>
        <table className="compare">
          <thead>
            <tr><th>Colonnes vides</th><th>Cartes déplaçables</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>3</td></tr>
            <tr><td>1</td><td>6</td></tr>
            <tr><td>2</td><td>12</td></tr>
            <tr><td>3</td><td>24</td></tr>
          </tbody>
        </table>
        <p>Dès qu’une cellule est occupée, ces nombres diminuent.</p>

        <h2>Stratégie pour le FreeCell 2 cellules</h2>
        <ol>
          <li><strong>Choisissez une colonne à vider, et videz-la.</strong> Avec deux cellules, la colonne vide est votre véritable plan de travail : elle rend plus de services que vos deux cellules réunies. Prenez la plus courte, ou celle qui cache le plus de petites cartes.</li>
          <li><strong>Gardez une cellule libre aussi longtemps que possible.</strong> Les deux cellules pleines, vous ne déplacez plus qu’une carte à la fois, et la partie peut se bloquer en quelques coups.</li>
          <li><strong>Ne bâtissez de longues suites que là où elles resteront.</strong> Déplacer une suite de cinq cartes avec deux cellules exige une colonne vide : construisez sur les colonnes que vous n’aurez pas à bouger.</li>
          <li><strong>Annulez tôt, pas trop tard.</strong> Quand les deux cellules sont pleines et qu’aucune carte ne peut rejoindre les fondations, revenez au coup qui a rempli la deuxième cellule et tentez une autre piste.</li>
        </ol>

        <h2>Le FreeCell 2 cellules se gagne-t-il toujours ?</h2>
        <p>
          Le FreeCell 2 cellules est un tout autre jeu que le classique : beaucoup de donnes se gagnent en jouant avec
          soin, d’autres non, faute d’espace pour exhumer les cartes nécessaires. Il récompense les joueurs qui aiment
          planifier toute la partie dès le premier coup d’œil sur la table.
        </p>

        <h2>Autres versions du FreeCell</h2>
        <p>
          Revenez au <Link href={p("/freecell")}>FreeCell classique</Link> et à ses quatre cellules, soufflez un peu
          avec le <Link href={p("/freecell-3-cells")}>3 cellules</Link>, ou tentez
          le <Link href={p("/freecell-1-cell")}>FreeCell 1 cellule</Link>, le plus exigeant.
        </p>
      </>
    ),
  },

  "/freecell-1-cell": {
    title: "FreeCell 1 cellule (1 Cell) – Défi expert",
    description:
      "FreeCell 1 cellule (1 Cell) gratuit en ligne : le FreeCell le plus dur, réservé aux experts. Même donne, mêmes règles, une seule cellule. Sans inscription.",
    name: "FreeCell 1 cellule",
    faq: [
      {
        q: "Peut-on gagner au FreeCell avec 1 cellule ?",
        a: "Certaines donnes, oui, à force de précision, mais beaucoup sont tout bonnement impossibles. C’est un défi pour joueurs aguerris plutôt qu’un jeu de détente.",
      },
      {
        q: "Combien de cartes puis-je déplacer d’un coup avec 1 cellule ?",
        a: "Deux sans colonne vide, quatre avec une colonne vide. Une fois la cellule occupée, vous ne déplacez plus que des cartes isolées, à moins de disposer d’une colonne vide.",
      },
      {
        q: "Le FreeCell 1 cellule est-il la version la plus difficile ?",
        a: "Des quatre proposées sur Zolitaire, oui. Le FreeCell classique à quatre cellules est le plus facile, puis viennent les versions 3, 2 et 1 cellule.",
      },
      {
        q: "Par où commencer si 1 cellule est trop difficile ?",
        a: "Essayez d’abord le FreeCell 2 ou 3 cellules grâce aux onglets au-dessus de la table, et revenez quand vous les gagnez régulièrement.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 1 cellule</h1>
        <p className="lead">
          Le FreeCell le plus difficile : une seule cellule libre, et aucune autre marge. Presque chaque coup doit être
          prévu à l’avance, beaucoup de donnes sont impossibles à gagner, et chaque victoire est un véritable exploit.
          Un FreeCell pour ceux qui connaissent le jeu classique sur le bout des doigts.
        </p>

        <h2>FreeCell 1 cellule : la différence avec le classique</h2>
        <p>
          La donne et les règles sont celles du FreeCell classique ; seules les cellules libres passent de quatre à une.
          Le jeu ne consiste alors plus à gérer de l’espace, mais à trouver l’ordre exact des coups qui garde cet espace
          ouvert. Si vous n’avez jamais joué, lisez d’abord les règles sur la page <Link href={p("/freecell")}>FreeCell</Link>.
        </p>

        <h2>Combien de cartes bougent avec une seule cellule ?</h2>
        <p>
          Comme dans tout FreeCell, déplacer une suite d’un coup revient à la faire transiter, carte après carte, par
          les emplacements vides. Avec votre unique cellule libre, le maximum déplaçable vers une autre colonne est le
          suivant :
        </p>
        <table className="compare">
          <thead>
            <tr><th>Colonnes vides</th><th>Cartes déplaçables</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>2</td></tr>
            <tr><td>1</td><td>4</td></tr>
            <tr><td>2</td><td>8</td></tr>
            <tr><td>3</td><td>16</td></tr>
          </tbody>
        </table>
        <p>Si la cellule est occupée, tous ces chiffres sont divisés par deux.</p>

        <h2>Bien jouer avec 1 cellule</h2>
        <ol>
          <li><strong>Voyez la cellule comme un passage, pas comme un entrepôt.</strong> N’y placez une carte que si elle débloque immédiatement un coup, et prévoyez comment elle en ressortira.</li>
          <li><strong>Les colonnes vides sont tout.</strong> Avec une seule cellule, une colonne vide est votre unique véritable espace de manœuvre. La plupart des victoires viennent d’une colonne vidée tôt et conservée.</li>
          <li><strong>Lisez toute la donne avant de commencer.</strong> Repérez où sont enfouis les As et les 2 et comptez les cartes posées sur chacun. Attaquez la colonne qui en libère le plus.</li>
          <li><strong>Faites de l’annulation un outil de recherche.</strong> Poussez une piste jusqu’au bout, puis revenez au dernier vrai choix. Avec une cellule, c’est ainsi que l’on résout les donnes.</li>
        </ol>

        <h2>Le FreeCell 1 cellule est-il gagnable ?</h2>
        <p>
          Le FreeCell 1 cellule est un casse-tête d’expert. Certaines donnes se résolvent avec un jeu exact, mais
          beaucoup restent perdues d’avance, aussi bien que vous jouiez. Si une donne semble impossible après quelques
          essais, elle l’est peut-être : lancez-en une nouvelle, ou échauffez-vous avec 2 ou 3 cellules.
        </p>

        <h2>Plus de FreeCell</h2>
        <p>
          Pour vous entraîner, passez par le <Link href={p("/freecell-3-cells")}>FreeCell 3 cellules</Link> ou
          le <Link href={p("/freecell-2-cells")}>2 cellules</Link>, ou retrouvez le confort
          du <Link href={p("/freecell")}>FreeCell classique</Link> et de ses quatre cellules libres.
        </p>
      </>
    ),
  },

  "/pyramid-solitaire": {
    title: "Solitaire Pyramide (Pyramid Solitaire) gratuit",
    description:
      "Jouez gratuitement au Solitaire Pyramide (Pyramid Solitaire) : formez des paires qui font 13 pour démonter la pyramide, avec 1, 3 ou une infinité de passages.",
    name: "Solitaire Pyramide",
    faq: [
      {
        q: "Quelles cartes font 13 ?",
        a: "As (1) et Dame (12), 2 et Valet (11), 3 et 10, 4 et 9, 5 et 8, 6 et 7. Le Roi vaut 13 à lui seul et se retire sans partenaire.",
      },
      {
        q: "Combien de passages dans la pioche puis-je faire ?",
        a: "À vous de choisir : 1 passage, 3 passages (la règle habituelle) ou illimité, avec les onglets au-dessus de la table.",
      },
      {
        q: "Faut-il vider la pioche pour gagner ?",
        a: "Non. Vous gagnez dès que les 28 cartes de la pyramide ont disparu.",
      },
      {
        q: "Le Solitaire Pyramide est-il difficile ?",
        a: "C’est l’un des solitaires les plus durs, surtout avec un seul passage. Avec des passages illimités, on gagne beaucoup plus de parties.",
      },
      {
        q: "Peut-on gagner toutes les parties de Solitaire Pyramide ?",
        a: "Non. Dans certaines donnes, une carte finit posée sur les cartes mêmes dont elle a besoin, quoi que vous fassiez. L’annulation et les passages supplémentaires vous font gagner plus souvent, mais pas à chaque fois.",
      },
    ],
    body: (
      <>
        <h1>Jouez au Solitaire Pyramide gratuitement en ligne</h1>
        <p className="lead">
          Le Solitaire Pyramide (Pyramid Solitaire) est rapide, simple et étonnamment retors : retirez des paires de
          cartes dont la somme fait 13 jusqu’à faire disparaître la pyramide. Choisissez 1, 3 ou un nombre illimité de
          passages dans la pioche.
        </p>

        <h2>Comment jouer au Solitaire Pyramide</h2>
        <h3>But du jeu</h3>
        <p>Retirez les 28 cartes de la pyramide.</p>
        <h3>Mise en place</h3>
        <p>
          28 cartes sont distribuées face visible en une pyramide de sept rangées, chaque carte chevauchant deux cartes
          de la rangée du dessous. Les 24 autres cartes forment la pioche.
        </p>
        <GuideFigure name="pyramid-layout" locale="fr" />
        <h3>Règles</h3>
        <ul>
          <li>Retirez deux cartes libres dont la somme fait 13. L’As vaut 1, le Valet 11 et la Dame 12.</li>
          <li>Le Roi vaut 13 : il se retire donc tout seul.</li>
          <li>Une carte de la pyramide est libre quand plus aucune carte ne la recouvre.</li>
          <li>Cliquez sur la pioche pour retourner une carte sur la défausse. La carte du dessus de la défausse peut former une paire avec une carte libre de la pyramide.</li>
          <li>Quand la pioche est vide, retournez la défausse s’il vous reste des passages.</li>
        </ul>
        <h3>Commandes</h3>
        <ul>
          <li>Cliquez sur deux cartes pour les associer, ou faites glisser l’une sur l’autre. Cliquez sur un Roi pour le retirer.</li>
          <li><strong>Annuler</strong> est illimité et <strong>Indice</strong> vous montre une paire.</li>
        </ul>

        <h2>Conseils rapides</h2>
        <ol>
          <li><strong>Choisissez les paires qui libèrent de nouvelles cartes.</strong> Une paire prise dans la pyramide vaut mieux qu’une paire avec la défausse.</li>
          <li><strong>Travaillez des deux côtés.</strong> Chaque carte est retenue par deux cartes en dessous.</li>
          <li><strong>Retenez la pioche.</strong> Elle sort dans le même ordre à chaque passage.</li>
          <li><strong>Gardez une carte de la défausse si possible.</strong> Si la carte de la pyramide qui lui correspond va bientôt se libérer, attendez-la.</li>
        </ol>


        <h2>1 passage, 3 passages ou illimité</h2>
        <ul>
          <li><strong>1 passage :</strong> vous parcourez la pioche une seule fois. La règle la plus stricte, et la plus difficile à gagner.</li>
          <li><strong>3 passages :</strong> la défausse se retourne deux fois, pour trois tours de pioche. La règle habituelle.</li>
          <li><strong>Illimité :</strong> retournez la défausse autant de fois que vous voulez. La partie la plus détendue, idéale pour apprendre.</li>
        </ul>

        <h2>Pourquoi certaines donnes sont impossibles</h2>
        <p>
          La Pyramide est un jeu de blocages cachés. Une carte est coincée pour de bon quand les cartes qui lui
          correspondent sont en dessous d’elle : par exemple un 6 posé sur deux 7, alors que les deux autres 7 sont déjà
          partis. Aucun passage dans la pioche ne peut le libérer. C’est pourquoi l’ordre des paires compte autant :
          avant de retirer une paire, regardez quelles cartes elle découvre et si leurs partenaires sont encore en jeu.
        </p>

        <h2>Les paires qui font 13</h2>
        <table className="compare">
          <thead>
            <tr><th>Carte</th><th>S’associe avec</th></tr>
          </thead>
          <tbody>
            <tr><td>As (1)</td><td>Dame (12)</td></tr>
            <tr><td>2</td><td>Valet (11)</td></tr>
            <tr><td>3</td><td>10</td></tr>
            <tr><td>4</td><td>9</td></tr>
            <tr><td>5</td><td>8</td></tr>
            <tr><td>6</td><td>7</td></tr>
            <tr><td>Roi (13)</td><td>Se retire seul</td></tr>
          </tbody>
        </table>
        <p>
          Vous aimez associer ? Essayez le <Link href={p("/mahjong")}>Mahjong Solitaire</Link>. Envie d'un jeu plus rapide en forme de pics ? Jouez au <Link href={p("/tripeaks-solitaire")}>Solitaire TriPeaks</Link>, où l'on vide trois pics une carte au-dessus ou en dessous.
        </p>
      </>
    ),
  },

  "/spades": {
    title: "Spades (Pique) – Jeu de cartes gratuit",
    description:
      "Jouez au Spades (Pique) gratuitement en ligne, avec un partenaire contre deux adversaires de l’ordinateur. Annoncez et faites vos plis, en 250 ou 500 points.",
    name: "Spades",
    faq: [
      {
        q: "Pourquoi le jeu s’appelle-t-il Spades ?",
        a: "Spades signifie « piques » en anglais : c’est la couleur qui est toujours atout. En français, on garde le plus souvent le nom anglais.",
      },
      {
        q: "Que veut dire annoncer 0 ?",
        a: "Annoncer 0 (appelé Nil) revient à s’engager à ne faire aucun pli. Si vous réussissez, votre équipe marque 100 points ; si vous en faites ne serait-ce qu’un, elle en perd 100.",
      },
      {
        q: "Que sont les plis en trop ?",
        a: "Ce sont les plis que votre équipe fait au-delà de son annonce (en anglais, les bags). Chacun rapporte 1 point, mais tous les 10 plis en trop, votre équipe perd 100 points.",
      },
      {
        q: "Qui est mon partenaire ?",
        a: "Le joueur assis en face de vous. Le bouton Personnages vous permet de choisir qui s’assoit à chaque place.",
      },
      {
        q: "Puis-je entamer à pique ?",
        a: "Seulement une fois les piques ouverts (quelqu’un a joué un pique sur une autre couleur), ou quand il ne vous reste que des piques.",
      },
      {
        q: "Puis-je jouer contre d’autres personnes ?",
        a: "Pas encore. Vous jouez avec un partenaire de l’ordinateur contre deux adversaires de l’ordinateur.",
      },
      {
        q: "Combien de points faut-il pour gagner au Spades ?",
        a: "500 pour une partie classique, ou 250 pour une partie plus courte. Si les deux équipes dépassent l’objectif dans la même manche, le score le plus élevé l’emporte ; en cas d’égalité, la partie continue.",
      },
      {
        q: "Peut-on annoncer un Blind Nil ?",
        a: "Non. Le Blind Nil (annoncer Nil avant de regarder ses cartes) est une règle maison de certaines tables. Ici, seul le Nil classique est possible.",
      },
    ],
    body: (
      <>
        <h1>Jouez au Spades gratuitement en ligne</h1>
        <p className="lead">
          Le Spades (le jeu de « pique ») est le grand classique des jeux de cartes à deux contre deux : annoncez combien
          de plis votre partenaire et vous allez faire, puis tenez votre contrat. Le pique est toujours atout. Jouez avec
          un partenaire de l’ordinateur contre deux adversaires, en 250 ou 500 points.
        </p>

        <h2>Comment jouer au Spades</h2>
        <h3>But du jeu</h3>
        <p>Être la première équipe à atteindre 500 points (ou 250 pour une partie rapide) en réussissant vos annonces.</p>

        <h3>Cartes et atout</h3>
        <p>
          Un jeu de 52 cartes, 13 par joueur. L’As est la carte la plus forte et le 2 la plus faible. Le pique est
          toujours atout : n’importe quel pique bat n’importe quelle carte d’une autre couleur.
        </p>

        <h3>Les annonces</h3>
        <ul>
          <li>Chaque joueur reçoit 13 cartes et annonce combien de plis il pense faire, de 0 à 13.</li>
          <li>Votre annonce et celle de votre partenaire s’additionnent pour former le contrat de l’équipe.</li>
          <li>Annoncer 0 (Nil), c’est s’engager à ne faire aucun pli : +100 si vous réussissez, −100 sinon.</li>
        </ul>
        <h3>Le jeu</h3>
        <ul>
          <li>Fournissez la couleur demandée si vous le pouvez. Sinon, jouez n’importe quelle carte, y compris un pique.</li>
          <li>Le pique le plus fort remporte le pli ; si aucun pique n’a été joué, c’est la carte la plus forte de la couleur demandée.</li>
          <li>On ne peut pas entamer à pique tant que les piques ne sont pas ouverts, sauf si vous n’avez que des piques.</li>
        </ul>
        <h3>Décompte des points</h3>
        <ul>
          <li>Contrat réussi : 10 points par pli annoncé, +1 par pli en trop.</li>
          <li>Contrat chuté : −10 points par pli annoncé.</li>
          <li>Tous les 10 plis en trop : −100.</li>
        </ul>


        <h2>Exemples de décompte</h2>
        <table className="compare">
          <thead>
            <tr><th>Votre équipe</th><th>Points</th></tr>
          </thead>
          <tbody>
            <tr><td>Annonce 5 (3 + 2) et fait 7 plis</td><td>+52, et 2 plis en trop</td></tr>
            <tr><td>Annonce 6 et fait 5 plis</td><td>−60</td></tr>
            <tr><td>Vous annoncez Nil et ne faites aucun pli ; votre partenaire annonce 4 et en fait 4</td><td>+140</td></tr>
            <tr><td>Vous annoncez Nil mais faites 2 plis ; votre partenaire annonce 4 et en fait 4</td><td>−58, et 2 plis en trop</td></tr>
          </tbody>
        </table>
        <p>Les plis du joueur qui a annoncé Nil ne comptent jamais pour l’annonce de son partenaire : ils deviennent seulement des plis en trop.</p>

        <h2>Le déroulement d’une manche</h2>
        <p>
          La donne passe d’une place vers la gauche à chaque manche. Le joueur à gauche du donneur annonce le premier,
          puis les autres chacun à leur tour, et c’est ce même joueur qui entame le premier pli.
        </p>

        <h2>Conseils rapides</h2>
        <ol>
          <li><strong>Comptez vos plis sûrs.</strong> Les As, les Rois bien gardés et les gros piques.</li>
          <li><strong>Soutenez votre partenaire.</strong> S’il annonce haut, ne lui prenez pas ses plis ; s’il annonce 0, couvrez-le.</li>
          <li><strong>Faites-vous discret une fois le contrat rempli.</strong> Les plis supplémentaires deviennent des plis en trop.</li>
          <li><strong>Surveillez vos plis en trop.</strong> À 7 ou 8, annoncez un pli de plus plutôt que de risquer la pénalité.</li>
        </ol>
        <p>
          Vous préférez jouer chacun pour soi ? Jouez à la <Link href={p("/hearts")}>Dame de pique</Link>.
        </p>
      </>
    ),
  },

  "/hearts": {
    title: "Dame de pique (Hearts) – Jeu de cartes gratuit",
    description:
      "Jouez gratuitement à la Dame de pique (Hearts) contre trois joueurs de l’ordinateur. Passez trois cartes, évitez les cœurs et la Dame de pique, ou prenez tout.",
    name: "Dame de pique (Hearts)",
    faq: [
      {
        q: "Comment gagner à la Dame de pique ?",
        a: "En ayant le score le plus bas quand quelqu’un atteint la limite (100 points, ou 50 pour une partie courte). Chaque cœur ramassé vaut 1 point et la Dame de pique, 13.",
      },
      {
        q: "Qu’est-ce que le grand chelem ?",
        a: "C’est ramasser les 13 cœurs et la Dame de pique dans une même manche (en anglais, shoot the moon). Vous marquez 0 et tous les autres marquent 26.",
      },
      {
        q: "Dans quel sens passer les cartes ?",
        a: "À gauche, puis à droite, puis en face, puis pas de passage, et on recommence.",
      },
      {
        q: "Qui entame en premier ?",
        a: "Le joueur qui a le 2 de trèfle après le passage, et il doit l’entamer.",
      },
      {
        q: "Quand peut-on entamer à cœur ?",
        a: "Une fois qu’un cœur a été joué sur une autre couleur, ou quand il ne vous reste que des cœurs.",
      },
      {
        q: "Combien de joueurs à la Dame de pique ?",
        a: "Quatre, chacun pour soi. Ici, vous jouez contre trois joueurs de l’ordinateur, et c’est vous qui les choisissez.",
      },
      {
        q: "La Dame de pique, c’est le même jeu que Hearts et Black Lady ?",
        a: "Oui. Hearts est le nom anglais du jeu, et Black Lady un autre nom anglais, d’après la Dame de pique. Black Maria est une variante britannique avec des cartes de pénalité en plus.",
      },
    ],
    body: (
      <>
        <h1>Jouez à la Dame de pique gratuitement en ligne</h1>
        <p className="lead">
          La Dame de pique (Hearts en anglais, parfois appelée « jeu des cœurs ») est le jeu de plis où remporter un pli
          est une mauvaise nouvelle. Évitez les cœurs et la Dame de pique, ou ramassez-les tous d’un coup pour réussir
          le grand chelem. Jouez contre trois joueurs de l’ordinateur, en 100 ou 50 points.
        </p>

        <h2>Comment jouer à la Dame de pique</h2>
        <h3>But du jeu</h3>
        <p>Avoir le score le plus bas quand quelqu’un atteint la limite.</p>
        <h3>Le passage</h3>
        <p>
          À chaque manche, choisissez trois cartes à passer : à gauche, puis à droite, puis en face, puis pas de
          passage. Passez les cartes qui peuvent vous nuire, comme la Dame de pique ou les gros cœurs.
        </p>
        <h3>Le jeu</h3>
        <ul>
          <li>Le 2 de trèfle entame le premier pli.</li>
          <li>Fournissez la couleur demandée si vous le pouvez ; sinon, jouez n’importe quelle carte.</li>
          <li>La carte la plus forte de la couleur demandée remporte le pli. Il n’y a pas d’atout.</li>
          <li>Pas de points sur le premier pli, sauf si vous n’avez pas le choix.</li>
          <li>On ne peut pas entamer à cœur tant que les cœurs ne sont pas ouverts.</li>
        </ul>
        <h3>Décompte des points</h3>
        <ul>
          <li>Chaque cœur : 1 point. La Dame de pique : 13 points.</li>
          <li>Si vous réussissez le grand chelem (les 26 points), ce sont les autres qui marquent 26 chacun à votre place.</li>
        </ul>

        <h2>Bien choisir les cartes à passer</h2>
        <p>Les trois cartes que vous passez orientent toute la manche : passez-les avec un plan.</p>
        <ul>
          <li><strong>Passez l’As et le Roi de pique</strong> si vous avez peu de piques. L’un comme l’autre peut remporter le pli sur lequel tombe la Dame.</li>
          <li><strong>Gardez la Dame de pique</strong> si vous avez quatre piques plus petits ou davantage pour la protéger.</li>
          <li><strong>Videz une couleur.</strong> Passer vos deux ou trois derniers trèfles ou carreaux vous permet de vous défausser de vos cœurs plus tôt.</li>
          <li><strong>Lisez ce que vous recevez.</strong> Les cartes qu’on vous passe sont signalées : elles montrent ce dont ce joueur voulait se débarrasser.</li>
        </ul>

        <h2>Conseils rapides</h2>
        <ol>
          <li><strong>Comptez les points.</strong> Chaque manche en contient 26. Une fois la Dame et la plupart des cœurs tombés, vous pouvez remporter des plis sans risque.</li>
          <li><strong>Entamez à petit pique pour faire tomber la Dame</strong> quand ce n’est pas vous qui l’avez.</li>
          <li><strong>Empêchez un grand chelem</strong> en ramassant vous-même un cœur.</li>
        </ol>

        <h2>Dame de pique, Hearts et Black Lady</h2>
        <p>
          La Dame de pique est l’un des jeux de cartes les plus appréciés au monde : quatre joueurs, un jeu de 52 cartes
          et pas de partenaire. En anglais, on l’appelle Hearts, ou Black Lady, et beaucoup l’ont découvert sous Windows.
          Les règles sont celles que l’on connaît : on passe trois cartes, le 2 de trèfle entame, et les cœurs doivent
          être ouverts avant qu’on puisse entamer à cœur.
        </p>

        <h2>Vos adversaires</h2>
        <p>
          Choisissez vos adversaires avec le bouton Personnages, parmi huit joueurs comme Robert, professeur à la
          retraite, et Margaret, championne du club de bridge. Jouez en 100 points pour une partie complète ou en 50
          pour une partie rapide.
        </p>
        <p>
          Envie de jouer avec un partenaire ? Essayez le <Link href={p("/spades")}>Spades</Link>.
        </p>
      </>
    ),
  },

  "/mahjong": {
    title: "Mahjong gratuit – Mahjong Solitaire en ligne",
    description:
      "Jouez gratuitement au Mahjong Solitaire, aussi appelé Shanghai : associez les tuiles libres identiques pour vider le plateau. Chaque partie a une solution.",
    name: "Mahjong Solitaire",
    faq: [
      {
        q: "Quelles tuiles puis-je prendre ?",
        a: "Les tuiles libres : celles qui n’ont aucune tuile au-dessus et dont le côté gauche ou le côté droit est dégagé.",
      },
      {
        q: "Peut-on gagner toutes les parties ?",
        a: "Oui. Chaque partie est préparée pour pouvoir être vidée, même si vous pouvez encore vous bloquer en retirant les paires dans le mauvais ordre.",
      },
      {
        q: "Et s’il n’y a plus de paires ?",
        a: "Annulez pour essayer un autre ordre, ou appuyez sur Mélanger pour redisposer les tuiles restantes en une disposition encore résoluble.",
      },
      {
        q: "Combien de tuiles compte le Mahjong Solitaire ?",
        a: "136 : quatre exemplaires de chacune des 34 tuiles différentes (27 tuiles de famille, 4 vents et 3 dragons).",
      },
      {
        q: "Y a-t-il une limite de temps ?",
        a: "Non. L’horloge indique seulement la durée de la partie. Prenez tout le temps que vous voulez pour chaque coup.",
      },
    ],
    body: (
      <>
        <h1>Jouez au Mahjong Solitaire gratuitement en ligne</h1>
        <p className="lead">
          Le Mahjong Solitaire (Mahjong gratuit, aussi appelé Mahjong de paires ou Shanghai) est un jeu d’association
          de tuiles reposant : trouvez des paires de tuiles libres identiques et videz le plateau couche après couche.
          Ici, chaque partie a une solution.
        </p>

        <h2>Comment jouer au Mahjong Solitaire</h2>
        <h3>But du jeu</h3>
        <p>Retirez du plateau les 136 tuiles par paires identiques.</p>
        <h3>Règles</h3>
        <ul>
          <li>Cliquez sur deux tuiles libres identiques pour les retirer.</li>
          <li>Une tuile est libre quand rien ne la recouvre et que son côté gauche ou droit est dégagé.</li>
          <li>Les tuiles doivent être exactement identiques : même chiffre et même famille, ou même vent ou même dragon.</li>
          <li>Bloqué ? Annulez, demandez un indice ou mélangez les tuiles restantes.</li>
        </ul>
        <h3>Les tuiles</h3>
        <p>
          Trois familles numérotées de 1 à 9 (cercles, bambous et caractères), quatre vents et trois dragons, chacun en
          quatre exemplaires : 136 tuiles en tout.
        </p>


        <p>Il n’y a ni fleurs ni saisons dans ce jeu : chaque tuile ne s’associe qu’avec sa jumelle exacte.</p>
        <ul>
          <li><strong>Cercles</strong> (aussi appelés ronds ou pièces) : de un à neuf cercles.</li>
          <li><strong>Bambous</strong> : de un à neuf bambous. Le 1 de bambou est dessiné sous la forme d’un oiseau.</li>
          <li><strong>Caractères</strong> : les chiffres chinois 一 à 九 au-dessus du signe rouge 萬.</li>
          <li><strong>Vents</strong> : Est 東, Sud 南, Ouest 西 et Nord 北.</li>
          <li><strong>Dragons</strong> : rouge 中, vert 發 et blanc, une tuile unie encadrée de bleu.</li>
        </ul>
        <p>
          Le <Link href={p("/guides/how-to-play-mahjong")}>guide du Mahjong Solitaire</Link> présente chaque tuile en détail.
        </p>

        <h2>Le plateau : quatre couches, une Lanterne</h2>
        <p>
          Toutes les parties utilisent la même disposition, la Lanterne : quatre couches de tuiles, plus large à la base,
          avec une petite tour au centre. La forme ne change pas, mais les tuiles sont replacées à chaque partie : deux
          donnes ne se ressemblent jamais.
        </p>
        <p>
          Deux compteurs sous le plateau vous guident. <strong>Tuiles</strong> indique combien il en reste à retirer.{" "}
          <strong>Paires</strong> indique combien de paires identiques sont libres en ce moment. Quand il tombe à une ou
          deux, ralentissez et choisissez avec soin.
        </p>

        <h2>Mahjong Solitaire, Shanghai et Mahjong</h2>
        <p>
          Ce casse-tête porte plusieurs noms : Mahjong Solitaire, Shanghai, Mahjong de paires ou simplement Mahjong. Tous
          désignent ce jeu de paires pour un seul joueur. Le Mahjong traditionnel, lui, est un jeu chinois à quatre
          joueurs où l’on pioche et défausse des tuiles pour former une main gagnante, un peu comme au rami. Les tuiles
          sont les mêmes ; les jeux, non.
        </p>

        <h2>Conseils rapides</h2>
        <ol>
          <li><strong>Dégagez d’abord les piles hautes.</strong> Les tuiles du dessous restent bloquées tant qu’elles n’ont pas disparu.</li>
          <li><strong>Attaquez les longues rangées par les deux bouts.</strong></li>
          <li><strong>Si trois tuiles identiques sont libres, réfléchissez.</strong> Choisissez la paire qui laisse la quatrième à votre portée.</li>
          <li><strong>Préférez les paires qui découvrent des tuiles.</strong> Si vous avez le choix, retirez la paire qui libère une tuile en dessous.</li>
          <li><strong>Rien ne presse.</strong> Il n’y a pas de limite de temps, et c’est souvent la partie lente et réfléchie qui l’emporte.</li>
        </ol>
        <p>
          Vous aimez associer ? Essayez le <Link href={p("/pyramid-solitaire")}>Solitaire Pyramide</Link>, où les
          cartes s’associent pour faire 13.
        </p>
      </>
    ),
  },

  "/all-games": {
    title: "Tous les jeux – Solitaires et cartes gratuits",
    description:
      "Tous les jeux gratuits de Zolitaire : Solitaire 1 et 3 cartes, Spider, FreeCell, Pyramide, TriPeaks, Golf, Spades, Dame de pique et Mahjong, sans inscription.",
    h1: "Tous les jeux",
    lede: "Tous les jeux sont gratuits et se jouent dans le navigateur, sans téléchargement ni inscription.",
  },

  "/about": {
    title: "À propos",
    description:
      "Ce qu’est Zolitaire, nos autres sites de jeux gratuits, qui les a créés et comment nous contacter grâce au formulaire de contact.",
    body: (
      <div className="page page-wide">
        <h1>À propos</h1>
        <div className="about-columns">
          <div>
            <p>
              Zolitaire est un site de solitaires et de jeux de cartes gratuits construit autour d’une idée : le jeu
              passe en premier. Chaque page s’ouvre directement sur le jeu, prêt à jouer. Commencez par le <Link href={p("/")}>Solitaire</Link> ou
              parcourez <Link href={p("/all-games")}>tous les jeux</Link>.
            </p>
            <p>
              Nous voulons que l’on ait l’impression de jouer avec un vrai jeu de cartes, pas avec un jeu d’arcade. La
              table est en tapis vert et les cartes sont des cartes traditionnelles. Tout reste aussi proche que
              possible du jeu réel : rien que le jeu, comme vous y joueriez sur la table de la cuisine.
            </p>
            <p>
              Zolitaire s’adresse aux joueurs adultes : ceux qui ont grandi avec un jeu de cartes sur la table, et tous
              ceux qui préfèrent une partie calme et réaliste à une partie tape-à-l’œil et surchargée. Des cartes
              lisibles, un rythme posé et rien pour vous distraire du prochain coup.
            </p>

            <h2>Notre vision</h2>
            <p>
              Lancer une partie ne devrait demander aucun effort. Vous ouvrez le site et vous jouez déjà : pas
              d’inscription, pas de téléchargement, pas de menu à traverser d’abord. Les cartes sont distribuées dès que
              la page se charge.
            </p>
            <p>
              Beaucoup de sites de jeux placent des étapes entre vous et le jeu : créer un compte, installer une
              application, choisir un mode, fermer une fenêtre surgissante. Nous laissons ces étapes de côté. Tout ce
              qui n’est pas le jeu reste en retrait, pour que vous n’ayez à penser qu’aux cartes et à votre prochain
              coup. Il suffit d’ouvrir et de jouer.
            </p>

            <p>Si vous aimez Zolitaire, nos autres sites de jeux gratuits pourraient aussi vous plaire :</p>

            <h2>Les sites</h2>
            <ul>
              <li><a href={withRef("https://justplaycards.net", "about")}>justplaycards.net</a> : solitaires, Dame de pique et autres jeux de cartes dans un style dessin animé gai et coloré</li>
              <li><a href={withRef("https://justplay2048.com", "about")}>justplay2048.com</a> : le 2048 et ses variantes</li>
              <li><a href={withRef("https://justplaysnake.net", "about")}>justplaysnake.net</a> : le jeu du serpent classique</li>
              <li><a href={withRef("https://playwords.org", "about")}>playwords.org</a> : des jeux de mots comme le pendu et les mots mêlés</li>
            </ul>

            <h2>Informations sur le propriétaire et développeur</h2>
            <p>Dainiel Lim, ingénieur logiciel, a créé et gère plusieurs sites de jeux.</p>

            <h3>Coordonnées du propriétaire</h3>
            <address>
              Dainiel Lim
              <br />
              Sukuran St, Poblacion
              <br />
              Bongao, Tawi-Tawi
              <br />
              PH 7500
            </address>

            <h2>Crédits</h2>
            <p>
              Les faces des cartes proviennent de Vector Playing Cards, de Byron Knoll, publiées dans le domaine public.
            </p>
            <p>Les avatars des personnages des tables de cartes proviennent du pack Spring Avatars de Flaticon.</p>
          </div>

          <div>
            <h2 className="about-contact-title">Contact</h2>
            <p>
              Envoyez un message avec le <a href="#contact-form">formulaire de contact</a> ou écrivez à l’adresse
              indiquée dans les coordonnées du propriétaire.
            </p>
            <p>
              Il n’y a pas de champ e-mail et le nom est facultatif : vous pouvez donc écrire sans dire qui vous êtes.
              Cela signifie aussi qu’il n’y a aucun moyen de vous répondre directement.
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
    title: "Politique de confidentialité",
    description:
      "Ce que Zolitaire collecte : ni compte ni e-mail. Données de jeu dans votre navigateur, journaux serveur, Cloudflare, Google Analytics, contact et AdSense.",
    body: (
      <div className="page">
        <h1>Politique de confidentialité</h1>
        <p><em>Dernière mise à jour : novembre 2026</em></p>

        <h2>Ce que ce site ne fait pas</h2>
        <p>
          Il n’y a ni compte, ni inscription, et aucune adresse e-mail n’est collectée où que ce soit sur le site. Rien
          de ce que vous faites sur la table de jeu n’est envoyé nulle part.
        </p>

        <h2>Vos données de jeu</h2>
        <p>
          Le nombre de parties jouées et gagnées, l’activation du son, le dos de vos cartes et les personnes assises à
          vos côtés aux tables de Spades et de Dame de pique sont enregistrés dans le stockage local de votre propre
          navigateur, pour les retrouver lors de votre prochaine visite. Ces données ne quittent jamais votre appareil
          et sont supprimées quand vous effacez les données de votre navigateur. Les autres réglages (comme retourner 1
          ou 3 cartes) et la partie en cours ne sont pas enregistrés : ils durent le temps de votre navigation sur le
          site, et un rechargement de la page repart de zéro.
        </p>

        <h2>Le formulaire de contact</h2>
        <p>
          Si vous envoyez un message avec le <Link href={p("/about") + "#contact-form"}>formulaire de contact</Link>, le
          message et le nom saisi, le cas échéant, sont transmis via un service Google Apps Script au compte Google du
          propriétaire du site. Le formulaire ne demande pas d’adresse e-mail et le nom est facultatif : c’est vous qui
          décidez de dire qui vous êtes. Les messages sont uniquement lus ; ils ne sont jamais vendus ni partagés.
        </p>

        <h2>Informations collectées sur les visiteurs</h2>
        <p>
          Comme la plupart des sites web, l’hébergeur conserve des journaux serveur standard, comme l’adresse IP, le
          type de navigateur, la page de provenance et l’heure de la visite, afin de faire fonctionner le site et de le
          protéger.
        </p>
        <p>
          Ce site utilise{" "}
          <a href="https://www.cloudflare.com/web-analytics/" target="_blank" rel="noopener noreferrer">Cloudflare Web Analytics</a>{" "}
          pour mesurer le trafic global, par exemple quelles pages sont consultées et à quelle fréquence. Il n’utilise
          pas de cookies et ne suit pas les personnes sur d’autres sites.
        </p>
        <p>
          Ce site utilise également{" "}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Google Analytics</a>
          , qui utilise des cookies pour compter les visites et comprendre comment le site est utilisé. Vous pouvez le
          désactiver avec le{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">module de désactivation</a> de Google.
        </p>

        <h2>Publicité</h2>
        <p>
          Ce site affiche des annonces Google AdSense. Google, en tant que fournisseur tiers, utilise des cookies pour
          diffuser des annonces basées sur les visites antérieures de chaque personne sur ce site et sur d’autres sites
          web. Vous pouvez désactiver la publicité personnalisée dans les{" "}
          <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">paramètres des annonces Google</a>, ou
          désactiver de manière générale les cookies de fournisseurs tiers sur{" "}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">aboutads.info</a>.
        </p>

        <h2>Cookies</h2>
        <p>
          En dehors des cookies d’analyse et de publicité décrits ci-dessus, ce site ne crée pas de cookies propres.
          Votre navigateur peut aussi conserver des cookies de l’hébergeur ou du CDN pour des fonctions de base.
        </p>

        <h2>Modifications de cette politique</h2>
        <p>Si ce que le site collecte devait changer, cette page serait mise à jour en conséquence.</p>
      </div>
    ),
  },

  "/terms": {
    title: "Conditions d’utilisation",
    description:
      "Les conditions d’utilisation des solitaires et jeux de cartes gratuits de Zolitaire : usage personnel, publicités de tiers et absence de garantie.",
    body: (
      <div className="page">
        <h1>Conditions d’utilisation</h1>
        <p><em>Dernière mise à jour : novembre 2026</em></p>
        <p>En utilisant ce site, vous acceptez ces conditions. Si vous n’êtes pas d’accord, merci de ne pas l’utiliser.</p>

        <h2>Utilisation du site</h2>
        <p>
          Les jeux de ce site sont utilisables gratuitement pour un usage personnel et non commercial. Il n’y a pas de
          compte. Merci de ne pas tenter de perturber le site, de le surcharger de requêtes automatisées ni d’entraver
          son fonctionnement pour les autres visiteurs.
        </p>

        <h2>Les jeux</h2>
        <p>
          Le Solitaire, le Spider, le FreeCell, la Pyramide, le Spades, la Dame de pique et le Mahjong Solitaire sont
          des jeux traditionnels que proposent de nombreux sites et applications. Le code, les graphismes et les textes
          de ce site sont des créations originales, à l’exception des éléments crédités ci-dessous, et ne peuvent être ni
          copiés ni republiés sans autorisation.
        </p>

        <h2>Crédits</h2>
        <p>
          Les faces des cartes proviennent de Vector Playing Cards, de Byron Knoll, publiées dans le domaine public. Les
          avatars des personnages des tables de cartes proviennent du pack Spring Avatars de Flaticon. Voir la page{" "}
          <Link href={p("/about")}>À propos</Link>.
        </p>

        <h2>Votre progression</h2>
        <p>
          Vos statistiques et préférences (comme le dos des cartes) sont enregistrées dans votre propre navigateur. Elles
          peuvent être perdues si vous effacez les données du navigateur ou utilisez une fenêtre de navigation privée, et
          le site ne peut pas les récupérer.
        </p>

        <h2>Contenu de tiers</h2>
        <p>
          Ce site affiche des annonces Google AdSense. Ce contenu provient de Google et est soumis à ses propres
          conditions et règles. Les liens vers d’autres sites sont fournis par commodité ; ce site n’est pas responsable
          de leur contenu.
        </p>

        <h2>Messages que vous envoyez</h2>
        <p>
          Si vous envoyez un message avec le <Link href={p("/about") + "#contact-form"}>formulaire de contact</Link>,
          n’y mettez rien d’illégal ni rien que vous ne voudriez pas voir lu. Les suggestions que vous envoyez peuvent
          servir à améliorer le site.
        </p>

        <h2>Absence de garantie</h2>
        <p>
          Le site est fourni tel quel, sans garantie d’aucune sorte. Dans la mesure permise par la loi, le propriétaire
          du site décline toute responsabilité pour les pertes découlant de son utilisation.
        </p>

        <h2>Modifications</h2>
        <p>
          Ces conditions peuvent être mises à jour de temps à autre. La date ci-dessus indique leur dernière
          modification, et continuer à utiliser le site vaut acceptation de la version en vigueur. Le traitement des
          données des visiteurs est expliqué séparément dans la{" "}
          <Link href={p("/privacy")}>politique de confidentialité</Link>.
        </p>
      </div>
    ),
  },
};
