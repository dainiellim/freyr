import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import ContactForm from "@/components/ContactForm";
import { withRef } from "@/lib/ref";
import { localePath } from "../locales";
import type { Content } from "./types";

/**
 * German pages. Written for how German speakers search, not word for word from English:
 * "Solitär" (with "Solitaire", "Klondike" and "Patience") on the home page, "Spider Solitär",
 * "Pyramide Solitär", "Mahjong kostenlos", Spades paired with "Pik", and Hearts paired with its German
 * name: "Hearts (Schwarze Lady)". Informal du, and the card terms used in i18n/ui.ts: Talon,
 * Ablage, Zielstapel, Spalten, Farben, Stich, Ansage, Überstiche.
 */
const p = (path: string) => localePath("de", path);

export const de: Content = {
  "/": {
    title: "Solitär 1 Karte (Turn 1) – Klondike-Klassiker",
    description:
      "Klassisches Solitär mit 1 Karte (Solitaire Turn 1 / Draw 1) auf ruhigem grünem Filz im Vollbild: unbegrenzt Rückgängig und Tipps, kostenlos und ohne Anmeldung.",
    name: "Solitär 1 Karte (Klondike Turn 1)",
    faq: [
      {
        q: "Ist Solitär dasselbe wie Klondike?",
        a: "Ja. Klondike ist der eigentliche Name des Spiels, das die meisten einfach Solitär nennen: sieben Spalten, ein Talon zum Ziehen und vier Zielstapel zum Füllen. Auch Spider, FreeCell und Pyramide sind im weiteren Sinn Solitär-Spiele, weil man sie allein spielt, aber jedes hat eigene Regeln.",
      },
      {
        q: "Was bedeutet „1 Karte ziehen“?",
        a: "Vom Talon kommt jedes Mal nur eine Karte auf die Ablage. So erreichst du jede Karte im Talon, und das macht diese Variante zur leichtesten und entspanntesten. Bei Solitär mit 3 Karten kommen drei auf einmal, und nur die oberste ist spielbar.",
      },
      {
        q: "Kann man jedes Solitär-Spiel gewinnen?",
        a: "Nein. Manche Spiele sind nicht zu gewinnen, egal wie gut du spielst, weil eine Karte, die du brauchst, unter anderen Karten liegt, die sich nicht bewegen lassen. Eine Karte ziehen mit unbegrenzt vielen Durchgängen durch den Talon, wie hier, gibt dir die besten Chancen.",
      },
      {
        q: "Wie oft darf ich durch den Talon gehen?",
        a: "So oft du willst. Ist der Talon aufgebraucht, holt ein Klick auf seinen Platz die Ablage verdeckt zurück, und eine neue Runde beginnt.",
      },
      {
        q: "Darf jede Karte in eine leere Spalte?",
        a: "Nein. Nur ein König oder eine Folge, die mit einem König beginnt, darf in eine leere Spalte.",
      },
      {
        q: "Gibt es eine Rückgängig-Taste?",
        a: "Ja, und zwar unbegrenzt. Du kannst jeden Zug bis zum Anfang des Spiels zurücknehmen. Strg+Z (oder Cmd+Z auf dem Mac) funktioniert auch.",
      },
      {
        q: "Kann ich dasselbe Spiel noch einmal spielen?",
        a: "Ja. Neu starten beginnt das aktuelle Spiel noch einmal mit allen Karten an denselben Plätzen, damit du eine andere Strategie ausprobieren kannst.",
      },
      {
        q: "Muss ich etwas herunterladen oder mich anmelden?",
        a: "Nein. Solitär läuft im Browser auf Computer, Tablet oder Handy, ohne Installation und ohne Konto.",
      },
    ],
    body: (
      <>
        <h1>Klassisches Solitär mit 1 Karte</h1>
        <p className="lead">
          Solitär mit 1 Karte (englisch Solitaire Turn 1 oder Draw 1) ist Klondike in seiner ruhigsten Form: Der Talon kommt Karte für Karte, so bleibt jede Karte erreichbar. Viele haben das Spiel auf dem ersten Familiencomputer kennengelernt; hier liegt es auf grünem Filz, der den ganzen Bildschirm füllt, mit klassischen Kartenbildern, unbegrenzt vielen Durchgängen und unbegrenzt Rückgängig. Ohne Hektik und ohne Zeitlimit.
        </p>
        <p>
          Zieh eine Karte, um sie zu bewegen, oder klick sie an, damit sie auf den besten möglichen Platz springt. Wenn
          der Talon leer ist und alle Karten offen liegen, tipp auf <strong>Automatisch beenden</strong>, und der Rest
          wandert von selbst auf die Zielstapel. Lust auf mehr Herausforderung? Probier{" "}
          <Link href={p("/solitaire-turn-3")}>Solitär mit 3 Karten</Link>.
        </p>

        <h2>So spielst du Solitär</h2>
        <h3>Ziel</h3>
        <p>
          Bring alle 52 Karten auf die vier <strong>Zielstapel</strong> oben rechts. Jeder Zielstapel gehört zu einer
          Farbe und wird der Reihe nach aufgebaut, vom Ass bis zum König. Du gewinnst, wenn alle vier Zielstapel
          vollständig sind.
        </p>
        <h3>Aufbau</h3>
        <p>
          Die Karten werden in sieben <strong>Spalten</strong> ausgeteilt. Die erste hat eine Karte, die zweite zwei
          und so weiter bis sieben. In jeder Spalte ist nur die letzte Karte aufgedeckt, der Rest liegt verdeckt darunter. Die übrigen 24 Karten bilden den{" "}
          <strong>Talon</strong> oben links.
        </p>
        <GuideFigure name="solitaire-layout" locale="de" />
        <h3>Regeln</h3>
        <ul>
          <li>In den Spalten legst du <strong>absteigend</strong> und <strong>abwechselnd in Rot und Schwarz</strong> an: eine rote 7 auf eine schwarze 8, eine schwarze 6 auf diese rote 7.</li>
          <li>Du kannst eine offene Karte oder eine ganze Folge bewegen, solange ihre erste Karte dort passt, wo du sie ablegst.</li>
          <li>Wird eine verdeckte Karte frei, dreht sie sich um.</li>
          <li>Nur ein König (oder eine Folge, die mit einem König beginnt) darf in eine leere Spalte.</li>
          <li>Klick auf den Talon, um eine Karte auf die <strong>Ablage</strong> zu legen. Die oberste Karte der Ablage kann in die Spalten oder auf einen Zielstapel.</li>
          <li>Ist der Talon leer, klick darauf, um die Ablage wieder umzudrehen. Die Durchgänge sind unbegrenzt.</li>
          <li>Die Zielstapel werden <strong>nach Farbe</strong> aufgebaut, beginnend mit dem Ass. Du kannst auch eine Karte von einem Zielstapel zurückholen, wenn du sie in den Spalten brauchst.</li>
        </ul>
        <h3>Bedienung</h3>
        <ul>
          <li><strong>Neues Spiel</strong> teilt neue Karten aus. <strong>Neu starten</strong> beginnt dasselbe Spiel noch einmal.</li>
          <li><strong>Rückgängig</strong> nimmt den letzten Zug zurück, so oft du willst (Strg+Z / Cmd+Z).</li>
          <li><strong>Tipp</strong> zeigt dir einen sinnvollen Zug, wenn du nicht weiterweißt.</li>
          <li>Das Lautsprecher-Symbol schaltet den Ton ein und aus.</li>
        </ul>

        <h2>Kurze Tipps</h2>
        <ol>
          <li><strong>Deck zuerst verdeckte Karten auf.</strong> Wenn zwei Züge gleich gut wirken, nimm den, der eine Karte umdreht.</li>
          <li><strong>Leere keine Spalte ohne König, der sie füllt.</strong> Nur ein König darf auf den freien Platz.</li>
          <li><strong>Leg Karten nicht zu früh auf die Zielstapel.</strong> Hohe Karten können in den Spalten nützlicher sein.</li>
          <li><strong>Nutze Rückgängig zum Ausprobieren.</strong> Teste einen Weg und nimm ihn zurück, wenn er nirgendwohin führt.</li>
        </ol>

        <h2>Solitär mit 1 Karte oder 3 Karten</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 Karte</th><th>3 Karten</th></tr>
          </thead>
          <tbody>
            <tr><td>Karten vom Talon</td><td>Eine auf einmal</td><td>Drei auf einmal, nur die oberste ist spielbar</td></tr>
            <tr><td>Erreichbare Talonkarten</td><td>Alle</td><td>Jede dritte, bis du eine davon spielst</td></tr>
            <tr><td>Schwierigkeit</td><td>Leichter und entspannter</td><td>Schwerer, verlangt Planung</td></tr>
            <tr><td>Ideal für</td><td>Einsteiger und schnelle Spiele</td><td>Erfahrene Spieler und die klassische Herausforderung</td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/solitaire-turn-3": {
    title: "Solitär 3 Karten (Turn 3) – kostenlos spielen",
    description:
      "Spiel Solitär mit 3 Karten (Solitaire Turn 3 / Draw 3) kostenlos: die klassische, schwerere Klondike-Variante, mit unbegrenzt Rückgängig, ohne Anmeldung.",
    name: "Solitär 3 Karten (Klondike mit drei Karten)",
    faq: [
      {
        q: "Was ist Solitär mit 3 Karten?",
        a: "Es ist klassisches Solitär (Klondike), bei dem der Talon in Dreiergruppen auf die Ablage kommt. Nur die oberste Karte ist spielbar, die Karten darunter sind also erst erreichbar, wenn du die Karte darüber gespielt hast.",
      },
      {
        q: "Ist es schwerer als mit einer Karte?",
        a: "Ja, deutlich. Mit einer Karte erreichst du jede Karte im Talon. Mit 3 Karten erreichst du pro Durchgang nur jede dritte, es sei denn, das Spielen einer Karte verschiebt die Reihenfolge. Deshalb bleiben mehr Spiele stecken, und du musst weiter vorausplanen.",
      },
      {
        q: "Ist „3 Karten ziehen“ dasselbe wie Solitär mit 3 Karten?",
        a: "Ja. Solitär mit 3 Karten, 3 Karten ziehen, Klondike mit 3 Karten und auf Englisch Turn 3 oder Draw 3 sind verschiedene Namen für dieselbe Regel: Vom Talon kommen jedes Mal drei Karten.",
      },
      {
        q: "Wie viele Durchgänge durch den Talon habe ich?",
        a: "Unbegrenzt viele. Ist der Talon leer, klick auf seinen Platz, um die Ablage umzudrehen und noch einmal durchzugehen.",
      },
      {
        q: "Warum hat sich die Reihenfolge im Talon geändert?",
        a: "Weil du eine Karte von der Ablage gespielt hast. Jede Karte, die du herausnimmst, verändert, welche Karten im nächsten Durchgang oben liegen. Genau das ist der Kniff bei Solitär mit 3 Karten: Eine Karte von der Ablage zu spielen kann beim nächsten Mal eine andere Karte erreichbar machen.",
      },
      {
        q: "Wurden beim Windows-Solitär 1 oder 3 Karten gezogen?",
        a: "Das ursprüngliche Windows-Solitär zog standardmäßig 3 Karten, mit der Option, nur 1 zu ziehen. Deshalb halten viele Solitär mit 3 Karten für das „echte“ Solitär.",
      },
      {
        q: "Kann ich Züge zurücknehmen?",
        a: "Ja. Rückgängig ist unbegrenzt, auch beim Ziehen vom Talon, du kannst also zurückgehen und einen anderen Weg probieren. Strg+Z oder Cmd+Z funktioniert ebenfalls.",
      },
    ],
    body: (
      <>
        <h1>Solitär mit 3 Karten online spielen</h1>
        <p className="lead">
          Solitär mit 3 Karten (englisch Solitaire Turn 3 oder Draw 3) ist die traditionelle Art zu spielen: Der Talon
          kommt in Dreiergruppen auf die Ablage, und nur die oberste Karte ist spielbar. Mit dieser Version sind viele
          unter Windows aufgewachsen, und sie belohnt Geduld und Planung.
        </p>
        <p>
          Tisch, Regeln und Bedienung sind dieselben wie bei{" "}
          <Link href={p("/")}>Solitär mit 1 Karte</Link>. Nur der Talon ist anders, aber der Unterschied ist riesig.
        </p>

        <h2>So spielst du Solitär mit 3 Karten</h2>
        <h3>Ziel</h3>
        <p>Bau mit allen 52 Karten die vier Zielstapel nach Farbe auf, vom Ass bis zum König.</p>
        <h3>Aufbau</h3>
        <p>
          Sieben Spalten mit einer bis sieben Karten, von denen jeweils nur die unterste offen liegt. Die übrigen 24
          Karten bilden den Talon.
        </p>
        <h3>Regeln</h3>
        <ul>
          <li>Klick auf den Talon, um <strong>drei Karten</strong> auf die Ablage zu legen. Sie werden aufgefächert, damit du alle drei siehst, aber nur die oberste (die rechte) ist spielbar.</li>
          <li>Spielst du die oberste Karte, wird die darunter verfügbar, und so weiter.</li>
          <li>Liegen weniger als drei Karten im Talon, kommen die übrigen auf die Ablage.</li>
          <li>Ist der Talon leer, klick darauf, um die Ablage umzudrehen. Die Durchgänge sind unbegrenzt.</li>
          <li>Alles andere ist klassisches Klondike: In den Spalten legst du abwechselnd in Rot und Schwarz an, nur Könige dürfen in leere Spalten, und die Zielstapel werden nach Farbe ab dem Ass aufgebaut.</li>
        </ul>
        <GuideFigure name="solitaire-turn-3-waste" locale="de" />

        <h2>Strategie für Solitär mit 3 Karten</h2>
        <ol>
          <li><strong>Merk dir den Talon im ersten Durchgang.</strong> Achte darauf, welche Karte in jeder Dreiergruppe oben liegt. Ändert sich die Reihenfolge nicht, kommen beim nächsten Mal dieselben Karten.</li>
          <li><strong>Spielen von der Ablage verschiebt die Reihenfolge.</strong> Jede Karte, die du von der Ablage nimmst, verschiebt die Dreiergruppen im nächsten Durchgang. Das kann eine vergrabene Karte, die du brauchst, nach oben bringen oder eine andere verstecken, die du gebraucht hättest.</li>
          <li><strong>Zähl, bevor du spielst.</strong> Ist die gesuchte Karte die zweite in ihrer Gruppe, kann eine früher in diesem Durchgang gespielte Karte von der Ablage sie nach oben bringen.</li>
          <li><strong>Deck zuerst die Spalten auf.</strong> Wie bei 1 Karte ist das Umdrehen verdeckter Karten meist mehr wert als jeder andere Zug.</li>
          <li><strong>Halte dir in den Spalten Möglichkeiten offen.</strong> Eine Karte in den Spalten zu lassen, statt sie auf den Zielstapel zu legen, kann Platz für eine Karte von der Ablage schaffen, und das ordnet obendrein den Talon neu.</li>
          <li><strong>Rückgängig ist dein Freund.</strong> Bei 3 Karten kosten kleine Fehler viel. Probier einen Weg und geh zurück, wenn du feststeckst.</li>
        </ol>

        <h2>Wie schwer ist Solitär mit 3 Karten?</h2>
        <p>
          Es ist ein deutlicher Sprung gegenüber 1 Karte. In jedem Durchgang bleiben zwei von drei Talonkarten
          verborgen, du kannst also feststecken, obwohl die Karte, die du brauchst, im Talon liegt. Du gewinnst seltener
          als mit einer Karte, und jeder Sieg fühlt sich verdient an. Es ist dasselbe Rätsel mit weniger Information und
          mehr Planung.
        </p>

        <h2>3 Karten oder 1 Karte</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>3 Karten</th><th>1 Karte</th></tr>
          </thead>
          <tbody>
            <tr><td>Karten vom Talon</td><td>Drei, die oberste ist spielbar</td><td>Eine</td></tr>
            <tr><td>Erreichbare Talonkarten</td><td>Jede dritte, verschiebt sich beim Spielen</td><td>Alle</td></tr>
            <tr><td>Schwierigkeit</td><td>Schwer</td><td>Leichter</td></tr>
            <tr><td>Spielen</td><td>Du bist hier</td><td><Link href={p("/")}>Solitär mit 1 Karte</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/spider-solitaire": {
    title: "Spider Solitär (Spider Solitaire) kostenlos",
    description:
      "Spiel Spider Solitär (Spider Solitaire) kostenlos online: der Klassiker mit 1 Farbe, dazu 2 und 4 Farben. Folgen vom König bis zum Ass, Rückgängig und Tipps.",
    name: "Spider Solitär",
    faq: [
      {
        q: "Ist Spider mit 1 Farbe leicht?",
        a: "Es ist die leichteste Spider-Variante. Alle 104 Karten sind Pik, jede Karte, die vom Wert her passt, hat also auch die richtige Farbe, und die meisten Spiele lassen sich mit sorgfältigem Spiel gewinnen.",
      },
      {
        q: "Wie gewinnt man Spider Solitär?",
        a: "Indem du in den Spalten acht vollständige Folgen vom König bis zum Ass bildest. Jede fertige Folge verschwindet vom Tisch, und wenn alle acht weg sind, hast du gewonnen.",
      },
      {
        q: "Warum kann ich keine Karten mehr austeilen?",
        a: "Jede Spalte braucht mindestens eine Karte, bevor du vom Talon austeilen kannst. Leg eine Karte oder eine Folge in die leere Spalte und teile dann aus.",
      },
      {
        q: "Darf jede Karte in eine leere Spalte?",
        a: "Ja. Anders als beim klassischen Solitär darfst du bei Spider jede Karte oder Folge in eine leere Spalte legen, nicht nur einen König.",
      },
      {
        q: "Kann ich unbegrenzt rückgängig machen?",
        a: "Ja. Rückgängig nimmt so viele Züge zurück, wie du willst, auch das Austeilen vom Talon. Strg+Z (oder Cmd+Z) funktioniert auch.",
      },
    ],
    body: (
      <>
        <h1>Spider Solitär kostenlos online spielen</h1>
        <p className="lead">
          Spider Solitär (Spider Solitaire) wird mit zwei Kartenspielen und zehn Spalten gespielt. Bilde Folgen vom
          König bis zum Ass, und jede vollständige Folge fliegt vom Tisch. Das hier ist die Version mit 1 Farbe, ideal
          für den Einstieg. Lust auf mehr? Probier{" "}
          <Link href={p("/spider-solitaire-2-suits")}>2 Farben</Link> oder{" "}
          <Link href={p("/spider-solitaire-4-suits")}>4 Farben</Link>.
        </p>

        <h2>So spielst du Spider Solitär</h2>
        <h3>Ziel</h3>
        <p>Bilde acht vollständige Folgen vom König bis zum Ass in einer Farbe. Räum alle acht ab, und du hast gewonnen.</p>
        <h3>Aufbau</h3>
        <p>
          104 Karten werden auf zehn Spalten verteilt: sechs Karten in jeder der ersten vier und fünf in den übrigen,
          wobei nur die oberste offen liegt. Die anderen 50 Karten warten im Talon, für fünf Runden zu je zehn Karten.
        </p>
        <GuideFigure name="spider-layout" locale="de" />
        <h3>Regeln</h3>
        <ul>
          <li>Leg jede Karte auf eine Karte, die einen Wert höher ist: eine 6 auf eine 7.</li>
          <li>Eine Folge lässt sich nur als Ganzes bewegen, wenn sie komplett in einer Farbe und in der richtigen Reihenfolge ist. Bei Spider mit 1 Farbe trifft das auf alle zu.</li>
          <li>Jede Karte oder Folge darf in eine leere Spalte.</li>
          <li>Wird eine verdeckte Karte frei, dreht sie sich um.</li>
          <li>Keine Züge mehr? Klick auf den Talon, um auf jede Spalte eine Karte auszuteilen. Vorher braucht jede Spalte eine Karte.</li>
          <li>Eine vollständige Folge vom König bis zum Ass verschwindet automatisch vom Tisch.</li>
        </ul>
        <h3>Bedienung</h3>
        <ul>
          <li>Zieh eine Karte oder eine Folge, oder klick sie an, damit sie auf den besten Platz springt.</li>
          <li><strong>Rückgängig</strong> ist unbegrenzt, <strong>Tipp</strong> zeigt dir einen guten Zug, und <strong>Neu starten</strong> spielt dasselbe Spiel noch einmal.</li>
        </ul>

        <h2>Kurze Tipps</h2>
        <ol>
          <li><strong>Deck zuerst verdeckte Karten auf.</strong> Sie sind es, die dich blockieren.</li>
          <li><strong>Leere früh eine Spalte.</strong> Sie ist der wertvollste Platz im Spiel.</li>
          <li><strong>Räum vor jeder Runde auf.</strong> Die neuen Karten landen auf allen Spalten, mach also vorher alle deine Züge.</li>
        </ol>

        <h2>1 Farbe, 2 Farben oder 4 Farben?</h2>
        <p>
          Die Regeln bleiben gleich, nur die Zahl der Farben ändert sich. Mit 1 Farbe hat jede passende Karte auch die
          richtige Farbe. Mit 2 oder 4 Farben kannst du weiterhin jede Karte auf eine höhere legen, aber nur Folgen in
          einer Farbe lassen sich zusammen bewegen und abräumen, du musst die Farben also auseinandersortieren.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 Farbe</th><th>2 Farben</th><th>4 Farben</th></tr>
          </thead>
          <tbody>
            <tr><td>Schwierigkeit</td><td>Leicht bis mittel</td><td>Anspruchsvoll</td><td>Schwer</td></tr>
            <tr><td>Spielen</td><td>Diese Seite</td><td><Link href={p("/spider-solitaire-2-suits")}>Spider 2 Farben</Link></td><td><Link href={p("/spider-solitaire-4-suits")}>Spider 4 Farben</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/spider-solitaire-2-suits": {
    title: "Spider Solitär 2 Farben (2 Suits) kostenlos",
    description:
      "Spiel Spider Solitär mit 2 Farben (Spider Solitaire 2 Suits) kostenlos: Pik und Herz, zwei Kartenspiele, Folgen vom König bis zum Ass. Mit Rückgängig und Tipps.",
    name: "Spider Solitär 2 Farben",
    faq: [
      {
        q: "Was ist Spider mit 2 Farben?",
        a: "Spider, gespielt nur mit Pik und Herz: je 52 Karten pro Farbe. Die Regeln sind dieselben wie bei Spider mit 1 Farbe, aber nur Folgen in einer Farbe lassen sich zusammen bewegen und abräumen.",
      },
      {
        q: "Ist es viel schwerer als mit 1 Farbe?",
        a: "Ja. In der Hälfte der Fälle hat die Karte, die vom Wert her passt, die falsche Farbe, die Folgen werden also gemischt und müssen sortiert werden. Für viele Spieler ist 2 Farben die befriedigendste Stufe: schwer, aber gut zu gewinnen.",
      },
      {
        q: "Darf ich eine Herzkarte auf eine Pikkarte legen?",
        a: "Ja, jede Karte darf auf eine Karte, die einen Wert höher ist. Eine gemischte Folge lässt sich aber nicht als Ganzes bewegen, und nur eine Folge vom König bis zum Ass in einer einzigen Farbe wird abgeräumt.",
      },
      {
        q: "Wie viele Folgen brauche ich zum Gewinnen?",
        a: "Acht: vier vollständige Folgen in Pik und vier in Herz.",
      },
    ],
    body: (
      <>
        <h1>Spider Solitär mit 2 Farben</h1>
        <p className="lead">
          Spider mit 2 Farben (Spider Solitaire 2 Suits) ist der nächste Schritt nach 1 Farbe: Pik und Herz, zwei
          Kartenspiele und zehn Spalten. Du darfst weiterhin jede Karte auf eine höhere legen, aber nur Folgen in einer
          Farbe bewegen sich zusammen, im Spiel geht es also darum, die Farben sauber getrennt zu halten.
        </p>

        <h2>So spielst du Spider mit 2 Farben</h2>
        <h3>Ziel</h3>
        <p>Bilde acht Folgen vom König bis zum Ass, jede komplett in Pik oder komplett in Herz. Jede vollständige Folge verschwindet vom Tisch.</p>
        <h3>Aufbau</h3>
        <p>
          104 Karten (52 Pik und 52 Herz) werden auf zehn Spalten verteilt: 54 auf dem Tisch, wobei die oberste Karte
          jeder Spalte offen liegt, und 50 im Talon für fünf Runden zu je zehn Karten.
        </p>
        <h3>Regeln</h3>
        <ul>
          <li>Leg jede Karte auf eine Karte, die einen Wert höher ist, egal in welcher Farbe.</li>
          <li>Eine Folge darfst du nur bewegen, wenn sie in einer Farbe und in der richtigen Reihenfolge ist.</li>
          <li>Jede Karte oder Folge darf in eine leere Spalte.</li>
          <li>Teil vom Talon aus, wenn du feststeckst; vorher braucht jede Spalte eine Karte.</li>
          <li>Eine vollständige Folge vom König bis zum Ass in einer Farbe verschwindet automatisch vom Tisch.</li>
        </ul>

        <h2>Tipps für 2 Farben</h2>
        <ol>
          <li><strong>Bau möglichst in derselben Farbe.</strong> Herz auf Herz lässt sich später wieder bewegen; Herz auf Pik bewegt sich nicht als Teil einer Folge.</li>
          <li><strong>Nutze leere Spalten zum Sortieren.</strong> Park Karten in einer leeren Spalte, um eine gemischte Folge aufzulösen.</li>
          <li><strong>Nimm einen gemischten Zug in Kauf, wenn er eine Karte aufdeckt.</strong> Verdeckte Karten freizulegen wiegt eine unordentliche Folge meist auf.</li>
          <li><strong>Mach ohne Scheu rückgängig.</strong> Probier einen Zug aus und geh zurück, wenn er nicht aufgeht.</li>
        </ol>


        <h2>Wann du vom Talon austeilst</h2>
        <p>
          Der Talon enthält fünf Runden zu je zehn Karten, eine pro Spalte, und der Zähler Runden zeigt, wie viele noch
          übrig sind. Eine Runde kann eine Folge begraben, an der du gerade baust. Mach deshalb vorher alle sinnvollen
          Züge: Deck verdeckte Karten auf, verbinde Folgen derselben Farbe und füll jede leere Spalte, denn solange eine
          leer ist, kannst du nicht austeilen.
        </p>

        <h2>Weitere Spider-Varianten</h2>
        <p>
          Spider mit 2 Farben ist die Mitte der drei Varianten: ein klarer Schritt über 1 Farbe hinaus, ohne die ständigen Farbkonflikte von 4 Farben.
          Neu bei Spider? Fang mit <Link href={p("/spider-solitaire")}>1 Farbe</Link> an. Du willst die schwerste
          Version? Probier <Link href={p("/spider-solitaire-4-suits")}>Spider Solitär mit 4 Farben</Link>.
        </p>
      </>
    ),
  },

  "/spider-solitaire-4-suits": {
    title: "Spider Solitär 4 Farben (4 Suits) kostenlos",
    description:
      "Spiel Spider Solitär mit 4 Farben (Spider Solitaire 4 Suits) kostenlos, die schwerste Variante: alle vier Farben, zwei Kartenspiele, unbegrenzt Rückgängig.",
    name: "Spider Solitär 4 Farben",
    faq: [
      {
        q: "Wie schwer ist Spider mit 4 Farben?",
        a: "Es ist die schwerste der drei Spider-Varianten: schwerer als 2 Farben und viel schwerer als 1 Farbe. Meistens hat die Karte, die vom Wert her passt, die falsche Farbe, deshalb blockieren die Folgen. Gute Spieler gewinnen einen ordentlichen Teil der Spiele, aber längst nicht alle.",
      },
      {
        q: "Kann man jedes Spiel Spider mit 4 Farben gewinnen?",
        a: "Nein. Manche Spiele sind unlösbar, aber mit unbegrenztem Rückgängig kannst du viel mehr gewinnen, als du denkst.",
      },
      {
        q: "Was ist der Unterschied zu Spider mit 1 Farbe?",
        a: "Nur die Karten. Spider mit 4 Farben nutzt zwei normale Kartenspiele, Spider mit 1 Farbe 104 Pikkarten. Die Regeln sind gleich, aber nur Folgen in einer Farbe lassen sich zusammen bewegen und abräumen.",
      },
      {
        q: "Wie viele Folgen brauche ich zum Gewinnen?",
        a: "Acht vollständige Folgen, zwei in jeder Farbe.",
      },
    ],
    body: (
      <>
        <h1>Spider Solitär mit 4 Farben</h1>
        <p className="lead">
          Spider mit 4 Farben (Spider Solitaire 4 Suits) ist die volle Herausforderung: zwei normale Kartenspiele, alle
          vier Farben und zehn Spalten. Jeder Zug zählt, und ein gewonnenes Spiel Spider mit 4 Farben ist etwas, worauf
          du stolz sein kannst.
        </p>

        <h2>So spielst du Spider mit 4 Farben</h2>
        <h3>Ziel</h3>
        <p>Bilde acht Folgen vom König bis zum Ass, jede in einer einzigen Farbe. Jede vollständige Folge verschwindet vom Tisch.</p>
        <h3>Aufbau</h3>
        <p>
          Zwei gemischte Kartenspiele: 54 Karten in zehn Spalten mit der obersten Karte offen und 50 im Talon für fünf
          Runden zu je zehn Karten.
        </p>
        <h3>Was sich mit vier Farben ändert</h3>
        <p>
          Es gelten die Regeln von <Link href={p("/spider-solitaire-2-suits")}>Spider mit 2 Farben</Link>: Jede Karte darf auf eine um einen Wert höhere, und jede Karte oder Folge darf in eine leere Spalte. Anders ist das Blatt. Mit zwei normalen Kartenspielen haben drei von vier Karten, die vom Wert her passen, die falsche Farbe, deshalb entstehen schnell gemischte Folgen. Sie lassen sich nicht als Ganzes bewegen, und nur eine Folge vom König bis zum Ass in einer Farbe verlässt den Tisch.
        </p>

        <h2>Tipps für 4 Farben</h2>
        <ol>
          <li><strong>Leere Spalten sind alles.</strong> Mit vier Farben brauchst du sie, um gemischte Folgen aufzulösen. Schaff dir früh eine und nutz sie als Arbeitsfläche.</li>
          <li><strong>Gleiche Farbe zuerst.</strong> Passen zwei Karten, nimm immer die in derselben Farbe.</li>
          <li><strong>Teil nicht zu früh aus.</strong> Jede Runde begräbt deine Spalten unter zehn neuen Karten. Mach vorher alle sinnvollen Züge.</li>
          <li><strong>Denk mehrere Züge voraus und mach rückgängig.</strong> Mit unbegrenztem Rückgängig wird Spider mit 4 Farben vom Glücksspiel zum Rätsel.</li>
        </ol>


        <h2>Ein Plan für Spider mit 4 Farben</h2>
        <ol>
          <li><strong>Eröffnung:</strong> Deck so viele verdeckte Karten auf wie möglich und versuch, vor der ersten Runde eine Spalte zu leeren.</li>
          <li><strong>Mittelspiel:</strong> Nutz leere Spalten, um gemischte Folgen aufzulösen und sie in einer Farbe neu zu bauen.</li>
          <li><strong>Vor jeder Runde:</strong> Leg gemischte Folgen dorthin, wo sie am wenigsten stören, denn gleich landen zehn neue Karten darauf.</li>
          <li><strong>Endspiel:</strong> Ist der Talon leer, schafft jede fertige Folge Platz. Schließ zuerst die Farben ab, die am weitesten sind.</li>
        </ol>

        <h2>Weitere Spider-Varianten</h2>
        <p>
          Lieber etwas Sanfteres? Spiel mit <Link href={p("/spider-solitaire-2-suits")}>2 Farben</Link> oder den
          Klassiker <Link href={p("/spider-solitaire")}>Spider mit 1 Farbe</Link>.
        </p>
      </>
    ),
  },

  "/freecell": {
    title: "FreeCell Solitär kostenlos online spielen",
    description:
      "Spiel FreeCell (FreeCell Solitaire) kostenlos: alle 52 Karten offen, vier freie Zellen, und fast jedes Spiel ist lösbar. Ohne Download und ohne Anmeldung.",
    name: "FreeCell",
    faq: [
      {
        q: "Ist das dasselbe FreeCell wie unter Windows?",
        a: "Ja. FreeCell ist unter diesem Namen mit Windows bekannt geworden, und die Regeln sind genau dieselben.",
      },
      {
        q: "Kann man jedes FreeCell-Spiel gewinnen?",
        a: "Fast jedes. Praktisch jedes Spiel lässt sich mit dem richtigen Plan gewinnen; von den ursprünglichen 32.000 Microsoft-Spielen wurde nur ein einziges nie gelöst.",
      },
      {
        q: "Wie viele Karten kann ich auf einmal bewegen?",
        a: "So viele, wie du mit Hilfe der freien Zellen und leeren Spalten auch einzeln bewegen könntest: (freie Zellen + 1) × 2 für jede leere Spalte. Zolitaire lässt dich die ganze Folge ziehen, wenn sie passt.",
      },
      {
        q: "Was darf in eine freie Zelle?",
        a: "Jede einzelne Karte. Freie Zellen sind vorübergehende Parkplätze: Nutz eine, um an die Karte darunter zu kommen, und spiel die geparkte Karte danach weiter.",
      },
      {
        q: "Warum wandern Karten von selbst auf die Zielstapel?",
        a: "Karten werden automatisch abgelegt, sobald sie in den Spalten nicht mehr gebraucht werden können. Das spart dir Klicks, ohne dich je einen Zug zu kosten.",
      },
      {
        q: "Kann ich FreeCell mit weniger freien Zellen spielen?",
        a: "Ja. Über die Reiter über dem Spieltisch wechselst du zwischen vier, drei, zwei und einer freien Zelle. Die Regeln bleiben gleich, aber mit jeder Zelle weniger wird das Spiel schwerer.",
      },
      {
        q: "Ist FreeCell dasselbe wie Solitär?",
        a: "Es ist eine Patience, aber anders als Klondike: Alle Karten liegen offen, es gibt keinen Talon, und du hast vier freie Zellen. Es hängt fast vollständig vom Können ab.",
      },
    ],
    body: (
      <>
        <h1>FreeCell kostenlos online spielen</h1>
        <p className="lead">
          FreeCell (FreeCell Solitaire), bekannt aus Windows, ist die Patience, bei der nichts verborgen ist. Alle 52
          Karten werden offen ausgeteilt, und vier freie Zellen geben dir Spielraum. Fast jedes Spiel ist lösbar, jedes
          Spiel ist also ein Rätsel mit einer Lösung.
        </p>

        <h2>So spielst du FreeCell</h2>
        <h3>Ziel</h3>
        <p>Bring alle 52 Karten auf die vier Zielstapel, nach Farbe und vom Ass bis zum König.</p>
        <h3>Aufbau</h3>
        <p>
          Alle Karten werden offen auf acht Spalten verteilt, sieben in den ersten vier und sechs in den übrigen. Die
          vier freien Zellen und die vier Zielstapel sind zu Beginn leer.
        </p>
        <GuideFigure name="freecell-layout" locale="de" />
        <h3>Regeln</h3>
        <ul>
          <li>In den Spalten legst du abwechselnd in Rot und Schwarz absteigend an: eine rote 8 auf eine schwarze 9.</li>
          <li>Jede einzelne Karte darf in eine leere freie Zelle.</li>
          <li>Jede Karte oder Folge darf in eine leere Spalte.</li>
          <li>Die Zielstapel werden nach Farbe aufgebaut, vom Ass bis zum König.</li>
          <li>Du darfst eine Folge auf einmal bewegen, wenn du genug freie Zellen und leere Spalten hast, um sie Karte für Karte zu bewegen.</li>
        </ul>
        <h3>Bedienung</h3>
        <ul>
          <li>Zieh die Karten, oder klick eine an, damit sie auf den besten Platz springt.</li>
          <li><strong>Rückgängig</strong> ist unbegrenzt, <strong>Tipp</strong> schlägt einen Zug vor, und <strong>Neu starten</strong> spielt das Spiel noch einmal.</li>
        </ul>

        <h2>Kurze Tipps</h2>
        <ol>
          <li><strong>Schau, bevor du ziehst.</strong> Such die Asse und plane, wie du sie freibekommst.</li>
          <li><strong>Halte die freien Zellen leer.</strong> Jede belegte Zelle halbiert die Folgen, die du bewegen kannst.</li>
          <li><strong>Leere eine Spalte.</strong> Sie ist mehr wert als zwei freie Zellen.</li>
        </ol>

        <h2>Ist FreeCell schwer?</h2>
        <p>
          FreeCell ist schnell gelernt und hat mit die besten Gewinnchancen aller Patiencen: Fast jedes Spiel ist
          lösbar. Schwer ist das Planen. Ein unbedachter Zug am Anfang kann deine Zellen füllen und dich in eine
          Sackgasse führen. Wenn dir diese Art von Herausforderung gefällt, probier danach{" "}
          <Link href={p("/spider-solitaire-2-suits")}>Spider mit 2 Farben</Link>.
        </p>

        <h2>Wie viele freie Zellen: 4, 3, 2 oder 1?</h2>
        <p>
          Klassisches FreeCell hat vier freie Zellen. Nimmst du welche weg, wird dasselbe Spiel deutlich schwerer: Du
          kannst weniger Karten auf einmal bewegen und hast weniger Platz, um die Spalten zu ordnen. Gewechselt wird
          über die Reiter über dem Spieltisch.
        </p>
        <table className="compare">
          <thead>
            <tr><th>Freie Zellen</th><th>Schwierigkeit</th><th>Spielen</th></tr>
          </thead>
          <tbody>
            <tr><td>4</td><td>Klassisch: fast jedes Spiel lösbar</td><td>Diese Seite</td></tr>
            <tr><td>3</td><td>Etwas schwerer, die meisten Spiele lösbar</td><td><Link href={p("/freecell-3-cells")}>FreeCell 3 Zellen</Link></td></tr>
            <tr><td>2</td><td>Schwer: viele Spiele lösbar, aber nicht alle</td><td><Link href={p("/freecell-2-cells")}>FreeCell 2 Zellen</Link></td></tr>
            <tr><td>1</td><td>Für Profis: viele Spiele sind unlösbar</td><td><Link href={p("/freecell-1-cell")}>FreeCell 1 Zelle</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/freecell-3-cells": {
    title: "FreeCell 3 Zellen (3 Cells) – kostenlos spielen",
    description:
      "Spiel FreeCell mit 3 freien Zellen (3 Cells) kostenlos: eine Zelle weniger als im Klassiker, jeder Zug zählt. Unbegrenzt Rückgängig und Tipps, ohne Anmeldung.",
    name: "FreeCell 3 Zellen",
    faq: [
      {
        q: "Wie schwer ist FreeCell mit 3 freien Zellen?",
        a: "Nur ein wenig schwerer als das klassische FreeCell. Die meisten Spiele bleiben lösbar, doch du hast weniger Spielraum, und Fehler in der Eröffnung wiegen schwerer.",
      },
      {
        q: "Warum kann ich weniger Karten auf einmal verschieben?",
        a: "Weil eine Folge Karte für Karte über die freien Zellen wandert. Mit drei Zellen und ohne leere Spalte sind bis zu vier Karten drin; jede Karte, die in einer Zelle parkt, senkt diese Zahl.",
      },
      {
        q: "Werden meine Spiele mit 3 Zellen getrennt gezählt?",
        a: "Ja. Jede FreeCell-Variante führt ihre eigene Statistik über gespielte und gewonnene Spiele, deine Bilanz im klassischen FreeCell bleibt also unberührt.",
      },
      {
        q: "Kann ich wieder zu 4 Zellen wechseln?",
        a: "Jederzeit. Mit den Reitern über dem Spieltisch stellst du auf vier, drei, zwei oder eine freie Zelle um.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 3 Zellen</h1>
        <p className="lead">
          Klassisches FreeCell, nur mit einer freien Zelle weniger. Das ist der sanfteste Schritt über das Original
          hinaus: Die meisten Spiele lassen sich weiterhin gewinnen, aber für einen achtlosen Zug ist kein Puffer mehr
          da, und spätestens in der Mitte des Spiels merkst du, dass dir eine Zelle fehlt.
        </p>

        <h2>Was FreeCell 3 Zellen vom normalen FreeCell unterscheidet</h2>
        <p>
          Austeilen, die acht Spalten und sämtliche Regeln stammen unverändert aus dem klassischen FreeCell; neu ist
          allein, dass du drei statt vier freie Zellen hast. Diese eine Zelle wiegt schwerer, als man denkt, denn sie
          begrenzt, wie lange Folgen du in einem Zug verschieben darfst. Du kennst das Spiel noch nicht? Die Regeln
          findest du auf der Seite <Link href={p("/freecell")}>FreeCell</Link>.
        </p>

        <h2>Wie viele Karten bewegst du mit 3 Zellen?</h2>
        <p>
          Eine Folge darf nur dann am Stück wandern, wenn du sie auch einzeln über leere Zellen und Spalten umsetzen
          könntest. Mit drei freien Zellen sind das höchstens so viele Karten auf eine andere Spalte:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Leere Spalten</th><th>Karten pro Zug</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>4</td></tr>
            <tr><td>1</td><td>8</td></tr>
            <tr><td>2</td><td>16</td></tr>
            <tr><td>3</td><td>32</td></tr>
          </tbody>
        </table>
        <p>Jede Karte, die in einer Zelle liegt, senkt diese Werte.</p>

        <h2>Strategie mit 3 Zellen</h2>
        <ol>
          <li><strong>Zähl vor jedem langen Zug deine Zellen.</strong> Ohne leere Spalte braucht eine Folge aus vier Karten alle drei Zellen frei. Liegt dort auch nur eine Karte, geht der Zug nicht.</li>
          <li><strong>Park keine Karte, die du nicht bald wieder loswirst.</strong> Im klassischen FreeCell ist eine festsitzende Karte in einer Zelle lästig; mit drei Zellen kostet sie dich ein Drittel deines Platzes.</li>
          <li><strong>Arbeite früh auf eine leere Spalte hin.</strong> Sie verdoppelt jede Folge, die du verschieben kannst, und gleicht die fehlende Zelle mehr als aus.</li>
          <li><strong>Befrei zuerst Asse und Zweien.</strong> Niedrige Karten tief in langen Spalten sind es, die deine Zellen verstopfen; grab sie vor allem anderen aus.</li>
        </ol>

        <h2>Kann man FreeCell 3 Zellen gewinnen?</h2>
        <p>
          Die meisten Spiele von FreeCell 3 Zellen sind lösbar. Den Unterschied zum Klassiker spürst du im Mittelspiel,
          wenn lange Folgen umziehen müssen und du sie wegen der fehlenden Zelle in kleinere Züge zerlegen musst.
          Gewinnst du das normale FreeCell mühelos, ist das hier die logische nächste Herausforderung.
        </p>

        <h2>Weitere FreeCell-Spiele</h2>
        <p>
          Spiel <Link href={p("/freecell")}>klassisches FreeCell</Link> mit vier freien Zellen oder versuch dich an{" "}
          <Link href={p("/freecell-2-cells")}>2 Zellen</Link> und <Link href={p("/freecell-1-cell")}>1 Zelle</Link>.
        </p>
      </>
    ),
  },

  "/freecell-2-cells": {
    title: "FreeCell 2 Zellen (2 Cells): Solitär kostenlos",
    description:
      "FreeCell mit nur 2 freien Zellen (2 Cells) kostenlos: halb so viel Platz wie im Klassiker, eine echte Planungsprobe. Mit Rückgängig und Tipps, ohne Download.",
    name: "FreeCell 2 Zellen",
    faq: [
      {
        q: "Ist jedes Spiel bei FreeCell 2 Zellen lösbar?",
        a: "Nein. Die meisten brauchen ab dem ersten Zug einen klaren Plan, und in manchen liegen die niedrigen Karten so tief, dass du sie mit zwei Zellen nicht erreichst, egal was du tust.",
      },
      {
        q: "Wie eröffne ich am besten mit 2 Zellen?",
        a: "Such die Spalte, die du mit den wenigsten Zügen leer bekommst, vor allem wenn darin Asse oder Zweien stecken. Eine früh geleerte Spalte ist mehr wert als beide freien Zellen.",
      },
      {
        q: "Wie viele Karten darf ich mit 2 Zellen auf einmal ziehen?",
        a: "Bis zu drei ohne leere Spalte, sechs mit einer leeren Spalte und zwölf mit zweien.",
      },
      {
        q: "Sind 2 Zellen schwerer als 3?",
        a: "Ja, und zwar spürbar. Mit drei Zellen sind die meisten Spiele lösbar; mit zwei musst du viel weiter vorausdenken.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 2 Zellen</h1>
        <p className="lead">
          FreeCell mit halb so viel Parkfläche wie gewohnt. Mit nur zwei freien Zellen lässt sich eine verpatzte
          Eröffnung nicht durch Hin- und Herschieben retten: Du musst das Blatt lesen, entscheiden, welche Spalte du
          zuerst räumst, und dann bei deinem Plan bleiben. Viele Spiele sind trotzdem zu gewinnen, aber eben nicht alle.
        </p>

        <h2>Worin sich FreeCell 2 Zellen vom Original unterscheidet</h2>
        <p>
          Bis auf die freien Zellen ist alles wie im klassischen FreeCell: dasselbe Austeilen, dieselben acht Spalten,
          dieselben Regeln. Zwei Zellen statt vier halbieren deinen Spielraum beim Ordnen der Spalten und verkürzen die
          Folgen, die du bewegen darfst. Wer die Grundregeln erst lernen möchte, liest sie am besten auf der{" "}
          <Link href={p("/freecell")}>FreeCell-Seite</Link> nach.
        </p>

        <h2>Wie viele Karten lassen sich mit 2 Zellen verschieben?</h2>
        <p>
          Mehrere Karten am Stück darfst du nur bewegen, wenn es auch Karte für Karte über leere Zellen und Spalten
          ginge. Bei zwei freien Zellen ergibt das folgende Höchstwerte für einen Zug auf eine andere Spalte:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Leere Spalten</th><th>Höchstens bewegbare Karten</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>3</td></tr>
            <tr><td>1</td><td>6</td></tr>
            <tr><td>2</td><td>12</td></tr>
            <tr><td>3</td><td>24</td></tr>
          </tbody>
        </table>
        <p>Belegst du eine der Zellen, sinken die Zahlen entsprechend.</p>

        <h2>Strategie mit 2 Zellen</h2>
        <ol>
          <li><strong>Such dir eine Spalte zum Leeren aus und zieh es durch.</strong> Mit zwei Zellen ist eine leere Spalte deine eigentliche Arbeitsfläche: Sie leistet mehr als beide Zellen zusammen. Nimm die kürzeste Spalte oder die, in der die meisten niedrigen Karten stecken.</li>
          <li><strong>Halte so lange wie möglich eine Zelle frei.</strong> Sind beide Zellen voll, bewegst du nur noch einzelne Karten, und das Spiel kann binnen weniger Züge festfahren.</li>
          <li><strong>Baue lange Folgen nur dort, wo sie liegen bleiben können.</strong> Eine Folge aus fünf Karten lässt sich mit zwei Zellen nur mithilfe einer leeren Spalte umsetzen. Leg Folgen also auf Spalten an, die du später nicht mehr bewegen musst.</li>
          <li><strong>Nimm Züge früh zurück, nicht erst am Ende.</strong> Sind beide Zellen belegt und keine Karte kann auf die Zielstapel, geh zurück bis zu dem Zug, der die zweite Zelle gefüllt hat, und probier einen anderen Weg.</li>
        </ol>

        <h2>Ist FreeCell 2 Zellen lösbar?</h2>
        <p>
          FreeCell 2 Zellen spielt sich wie ein eigenes Spiel: Viele Partien lassen sich mit Bedacht gewinnen, manche
          jedoch nicht, weil der Raum einfach nicht reicht, um die nötigen Karten auszugraben. Es belohnt alle, die gern
          schon beim ersten Blick auf den Tisch die ganze Partie durchplanen.
        </p>

        <h2>Mehr FreeCell-Varianten</h2>
        <p>
          Zurück zum <Link href={p("/freecell")}>klassischen FreeCell</Link> mit vier freien Zellen, oder probier{" "}
          <Link href={p("/freecell-3-cells")}>3 Zellen</Link> und <Link href={p("/freecell-1-cell")}>1 Zelle</Link>.
        </p>
      </>
    ),
  },

  "/freecell-1-cell": {
    title: "FreeCell 1 Zelle (1 Cell) – Solitär für Profis",
    description:
      "FreeCell mit nur einer freien Zelle (1 Cell) kostenlos: die schwerste Variante, für Profis. Gleiches Austeilen, gleiche Regeln. Rückgängig und Tipps inklusive.",
    name: "FreeCell 1 Zelle",
    faq: [
      {
        q: "Kann man FreeCell mit 1 Zelle gewinnen?",
        a: "Manche Spiele schon, mit sehr genauem Spiel, viele aber überhaupt nicht. Es ist eher eine Herausforderung für Erfahrene als ein Spiel zum Entspannen.",
      },
      {
        q: "Wie viele Karten kann ich mit 1 Zelle auf einmal bewegen?",
        a: "Zwei ohne leere Spalte, vier mit einer leeren Spalte. Ist die Zelle belegt, bewegst du ohne leere Spalte nur noch einzelne Karten.",
      },
      {
        q: "Ist FreeCell mit 1 Zelle die schwerste Variante?",
        a: "Von den vier Varianten auf Zolitaire ja. Am leichtesten ist das klassische FreeCell mit vier Zellen, danach folgen 3, 2 und 1 Zelle.",
      },
      {
        q: "Womit fange ich an, wenn 1 Zelle zu schwer ist?",
        a: "Probier über die Reiter über dem Spieltisch zuerst FreeCell 2 Zellen oder 3 Zellen und komm zurück, wenn du dort regelmäßig gewinnst.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 1 Zelle</h1>
        <p className="lead">
          Das schwerste FreeCell: eine einzige freie Zelle und sonst kein Spielraum. Fast jeder Zug will vorausgeplant
          sein, viele Spiele sind gar nicht zu gewinnen, und ein Sieg hier ist eine echte Leistung. Diese Variante ist
          für alle gedacht, die das klassische Spiel in- und auswendig kennen.
        </p>

        <h2>FreeCell 1 Zelle im Vergleich zum klassischen FreeCell</h2>
        <p>
          Austeilen und Regeln entsprechen dem klassischen FreeCell; einzig die freien Zellen schrumpfen von vier auf
          eine. Damit geht es nicht mehr darum, Platz zu verwalten, sondern darum, genau die Zugfolge zu finden, die
          diesen einen Platz offen hält. Die vollständigen Regeln stehen auf der Seite zu{" "}
          <Link href={p("/freecell")}>FreeCell</Link>.
        </p>

        <h2>Wie viele Karten ziehst du mit 1 Zelle?</h2>
        <p>
          Ob eine Folge als Ganzes umziehen darf, hängt davon ab, ob du sie auch einzeln über leere Zellen und Spalten
          verschieben könntest. Mit einer freien Zelle sind das auf eine andere Spalte maximal:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Leere Spalten</th><th>Karten auf einmal</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>2</td></tr>
            <tr><td>1</td><td>4</td></tr>
            <tr><td>2</td><td>8</td></tr>
            <tr><td>3</td><td>16</td></tr>
          </tbody>
        </table>
        <p>Liegt schon eine Karte in der Zelle, gelten kleinere Werte.</p>

        <h2>Strategie mit 1 Zelle</h2>
        <ol>
          <li><strong>Sieh die Zelle als Zwischenschritt, nicht als Lager.</strong> Leg nur dann eine Karte hinein, wenn sie sofort einen Zug ermöglicht, und überleg dir vorher, wie sie wieder herauskommt.</li>
          <li><strong>Leere Spalten entscheiden alles.</strong> Mit einer Zelle ist eine leere Spalte dein einziger echter Arbeitsplatz. Die meisten Siege beginnen damit, früh eine Spalte zu räumen und sie frei zu halten.</li>
          <li><strong>Lies zuerst das ganze Blatt.</strong> Finde heraus, wo Asse und Zweien vergraben sind, und zähl, wie viele Karten jeweils darüber liegen. Beginne mit der Spalte, die am meisten freilegt.</li>
          <li><strong>Nutze Rückgängig zum Ausprobieren.</strong> Spiel eine Zugfolge bis zum Ende durch und geh dann zur letzten echten Entscheidung zurück. Mit einer Zelle löst man Spiele genau so.</li>
        </ol>

        <h2>Lässt sich FreeCell 1 Zelle gewinnen?</h2>
        <p>
          FreeCell 1 Zelle ist ein Denkspiel für Profis. Manche Spiele knackst du mit exaktem Spiel, viele sind aber
          unlösbar, egal wie gut du spielst. Wirkt ein Spiel nach ein paar Versuchen aussichtslos, ist es das womöglich
          auch: Starte ein neues oder wärm dich mit 2 oder 3 Zellen auf.
        </p>

        <h2>Andere FreeCell-Spiele</h2>
        <p>
          Spiel das <Link href={p("/freecell")}>klassische FreeCell</Link> mit vier freien Zellen, oder geh eine Stufe
          zurück zu <Link href={p("/freecell-3-cells")}>3 Zellen</Link> oder{" "}
          <Link href={p("/freecell-2-cells")}>2 Zellen</Link>.
        </p>
      </>
    ),
  },

  "/pyramid-solitaire": {
    title: "Pyramide Solitär (Pyramid Solitaire) kostenlos",
    description:
      "Spiel Pyramide Solitär (Pyramid Solitaire) kostenlos: Bilde Paare mit der Summe 13, um die Pyramide abzuräumen, mit 1, 3 oder unbegrenzt Durchgängen.",
    name: "Pyramide Solitär",
    faq: [
      {
        q: "Welche Karten ergeben zusammen 13?",
        a: "Ass (1) und Dame (12), 2 und Bube (11), 3 und 10, 4 und 9, 5 und 8, 6 und 7. Der König zählt allein 13 und wird ohne Partner entfernt.",
      },
      {
        q: "Wie viele Durchgänge durch den Talon habe ich?",
        a: "Du entscheidest: 1 Durchgang, 3 Durchgänge (die übliche Regel) oder unbegrenzt, über die Reiter über dem Tisch.",
      },
      {
        q: "Muss ich den Talon leeren, um zu gewinnen?",
        a: "Nein. Du gewinnst, sobald alle 28 Karten der Pyramide verschwunden sind.",
      },
      {
        q: "Ist Pyramide Solitär schwer?",
        a: "Es gehört zu den härteren Patiencen, vor allem mit nur einem Durchgang. Mit unbegrenzt vielen Durchgängen lassen sich deutlich mehr Spiele gewinnen.",
      },
      {
        q: "Kann man jedes Spiel Pyramide Solitär gewinnen?",
        a: "Nein. In manchen Spielen liegt eine Karte am Ende genau auf den Karten, die sie braucht, egal wie du spielst. Rückgängig und mehr Durchgänge helfen dir, öfter zu gewinnen, aber nicht immer.",
      },
    ],
    body: (
      <>
        <h1>Pyramide Solitär kostenlos online spielen</h1>
        <p className="lead">
          Pyramide Solitär (Pyramid Solitaire) ist schnell, einfach und überraschend tückisch: Entferne Kartenpaare, die
          zusammen 13 ergeben, bis die Pyramide verschwunden ist. Wähl 1, 3 oder unbegrenzt viele Durchgänge durch den
          Talon.
        </p>

        <h2>So spielst du Pyramide Solitär</h2>
        <h3>Ziel</h3>
        <p>Entferne alle 28 Karten der Pyramide.</p>
        <h3>Aufbau</h3>
        <p>
          28 Karten werden offen in einer Pyramide aus sieben Reihen ausgelegt, jede Karte überlappt zwei Karten der
          Reihe darunter. Die übrigen 24 Karten bilden den Talon.
        </p>
        <GuideFigure name="pyramid-layout" locale="de" />
        <h3>Regeln</h3>
        <ul>
          <li>Entferne zwei freie Karten, die zusammen 13 ergeben. Das Ass zählt 1, der Bube 11 und die Dame 12.</li>
          <li>Der König zählt 13 und wird deshalb allein entfernt.</li>
          <li>Eine Karte der Pyramide ist frei, wenn keine Karte mehr auf ihr liegt.</li>
          <li>Klick auf den Talon, um eine Karte auf die Ablage zu legen. Die oberste Karte der Ablage kann mit einer freien Karte der Pyramide ein Paar bilden.</li>
          <li>Ist der Talon leer, dreh die Ablage um, wenn du noch Durchgänge übrig hast.</li>
        </ul>
        <h3>Bedienung</h3>
        <ul>
          <li>Klick zwei Karten an, um sie als Paar zu entfernen, oder zieh eine auf die andere. Klick einen König an, um ihn zu entfernen.</li>
          <li><strong>Rückgängig</strong> ist unbegrenzt, und <strong>Tipp</strong> zeigt dir ein Paar.</li>
        </ul>

        <h2>Kurze Tipps</h2>
        <ol>
          <li><strong>Wähl Paare, die neue Karten freilegen.</strong> Ein Paar aus der Pyramide ist mehr wert als eines von der Ablage.</li>
          <li><strong>Arbeite an beiden Seiten.</strong> Jede Karte wird von zwei Karten darunter festgehalten.</li>
          <li><strong>Merk dir den Talon.</strong> Er kommt in jedem Durchgang in derselben Reihenfolge.</li>
          <li><strong>Heb dir eine Ablagekarte auf, wenn es geht.</strong> Wird ihre Partnerkarte in der Pyramide bald frei, warte darauf.</li>
        </ol>


        <h2>1 Durchgang, 3 Durchgänge oder unbegrenzt</h2>
        <ul>
          <li><strong>1 Durchgang:</strong> Du gehst den Talon nur einmal durch. Die strengste Regel und am schwersten zu gewinnen.</li>
          <li><strong>3 Durchgänge:</strong> Die Ablage wird zweimal umgedreht, für drei Durchgänge durch den Talon. Die übliche Regel.</li>
          <li><strong>Unbegrenzt:</strong> Dreh die Ablage so oft um, wie du willst. Das entspannteste Spiel und am besten zum Lernen.</li>
        </ul>

        <h2>Warum manche Spiele nicht lösbar sind</h2>
        <p>
          Pyramide ist ein Spiel versteckter Blockaden. Eine Karte sitzt endgültig fest, wenn die Karten, mit denen sie
          ein Paar bilden kann, unter ihr liegen: etwa eine 6 auf zwei 7en, wenn die anderen beiden 7en schon weg sind.
          Kein Durchgang durch den Talon kann sie befreien. Deshalb ist die Reihenfolge der Paare so wichtig: Bevor du
          ein Paar entfernst, schau, welche Karten es freilegt und ob deren Partner noch im Spiel sind.
        </p>

        <h2>Paare mit der Summe 13</h2>
        <table className="compare">
          <thead>
            <tr><th>Karte</th><th>Passt zu</th></tr>
          </thead>
          <tbody>
            <tr><td>Ass (1)</td><td>Dame (12)</td></tr>
            <tr><td>2</td><td>Bube (11)</td></tr>
            <tr><td>3</td><td>10</td></tr>
            <tr><td>4</td><td>9</td></tr>
            <tr><td>5</td><td>8</td></tr>
            <tr><td>6</td><td>7</td></tr>
            <tr><td>König (13)</td><td>Wird allein entfernt</td></tr>
          </tbody>
        </table>
        <p>
          Du magst Paare bilden? Probier <Link href={p("/mahjong")}>Mahjong Solitär</Link>. Lieber etwas Schnelleres mit Gipfeln aus Karten? Spiel <Link href={p("/tripeaks-solitaire")}>TriPeaks Solitär</Link>, bei dem du drei Gipfel abräumst, immer eine Karte höher oder tiefer.
        </p>
      </>
    ),
  },

  "/spades": {
    title: "Spades (Pik) – Kartenspiel kostenlos online",
    description:
      "Spiel Spades (Pik) kostenlos online mit einem Computer-Partner gegen zwei Computer-Gegner. Sag Stiche an, mach sie und spiel bis 250 oder 500 Punkte.",
    name: "Spades",
    faq: [
      {
        q: "Was bedeutet Spades?",
        a: "Spades ist englisch und heißt „Pik“, die Farbe, die in diesem Spiel immer Trumpf ist. Auch im Deutschen ist das Spiel unter seinem englischen Namen bekannt.",
      },
      {
        q: "Was bedeutet die Ansage 0?",
        a: "Die Ansage 0 (Nil oder Null genannt) ist die Wette, gar keinen Stich zu machen. Klappt es, bekommt dein Team +100; machst du auch nur einen Stich, verliert es 100.",
      },
      {
        q: "Was sind Überstiche?",
        a: "Stiche, die dein Team über seine Ansage hinaus macht (englisch Bags). Jeder ist 1 Punkt wert, aber alle 10 Überstiche kosten dein Team 100 Punkte.",
      },
      {
        q: "Wer ist mein Partner?",
        a: "Der Spieler, der dir gegenübersitzt. Mit der Taste Mitspieler kannst du auswählen, wer auf welchem Platz sitzt.",
      },
      {
        q: "Darf ich Pik ausspielen?",
        a: "Erst wenn Pik gebrochen ist (jemand hat Pik auf eine andere Farbe gespielt) oder wenn du nur noch Pik hast.",
      },
      {
        q: "Kann ich gegen andere Menschen spielen?",
        a: "Noch nicht. Du spielst mit einem Computer-Partner gegen zwei Computer-Gegner.",
      },
      {
        q: "Wie viele Punkte braucht man, um Spades zu gewinnen?",
        a: "500 ist das Standardspiel, 250 die kürzere Variante. Überschreiten beide Teams das Ziel in derselben Runde, gewinnt der höhere Punktestand; bei Gleichstand wird weitergespielt.",
      },
      {
        q: "Kann ich Blind Nil ansagen?",
        a: "Nein. Blind Nil (Nil ansagen, bevor man die eigenen Karten ansieht) ist eine Hausregel mancher Runden. Hier gibt es nur das normale Nil.",
      },
    ],
    body: (
      <>
        <h1>Spades (Pik) kostenlos online spielen</h1>
        <p className="lead">
          Spades (Pik) ist das klassische Partner-Kartenspiel: Sag an, wie viele Stiche du und dein Partner machen
          werdet, und erfüllt die Ansage. Pik ist immer Trumpf. Spiel mit einem Computer-Partner gegen zwei Gegner, bis
          250 oder 500 Punkte.
        </p>

        <h2>So spielst du Spades</h2>
        <h3>Ziel</h3>
        <p>Erreiche mit deinem Team als Erstes 500 Punkte (oder 250 bei einem kurzen Spiel), indem ihr eure Ansagen erfüllt.</p>

        <h3>Karten und Trumpf</h3>
        <p>
          Ein normales Blatt mit 52 Karten, 13 für jeden. Das Ass ist die höchste Karte, die 2 die niedrigste. Pik ist
          immer Trumpf: Jedes Pik schlägt jede Karte einer anderen Farbe.
        </p>

        <h3>Die Ansage</h3>
        <ul>
          <li>Jeder bekommt 13 Karten und sagt an, wie viele Stiche er erwartet, von 0 bis 13.</li>
          <li>Deine Ansage und die deines Partners ergeben zusammen den Kontrakt eures Teams.</li>
          <li>Die Ansage 0 (Nil) ist die Wette, keinen einzigen Stich zu machen: +100, wenn es klappt, −100, wenn nicht.</li>
        </ul>
        <h3>Das Spiel</h3>
        <ul>
          <li>Bediene die ausgespielte Farbe, wenn du kannst. Wenn nicht, spiel eine beliebige Karte, auch Pik.</li>
          <li>Das höchste Pik gewinnt den Stich; liegt kein Pik, gewinnt die höchste Karte der ausgespielten Farbe.</li>
          <li>Pik darf erst ausgespielt werden, wenn es gebrochen ist, außer du hast nur noch Pik.</li>
        </ul>
        <h3>Wertung</h3>
        <ul>
          <li>Ansage erfüllt: 10 Punkte pro angesagtem Stich, +1 für jeden Überstich.</li>
          <li>Ansage verfehlt: −10 Punkte pro angesagtem Stich.</li>
          <li>Alle 10 Überstiche: −100.</li>
        </ul>


        <h2>Beispiele für die Wertung</h2>
        <table className="compare">
          <thead>
            <tr><th>Dein Team</th><th>Punkte</th></tr>
          </thead>
          <tbody>
            <tr><td>Sagt 5 an (3 + 2) und macht 7 Stiche</td><td>+52 und 2 Überstiche</td></tr>
            <tr><td>Sagt 6 an und macht 5 Stiche</td><td>−60</td></tr>
            <tr><td>Du sagst Nil an und machst keinen Stich; dein Partner sagt 4 an und macht 4</td><td>+140</td></tr>
            <tr><td>Du sagst Nil an, machst aber 2; dein Partner sagt 4 an und macht 4</td><td>−58 und 2 Überstiche</td></tr>
          </tbody>
        </table>
        <p>Stiche eines Nil-Spielers zählen nie für die Ansage seines Partners. Sie werden nur zu Überstichen.</p>

        <h2>So läuft eine Runde</h2>
        <p>
          Der Geber wechselt jede Runde einen Platz nach links. Der Spieler links vom Geber sagt zuerst an, dann die
          anderen der Reihe nach, und derselbe Spieler spielt zum ersten Stich aus.
        </p>

        <h2>Kurze Tipps</h2>
        <ol>
          <li><strong>Zähl deine sicheren Stiche.</strong> Asse, gut geschützte Könige und hohe Pik.</li>
          <li><strong>Hilf deinem Partner.</strong> Sagt er hoch an, nimm ihm keine Stiche weg; sagt er 0 an, deck ihn.</li>
          <li><strong>Duck dich, sobald du deine Ansage hast.</strong> Zusätzliche Stiche werden zu Überstichen.</li>
          <li><strong>Behalte die Überstiche im Blick.</strong> Bei 7 oder 8 sag lieber einen Stich mehr an, statt die Strafe zu riskieren.</li>
        </ol>
        <p>
          Lieber jeder gegen jeden? Spiel <Link href={p("/hearts")}>Hearts</Link>.
        </p>
      </>
    ),
  },

  "/hearts": {
    title: "Hearts (Schwarze Lady) – Kartenspiel kostenlos",
    description:
      "Spiel Hearts (Schwarze Lady) kostenlos gegen drei Computer-Spieler. Gib drei Karten weiter, meide Herz und die Pik-Dame, oder hol dir alle Punkte auf einmal.",
    name: "Hearts (Schwarze Lady)",
    faq: [
      {
        q: "Wie gewinnt man bei Hearts?",
        a: "Mit den wenigsten Punkten, wenn jemand die Grenze erreicht (100 Punkte, oder 50 bei einem kurzen Spiel). Jede Herzkarte, die du bekommst, zählt 1 Punkt, die Pik-Dame 13.",
      },
      {
        q: "Was heißt „alle Punkte holen“?",
        a: "Alle 13 Herzkarten und die Pik-Dame in derselben Runde zu bekommen (englisch Shoot the Moon). Du bekommst 0 Punkte, und alle anderen bekommen 26.",
      },
      {
        q: "In welche Richtung gebe ich Karten weiter?",
        a: "Nach links, dann nach rechts, dann nach gegenüber, dann wird nicht weitergegeben, und alles beginnt von vorn.",
      },
      {
        q: "Wer spielt zuerst aus?",
        a: "Wer nach dem Weitergeben die Kreuz-2 hat, und er muss sie ausspielen.",
      },
      {
        q: "Wann darf ich Herz ausspielen?",
        a: "Wenn schon eine Herzkarte auf eine andere Farbe gespielt wurde, oder wenn du nur noch Herz hast.",
      },
      {
        q: "Wie viele Spieler hat Hearts?",
        a: "Vier, jeder spielt für sich. Hier spielst du gegen drei Computer-Spieler und suchst dir aus, wer sie sind.",
      },
      {
        q: "Ist Hearts dasselbe wie Schwarze Lady?",
        a: "Ja. Schwarze Lady (englisch Black Lady) ist ein anderer Name für Hearts, nach der Pik-Dame. Black Maria ist eine britische Verwandte mit zusätzlichen Strafkarten.",
      },
    ],
    body: (
      <>
        <h1>Hearts kostenlos online spielen</h1>
        <p className="lead">
          Hearts (Schwarze Lady) ist das Stichspiel, bei dem Stiche schlechte Nachrichten sind. Meide Herz und
          die Pik-Dame, oder hol dir alle auf einmal. Spiel gegen drei Computer-Spieler, bis 100 oder 50 Punkte.
        </p>

        <h2>So spielst du Hearts</h2>
        <h3>Ziel</h3>
        <p>Die wenigsten Punkte haben, wenn jemand die Grenze erreicht.</p>
        <h3>Das Weitergeben</h3>
        <p>
          In jeder Runde wählst du drei Karten zum Weitergeben: nach links, dann nach rechts, dann nach gegenüber, und
          dann wird nicht weitergegeben. Gib die Karten weiter, die dir schaden können, etwa die Pik-Dame oder hohe
          Herzkarten.
        </p>
        <h3>Das Spiel</h3>
        <ul>
          <li>Die Kreuz-2 eröffnet den ersten Stich.</li>
          <li>Bediene die Farbe, wenn du kannst; wenn nicht, spiel eine beliebige Karte.</li>
          <li>Die höchste Karte der ausgespielten Farbe gewinnt den Stich. Es gibt keinen Trumpf.</li>
          <li>Im ersten Stich werden keine Punktkarten gespielt, außer du hast keine andere Wahl.</li>
          <li>Herz darf erst ausgespielt werden, wenn es gebrochen ist.</li>
        </ul>
        <h3>Wertung</h3>
        <ul>
          <li>Jede Herzkarte: 1 Punkt. Die Pik-Dame: 13 Punkte.</li>
          <li>Holst du dir alle Punkte (alle 26), bekommen stattdessen alle anderen je 26.</li>
        </ul>

        <h2>Strategie beim Weitergeben</h2>
        <p>Die drei Karten, die du weitergibst, prägen die ganze Runde. Gib sie also mit Plan weiter.</p>
        <ul>
          <li><strong>Gib Pik-Ass und Pik-König weiter,</strong> wenn du wenig Pik hast. Jede der beiden kann den Stich gewinnen, auf den die Pik-Dame fällt.</li>
          <li><strong>Behalte die Pik-Dame,</strong> wenn du vier oder mehr niedrigere Pik hast, hinter denen du sie verstecken kannst.</li>
          <li><strong>Spiel eine Farbe blank.</strong> Gibst du deine letzten zwei oder drei Kreuz oder Karo weiter, kannst du früher Herz abwerfen.</li>
          <li><strong>Lies, was du bekommst.</strong> Die Karten, die dir weitergegeben werden, sind markiert: Sie verraten, was der Spieler loswerden wollte.</li>
        </ul>

        <h2>Kurze Tipps</h2>
        <ol>
          <li><strong>Zähl die Punkte mit.</strong> In jeder Runde gibt es 26. Sind die Pik-Dame und die meisten Herzkarten weg, kannst du gefahrlos Stiche machen.</li>
          <li><strong>Spiel niedrige Pik aus, um die Pik-Dame herauszulocken,</strong> wenn du sie nicht selbst hast.</li>
          <li><strong>Verhindere, dass jemand alle Punkte holt,</strong> indem du selbst eine Herzkarte nimmst.</li>
        </ol>

        <h2>Hearts, Schwarze Lady und der Windows-Klassiker</h2>
        <p>
          Hearts ist eines der beliebtesten Kartenspiele der Welt: vier Spieler, ein normales Blatt mit 52 Karten und
          keine Partner. Im Deutschen heißt es auch Schwarze Lady, nach der Pik-Dame, und viele haben es zuerst unter
          Windows gespielt. Es gelten die bekannten Regeln: drei Karten weitergeben, die Kreuz-2 spielt aus, und Herz
          muss gebrochen sein, bevor es ausgespielt werden darf.
        </p>

        <h2>Deine Gegner</h2>
        <p>
          Mit der Taste Mitspieler wählst du, gegen wen du spielst: aus acht Figuren wie Robert, Lehrer im Ruhestand,
          und Margaret, der Bridge-Club-Meisterin. Spiel bis 100 Punkte für eine ganze Partie oder bis 50 für eine
          kurze.
        </p>
        <p>
          Lieber mit Partner spielen? Probier <Link href={p("/spades")}>Spades</Link>.
        </p>
      </>
    ),
  },

  "/mahjong": {
    title: "Mahjong kostenlos spielen – Mahjong Solitär",
    description:
      "Spiel Mahjong Solitär, auch Shanghai genannt, kostenlos online. Finde Paare gleicher freier Steine, bis das Brett leer ist; jedes Spiel ist lösbar.",
    name: "Mahjong Solitär",
    faq: [
      {
        q: "Welche Steine kann ich nehmen?",
        a: "Freie Steine: solche, auf denen kein anderer Stein liegt und deren linke oder rechte Seite frei ist.",
      },
      {
        q: "Kann man jedes Spiel gewinnen?",
        a: "Ja. Jedes Spiel ist so aufgebaut, dass es sich abräumen lässt, aber wenn du Paare in einer ungünstigen Reihenfolge nimmst, kannst du trotzdem feststecken.",
      },
      {
        q: "Was, wenn keine Paare mehr übrig sind?",
        a: "Mach etwas rückgängig, um eine andere Reihenfolge zu probieren, oder tipp auf Mischen, um die übrigen Steine neu anzuordnen, sodass das Spiel noch lösbar ist.",
      },
      {
        q: "Wie viele Steine hat Mahjong Solitär?",
        a: "136: je vier Exemplare von 34 verschiedenen Steinen (27 Zahlensteine, 4 Winde und 3 Drachen).",
      },
      {
        q: "Gibt es ein Zeitlimit?",
        a: "Nein. Die Uhr zeigt nur, wie lange ein Spiel gedauert hat. Lass dir bei jedem Zug so viel Zeit, wie du willst.",
      },
    ],
    body: (
      <>
        <h1>Mahjong Solitär kostenlos online spielen</h1>
        <p className="lead">
          Mahjong Solitär (Mahjong Solitaire, oft einfach Mahjong genannt) ist ein entspannendes Legespiel: Finde Paare
          gleicher freier Steine und räum das Brett Schicht für Schicht ab. Hier ist jedes Spiel lösbar.
        </p>

        <h2>So spielst du Mahjong Solitär</h2>
        <h3>Ziel</h3>
        <p>Räum alle 136 Steine in gleichen Paaren vom Brett.</p>
        <h3>Regeln</h3>
        <ul>
          <li>Klick zwei gleiche freie Steine an, um sie zu entfernen.</li>
          <li>Ein Stein ist frei, wenn nichts auf ihm liegt und seine linke oder rechte Seite frei ist.</li>
          <li>Die Steine müssen genau gleich sein: dieselbe Zahl und Farbe, oder derselbe Wind oder Drache.</li>
          <li>Du steckst fest? Mach etwas rückgängig, hol dir einen Tipp oder misch die übrigen Steine.</li>
        </ul>
        <h3>Die Steine</h3>
        <p>
          Drei Farben mit den Zahlen 1 bis 9 (Kreise, Bambus und Zeichen), vier Winde und drei Drachen, jeweils vier
          Stück: insgesamt 136 Steine.
        </p>


        <p>Blumen- und Jahreszeitensteine gibt es hier nicht, deshalb passt jeder Stein nur zu seinem genauen Zwilling.</p>
        <ul>
          <li><strong>Kreise</strong> (auch Punkte oder Münzen genannt): ein bis neun Kreise.</li>
          <li><strong>Bambus</strong> (oder Stäbe): ein bis neun Stäbe. Die Bambus-1 ist als Vogel gezeichnet.</li>
          <li><strong>Zeichen</strong>: die chinesischen Zahlen 一 bis 九 über dem roten Zeichen 萬.</li>
          <li><strong>Winde</strong>: Ost 東, Süd 南, West 西 und Nord 北.</li>
          <li><strong>Drachen</strong>: Rot 中, Grün 發 und Weiß, ein schlichter Stein mit blauem Rahmen.</li>
        </ul>
        <p>
          Die <Link href={p("/guides/how-to-play-mahjong")}>Anleitung zu Mahjong Solitär</Link> erklärt jeden Stein im Detail.
        </p>

        <h2>Das Brett: vier Schichten, eine Laterne</h2>
        <p>
          Jedes Spiel nutzt dieselbe Aufstellung, die Laterne: vier Schichten aus Steinen, unten am breitesten, mit einem
          kleinen Turm in der Mitte. Die Form bleibt gleich, aber die Steine werden jedes Mal neu verteilt, deshalb
          spielt sich kein Spiel wie das andere.
        </p>
        <p>
          Zwei Zähler unter dem Brett helfen dir. <strong>Steine</strong> zeigt, wie viele noch abzuräumen sind.{" "}
          <strong>Paare</strong> zeigt, wie viele passende Paare gerade frei sind. Fällt der Wert auf eins oder zwei,
          lass dir Zeit und wähl sorgfältig.
        </p>

        <h2>Mahjong Solitär, Shanghai und Mahjong</h2>
        <p>
          Das Legespiel hat viele Namen: Mahjong Solitär, Shanghai, Mahjong-Paare oder einfach Mahjong. Gemeint ist immer
          dieses Spiel für eine Person, bei dem Paare abgeräumt werden. Das traditionelle Mahjong ist etwas anderes: ein
          chinesisches Spiel für vier Personen, bei dem man Steine zieht und ablegt, um eine Gewinnhand zu bilden,
          ähnlich wie bei Rommé. Die Steine sind dieselben, die Spiele nicht.
        </p>

        <h2>Kurze Tipps</h2>
        <ol>
          <li><strong>Befrei zuerst die hohen Stapel.</strong> Die Steine darunter sind blockiert, bis die oberen weg sind.</li>
          <li><strong>Arbeite lange Reihen von beiden Enden ab.</strong></li>
          <li><strong>Sind drei gleiche Steine frei, überleg kurz.</strong> Wähl das Paar, das den vierten erreichbar lässt.</li>
          <li><strong>Nimm Paare, die Steine freilegen.</strong> Hast du die Wahl, räum das Paar ab, unter dem etwas frei wird.</li>
          <li><strong>Keine Eile.</strong> Es gibt kein Zeitlimit, und das ruhige, sorgfältige Spiel gewinnt meistens.</li>
        </ol>
        <p>
          Du magst Paare bilden? Probier <Link href={p("/pyramid-solitaire")}>Pyramide Solitär</Link>, bei dem Karten
          paarweise die Summe 13 ergeben.
        </p>
      </>
    ),
  },

  "/all-games": {
    title: "Alle Spiele – Patiencen und Kartenspiele",
    description:
      "Alle Gratis-Spiele von Zolitaire: Solitär mit 1 und 3 Karten, Spider, FreeCell, Pyramide, TriPeaks, Golf, Spades, Hearts und Mahjong. Ohne Download.",
    h1: "Alle Spiele",
    lede: "Alle Spiele sind kostenlos und laufen im Browser, ohne Download und ohne Anmeldung.",
  },

  "/about": {
    title: "Über uns",
    description:
      "Was Zolitaire ist, unsere anderen kostenlosen Spiele-Websites, wer sie gemacht hat und wie du uns über das Kontaktformular erreichst.",
    body: (
      <div className="page page-wide">
        <h1>Über uns</h1>
        <div className="about-columns">
          <div>
            <p>
              Zolitaire ist eine Website für kostenlose Patiencen und Kartenspiele, gebaut um eine Idee herum: Das Spiel
              kommt zuerst. Jede Seite öffnet direkt das Spiel, bereit zum Spielen. Fang mit <Link href={p("/")}>Solitär</Link> an oder sieh dir{" "}
              <Link href={p("/all-games")}>alle Spiele</Link> an.
            </p>
            <p>
              Es soll sich anfühlen wie ein echtes Kartenspiel, nicht wie ein Arcade-Spiel. Der Tisch ist grüner Filz,
              und die Karten sind traditionelle Spielkarten. Alles bleibt so nah wie möglich am echten Spiel: nur das
              Spiel, so wie du es am Küchentisch spielen würdest.
            </p>
            <p>
              Zolitaire ist für erwachsene Spieler gemacht: für alle, die mit einem Kartenspiel auf dem Tisch
              aufgewachsen sind, und für jeden, der eine ruhige, realistische Partie einer grellen, überladenen vorzieht.
              Klare Karten, ein gemächliches Tempo und nichts, was dich vom nächsten Zug ablenkt.
            </p>

            <h2>Unsere Vision</h2>
            <p>
              Ein Spiel zu starten soll keinerlei Aufwand kosten. Du öffnest die Website und spielst schon: keine
              Anmeldung, kein Download, kein Menü, durch das du dich erst klicken musst. Die Karten werden ausgeteilt,
              sobald die Seite geladen ist.
            </p>
            <p>
              Viele Spiele-Websites stellen Hürden zwischen dich und das Spiel: Konto anlegen, App installieren, Modus
              wählen, Pop-up schließen. Diese Hürden lassen wir weg. Alles, was nicht zum Spiel gehört, bleibt aus dem
              Weg, damit du nur an die Karten und deinen nächsten Zug denken musst. Einfach öffnen und spielen.
            </p>

            <p>Wenn dir Zolitaire gefällt, gefallen dir vielleicht auch unsere anderen kostenlosen Spiele-Websites:</p>

            <h2>Die Websites</h2>
            <ul>
              <li><a href={withRef("https://justplaycards.net", "about")}>justplaycards.net</a>: Patiencen, Hearts und weitere Kartenspiele in einem fröhlichen, bunten Cartoon-Stil</li>
              <li><a href={withRef("https://justplay2048.com", "about")}>justplay2048.com</a>: 2048 und seine Varianten</li>
              <li><a href={withRef("https://justplaysnake.net", "about")}>justplaysnake.net</a>: das klassische Snake-Spiel</li>
              <li><a href={withRef("https://playwords.org", "about")}>playwords.org</a>: Wortspiele wie Galgenmännchen und Wortsuche</li>
            </ul>

            <h2>Angaben zu Inhaber und Entwickler</h2>
            <p>Dainiel Lim, Softwareentwickler, hat mehrere Spiele-Websites erstellt und betreibt sie.</p>

            <h3>Kontaktdaten des Inhabers</h3>
            <address>
              Dainiel Lim
              <br />
              Sukuran St, Poblacion
              <br />
              Bongao, Tawi-Tawi
              <br />
              PH 7500
            </address>

            <h2>Danksagungen</h2>
            <p>
              Die Kartenbilder stammen aus Vector Playing Cards von Byron Knoll und sind gemeinfrei (Public Domain).
            </p>
            <p>Die Avatare der Mitspieler an den Kartentischen stammen aus dem Spring-Avatars-Paket von Flaticon.</p>
          </div>

          <div>
            <h2 className="about-contact-title">Kontakt</h2>
            <p>
              Schick eine Nachricht über das <a href="#contact-form">Kontaktformular</a> oder schreib an die Adresse in
              den Kontaktdaten des Inhabers.
            </p>
            <p>
              Es gibt kein E-Mail-Feld, und der Name ist freiwillig, du kannst also schreiben, ohne zu sagen, wer du
              bist. Das bedeutet aber auch, dass wir dir nicht direkt antworten können.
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
    title: "Datenschutzerklärung",
    description:
      "Welche Daten Zolitaire erhebt: keine Konten, keine E-Mail. Spieldaten im Browser, Server-Logs, Cloudflare, Google Analytics, Kontaktformular und AdSense.",
    body: (
      <div className="page">
        <h1>Datenschutzerklärung</h1>
        <p><em>Stand: November 2026</em></p>

        <h2>Was diese Website nicht tut</h2>
        <p>
          Es gibt keine Konten, keine Registrierung, und nirgendwo auf der Website werden E-Mail-Adressen erhoben. Nichts
          von dem, was du am Spieltisch tust, wird irgendwohin gesendet.
        </p>

        <h2>Deine Spieldaten</h2>
        <p>
          Wie viele Spiele du gespielt und gewonnen hast, ob der Ton an ist, deine Kartenrückseite und wer an den Tischen
          von Spades und Hearts mit dir sitzt, wird im lokalen Speicher deines eigenen Browsers gespeichert, damit es beim
          nächsten Besuch noch da ist. Diese Daten verlassen nie dein Gerät, und wenn du deine Browserdaten löschst,
          sind sie weg. Andere Einstellungen (etwa 1 oder 3 Karten ziehen) und das laufende Spiel werden nicht
          gespeichert: Sie bleiben erhalten, solange du dich auf der Website bewegst, und beim Neuladen der Seite
          beginnt alles von vorn.
        </p>

        <h2>Das Kontaktformular</h2>
        <p>
          Wenn du eine Nachricht über das <Link href={p("/about") + "#contact-form"}>Kontaktformular</Link> sendest,
          werden die Nachricht und der Name, den du angibst, falls du einen angibst, über einen Google-Apps-Script-Dienst
          an das Google-Konto des Website-Inhabers übermittelt. Das Formular fragt nicht nach einer E-Mail-Adresse, und
          der Name ist freiwillig, du entscheidest also selbst, ob du sagst, wer du bist. Nachrichten werden nur gelesen;
          sie werden nie verkauft oder weitergegeben.
        </p>

        <h2>Informationen, die über Besucher erhoben werden</h2>
        <p>
          Wie bei den meisten Websites speichert der Hosting-Anbieter übliche Server-Logs, etwa IP-Adresse, Browsertyp,
          verweisende Seite und Zeitpunkt des Besuchs, um die Website zu betreiben und zu schützen.
        </p>
        <p>
          Diese Website nutzt{" "}
          <a href="https://www.cloudflare.com/web-analytics/" target="_blank" rel="noopener noreferrer">Cloudflare Web Analytics</a>{" "}
          für zusammengefasste Zugriffszahlen, etwa welche Seiten wie oft besucht werden. Es verwendet keine Cookies und
          verfolgt niemanden über andere Websites hinweg.
        </p>
        <p>
          Diese Website nutzt außerdem{" "}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Google Analytics</a>
          , das Cookies verwendet, um Besuche zu zählen und zu sehen, wie die Website genutzt wird. Du kannst es mit dem{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Browser-Add-on zur Deaktivierung</a> von Google abschalten.
        </p>

        <h2>Werbung</h2>
        <p>
          Diese Website zeigt Anzeigen von Google AdSense. Google verwendet als Drittanbieter Cookies, um Anzeigen auf
          Grundlage früherer Besuche einer Person auf dieser und anderen Websites zu schalten. Du kannst personalisierte
          Werbung in den{" "}
          <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google-Anzeigeneinstellungen</a> deaktivieren
          oder Cookies von Drittanbietern allgemein unter{" "}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">aboutads.info</a> ablehnen.
        </p>

        <h2>Cookies</h2>
        <p>
          Abgesehen von den oben beschriebenen Analyse- und Werbe-Cookies setzt diese Website keine eigenen Cookies. Dein
          Browser kann außerdem Cookies deines Hosting-Anbieters oder CDN für grundlegende Funktionen speichern.
        </p>

        <h2>Änderungen dieser Erklärung</h2>
        <p>Sollte sich ändern, was diese Website erhebt, wird diese Seite entsprechend aktualisiert.</p>
      </div>
    ),
  },

  "/terms": {
    title: "Nutzungsbedingungen",
    description:
      "Die Bedingungen für die Nutzung der kostenlosen Patiencen und Kartenspiele von Zolitaire: private Nutzung, Werbung von Dritten und keine Gewährleistung.",
    body: (
      <div className="page">
        <h1>Nutzungsbedingungen</h1>
        <p><em>Stand: November 2026</em></p>
        <p>Mit der Nutzung dieser Website akzeptierst du diese Bedingungen. Wenn du nicht einverstanden bist, nutze sie bitte nicht.</p>

        <h2>Nutzung der Website</h2>
        <p>
          Die Spiele auf dieser Website dürfen kostenlos für persönliches, nicht kommerzielles Spielen genutzt werden.
          Es gibt keine Konten. Bitte versuche nicht, die Website zu stören, sie mit automatisierten Anfragen zu
          überlasten oder ihren Betrieb für andere Besucher zu beeinträchtigen.
        </p>

        <h2>Die Spiele</h2>
        <p>
          Solitär, Spider, FreeCell, Pyramide, Spades, Hearts und Mahjong Solitär sind traditionelle Spiele, die viele
          Websites und Apps gemeinsam haben. Code, Grafiken und Texte dieser Website sind eigene Werke, mit Ausnahme der
          unten genannten Materialien, und dürfen ohne Erlaubnis nicht kopiert oder erneut veröffentlicht werden.
        </p>

        <h2>Danksagungen</h2>
        <p>
          Die Kartenbilder stammen aus Vector Playing Cards von Byron Knoll und sind gemeinfrei (Public Domain). Die
          Avatare der Mitspieler an den Kartentischen stammen aus dem Spring-Avatars-Paket von Flaticon. Siehe die Seite{" "}
          <Link href={p("/about")}>Über uns</Link>.
        </p>

        <h2>Dein Fortschritt</h2>
        <p>
          Deine Statistiken und Einstellungen (etwa die Kartenrückseite) werden in deinem eigenen Browser gespeichert.
          Sie können verloren gehen, wenn du deine Browserdaten löschst oder ein privates Fenster nutzt, und die Website
          kann sie nicht wiederherstellen.
        </p>

        <h2>Inhalte von Dritten</h2>
        <p>
          Diese Website zeigt Anzeigen von Google AdSense. Diese Inhalte stammen von Google und unterliegen dessen eigenen
          Bedingungen und Richtlinien. Links zu anderen Websites dienen nur der Bequemlichkeit; diese Website ist für
          deren Inhalte nicht verantwortlich.
        </p>

        <h2>Nachrichten, die du sendest</h2>
        <p>
          Wenn du eine Nachricht über das <Link href={p("/about") + "#contact-form"}>Kontaktformular</Link> sendest,
          schick nichts Rechtswidriges und nichts, was nicht gelesen werden soll. Vorschläge, die du sendest, können zur
          Verbesserung der Website genutzt werden.
        </p>

        <h2>Keine Gewährleistung</h2>
        <p>
          Die Website wird ohne Mängelgewähr und ohne jegliche Gewährleistung bereitgestellt. Soweit gesetzlich zulässig,
          haftet der Website-Inhaber nicht für Verluste, die aus ihrer Nutzung entstehen.
        </p>

        <h2>Änderungen</h2>
        <p>
          Diese Bedingungen können von Zeit zu Zeit aktualisiert werden. Das Datum oben zeigt, wann sie zuletzt geändert
          wurden, und wer die Website weiter nutzt, akzeptiert die jeweils aktuelle Fassung. Wie mit Besucherdaten
          umgegangen wird, ist gesondert in der <Link href={p("/privacy")}>Datenschutzerklärung</Link> erklärt.
        </p>
      </div>
    ),
  },
};
