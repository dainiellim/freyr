import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * German Golf: the classic game page, the Putt Putt page and the guide. German sites and stores say
 * "Golf Solitär" or keep the English "Golf Solitaire", so both lead; Putt Putt keeps its name, with
 * "leichtes Golf" beside it. Same du and card terms as de.tsx and the TriPeaks pages: Talon, Ablage,
 * Reihe, Ass, Bube, Dame, König.
 */
const p = (path: string) => localePath("de", path);

export const deGolf: Content = {
  "/golf-solitaire": {
    title: "Golf Solitär (Golf Solitaire) kostenlos spielen",
    description:
      "Spiele Golf Solitär kostenlos: Räume sieben Spalten ab, indem du Karten eins höher oder tiefer auf die Ablage legst. Klassische Regeln, Tipps, ohne Anmeldung.",
    name: "Golf Solitär",
    faq: [
      {
        q: "Wie spielt man Golf Solitär?",
        a: "Lege die unterste Karte einer beliebigen Spalte auf die Ablage, wenn sie eins höher oder tiefer ist als die Ablagekarte, egal welche Farbe. Geht nichts mehr, deckst du die nächste Karte vom Talon auf. Du gewinnst, wenn alle 35 Karten aus den sieben Spalten weg sind.",
      },
      {
        q: "Darf man beim Golf Solitär einen König auf ein Ass legen?",
        a: "Im klassischen Golf nicht: Die Reihe endet beim König und beim Ass. Auf einen König darf aber eine Dame, auf ein Ass eine 2. Wenn König und Ass verbunden sein sollen, spiel Putt Putt Solitär, die leichtere Variante.",
      },
      {
        q: "Warum heißt das Spiel Golf?",
        a: "Weil wie beim Golf die niedrigste Punktzahl gewinnt. Jede Karte, die am Ende noch auf dem Tisch liegt, zählt als Schlag, und traditionell spielt man neun Runden, also neun Löcher, und zählt die Schläge zusammen.",
      },
      {
        q: "Ist Golf Solitär schwer?",
        a: "Das klassische Golf gehört zu den schwereren einfachen Patiencen: Der Talon läuft nur einmal durch, und König und Ass unterbrechen die Reihen, deshalb lassen sich viele Spiele nicht ganz abräumen. Mit wenigen Restkarten ist es trotzdem ein gutes Spiel.",
      },
      {
        q: "Ist das das Kartenspiel Golf, das man mit Freunden spielt?",
        a: "Nein. Das ist ein anderes Spiel für zwei oder mehr Personen, bei dem jeder ein Raster aus vier oder sechs Karten hat und versucht, niedrige Karten einzutauschen. Golf Solitär ist eine Patience für eine Person mit sieben Spalten.",
      },
      {
        q: "Ist Golf Solitär kostenlos?",
        a: "Ja. Spiele so viele Runden, wie du willst, im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto.",
      },
    ],
    body: (
      <>
        <h1>Golf Solitär kostenlos online spielen</h1>
        <p className="lead">
          Golf Solitär, auch Golf Patience genannt, ist ein schnelles Spiel, bei dem es ganz aufs Planen ankommt: Alle Karten liegen von Anfang an
          offen. Lege Karten eins höher oder tiefer auf die Ablage, räume die sieben Spalten ab und halte deine Punktzahl
          niedrig, genau wie bei einer Runde Golf.
        </p>

        <h2>So spielst du Golf Solitär</h2>
        <h3>Ziel</h3>
        <p>Alle 35 Karten aus den sieben Spalten abräumen oder so wenige wie möglich übrig lassen.</p>
        <h3>Aufbau</h3>
        <p>
          35 Karten werden offen in sieben Spalten zu je fünf Karten ausgelegt. Die nächste Karte wird als erste
          Ablagekarte aufgedeckt, und 16 verdeckte Karten bleiben im Talon.
        </p>
        <GuideFigure name="golf-layout" locale="de" />
        <h3>Regeln</h3>
        <ul>
          <li>Spielbar ist nur die unterste Karte jeder Spalte, auf der nichts mehr liegt.</li>
          <li>Sie darf auf die Ablage, wenn ihr Wert genau eins höher oder tiefer ist als die Ablagekarte: Auf jede 8 und jede 10 passt eine 9.</li>
          <li>Farben spielen keine Rolle, und innerhalb einer Reihe darfst du hoch und runter: 4, 5, 6, 5, 4.</li>
          <li>König und Ass sind nicht verbunden: Auf einen König passt nur eine Dame, auf ein Ass nur eine 2.</li>
          <li>Kein Zug mehr? Deck die oberste Karte des Talons auf die Ablage auf und spiel von ihr aus weiter. Einen zweiten Durchgang durch den Talon gibt es nicht.</li>
        </ul>
        <h3>Steuerung</h3>
        <ul>
          <li>Tippe oder klicke auf die unterste Karte einer Spalte, um sie auf die Ablage zu legen, oder zieh sie hinüber. Tippe auf den Talon, um eine Karte aufzudecken.</li>
          <li><strong>Rückgängig</strong> ist unbegrenzt, und <strong>Tipp</strong> zeigt eine spielbare Karte oder den Talon, wenn keine passt.</li>
          <li>Der Zähler <strong>Karten übrig</strong> ist deine Punktzahl: Je niedriger, desto besser.</li>
        </ul>

        <h2>Schnelle Tipps</h2>
        <ol>
          <li>
            <strong>Lies erst den ganzen Tisch.</strong> Alle Karten sind sichtbar, also kannst du eine Reihe planen,
            bevor du eine einzige Karte bewegst. Golf belohnt Vorausdenken mehr als jede andere einfache Patience.
          </li>
          <li>
            <strong>Spiel die längste Reihe.</strong> Liegt eine 7 auf der Ablage und siehst du 8, 9 und 10 unten in drei
            Spalten, dann geh nach oben. Jede Karte der Reihe spart dir eine Karte vom Talon.
          </li>
          <li>
            <strong>Grab dich zu den Karten durch, die du brauchst.</strong> Passen zwei Karten, nimm die aus der Spalte,
            die deine gesuchten Karten verdeckt. Die oberste Karte einer Spalte wird erst frei, wenn die vier darunter weg
            sind.
          </li>
          <li>
            <strong>Räum Könige und Asse früh ab.</strong> Im klassischen Golf sind sie Sackgassen: Nach einem König kommt
            nur eine Dame, nach einem Ass nur eine 2. Spiel sie, solange ihre Nachbarn noch auf dem Tisch liegen.
          </li>
          <li>
            <strong>Verbrauch den Talon nicht vorschnell.</strong> Mit 16 Karten und nur einem Durchgang deckst du nur
            auf, wenn auf dem Tisch nichts mehr geht.
          </li>
        </ol>

        <h2>Klassisches Golf oder Putt Putt?</h2>
        <p>
          Mit den Reitern über dem Tisch wechselst du die Regel. Auf dieser Seite spielst du das strenge, klassische Golf.
          Beim <Link href={p("/putt-putt-solitaire")}>Putt Putt Solitär</Link> sind König und Ass verbunden, eine Reihe
          kann also Dame, König, Ass, 2 lauten, und viel mehr Spiele lassen sich gewinnen. Manche Seiten nennen die beiden
          Varianten schweres und leichtes Golf.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Klassisches Golf</th><th>Putt Putt</th></tr>
          </thead>
          <tbody>
            <tr><td>Auf einen König</td><td>Nur Dame</td><td>Dame oder Ass</td></tr>
            <tr><td>Auf ein Ass</td><td>Nur 2</td><td>2 oder König</td></tr>
            <tr><td>Schwierigkeit</td><td>Schwerer, die klassische Regel</td><td>Leichter</td></tr>
          </tbody>
        </table>
        <p>
          Noch strenger ist Dead King Golf („toter König“): Dort darf gar nichts auf einen König, nicht einmal eine Dame.
          Hier darf auf einen König immer eine Dame folgen.
        </p>

        <h2>Gezählt wird wie beim Golf</h2>
        <p>
          Golf Solitär hat seinen Namen von der Wertung. Ist der Talon leer und geht nichts mehr, ist jede Karte, die noch
          in den Spalten liegt, ein Schlag gegen dich. Räumst du den Tisch ab, liegst du unter Par: Nach den
          traditionellen Regeln zieht jede Karte, die noch im Talon ist, einen Schlag ab. Viele spielen neun Runden als
          neun Löcher und zählen alles zusammen, damit ein schlechtes Spiel nicht die ganze Runde verdirbt. Unsere{" "}
          <Link href={p("/guides/how-to-play-golf-solitaire")}>Anleitung zu Golf Solitär</Link> erklärt die Wertung mit
          Beispielen.
        </p>

        <h2>Golf und seine Verwandten</h2>
        <p>
          Golf ist eine traditionelle Patience, die man mit echten Karten spielte, lange bevor es Computer gab. Andere
          Spiele nutzen dieselbe Regel „eins höher oder tiefer“: <Link href={p("/tripeaks-solitaire")}>TriPeaks
          Solitär</Link> wendet sie auf drei Gipfel mit fast nur verdeckten Karten an, und bei Black Hole wandern alle
          Karten auf einen einzigen Stapel in der Mitte. Wenn dir der offene Tisch und das Planen beim Golf gefallen,
          probier <Link href={p("/pyramid-solitaire")}>Pyramide Solitär</Link> oder <Link href={p("/freecell")}>FreeCell</Link>,
          bei denen du ebenfalls alle Karten von Anfang an siehst.
        </p>
      </>
    ),
  },

  "/putt-putt-solitaire": {
    title: "Putt Putt Solitär – leichtes Golf kostenlos",
    description:
      "Spiele Putt Putt Solitär kostenlos: Golf Solitär, bei dem König und Ass verbunden sind, sodass Reihen weiterlaufen. Das leichte Golf, mit Tipps und Rückgängig.",
    name: "Putt Putt Solitär",
    faq: [
      {
        q: "Was ist Putt Putt Solitär?",
        a: "Golf Solitär mit einer geänderten Regel: König und Ass gelten als benachbart. Du darfst einen König auf ein Ass und ein Ass auf einen König legen, die Reihen enden also nie an den Enden des Kartensatzes.",
      },
      {
        q: "Ist Putt Putt leichter als Golf Solitär?",
        a: "Ja. Im klassischen Golf sind Könige und Asse Sackgassen, die Reihen unterbrechen. Bei Putt Putt sind sie ganz normale Karten, du bekommst längere Reihen, brauchst weniger Talon und räumst den Tisch viel öfter ab.",
      },
      {
        q: "Ist Putt Putt dasselbe wie leichtes Golf?",
        a: "Meistens ja. Viele Seiten nennen die Regel mit verbundenem König und Ass leichtes Golf und die strenge Regel schweres Golf. Tisch, Talon und Wertung sind bei beiden gleich.",
      },
      {
        q: "Spielen die Farben bei Putt Putt Solitär eine Rolle?",
        a: "Nein. Nur der Wert zählt: Auf eine 5 passt jede 4 und jede 6, auf einen König jede Dame und jedes Ass.",
      },
      {
        q: "Wie wird Putt Putt gewertet?",
        a: "Wie beim Golf: Die Karten, die auf dem Tisch übrig bleiben, sind deine Schläge, also gilt: je weniger, desto besser. Räumst du den Tisch ab, ziehen die Karten, die noch im Talon sind, Schläge ab, und du liegst unter Par.",
      },
      {
        q: "Ist Putt Putt Solitär kostenlos?",
        a: "Ja. Du spielst kostenlos in jedem Browser, auf Handy, Tablet oder Computer, ohne Download und ohne Konto.",
      },
    ],
    body: (
      <>
        <h1>Putt Putt Solitär: leichtes Golf, kostenlos online</h1>
        <p className="lead">
          Putt Putt Solitär ist die entspanntere Art, Golf Solitär zu spielen. Tisch, Talon und Wertung bleiben gleich,
          aber König und Ass sind verbunden, eine Reihe kann also ohne Halt von der Dame zum König, zum Ass und zur 2
          laufen.
        </p>

        <h2>So funktioniert Putt Putt</h2>
        <p>
          Sieben Spalten zu je fünf Karten liegen offen, dazu eine Karte auf der Ablage und 16 im Talon. Die unterste
          Karte jeder Spalte darf auf die Ablage, wenn ihr Wert direkt neben dem der obersten Ablagekarte liegt; die
          Farben sind egal. Passt nichts, deckst du eine Karte vom Talon auf, der nur einmal durchläuft. Der einzige
          Unterschied zu <Link href={p("/golf-solitaire")}>Golf Solitär</Link> ist, dass die Enden verbunden sind:
        </p>
        <ul>
          <li>Auf einen König darfst du eine Dame <strong>oder ein Ass</strong> legen.</li>
          <li>Auf ein Ass darfst du eine 2 <strong>oder einen König</strong> legen.</li>
          <li>Erlaubt sind also Reihen wie Bube, Dame, König, Ass, 2, 3 oder 3, 2, Ass, König, Dame.</li>
        </ul>
        <p>
          Tippe auf die unterste Karte einer Spalte, um sie zu spielen, oder zieh sie auf die Ablage, und tippe auf den
          Talon, um aufzudecken. Mit <strong>Rückgängig</strong> nimmst du beliebig viele Züge zurück; hängst du fest, verrät <strong>Tipp</strong> den nächsten Zug, und der Zähler <strong>Karten übrig</strong> zeigt deine Punktzahl.
        </p>

        <h2>Warum die Verbindung von König und Ass so viel ausmacht</h2>
        <p>
          Im Kartensatz stecken acht Könige und Asse. Im klassischen Golf ist jede dieser Karten eine Mauer: Liegt ein
          König auf der Ablage, kann nur noch eine Dame folgen, nach einem Ass nur eine 2. Ein einziger unglücklicher
          König aus dem Talon kann eine lange Reihe beenden. Bei Putt Putt fallen diese Mauern weg. Deshalb lassen sich
          viel mehr Spiele abräumen, und deshalb spielen viele diese Variante am liebsten zum Entspannen.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Putt Putt</th><th>Klassisches Golf</th></tr>
          </thead>
          <tbody>
            <tr><td>König und Ass</td><td>Verbunden</td><td>Nicht verbunden</td></tr>
            <tr><td>Beispielreihe</td><td>Dame, König, Ass, 2</td><td>Dame, König, dann nur eine Dame</td></tr>
            <tr><td>Ideal für</td><td>Entspannung, mehr Siege</td><td>Eine echte Herausforderung</td></tr>
          </tbody>
        </table>
        <p>Die Reiter über dem Tisch bringen dich von einer Variante zur anderen, und jede führt ihre eigene Statistik.</p>

        <h2>Eine Putt-Putt-Reihe Schritt für Schritt</h2>
        <p>
          Angenommen, auf der Ablage liegt ein Bube, und unten in den sieben Spalten liegen Q♠, 5♥, K♦, 9♣, A♥, 2♣ und
          7♦. So weit reicht eine einzige Reihe:
        </p>
        <ol>
          <li>Q♠ auf den Buben.</li>
          <li>K♦ auf die Dame.</li>
          <li>A♥ auf den König. Diesen Zug erlaubt nur Putt Putt.</li>
          <li>2♣ auf das Ass.</li>
        </ol>
        <p>
          Das sind vier Karten aus einer einzigen Ablagekarte, und jeder Zug legt in seiner Spalte eine neue Karte frei,
          die die Reihe verlängern kann. Im klassischen Golf endet derselbe Tisch beim König, außer es taucht noch eine
          Dame auf, und als Nächstes geht es zum Talon.
        </p>

        <h2>Putt Putt oder klassisches Golf: Was passt zu dir?</h2>
        <p>
          Nimm Putt Putt, wenn du ein ruhiges Spiel willst und den Tisch öfter ganz abräumen möchtest. Es ist auch der
          beste Einstieg ins Golf, weil lange Reihen zeigen, wie viel Planung ausmacht. Nimm klassisches Golf, wenn jede
          Entscheidung zählen soll: Weil König und Ass Reihen unterbrechen, entscheidet die Reihenfolge deiner Züge viel
          mehr Spiele. Da in beiden alle Karten offen liegen, nützt dir das Gelernte in beiden, und unsere{" "}
          <Link href={p("/guides/how-to-play-golf-solitaire")}>Golf-Solitär-Anleitung</Link> erklärt die Strategie für
          beide Varianten.
        </p>

        <h2>Tipps für Putt Putt</h2>
        <ol>
          <li>
            <strong>Denk im Kreis.</strong> Mit verbundenen Enden bilden die Werte eine Schleife. Ein König auf der Ablage
            ist jetzt eine gute Karte: Such nach Damen und Assen unten in den Spalten.
          </li>
          <li>
            <strong>Plane die ganze Reihe.</strong> Alle Karten sind sichtbar, also verfolge die Kette, bevor du
            anfängst. Wähl die Richtung, auf- oder abwärts, die die meisten Karten nutzt.
          </li>
          <li>
            <strong>Mach die hohen Spalten frei.</strong> Passen zwei Karten, spiel die aus der Spalte, die noch Karten
            verdeckt, die du bald brauchst.
          </li>
          <li>
            <strong>Heb dir den Talon auf, bis du festhängst.</strong> 16 Karten sind schnell weg. Deck nur auf, wenn
            keine Karte auf dem Tisch passt.
          </li>
          <li>
            <strong>Find mit Rückgängig einen besseren Weg.</strong> Bleiben am Ende ein paar Karten liegen, spring zur letzten Entscheidung zurück und probier die Gegenrichtung.
          </li>
        </ol>

        <h2>Woher der Name kommt</h2>
        <p>
          Golf Solitär hat seinen Namen von der Wertung: Karten, die auf dem Tisch übrig bleiben, sind Schläge, und die
          niedrigste Punktzahl gewinnt. Putt Putt ist im Englischen ein anderes Wort für Minigolf, den leichteren Platz.
          Wenn dir das Spielen eins höher oder tiefer gefällt, probier <Link href={p("/tripeaks-solitaire")}>TriPeaks
          Solitär</Link>, das dieselbe Regel mit verbundenem König und Ass auf drei Kartengipfeln nutzt.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-golf-solitaire": {
    published: "2026-12-04",
    title: "Golf Solitär: Regeln, Anleitung und Tipps",
    description:
      "So spielst du Golf Solitär: die sieben Spalten, Karten eins höher oder tiefer legen, der Talon, die Putt-Putt-Regel, die Wertung wie beim Golf und Strategien.",
    h1: "Golf Solitär spielen: Regeln und Strategie",
    faq: [
      {
        q: "Welche Karten darf man bei Golf Solitär spielen?",
        a: "Nur die unterste Karte jeder Spalte, und nur wenn ihr Wert genau eins über oder unter der obersten Ablagekarte liegt. Die Farbe spielt keine Rolle.",
      },
      {
        q: "Was passiert beim Golf Solitär mit dem König?",
        a: "Im klassischen Golf darf auf einen König nur eine Dame folgen, deshalb beenden Könige oft eine Reihe. Bei Putt Putt darf auch ein Ass folgen. In der strengen Variante Dead King Golf darf gar nichts auf einen König.",
      },
      {
        q: "Wie viele Karten hat der Talon?",
        a: "Sechzehn, nach den 35 Karten der Auslage und der ersten Ablagekarte. Sie werden einzeln aufgedeckt, und einen zweiten Durchgang gibt es nicht.",
      },
      {
        q: "Wie wird Golf Solitär gewertet?",
        a: "Jede Karte, die in den Spalten übrig bleibt, ist ein Schlag. Räumst du die Auslage ab, ist jede Karte, die noch im Talon liegt, ein Schlag unter Par. Es gewinnt die niedrigste Summe über neun oder achtzehn Spiele.",
      },
      {
        q: "Was ist der Unterschied zwischen Golf und Putt Putt Solitär?",
        a: "Nur die Regel für König und Ass. Bei Putt Putt sind sie verbunden, Reihen können also weiterlaufen; im klassischen Golf nicht. Putt Putt ist die leichtere der beiden Varianten.",
      },
      {
        q: "Ist Golf Solitär dasselbe wie TriPeaks?",
        a: "Nein, auch wenn bei beiden ein Stapel in Einerschritten auf- oder abwärts wächst. Beim Golf liegen alle Karten von Anfang an offen in sieben Spalten zu je fünf; bei TriPeaks liegen 18 der 28 Karten verdeckt in drei Gipfeln.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Golf Solitär ist ein Kartenspiel für eine Person: Du räumst sieben offene Spalten ab, indem du einen einzigen
          Stapel eins höher oder tiefer aufbaust. Es ist schnell gelernt, alle Karten sind sichtbar, und wie beim echten
          Golf zählt die niedrigste Punktzahl.
        </p>

        <h2>Das Ziel</h2>
        <p>
          Alle 35 Karten der Auslage auf die Ablage bringen. Klappt das nicht, mit möglichst wenigen Karten enden: Jede ist
          ein Schlag auf deiner Scorekarte.
        </p>

        <h2>So baust du Golf Solitär auf</h2>
        <ol>
          <li>Misch ein normales Kartenspiel mit 52 Karten.</li>
          <li>Leg sieben Spalten zu je fünf Karten aus, alle offen und so überlappend, dass jede Karte zu sehen ist. Das sind 35 Karten.</li>
          <li>Deck die nächste Karte neben dem Stapel auf. Mit ihr beginnt die <strong>Ablage</strong> (manche Bücher nennen sie Fundament).</li>
          <li>Die übrigen 16 Karten bilden verdeckt den <strong>Talon</strong>.</li>
        </ol>
        <GuideFigure name="golf-layout" locale="de" />

        <h2>Die Regeln</h2>
        <h3>Welche Karte du spielen darfst</h3>
        <p>
          Zu jedem Zeitpunkt stehen sieben Karten zur Wahl: die freie Karte unten in jeder Spalte. Eine davon darf auf die
          Ablage, wenn ihr Wert genau eins über oder unter der Ablagekarte liegt. Auf eine 6 passt jede 5 und jede 7, egal
          welche Farbe. Spielst du eine Karte, wird die darüber in dieser Spalte frei.
        </p>
        <h3>Eine Reihe bilden</h3>
        <p>
          Die gespielte Karte wird zur neuen Ablagekarte, du kannst also weitermachen und die Richtung wechseln, wann du
          willst. Liegt eine 4 auf der Ablage, ist die Reihe 5, 6, 5, 4, 3 völlig in Ordnung.
        </p>
        <h3>Vom Talon aufdecken</h3>
        <p>
          Passt keine der sieben verfügbaren Karten, deck die oberste Talonkarte auf die Ablage auf und spiel von dort
          weiter. Der Talon wird nur einmal verwendet.
        </p>
        <h3>König und Ass</h3>
        <table className="compare">
          <thead>
            <tr><th></th><th>Klassisches Golf</th><th>Putt Putt</th><th>Dead King Golf</th></tr>
          </thead>
          <tbody>
            <tr><td>Auf einen König</td><td>Dame</td><td>Dame oder Ass</td><td>Nichts</td></tr>
            <tr><td>Auf ein Ass</td><td>2</td><td>2 oder König</td><td>2</td></tr>
            <tr><td>Schwierigkeit</td><td>Schwer</td><td>Leichter</td><td>Am schwersten</td></tr>
          </tbody>
        </table>
        <p>
          Auf Zolitaire spielst du <Link href={p("/golf-solitaire")}>klassisches Golf</Link> oder{" "}
          <Link href={p("/putt-putt-solitaire")}>Putt Putt Solitär</Link> und wechselst mit den Reitern über dem Tisch.
        </p>
        <h3>Spielende</h3>
        <p>
          Das Spiel endet, wenn die Auslage leer ist, dann hast du gewonnen, oder wenn der Talon aufgebraucht ist und
          keine verfügbare Karte auf die Ablage passt. Dann zählst du, was übrig ist.
        </p>

        <h2>So wird Golf Solitär gewertet</h2>
        <p>
          Gewertet wird wie beim Sport. Ein Spiel ist ein Loch, eine Runde hat meist neun Löcher, manche spielen auch alle
          achtzehn.
        </p>
        <ul>
          <li><strong>Karten in der Auslage:</strong> je ein Schlag. Bleiben 4 Karten übrig, zählt das 4.</li>
          <li><strong>Auslage abgeräumt:</strong> Jede Karte, die noch im Talon liegt, ist ein Schlag unter Par. Mit 3 übrigen Talonkarten abzuräumen ergibt −3.</li>
          <li><strong>Die Runde:</strong> Zähl die Löcher zusammen. Die niedrigste Summe gewinnt, eine gute Neunerrunde kann also nahe null oder darunter enden.</li>
        </ul>
        <p>
          So ist ein schweres Spiel keine Niederlage, sondern nur ein Bogey, und das macht Golf zu einem so entspannten
          Spiel.
        </p>

        <h2>Strategie für Golf Solitär</h2>
        <h3>Zeichne die Reihen vor dem ersten Zug</h3>
        <p>
          Weil alle Karten offen liegen, ist Golf mehr ein Rätsel als die meisten Patiencen. Verfolge vor dem ersten Zug
          die möglichen Ketten von der Ablagekarte über die sieben verfügbaren Karten und die direkt darüber. Der beste
          erste Zug ist der Anfang der längsten Kette, die du findest.
        </p>
        <h3>Wähl die Spalte, nicht nur die Karte</h3>
        <p>
          Oft bieten zwei Spalten eine Karte mit demselben Wert. Nimm die aus der Spalte mit mehr Karten oder aus der, die
          einen knappen Wert verdeckt. Kurze Spalten können warten, ihre Karten werden ohnehin bald frei.
        </p>
        <h3>Behandle König und Ass wie Mauern</h3>
        <p>
          Im klassischen Golf lässt ein König auf der Ablage nur eine Dame durch. Spiel Könige möglichst, wenn eine Dame
          bereitliegt, oder am Ende einer Reihe, wenn du sowieso aufdecken wolltest. Das Gleiche gilt für Asse und 2er.
        </p>
        <h3>Zähl die Werte mit</h3>
        <p>
          Jeder Wert kommt nur viermal vor. Sind schon drei 9er weg, haben die letzten 8er und 10er auf dem Tisch
          weniger Wege, angeschlossen zu werden. Achte darauf, welche Werte knapp werden, und nutz sie, solange sie noch
          passen.
        </p>
        <h3>Deck nur auf, wenn es sein muss</h3>
        <p>
          Der Talon mit 16 Karten ist deine Reserve. Jede gesparte Karte ist ein Schlag weniger, wenn du abräumst, also
          deck nur auf, wenn keine der sieben verfügbaren Karten passt.
        </p>
        <h3>Spiel mit Rückgängig neu</h3>
        <p>
          Endet ein Spiel mit Restkarten, geh zu einer früheren Entscheidung zurück und versuch den anderen Weg. Bei einem
          offenen Spiel wie Golf lernst du so am schnellsten, wie weit du vorausdenken musst.
        </p>

        <h2>Golf, das Kartenspiel und seine Verwandten</h2>
        <p>
          Golf Solitär ist nicht dasselbe wie das Kartenspiel Golf für mehrere Personen, bei dem jeder ein Raster aus vier
          oder sechs Karten hat und gegen niedrige Karten tauscht. Die Patience ist ein Klassiker für eine Person und teilt
          ihre Regel „eins höher oder tiefer“ mit <Link href={p("/tripeaks-solitaire")}>TriPeaks Solitär</Link>, das fast
          alle Karten verdeckt in drei Gipfeln versteckt, und mit Black Hole, bei dem Karten aus Fächern zu je drei auf einen
          einzigen Stapel in der Mitte gespielt werden.
        </p>

        <h2>Weitere Spiele zum Ausprobieren</h2>
        <p>
          Für ein weiteres offenes Spiel, bei dem sich Planen lohnt, probier <Link href={p("/freecell")}>FreeCell</Link>,
          oder räum in <Link href={p("/pyramid-solitaire")}>Pyramide Solitär</Link> eine Kartenpyramide in Paaren ab, die
          zusammen 13 ergeben.
        </p>
      </>
    ),
  },
};
