import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * German TriPeaks: the game page and its guide. German sites and stores call it "TriPeaks
 * Solitär" or "TriPeaks Solitaire", with "Tri Peaks" and the English alternatives (Three Peaks,
 * Tri Towers) alongside; "Drei Gipfel" only explains the name. Same du and card terms as de.tsx:
 * Talon, Ablage, Ass, Bube, Dame, König.
 */
const p = (path: string) => localePath("de", path);

export const deTriPeaks: Content = {
  "/tripeaks-solitaire": {
    title: "TriPeaks Solitär (Tri Peaks) kostenlos spielen",
    description:
      "Spiele TriPeaks Solitär kostenlos, auch Tri Peaks, Three Peaks oder Tri Towers genannt: Räume drei Gipfel ab, immer eine Karte höher oder tiefer.",
    name: "TriPeaks Solitär",
    faq: [
      {
        q: "Sind Tri Peaks und TriPeaks dasselbe Spiel?",
        a: "Ja. TriPeaks, Tri Peaks, Three Peaks, Triple Peaks und Tri Towers sind Namen für dieselbe Patience: drei Gipfel aus Karten, die du abräumst, indem du eine Karte höher oder tiefer als die Ablagekarte spielst.",
      },
      {
        q: "Darf bei TriPeaks ein König auf ein Ass?",
        a: "Mit der Einstellung „König–Ass an“ (hier die Voreinstellung und die Regel der meisten Versionen) ja: König und Ass gelten als benachbart, also passt der König aufs Ass und das Ass auf den König. Mit „aus“ gilt die strengere klassische Regel, bei der die Reihe bei Ass und König endet.",
      },
      {
        q: "Spielt die Farbe eine Rolle?",
        a: "Nein. Es zählt nur der Wert. Eine 7 passt auf jede 6 und jede 8, egal ob Kreuz, Pik, Herz oder Karo, rot oder schwarz.",
      },
      {
        q: "Wie oft darf ich durch den Talon gehen?",
        a: "Einmal. Ist der Talon leer und keine Gipfelkarte eine höher oder tiefer als die Ablagekarte, ist das Spiel vorbei. Mit Rückgängig kannst du zurückgehen und eine andere Reihenfolge probieren.",
      },
      {
        q: "Ist TriPeaks Solitär schwer?",
        a: "Die Regeln lernst du in einer Minute, und ein Spiel geht schnell, aber viele Spiele sind nicht zu gewinnen, vor allem mit „König–Ass aus“. Am meisten hilft es, gut zu wählen, wenn zwei Karten passen, und den Talon nicht zu früh zu verbrauchen.",
      },
      {
        q: "Ist TriPeaks kostenlos?",
        a: "Ja. Spiele so viele Runden, wie du willst, im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Anmeldung.",
      },
    ],
    body: (
      <>
        <h1>TriPeaks Solitär (Tri Peaks) kostenlos online spielen</h1>
        <p className="lead">
          TriPeaks Solitär ist schnell und leicht zu lernen: Räume drei Gipfel aus Karten ab, indem du sie eine höher oder
          eine tiefer als die Karte auf der Ablage spielst. Bilde lange Reihen, geh sparsam mit dem Talon um und räume alle
          28 Karten ab, um zu gewinnen.
        </p>

        <h2>So spielst du TriPeaks Solitär</h2>
        <h3>Ziel</h3>
        <p>Räume alle 28 Karten der drei Gipfel ab.</p>
        <h3>Aufbau</h3>
        <p>
          28 Karten liegen in drei Gipfeln, die sich berühren: drei verdeckte Reihen, die bei jedem Gipfel spitz zulaufen,
          über einer unteren Reihe aus zehn offenen Karten. Eine Karte wird aufgedeckt und beginnt die Ablage, die übrigen
          23 bilden den Talon.
        </p>
        <GuideFigure name="tripeaks-layout" locale="de" />
        <h3>Regeln</h3>
        <ul>
          <li>Lege eine offene Gipfelkarte auf die Ablage, wenn sie genau eins höher oder tiefer ist als die oberste Ablagekarte.</li>
          <li>Die Farbe spielt keine Rolle, Rot oder Schwarz auch nicht. Eine 9 passt auf jede 8 und jede 10.</li>
          <li>Eine verdeckte Karte wird aufgedeckt, sobald beide Karten weg sind, die auf ihr liegen.</li>
          <li>In einer Reihe darfst du rauf und runter: 6, 7, 8, 7, 6 ist erlaubt.</li>
          <li>Geht nichts mehr, deck die nächste Talonkarte auf die Ablage auf. Der Talon wird nur einmal durchgespielt.</li>
          <li>Mit „König–Ass an“ sind König und Ass benachbart, eine Reihe kann also Dame, König, Ass, 2 lauten.</li>
        </ul>
        <h3>Steuerung</h3>
        <ul>
          <li>Klicke auf eine Karte, um sie auf die Ablage zu legen, oder zieh sie dorthin. Klicke auf den Talon für eine neue Karte.</li>
          <li><strong>Rückgängig</strong> ist unbegrenzt, und <strong>Tipp</strong> zeigt dir eine Karte, die du spielen kannst.</li>
        </ul>

        <h2>Schnelle Tipps</h2>
        <ol>
          <li>
            <strong>Mach die Reihe so lang wie möglich.</strong> Jede gespielte Karte ist eine Karte, die du nicht aus dem
            Talon holen musst. Such vor dem ersten Zug die längste Kette, nicht nur die erste Karte, die passt.
          </li>
          <li>
            <strong>Deck zuerst auf.</strong> Passen zwei Karten, spiel die, die eine verdeckte Karte freilegt. Jede neue
            Karte ist eine weitere Chance, die Reihe fortzusetzen.
          </li>
          <li>
            <strong>Spiel an allen drei Gipfeln.</strong> Wer einen Gipfel abräumt und die anderen zugedeckt lässt, hat
            später wenig Auswahl.
          </li>
          <li>
            <strong>Denk an die nächste Karte.</strong> Kannst du auf eine 6 eine 5 oder eine 7 legen, schau, welche dir
            noch eine Karte zum Weiterspielen lässt.
          </li>
          <li>
            <strong>Zähl den Talon.</strong> Bei 23 Karten und nur einem Durchgang zählt jede Karte. Deck nur auf, wenn auf
            den Gipfeln nichts mehr geht.
          </li>
        </ol>

        <h2>TriPeaks, Tri Peaks, Three Peaks oder Tri Towers?</h2>
        <p>
          Alles dasselbe Spiel. Robert Hogue hat TriPeaks 1989 erfunden; über Windows kam es zu Millionen von Spielern, und
          heute gehört es zur Solitär-Sammlung von Microsoft. Du findest es auch als Tri Peaks oder Tri-Peaks und unter den
          Namen Three Peaks, Triple Peaks oder Tri Towers, nach den drei Türmen aus Karten, auf Deutsch also „drei Gipfel“.
          Die Regeln ändern sich mit dem Namen nicht: eine Karte höher oder tiefer, drei Gipfel zum Abräumen.
        </p>
        <p>
          Eng verwandt ist <Link href={p("/golf-solitaire")}>Golf Solitär</Link>, das dieselbe Regel „eins höher oder tiefer“ mit sieben Spalten statt Gipfeln
          nutzt, und <Link href={p("/pyramid-solitaire")}>Pyramide Solitär</Link>, das ebenfalls eine Pyramide aus Karten
          hat, aber mit Paaren gespielt wird, die zusammen 13 ergeben.
        </p>

        <h2>König–Ass an oder aus</h2>
        <p>Mit den Schaltflächen über dem Tisch legst du fest, wie König und Ass zusammenpassen. Eine Änderung startet ein neues Spiel.</p>
        <table className="compare">
          <thead>
            <tr><th></th><th>König–Ass an</th><th>König–Ass aus</th></tr>
          </thead>
          <tbody>
            <tr><td>König auf Ass, Ass auf König</td><td>Erlaubt</td><td>Nicht erlaubt</td></tr>
            <tr><td>Beispielreihe</td><td>Bube, Dame, König, Ass, 2</td><td>Bube, Dame, König, dann Schluss</td></tr>
            <tr><td>Schwierigkeit</td><td>Leichter, die übliche Regel</td><td>Schwerer, die strenge klassische Regel</td></tr>
          </tbody>
        </table>
        <p>
          Mit „an“ unterbrechen König und Ass nie eine Reihe, deshalb heißt diese Variante manchmal auch leichtes TriPeaks.
          Mit „aus“ sind sie Sackgassen, also räumst du sie am besten früh ab, solange ihre Nachbarn noch im Spiel sind.
        </p>

        <h2>Warum manche Spiele nicht zu gewinnen sind</h2>
        <p>
          TriPeaks versteckt 18 seiner 28 Karten verdeckt, und der Talon wird nur einmal durchgespielt. Manchmal liegt die
          Karte, die du brauchst, genau unter der Karte, die sie braucht, oder alle vier Karten eines Werts sind weg, bevor
          die Gipfel frei sind. Daran ändert keine Zugfolge etwas, deshalb sind manche Spiele von Anfang an verloren.
          Rückgängig ist der beste Lehrer: Spiel das Spiel noch einmal, nimm die andere Karte, wenn du die Wahl hattest, und
          sieh, wie weit dich eine andere Reihe bringt.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-tripeaks-solitaire": {
    published: "2026-12-03",
    title: "TriPeaks Solitär Regeln & Anleitung (Tri Peaks)",
    description:
      "Lerne TriPeaks Solitär (Tri Peaks): die drei Gipfel, eine Karte höher oder tiefer, König und Ass, der Talon und Strategien für lange Reihen.",
    h1: "TriPeaks Solitär spielen: Regeln und Strategie",
    faq: [
      {
        q: "Welche Karten darf ich auf die Ablagekarte legen?",
        a: "Jede offene Gipfelkarte, die genau eins höher oder tiefer ist, egal welche Farbe. Auf eine 7 passt jede 6 und jede 8.",
      },
      {
        q: "Darf ein König auf ein Ass?",
        a: "Nur mit „König–Ass an“. Das ist bei Zolitaire voreingestellt und die Regel der meisten Versionen. Mit „aus“ endet die Reihe bei König und Ass.",
      },
      {
        q: "Wann wird eine verdeckte Karte aufgedeckt?",
        a: "Sobald beide Karten weg sind, die auf ihr liegen. Die untere Reihe aus zehn Karten liegt von Anfang an offen.",
      },
      {
        q: "Wie oft darf ich durch den Talon gehen?",
        a: "Einmal. Die 23 Talonkarten werden einzeln aufgedeckt, und ist der Talon leer, gibt es keinen zweiten Durchgang.",
      },
      {
        q: "Ist TriPeaks dasselbe wie Three Peaks oder Tri Towers?",
        a: "Ja. TriPeaks, Tri Peaks, Three Peaks, Triple Peaks und Tri Towers sind Namen für dasselbe Spiel mit denselben Regeln.",
      },
      {
        q: "Ist TriPeaks dasselbe wie Golf Solitär?",
        a: "Nein, aber die beiden sind verwandt. In beiden legst du eine Karte höher oder tiefer auf die Ablage. Golf verteilt sieben Spalten zu je fünf Karten, alle offen; TriPeaks verteilt drei Gipfel, bei denen die meisten Karten verdeckt liegen.",
      },
    ],
    body: (
      <>
        <p className="lead">
          TriPeaks Solitär, auch Tri Peaks, Three Peaks oder Tri Towers genannt, ist ein schnelles, einfaches Spiel: Räume
          drei Gipfel aus Karten ab, indem du sie eine höher oder tiefer als die Ablagekarte spielst. Eine Runde dauert nur
          ein paar Minuten, und das Können liegt darin, die richtige Karte zu wählen.
        </p>

        <h2>Das Ziel</h2>
        <p>Räume alle 28 Karten der drei Gipfel ab. Karten, die im Talon übrig bleiben, zählen nicht.</p>

        <h2>So baust du TriPeaks Solitär auf</h2>
        <ol>
          <li>Misch ein Spiel mit 52 Karten.</li>
          <li>
            Leg drei Gipfel nebeneinander, verdeckt: oben je eine Karte als Spitze, darunter zwei breiter werdende Reihen mit
            6 und dann 9 Karten. Das sind 18 verdeckte Karten.
          </li>
          <li>Leg darunter eine Reihe aus 10 offenen Karten, die die unterste Gipfelreihe überlappt.</li>
          <li>Deck eine Karte als Beginn der <strong>Ablage</strong> auf. Die übrigen 23 Karten sind der <strong>Talon</strong>.</li>
        </ol>
        <GuideFigure name="tripeaks-layout" locale="de" />

        <h2>Die Regeln</h2>
        <h3>Eine Karte spielen</h3>
        <p>
          Leg eine offene Gipfelkarte auf die Ablage, wenn sie genau eins höher oder tiefer ist als die oberste
          Ablagekarte. Die Farbe spielt keine Rolle. Die gespielte Karte ist die neue Ablagekarte, du
          kannst also weitermachen: 5, 6, 7, 6, 5 ist eine völlig gültige Reihe.
        </p>
        <h3>Karten aufdecken</h3>
        <p>
          Jede Gipfelkarte liegt auf zwei Karten darunter. Sind beide weg, wird sie aufgedeckt und ist spielbar. Die Spitze
          jedes Gipfels wird als Letztes frei.
        </p>
        <h3>Der Talon</h3>
        <p>
          Kannst du keine Gipfelkarte spielen, deck die nächste Talonkarte auf die Ablage auf. Auf sie spielst du jetzt. Der
          Talon wird nur einmal durchgespielt.
        </p>
        <h3>König und Ass</h3>
        <table className="compare">
          <thead>
            <tr><th></th><th>König–Ass an</th><th>König–Ass aus</th></tr>
          </thead>
          <tbody>
            <tr><td>Auf einen König</td><td>Dame oder Ass</td><td>Nur Dame</td></tr>
            <tr><td>Auf ein Ass</td><td>2 oder König</td><td>Nur 2</td></tr>
            <tr><td>Schwierigkeit</td><td>Leichter, die übliche Regel</td><td>Schwerer, die strenge klassische Regel</td></tr>
          </tbody>
        </table>
        <h3>Gewinnen und verlieren</h3>
        <p>
          Du gewinnst, wenn alle drei Gipfel abgeräumt sind. Du verlierst, wenn der Talon leer ist und keine Gipfelkarte
          eins höher oder tiefer ist als die Ablagekarte.
        </p>

        <h2>Strategien für TriPeaks</h2>
        <h3>Plan die längste Reihe, nicht den ersten Zug</h3>
        <p>
          Schau dir vor dem Spielen alle offenen Karten an und verfolge die Kette. Liegt eine 6 auf der Ablage und siehst
          du auf der einen Seite 7, 8, 9 und auf der anderen eine einzelne 5, geh zuerst nach oben. Jede Karte der Reihe ist
          eine Talonkarte, die du nicht verbrauchen musstest.
        </p>
        <h3>Wähl die Karte, die etwas aufdeckt</h3>
        <p>
          Passen zwei Karten, spiel die, die eine verdeckte Karte umdreht. Eine neue offene Karte ist eine weitere Chance,
          die Reihe am Leben zu halten; eine Karte aus einer schon offenen Reihe bringt dir nichts Neues.
        </p>
        <h3>Halt die Gipfel gleichmäßig</h3>
        <p>
          Räumst du einen Gipfel ganz ab, während die anderen beiden zugedeckt bleiben, hast du weniger Karten zur Auswahl.
          Verteil deine Züge auf alle drei, damit mehr Karten gleichzeitig offen liegen.
        </p>
        <h3>Spar den Talon</h3>
        <p>
          Bei 23 Karten und einem Durchgang ist der Talon deine Uhr. Deck nur auf, wenn auf den Gipfeln nichts geht, und
          schau dir nach jeder Karte den ganzen Tisch noch einmal an, bevor du die nächste aufdeckst.
        </p>
        <h3>Achte auf Werte, die knapp werden</h3>
        <p>
          Von jedem Wert gibt es nur vier Karten. Liegen schon drei 8er auf der Ablage, kann eine 7 oder 9 auf den Gipfeln
          schwer anzuschließen sein. Spiel solche Karten, solange ihre Nachbarn noch im Spiel sind, vor allem mit
          „König–Ass aus“, wo König und Ass Sackgassen sind.
        </p>
        <h3>Lern mit Rückgängig</h3>
        <p>
          Läuft ein Spiel schief, geh zurück bis zur letzten Stelle, an der du die Wahl hattest, und nimm die andere Karte.
          Du siehst schnell, wie ein einziger anderer Zug die ganze Reihe verändert.
        </p>

        <h2>Woher TriPeaks kommt</h2>
        <p>
          Robert Hogue hat TriPeaks 1989 erfunden, und über Windows erreichte das Spiel ein riesiges Publikum. Heute gehört
          es zur Solitär-Sammlung von Microsoft, neben Klondike, Spider, FreeCell und Pyramide. Es gehört zur selben
          Familie wie <Link href={p("/golf-solitaire")}>Golf Solitär</Link>, das dieselbe Regel „eins höher oder tiefer“ mit sieben offenen Spalten nutzt.
        </p>

        <h2>Weitere Spiele zum Ausprobieren</h2>
        <p>
          Räumst du gern eine Pyramide aus Karten ab, probier <Link href={p("/pyramid-solitaire")}>Pyramide Solitär</Link>,
          bei dem du Paare abräumst, die zusammen 13 ergeben. Für einen Klassiker spiel <Link href={p("/")}>Solitär</Link>.
        </p>
      </>
    ),
  },
};
