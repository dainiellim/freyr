import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * German how-to-play guides. Same card terms as i18n/ui.ts and the German game pages: Talon,
 * Ablage, Zielstapel, Spalten, Folgen, Farben, Stich, Ansage, Überstiche, Steine. Informal du.
 */
const p = (path: string) => localePath("de", path);

export const deGuides: Content = {
  "/guides": {
    title: "Spielanleitungen für Kartenspiele",
    description:
      "Schritt-für-Schritt-Anleitungen für Solitär, Spider, FreeCell, Pyramide, TriPeaks, Spades, Hearts und Mahjong: Aufbau, Regeln, Wertung, Strategie.",
    h1: "So wird gespielt: Anleitungen",
    lede: "Regeln, Aufbau, Wertung und Strategie für jedes Spiel auf Zolitaire, vom ersten Austeilen bis zu mehr Siegen.",
  },

  "/guides/how-to-play-solitaire": {
    title: "Solitär Regeln: 1 Karte oder 3 Karten ziehen",
    description:
      "Solitär-Regeln (Klondike) mit 1 oder 3 Karten (Turn 1 / Draw 1 und Turn 3 / Draw 3): Austeilen, jede Regel, der Talon, Wertung und Strategie zum Gewinnen.",
    h1: "Solitär-Regeln mit 1 oder 3 Karten: Aufbau, Spiel und Strategie",
    faq: [
      {
        q: "Was sind die Grundregeln von Solitär?",
        a: "Jeder der vier Zielstapel sammelt eine Farbe, beginnend mit dem Ass und endend mit dem König. In den sieben Spalten legst du absteigend und abwechselnd in Rot und Schwarz an (eine rote 6 auf eine schwarze 7). Nur Könige dürfen in leere Spalten, und wenn du keine Züge mehr hast, ziehst du Karten vom Talon.",
      },
      {
        q: "Wie viele Karten werden bei Solitär ausgeteilt?",
        a: "28 Karten kommen in die Spalten: eine in die erste, zwei in die zweite, bis sieben in die letzte, und nur die unterste Karte jeder Spalte liegt offen. Die übrigen 24 Karten bilden den Talon.",
      },
      {
        q: "Kann man Karten vom Zielstapel zurücknehmen?",
        a: "Ja. Die oberste Karte eines Zielstapels darf zurück in die Spalten, wenn sie dort passt. Manchmal ist das der einzige Weg, einer niedrigeren Karte einen Platz zu verschaffen.",
      },
      {
        q: "Wie viel Prozent der Solitär-Spiele kann man gewinnen?",
        a: "Schätzungen für Klondike mit 1 Karte und unbegrenzt vielen Durchgängen gehen davon aus, dass etwa 80 % der Spiele oder mehr lösbar sind, auch wenn Spieler ohne Rückgängig meist deutlich weniger gewinnen. Mit 3 Karten ist es schwerer, und es werden weniger Spiele gewonnen.",
      },
      {
        q: "Ist Solitär ein Geschicklichkeits- oder ein Glücksspiel?",
        a: "Beides. Das Austeilen entscheidet, ob ein Spiel überhaupt zu gewinnen ist, aber in einem lösbaren Spiel machen gute Entscheidungen einen großen Unterschied: welche Karte du zuerst freilegst, wann du eine Spalte leerst und welchen König du hineinlegst.",
      },
      {
        q: "Warum heißt Solitär auch Patience?",
        a: "In Großbritannien und großen Teilen Europas heißen Kartenspiele für eine Person Patiencen. Klondike ist die bekannteste davon, deshalb nennen viele es einfach Patience.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Solitär (englisch Solitaire, auch Klondike oder Patience genannt) gibt es in zwei Varianten: mit 1 Karte, der entspannten, und mit 3 Karten, der klassischen Herausforderung. Diese Anleitung erklärt das Austeilen, jede Regel, was sich am Talon zwischen den Varianten ändert, und die Strategien, mit denen aus einem verlorenen Spiel ein Sieg wird.
        </p>

        <h2>Das Ziel</h2>
        <p>
          Bring alle 52 Karten auf die vier <strong>Zielstapel</strong>. Jeder Zielstapel gehört zu einer Farbe und wird
          der Reihe nach aufgebaut, vom Ass bis zum König. Sind alle vier Zielstapel vollständig, hast du gewonnen.
        </p>

        <h2>So legst du Solitär aus</h2>
        <p>Du brauchst ein normales Kartenspiel mit 52 Karten, ohne Joker. Misch gut, dann:</p>
        <ol>
          <li>Leg sieben Karten von links nach rechts in eine Reihe. Dreh die erste um und lass die anderen sechs verdeckt liegen.</li>
          <li>Leg ab der zweiten Spalte eine weitere Reihe aus sechs Karten auf die erste: offen auf die zweite Spalte, verdeckt auf die übrigen.</li>
          <li>Mach so weiter, mit jeder Reihe eine Karte weniger, und dreh jeweils die erste Karte der Reihe um. Am Ende hast du sieben Spalten mit einer bis sieben Karten, insgesamt 28, und unten in jeder Spalte liegt eine offene Karte.</li>
          <li>Leg die übrigen 24 Karten verdeckt nach oben links. Das ist der <strong>Talon</strong>.</li>
          <li>Lass neben dem Talon Platz für die <strong>Ablage</strong> und oben rechts Platz für die vier Zielstapel.</li>
        </ol>
        <GuideFigure name="solitaire-layout" locale="de" />

        <h2>Die Bereiche des Tisches</h2>
        <ul>
          <li><strong>Spalten:</strong> die sieben Spalten, in denen das meiste Spiel passiert.</li>
          <li><strong>Talon:</strong> der verdeckte Stapel, von dem du ziehst, wenn du keine Züge mehr hast.</li>
          <li><strong>Ablage:</strong> hier landen die Karten aus dem Talon. Nur die oberste davon ist spielbar.</li>
          <li><strong>Zielstapel:</strong> vier Stapel, einer pro Farbe, aufgebaut vom Ass bis zum König.</li>
        </ul>

        <h2>Die Regeln Schritt für Schritt</h2>
        <h3>1. Absteigend und abwechselnd in Rot und Schwarz anlegen</h3>
        <p>
          In den Spalten darf eine Karte auf eine Karte, die einen Wert höher ist und die andere Farbe hat: eine rote 9
          auf eine schwarze 10, dann eine schwarze 8 auf die rote 9. Die Farbe (Pik, Herz, Karo, Kreuz) spielt hier
          keine Rolle, nur Rot oder Schwarz.
        </p>
        <h3>2. Folgen zusammen bewegen</h3>
        <p>
          Eine Folge offener Karten in der richtigen Reihenfolge lässt sich als Ganzes bewegen, solange ihre oberste
          Karte dort passt, wo du sie ablegst. Du kannst auch nur den unteren Teil einer Folge bewegen.
        </p>
        <h3>3. Verdeckte Karten umdrehen</h3>
        <p>
          Sobald eine Spalte keine offene Karte mehr hat, deckst du die oberste verdeckte Karte auf. Diese
          verborgenen Karten freizulegen ist der Kern des Spiels.
        </p>
        <h3>4. Nur Könige in leere Spalten</h3>
        <p>In eine leere Spalte darf ein König oder eine Folge, die mit einem König beginnt, sonst nichts.</p>
        <h3>5. Vom Talon ziehen</h3>
        <p>
          Wenn du feststeckst, dreh Karten vom Talon auf die Ablage. Was oben auf der Ablage liegt, darfst du an eine Spalte anlegen oder auf einen Zielstapel legen. Ist der Talon leer, wird die umgedrehte Ablage zum neuen Talon.
        </p>
        <h3>6. Die Zielstapel nach Farbe aufbauen</h3>
        <p>
          Jedes Ass beginnt einen Zielstapel. Dann kommt die 2 derselben Farbe, die 3 und so weiter bis zum König. Eine
          Karte vom Zielstapel darf auch zurück in die Spalten, wenn du sie dort brauchst.
        </p>

        <h2>1 Karte oder 3 Karten</h2>
        <p>
          Die Regel, die sich zwischen den Varianten am stärksten unterscheidet, ist die Zahl der Karten, die du vom
          Talon ziehst. Bei <Link href={p("/")}>1 Karte</Link> ziehst du jeweils eine Karte, und jede Karte im Talon ist
          spielbar. Bei <Link href={p("/solitaire-turn-3")}>3 Karten</Link> ziehst du drei auf einmal, und nur die
          oberste ist spielbar, die zwei darunter sind also unerreichbar, bis du sie gespielt hast. 3 Karten ist die
          klassische Herausforderung, 1 Karte das entspannte Spiel.
        </p>
        <GuideFigure name="solitaire-turn-3-waste" locale="de" />

        <h2>Wertung</h2>
        <p>
          Für Klondike gibt es keine einheitliche offizielle Wertung. Die meisten Computerversionen zählen Züge und
          Zeit, und die klassische Windows-Version gab Punkte für jede Karte, die auf einen Zielstapel kam. Bei Zolitaire
          halten wir es einfach: Ein Sieg ist ein Sieg, und deine Züge, deine Zeit und deine Gewinnquote werden
          angezeigt, damit du deine eigene Bestleistung schlagen kannst.
        </p>

        <h2>Strategien für mehr Siege</h2>
        <h3>Leg zuerst die verdeckten Karten frei</h3>
        <p>
          Jede verdeckte Karte ist eine Information, die dir fehlt. Wenn zwei Züge gleich gut wirken, nimm den, der eine
          Karte umdreht. Die längsten Spalten rechts verbergen die meisten Karten, fang also früh mit ihnen an.
        </p>
        <h3>Leere keine Spalte ohne König, der sie füllt</h3>
        <p>
          In eine leere Spalte darf nur ein König. Räumst du eine frei, ohne dass ein König bereitliegt, hast du Züge für
          einen Platz verbraucht, den du noch nicht nutzen kannst.
        </p>
        <h3>Wähl den richtigen König</h3>
        <p>
          Hast du für eine leere Spalte mehrere Könige zur Auswahl, schau, was wartet. Eine rote Dame braucht einen
          schwarzen König, eine schwarze Dame einen roten.
        </p>
        <h3>Leg Karten nicht zu früh auf die Zielstapel</h3>
        <p>
          Asse und 2er sollten sofort hoch. Höhere Karten können in den Spalten nützlicher sein, wo sie niedrigeren
          Karten der anderen Farbe einen Platz bieten. Leg sie hoch, wenn keine Karte sie mehr braucht.
        </p>
        <h3>Behalte beide Farben in Reichweite</h3>
        <p>
          Eine lange Spalte abwechselnd in Rot und Schwarz zu bauen ist super, aber vergrab nicht alle Karten einer
          Farbe. Steckt jede schwarze 7 fest, kann sich keine rote 6 bewegen.
        </p>
        <h3>Wisse, was im Talon liegt</h3>
        <p>
          Geh bei 1 Karte einmal durch den Talon, bevor du eine Spalte auflöst: Dann weißt du, welche Karten kommen. Spiel
          bei 3 Karten vorsichtig von der Ablage, denn jede Karte, die du spielst, verändert, welche Karten beim nächsten
          Mal oben liegen.
        </p>
        <h3>Nutze Rückgängig zum Ausprobieren</h3>
        <p>
          Wenn eine Entscheidung so oder so ausgehen kann, probier eine Möglichkeit und nimm sie zurück, wenn sie
          nirgendwohin führt. Rückgängig ist hier unbegrenzt, und es gut einzusetzen gehört zum guten Spiel.
        </p>

        <h2>Eine kurze Geschichte von Solitär</h2>
        <p>
          Patiencen wurden in Europa spätestens seit dem Ende des 18. Jahrhunderts gespielt. Klondike soll seinen Namen
          vom Klondike-Goldrausch in Kanada Ende der 1890er-Jahre haben, und im 20. Jahrhundert war es die bekannteste
          Patience überhaupt. Ein riesiges Publikum erreichte es 1990, als Microsoft Solitär mit Windows 3.0
          auslieferte, unter anderem um den Leuten beizubringen, mit der Maus Karten zu ziehen und abzulegen.
        </p>

        <h2>Weitere Patiencen zum Ausprobieren</h2>
        <ul>
          <li><Link href={p("/spider-solitaire")}>Spider Solitär</Link>: zwei Kartenspiele, zehn Spalten, ganze Farben vom König bis zum Ass bilden.</li>
          <li><Link href={p("/freecell")}>FreeCell</Link>: alle Karten offen, dazu vier freie Zellen zum Arbeiten.</li>
          <li><Link href={p("/pyramid-solitaire")}>Pyramide Solitär</Link>: Entferne Paare, die zusammen 13 ergeben.</li>
        </ul>
      </>
    ),
  },

  "/guides/how-to-play-spider-solitaire": {
    title: "Spider Solitär Regeln (Spider Solitaire)",
    description:
      "Spider Solitär lernen: Aufbau mit zwei Kartenspielen, alle Regeln, der Unterschied zwischen 1, 2 und 4 Farben und Strategien für mehr Siege.",
    h1: "Spider Solitär spielen: Regeln und Strategie",
    faq: [
      {
        q: "Wie viele Karten hat Spider Solitär?",
        a: "104: zwei vollständige Kartenspiele. Bei Spider mit 1 Farbe sind alle 104 Karten Pik, bei 2 Farben Pik und Herz, und bei 4 Farben sind es zwei normale Kartenspiele.",
      },
      {
        q: "Kann ich mit einer leeren Spalte vom Talon austeilen?",
        a: "Nein. Jede Spalte braucht mindestens eine Karte, bevor du die nächste Runde aus zehn Karten austeilen kannst. Füll die Lücke vorher mit einer beliebigen Karte oder Folge.",
      },
      {
        q: "Müssen fertige Folgen in einer Farbe sein?",
        a: "Ja. Eine Folge wird nur abgeräumt, wenn sie vom König bis zum Ass in einer einzigen Farbe geht. Gemischte Folgen kannst du bilden, aber sie verlassen nie den Tisch.",
      },
      {
        q: "Kann ich eine Folge aus gemischten Farben bewegen?",
        a: "Nein. Du darfst jede Karte auf eine Karte legen, die einen Wert höher ist, egal in welcher Farbe, aber aufnehmen kannst du nur eine Folge, die komplett in einer Farbe ist.",
      },
      {
        q: "Wie gut sind die Gewinnchancen bei Spider Solitär?",
        a: "Die meisten Spiele mit 1 Farbe lassen sich mit sorgfältigem Spiel gewinnen, 2 Farben ist eine echte Herausforderung, und 4 Farben ist selbst für erfahrene Spieler schwer. Unbegrenztes Rückgängig, wie hier, erhöht die Chancen deutlich.",
      },
      {
        q: "Warum heißt es Spider Solitär?",
        a: "Eine Spinne (englisch Spider) hat acht Beine, und du gewinnst, indem du acht vollständige Folgen bildest.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Spider Solitär (Spider Solitaire) wird mit zwei Kartenspielen und zehn Spalten gespielt. Statt Karten auf
          Zielstapel zu sortieren, bildest du in den Spalten vollständige Folgen einer Farbe vom König bis zum Ass, und
          jede fertige Folge verlässt den Tisch. Hier erfährst du alles, was du wissen musst, vom Austeilen bis zum Sieg
          mit 4 Farben.
        </p>

        <h2>Das Ziel</h2>
        <p>
          Bilde acht vollständige Folgen, jede vom König bis zum Ass in einer Farbe. Eine fertige Folge wird sofort
          abgeräumt. Räum alle acht ab, und du hast gewonnen.
        </p>

        <h2>So legst du Spider Solitär aus</h2>
        <ol>
          <li>Misch zwei Kartenspiele zusammen: 104 Karten.</li>
          <li>Teil zehn Spalten aus. Die ersten vier bekommen je sechs Karten, die übrigen sechs je fünf: insgesamt 54 Karten.</li>
          <li>Dreh die oberste Karte jeder Spalte um. Die anderen bleiben verdeckt.</li>
          <li>Die übrigen 50 Karten bilden den <strong>Talon</strong>: fünf Runden zu je zehn Karten.</li>
        </ol>
        <GuideFigure name="spider-layout" locale="de" />

        <h2>Die Regeln</h2>
        <h3>Karten anlegen</h3>
        <p>
          Jede Karte darf auf eine Karte, die einen Wert höher ist, egal in welcher Farbe: Eine Herz-7 auf eine Pik-8
          ist in Ordnung. Nur auf ein Ass darf nichts.
        </p>
        <h3>Folgen bewegen</h3>
        <p>
          Du kannst eine einzelne Karte aufnehmen oder eine Folge, die <strong>komplett in einer Farbe</strong> ist und
          lückenlos absteigt. Eine Folge aus gemischten Farben musst du Karte für Karte auseinandernehmen. Deshalb ist
          es so wichtig, in derselben Farbe zu bauen.
        </p>
        <h3>Leere Spalten</h3>
        <p>
          In eine leere Spalte darf jede Karte oder Folge, nicht nur ein König. Leere Spalten sind das Wertvollste im
          ganzen Spiel.
        </p>
        <h3>Karten umdrehen</h3>
        <p>Werden die offenen Karten von einer Spalte genommen, dreht sich die verdeckte Karte darunter um.</p>
        <h3>Vom Talon austeilen</h3>
        <p>
          Wenn du keine Züge mehr hast, teil vom Talon aus: eine neue Karte offen auf jede der zehn Spalten. Austeilen
          kannst du nur, wenn jede Spalte mindestens eine Karte hat.
        </p>
        <h3>Eine Folge vervollständigen</h3>
        <p>
          Endet eine Spalte mit einer vollständigen Folge vom König bis zum Ass in einer Farbe, wird die Folge vom Tisch
          genommen. Bei Zolitaire fliegt sie von selbst nach oben zu den fertigen Farben.
        </p>

        <h2>1 Farbe, 2 Farben und 4 Farben</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 Farbe</th><th>2 Farben</th><th>4 Farben</th></tr>
          </thead>
          <tbody>
            <tr><td>Farben im Spiel</td><td>Nur Pik</td><td>Pik und Herz</td><td>Alle vier</td></tr>
            <tr><td>Karten pro Farbe</td><td>104</td><td>52</td><td>26</td></tr>
            <tr><td>Schwierigkeit</td><td>Leicht bis mittel</td><td>Anspruchsvoll</td><td>Schwer</td></tr>
            <tr><td>Ideal für</td><td>Zum Lernen des Spiels</td><td>Die meisten Stammspieler</td><td>Profis</td></tr>
          </tbody>
        </table>
        <p>
          Die Regeln sind bei allen dreien gleich. Was sich ändert, ist, wie oft eine Karte, die vom Wert her passt, auch
          die richtige Farbe hat. Mit einer Farbe passt jede Karte auch farblich; mit vier passen die meisten nicht, die
          Folgen blockieren sich also und müssen sortiert werden. Spiel mit{" "}
          <Link href={p("/spider-solitaire")}>1 Farbe</Link>, <Link href={p("/spider-solitaire-2-suits")}>2 Farben</Link>{" "}
          oder <Link href={p("/spider-solitaire-4-suits")}>4 Farben</Link>.
        </p>

        <h2>Strategien für Spider Solitär</h2>
        <h3>Bau wann immer möglich in derselben Farbe</h3>
        <p>
          Kann eine 6 auf zwei verschiedene 7er, nimm die in derselben Farbe. Eine Folge in einer Farbe lässt sich später
          als Ganzes bewegen; eine gemischte Folge bleibt liegen, wo sie ist.
        </p>
        <h3>Deck verdeckte Karten früh auf</h3>
        <p>
          Die 44 verdeckten Karten machen das Spiel schwer. Bevorzuge Züge, die eine Karte aufdecken, und arbeite an den
          Spalten mit den meisten verdeckten Karten.
        </p>
        <h3>Leere eine Spalte und nutze sie gut</h3>
        <p>
          Mit einer leeren Spalte kannst du eine gemischte Folge auflösen, die Reihenfolge von Karten tauschen oder einen
          König parken. Füll sie nicht mit der erstbesten Karte: Nutz sie als Arbeitsfläche und leg dann eine Folge
          hinein, die mit einem König beginnt.
        </p>
        <h3>Bring hohe Karten vor der nächsten Runde in Position</h3>
        <p>
          Jede Runde legt eine Karte auf jede Spalte, womöglich auf eine Folge, an der du gerade baust. Mach vor dem
          Austeilen alle Züge, die du machen kannst, damit die neuen Karten dort landen, wo sie am wenigsten schaden.
        </p>
        <h3>Hab keine Angst, früh auszuteilen</h3>
        <p>
          Wenn dir die sinnvollen Züge ausgegangen sind, ist Austeilen oft besser, als Karten hin und her zu schieben.
          Füll aber vorher jede leere Spalte, denn das musst du ohnehin.
        </p>
        <h3>Rückgängig ist dein Freund</h3>
        <p>
          Gerade bei 4 Farben kannst du nicht weit genug vorausschauen, um zu wissen, ob jeder Zug richtig ist. Probier
          einen Weg aus; wenn er dich einsperrt, mach ihn rückgängig und versuch einen anderen.
        </p>

        <h2>Eine kurze Geschichte</h2>
        <p>
          Spider wird mindestens seit den 1940er-Jahren gespielt und war bei Spielern beliebt, denen Klondike zu sehr
          vom Glück abhing. Riesig populär wurde es, als Microsoft es Ende der 1990er-Jahre zu Windows hinzufügte, und
          heute gehört es zu den meistgespielten Patiencen im Internet.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-freecell": {
    title: "FreeCell Regeln & Anleitung: so gewinnst du",
    description:
      "FreeCell lernen: der Aufbau, wie die freien Zellen funktionieren, wie du Folgen verschiebst und Strategien, mit denen du fast jedes Spiel gewinnst.",
    h1: "FreeCell spielen: Regeln, Aufbau und Strategie zum Gewinnen",
    faq: [
      {
        q: "Kann man jedes FreeCell-Spiel gewinnen?",
        a: "Fast jedes. Von den ursprünglichen 32.000 Microsoft-Spielen wurde nur eines, Spiel Nr. 11982, nie gelöst. Mit vier freien Zellen lässt sich fast jedes zufällige Spiel mit dem richtigen Plan gewinnen.",
      },
      {
        q: "Wie viele Karten kann man bei FreeCell auf einmal bewegen?",
        a: "Streng genommen eine nach der anderen. Eine Folge lässt sich aber Schritt für Schritt über die freien Zellen und leeren Spalten verschieben, deshalb erlauben Spiele, sie in einem Zug zu bewegen, wenn das klappen würde: bis zu (freie Zellen + 1) × 2 für jede leere Spalte.",
      },
      {
        q: "Darf jede Karte in eine leere Spalte?",
        a: "Ja. Bei FreeCell darf jede Karte oder Folge eine leere Spalte füllen. Anders als bei Klondike muss es kein König sein.",
      },
      {
        q: "Kann ich eine Karte vom Zielstapel zurücknehmen?",
        a: "Die Regeln sind unterschiedlich: Bei manchen Versionen bleibt eine Karte auf dem Zielstapel liegen. Bei Zolitaire kannst du die oberste Karte eines Zielstapels zurück auf eine Spalte ziehen, wenn du sie brauchst. Karten werden erst automatisch abgelegt, wenn keine andere Karte sie mehr brauchen kann.",
      },
      {
        q: "Was ist der Unterschied zwischen FreeCell und Solitär?",
        a: "Bei FreeCell werden alle 52 Karten offen ausgeteilt, es gibt keinen Talon, und du hast vier freie Zellen, um Karten zu parken. Fast alles liegt in deiner Hand, es ist also ein Spiel der Planung statt des Glücks.",
      },
    ],
    body: (
      <>
        <p className="lead">
          FreeCell ist Solitär, bei dem nichts verborgen ist. Alle Karten werden offen ausgeteilt, es gibt keinen Talon
          zum Ziehen, und vier freie Zellen geben dir Spielraum. Fast jedes Spiel ist lösbar, bei FreeCell geht es also
          um Planung statt um Glück.
        </p>

        <h2>Das Ziel</h2>
        <p>
          Bring alle 52 Karten auf die vier <strong>Zielstapel</strong>, einen pro Farbe, aufgebaut vom Ass bis zum
          König.
        </p>

        <h2>So legst du FreeCell aus</h2>
        <ol>
          <li>Misch ein Kartenspiel mit 52 Karten.</li>
          <li>Teil alle Karten offen auf acht Spalten aus, von links nach rechts: Die ersten vier Spalten bekommen sieben Karten, die letzten vier sechs.</li>
          <li>Lass oben links Platz für vier leere <strong>freie Zellen</strong> und oben rechts für vier Zielstapel.</li>
        </ol>
        <GuideFigure name="freecell-layout" locale="de" />

        <h2>Die Regeln</h2>
        <h3>In den Spalten anlegen</h3>
        <p>
          Eine Karte darf auf eine Karte, die einen Wert höher ist und die andere Farbe hat: eine rote 5 auf eine
          schwarze 6. Nur die unterste Karte einer Spalte lässt sich bewegen.
        </p>
        <h3>Freie Zellen</h3>
        <p>
          Jede freie Zelle nimmt eine Karte auf, egal welche. Park dort eine Karte, um an die Karte darunter zu kommen,
          und spiel sie später zurück in eine Spalte oder auf einen Zielstapel, sobald es geht.
        </p>
        <h3>Leere Spalten</h3>
        <p>In eine leere Spalte darf jede Karte oder Folge.</p>
        <h3>Zielstapel</h3>
        <p>Jeder Zielstapel beginnt mit einem Ass und wird in derselben Farbe bis zum König aufgebaut.</p>
        <h3>Mehrere Karten bewegen</h3>
        <p>
          Offiziell bewegst du eine Karte nach der anderen. Eine geordnete Folge lässt sich aber über leere freie Zellen
          und Spalten verschieben, deshalb erlauben FreeCell-Spiele, die ganze Folge auf einmal zu bewegen, wenn genug
          Platz ist. Mit <em>z</em> leeren freien Zellen und <em>s</em> leeren Spalten kannst du (<em>z</em> + 1) ×
          2<sup><em>s</em></sup> Karten bewegen: 5 Karten mit vier leeren Zellen, 10 mit vier Zellen und einer leeren
          Spalte.
        </p>

        <h2>Strategien für FreeCell</h2>
        <h3>Plane, bevor du ziehst</h3>
        <p>
          Alles liegt offen, also schau zuerst. Such die Asse und 2er und finde heraus, was auf ihnen liegt. Deine ersten
          Züge sollten damit beginnen, sie freizulegen.
        </p>
        <h3>Halte die freien Zellen frei</h3>
        <p>
          Jede Karte in einer freien Zelle ist eine Zelle weniger zum Arbeiten und halbiert die Zahl der Karten, die du
          auf einmal bewegen kannst. Nutz Zellen kurz, um etwas freizulegen, und leere sie dann wieder.
        </p>
        <h3>Leere eine Spalte</h3>
        <p>
          Eine leere Spalte ist mehr wert als eine freie Zelle: Sie nimmt eine ganze Folge auf und verdoppelt die Länge
          der Folgen, die du bewegen kannst. Eine kurze Spalte lohnt es sich oft, früh abzuräumen.
        </p>
        <h3>Füll nicht die letzte Zelle</h3>
        <p>
          Alle vier Zellen zu füllen, ohne sie wieder leeren zu können, ist der häufigste Grund für eine Niederlage. Halte
          dir immer einen Ausweg offen.
        </p>
        <h3>Bau lange Folgen</h3>
        <p>
          Lange Folgen abwechselnd in Rot und Schwarz lassen sich später zusammen bewegen, und sie halten die Karten für
          die Zielstapel in Ordnung.
        </p>
        <h3>Bring die niedrigen Karten nach Hause</h3>
        <p>
          Niedrige Karten, die oben in einer Spalte vergraben sind, blockieren alles. Zolitaire legt Karten automatisch
          auf die Zielstapel, sobald keine andere Karte sie mehr brauchen kann, du kannst dich also auf den schwierigen
          Teil konzentrieren.
        </p>

        <h2>Eine kurze Geschichte</h2>
        <p>
          FreeCell wurde von Paul Alfille bekannt gemacht, der es 1978 programmierte, und berühmt, als Microsoft es mit
          Windows 95 auslieferte. Seine 32.000 nummerierten Spiele wurden zu einer Herausforderung für die Community, und
          Spieler bewiesen, dass sich alle bis auf eines gewinnen lassen.
        </p>

        <h2>Weitere Patiencen</h2>
        <p>
          Du magst Spiele, bei denen du jede Karte siehst? Probier{" "}
          <Link href={p("/pyramid-solitaire")}>Pyramide Solitär</Link>. Für eine längere Herausforderung spiel{" "}
          <Link href={p("/spider-solitaire-2-suits")}>Spider Solitär mit 2 Farben</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-pyramid-solitaire": {
    title: "Pyramide Solitär Regeln (Pyramid Solitaire)",
    description:
      "Pyramide Solitär lernen: die Pyramide aus 28 Karten, welche Paare 13 ergeben, Talon und Ablage und Strategien, um die Pyramide ganz abzuräumen.",
    h1: "Pyramide Solitär spielen: Regeln und Strategie",
    faq: [
      {
        q: "Wie viel zählen die Bildkarten bei Pyramide Solitär?",
        a: "Der Bube zählt 11, die Dame 12 und der König 13. Das Ass zählt 1. Ein König ergibt allein schon 13 und wird deshalb ohne Partner entfernt.",
      },
      {
        q: "Welche Paare ergeben zusammen 13?",
        a: "Ass und Dame, 2 und Bube, 3 und 10, 4 und 9, 5 und 8, 6 und 7. Könige gehen allein.",
      },
      {
        q: "Wann ist eine Karte der Pyramide frei?",
        a: "Wenn keine der beiden Karten mehr da ist, die auf ihr liegen (die Karten aus der Reihe darunter, die sie überlappen). Die unterste Reihe ist von Anfang an frei.",
      },
      {
        q: "Wie oft darf ich durch den Talon gehen?",
        a: "Das hängt von den Regeln ab, die du wählst. Zolitaire bietet 1 Durchgang, 3 Durchgänge (die übliche Regel) und unbegrenzt viele Durchgänge.",
      },
      {
        q: "Ist Pyramide Solitär schwer zu gewinnen?",
        a: "Ja, es gehört zu den schwereren Patiencen. Mit einem Durchgang lässt sich nur ein kleiner Teil der Spiele abräumen. Drei oder unbegrenzt viele Durchgänge machen es deutlich freundlicher.",
      },
      {
        q: "Muss ich den Talon leeren, um zu gewinnen?",
        a: "Nein. Du gewinnst, wenn du die 28 Karten der Pyramide abgeräumt hast. Karten, die im Talon oder auf der Ablage übrig sind, spielen keine Rolle.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Pyramide Solitär (Pyramid Solitaire) ist ein schnelles Spiel mit einfachem Rechnen: Entferne Kartenpaare, die
          zusammen 13 ergeben, bis die Pyramide verschwunden ist. Die Regeln lernst du in einer Minute, aber zum Gewinnen
          brauchst du echte Planung.
        </p>

        <h2>Das Ziel</h2>
        <p>
          Räum alle 28 Karten der Pyramide ab, indem du Paare entfernst, die zusammen 13 ergeben, und Könige allein.
        </p>

        <h2>Kartenwerte</h2>
        <table className="compare">
          <thead>
            <tr><th>Karte</th><th>Wert</th><th>Passt zu</th></tr>
          </thead>
          <tbody>
            <tr><td>Ass</td><td>1</td><td>Dame</td></tr>
            <tr><td>2</td><td>2</td><td>Bube</td></tr>
            <tr><td>3</td><td>3</td><td>10</td></tr>
            <tr><td>4</td><td>4</td><td>9</td></tr>
            <tr><td>5</td><td>5</td><td>8</td></tr>
            <tr><td>6</td><td>6</td><td>7</td></tr>
            <tr><td>König</td><td>13</td><td>Wird allein entfernt</td></tr>
          </tbody>
        </table>

        <h2>So legst du Pyramide Solitär aus</h2>
        <ol>
          <li>Misch ein Kartenspiel mit 52 Karten.</li>
          <li>Leg eine Pyramide aus sieben Reihen offen aus: eine Karte ganz oben, dann zwei und so weiter bis sieben in der untersten Reihe. Jede Karte überlappt die beiden Karten darüber. Das sind 28 Karten.</li>
          <li>Leg die übrigen 24 Karten verdeckt als <strong>Talon</strong> hin, mit Platz für eine <strong>Ablage</strong> daneben.</li>
        </ol>
        <GuideFigure name="pyramid-layout" locale="de" />

        <h2>Die Regeln</h2>
        <h3>Freie Karten</h3>
        <p>
          Eine Karte der Pyramide ist spielbar, sobald beide Karten, die sie verdecken, weg sind. Zu Beginn sind nur die
          sieben Karten der untersten Reihe frei.
        </p>
        <h3>Paare entfernen</h3>
        <p>
          Wähl zwei freie Karten, die zusammen 13 ergeben, und sie werden entfernt. Ein Paar können zwei Karten der
          Pyramide sein oder eine Karte der Pyramide und die oberste Karte der Ablage. Könige werden allein entfernt.
        </p>
        <h3>Talon und Ablage</h3>
        <p>
          Klick auf den Talon, um eine Karte auf die Ablage zu drehen. Die oberste Karte der Ablage kann mit jeder freien
          Karte der Pyramide ein Paar bilden. Ist der Talon leer, kannst du die Ablage umdrehen und noch einmal
          durchgehen, so oft deine Durchgänge es erlauben: 1, 3 oder unbegrenzt.
        </p>
        <h3>Gewinnen und verlieren</h3>
        <p>
          Du gewinnst, wenn die Pyramide abgeräumt ist. Du verlierst, wenn sich keine Paare mehr bilden lassen und du
          keine Durchgänge durch den Talon mehr hast.
        </p>

        <h2>Strategien für Pyramide Solitär</h2>
        <h3>Schau, bevor du ein Paar bildest</h3>
        <p>
          Oft passt eine Karte zu mehr als einem Partner. Wähl das Paar, das eine neue Karte in der Pyramide freilegt,
          statt eines, das nur die Ablage aufbraucht.
        </p>
        <h3>Denk von oben nach unten</h3>
        <p>
          Die Spitze der Pyramide ist am schwersten zu erreichen. Prüf, welche Karten du brauchst, um die oberen Reihen
          freizulegen, und heb ihre Partner für sie auf.
        </p>
        <h3>Räum beide Seiten gleichmäßig ab</h3>
        <p>
          Jede Karte wird von zwei Karten darunter festgehalten. Arbeitest du nur an einer Seite, bleiben die Karten in
          der Mitte blockiert. Verteil deine Paare über die ganze Pyramide.
        </p>
        <h3>Behalte den Talon im Blick</h3>
        <p>
          Der Talon kommt in jedem Durchgang in derselben Reihenfolge. Merk dir im ersten Durchgang, wo die nützlichen
          Karten liegen, damit du im nächsten die richtigen Karten der Pyramide für sie zurückhalten kannst.
        </p>
        <h3>Paare aus der Pyramide vor Paaren mit der Ablage</h3>
        <p>
          Ein Paar aus zwei Karten der Pyramide räumt doppelt so viel von der Pyramide ab. Hast du die Wahl, nimm es und
          heb dir die Karte der Ablage für später auf.
        </p>

        <h2>Weitere Spiele zum Ausprobieren</h2>
        <p>
          Wenn du gern rechnest, gefällt dir wahrscheinlich auch <Link href={p("/mahjong")}>Mahjong Solitär</Link>, ein
          weiteres Spiel, bei dem du Paare bildest. Für einen Klassiker probier <Link href={p("/")}>Solitär</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-spades": {
    title: "Spades (Pik) Regeln: Ansagen & Wertung",
    description:
      "Spades (Pik) lernen: Geben, Ansagen mit dem Partner, die Ansage 0 (Nil), Stiche, Wertung und Überstiche, dazu Strategien für mehr gewonnene Runden.",
    h1: "Spades spielen: Regeln, Ansagen, Wertung und Strategie",
    faq: [
      {
        q: "Was bedeutet die Ansage 0 (Nil) bei Spades?",
        a: "Eine Ansage von 0, Nil genannt, ist die Wette, in der Runde gar keinen Stich zu machen. Machst du keinen, bekommt dein Team +100; machst du auch nur einen, verliert dein Team 100. Die Ansage deines Partners wird getrennt gewertet.",
      },
      {
        q: "Was sind Überstiche bei Spades?",
        a: "Überstiche (englisch Bags, Overtricks oder Sandbags) sind Stiche, die dein Team über seine Ansage hinaus macht. Jeder ist 1 Punkt wert, aber jedes Mal, wenn dein Team 10 Überstiche gesammelt hat, verliert es 100 Punkte.",
      },
      {
        q: "Darf man jederzeit Pik ausspielen?",
        a: "Nein. Pik darfst du erst ausspielen, wenn Pik gebrochen ist, das heißt, wenn jemand Pik auf eine andere Farbe gespielt hat, weil er sie nicht bedienen konnte. Die Ausnahme: Du hast nur noch Pik auf der Hand.",
      },
      {
        q: "Was passiert, wenn dein Team seine Ansage nicht erfüllt?",
        a: "Dein Team ist gescheitert: Ihr verliert 10 Punkte für jeden angesagten Stich, und die Stiche, die ihr gemacht habt, zählen nichts.",
      },
      {
        q: "Bis zu wie vielen Punkten spielt man Spades?",
        a: "500 ist das üblichste Ziel, 250 ergibt ein kürzeres Spiel. Bei Zolitaire kannst du beides wählen.",
      },
      {
        q: "Wer ist mein Partner bei Spades?",
        a: "Der Spieler, der dir gegenübersitzt. Bei Zolitaire spielst du mit einem Computer-Partner gegen zwei Computer-Gegner, und mit der Taste Mitspieler kannst du wählen, wer wo sitzt.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Spades (Pik) ist ein Stichspiel für vier Spieler in zwei Teams. Vor jeder Runde sagen du und dein Partner an,
          wie viele Stiche ihr machen werdet, und dann versucht ihr, genau so viele zu machen. Pik ist immer Trumpf, und
          daher hat das Spiel seinen Namen.
        </p>

        <h2>Das Ziel</h2>
        <p>
          Erreiche mit deinem Team als Erstes die Zielpunktzahl (500 oder 250 Punkte). Punkte bekommt ihr, wenn ihr die
          Ansage eures Teams erfüllt, und ihr verliert Punkte, wenn ihr sie verfehlt oder zu viele zusätzliche Stiche
          macht.
        </p>

        <h2>Spieler und Aufbau</h2>
        <ul>
          <li>Vier Spieler: Du und der Spieler dir gegenüber seid ein Team gegen die anderen beiden.</li>
          <li>Ein normales Kartenspiel mit 52 Karten. Das Ass ist die höchste Karte: A, K, D, B, 10 bis hinunter zur 2.</li>
          <li>Der Geber teilt alle Karten einzeln nach links aus, sodass jeder 13 hat. Mit jeder Runde wandert das Geben einen Platz nach links.</li>
        </ul>

        <h2>Die Ansage</h2>
        <p>
          Nachdem alle ihre Karten angeschaut haben, sagt jeder Spieler der Reihe nach an, wie viele Stiche er zu machen
          erwartet, von 0 bis 13, angefangen beim Spieler links vom Geber. Deine Ansage und die deines Partners werden
          zum Kontrakt eures Teams zusammengezählt.
        </p>
        <h3>Die Ansage 0 (Nil)</h3>
        <p>
          Eine Ansage von 0, genannt <strong>Nil</strong> (oder Null), ist etwas Besonderes: Es ist die Wette, gar keinen
          Stich zu machen. Klappt es, ist sie 100 Punkte wert, scheitert sie, kostet sie 100. Die Ansage deines Partners
          wird für sich gewertet, und Stiche, die du machst, zählen nicht dazu.
        </p>
        <h3>So zählst du deine Stiche</h3>
        <p>
          Zähl Asse und Könige in den Nebenfarben als wahrscheinliche Stiche, hohe Pik als Stiche und jedes weitere Pik
          einer langen Pik-Farbe als möglichen Extrastich. Eine kurze Nebenfarbe (zwei Karten oder keine) kann Stiche
          bringen, indem du mit Pik stichst, sobald du sie nicht mehr hast.
        </p>

        <h2>Die Stiche spielen</h2>
        <ol>
          <li>Der Spieler links vom Geber spielt zum ersten Stich eine beliebige Karte aus, nur kein Pik.</li>
          <li>Jeder muss die Farbe bedienen, wenn er kann. Kannst du nicht, darfst du jede Karte spielen, auch Pik.</li>
          <li>Den Stich gewinnt das höchste Pik darin oder, wenn kein Pik dabei ist, die höchste Karte der ausgespielten Farbe.</li>
          <li>Wer einen Stich gewinnt, spielt zum nächsten aus.</li>
          <li>Pik darf erst ausgespielt werden, wenn es <strong>gebrochen</strong> ist (auf eine andere Farbe gespielt wurde), außer du hast nur noch Pik.</li>
        </ol>

        <h2>Wertung</h2>
        <table className="compare">
          <thead>
            <tr><th>Ergebnis</th><th>Punkte</th></tr>
          </thead>
          <tbody>
            <tr><td>Team erfüllt seine Ansage</td><td>+10 pro angesagtem Stich</td></tr>
            <tr><td>Jeder zusätzliche Stich (Überstich)</td><td>+1</td></tr>
            <tr><td>Team verfehlt seine Ansage</td><td>−10 pro angesagtem Stich</td></tr>
            <tr><td>Ansage 0 (Nil) erfüllt</td><td>+100</td></tr>
            <tr><td>Ansage 0 (Nil) gescheitert</td><td>−100</td></tr>
            <tr><td>Je 10 gesammelte Überstiche</td><td>−100</td></tr>
          </tbody>
        </table>
        <p>
          Ein Beispiel: Sagt dein Team 5 an und macht 7 Stiche, bekommt ihr 50 + 2 = 52 Punkte und sammelt 2
          Überstiche. Macht ihr nur 4, verliert ihr 50.
        </p>

        <h2>Strategie für Spades</h2>
        <h3>Sag ehrlich an und erfüll die Ansage</h3>
        <p>
          Eine verfehlte Ansage kostet viel mehr als ein Überstich. Sag im Zweifel etwas zu wenig an, aber nicht so wenig,
          dass sich die Überstiche häufen.
        </p>
        <h3>Achte auf die Ansage deines Partners</h3>
        <p>
          Hat dein Partner hoch angesagt, hilf ihm, indem du ihm keine Stiche wegnimmst, die er gewinnen kann. Hat er Nil
          angesagt, schütz ihn: Spiel hohe Karten, um die Stiche zu gewinnen, die er sonst nehmen müsste.
        </p>
        <h3>Zähl die Pik</h3>
        <p>
          Es gibt 13 Pik. Merk dir, wie viele schon gespielt wurden, damit du weißt, wann dein niedriges Pik zum
          Gewinner geworden ist.
        </p>
        <h3>Spiel kurze Farben aus, um später zu stechen</h3>
        <p>
          Wirst du eine kurze Nebenfarbe früh los, kannst du diese Farbe mit Pik stechen, wenn sie wieder ausgespielt
          wird.
        </p>
        <h3>Duck dich, sobald die Ansage erfüllt ist</h3>
        <p>
          Hat dein Team seine Ansage erfüllt, spiel niedrig und gewinn nicht mehr Stiche als nötig, vor allem kurz vor 10
          Überstichen.
        </p>
        <h3>Bring die Gegner zu Fall</h3>
        <p>
          Hat das andere Team hoch angesagt, kann jeder Stich, den du ihnen abnimmst, ihre Ansage zum Scheitern bringen.
          Das ist manchmal mehr wert, als einen Überstich zu vermeiden.
        </p>

        <h2>Weitere Kartenspiele</h2>
        <p>
          Lieber jeder für sich? Probier <Link href={p("/hearts")}>Hearts</Link>, ein weiteres Stichspiel für vier
          Spieler, bei dem jeder auf eigene Rechnung spielt, oder klassisches <Link href={p("/")}>Solitär</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-hearts": {
    title: "Hearts (Schwarze Lady): Regeln & Anleitung",
    description:
      "Hearts (Schwarze Lady) lernen: Karten weitergeben, Herz brechen, die Pik-Dame, alle Punkte holen und Strategien, mit denen du deine Punktzahl niedrig hältst.",
    h1: "Hearts spielen: Regeln, Weitergeben, Wertung und Strategie",
    faq: [
      {
        q: "Was heißt „alle Punkte holen“ bei Hearts?",
        a: "Alle Herzkarten und die Pik-Dame in einer einzigen Runde zu bekommen (englisch Shooting the Moon). Statt selbst 26 Punkte zu bekommen, bekommen alle anderen Spieler 26 und du 0.",
      },
      {
        q: "Wie viel ist die Pik-Dame bei Hearts wert?",
        a: "13 Punkte, so viel wie alle Herzkarten zusammen. Jede Herzkarte ist 1 Punkt wert.",
      },
      {
        q: "Wer spielt bei Hearts zuerst aus?",
        a: "Wer nach dem Weitergeben die Kreuz-2 hat. Er muss sie ausspielen.",
      },
      {
        q: "Wann darf man Herz ausspielen?",
        a: "Erst wenn Herz gebrochen ist, das heißt, wenn jemand eine Herzkarte in einen Stich einer anderen Farbe gespielt hat, weil er nicht bedienen konnte. Hast du nur noch Herz, darfst du trotzdem eine ausspielen.",
      },
      {
        q: "In welche Richtung gibt man bei Hearts Karten weiter?",
        a: "Die Richtung wechselt: in der ersten Runde nach links, in der zweiten nach rechts, in der dritten nach gegenüber, und in der vierten wird nicht weitergegeben. Dann geht es von vorn los.",
      },
      {
        q: "Wie endet eine Partie Hearts?",
        a: "Wenn jemand die Zielpunktzahl erreicht (100 Punkte, oder 50 bei einem kurzen Spiel). Der Spieler mit den wenigsten Punkten gewinnt.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Hearts (auf Deutsch auch Schwarze Lady) ist ein Stichspiel, bei dem du so wenig wie möglich gewinnen willst. Jede
          Herzkarte, die du bekommst, kostet einen Punkt und die Pik-Dame 13, das Ziel ist also, ihnen auszuweichen,
          oder, wenn du mutig bist, alle zu holen und so alle Punkte abzuräumen.
        </p>

        <h2>Das Ziel</h2>
        <p>
          Hab die wenigsten Punkte, wenn jemand die Zielpunktzahl erreicht (100 Punkte, oder 50 bei einem kurzen Spiel).
          Punkte sind bei Hearts schlecht.
        </p>

        <h2>Spieler und Aufbau</h2>
        <ul>
          <li>Vier Spieler, jeder spielt für sich.</li>
          <li>Ein normales Kartenspiel mit 52 Karten. Das Ass ist die höchste Karte. Es gibt keinen Trumpf.</li>
          <li>Alle Karten werden ausgeteilt, sodass jeder 13 hat.</li>
        </ul>

        <h2>Karten weitergeben</h2>
        <p>
          Vor jeder Runde wählt jeder drei Karten, die er an einen anderen Spieler weitergibt. Die Richtung wechselt mit
          jeder Runde:
        </p>
        <ol>
          <li>Nach links weitergeben.</li>
          <li>Nach rechts weitergeben.</li>
          <li>Nach gegenüber weitergeben.</li>
          <li>Nicht weitergeben: Du behältst deine Karten.</li>
        </ol>
        <p>Dann beginnt der Kreislauf von vorn. Gib Karten weiter, die dir schaden würden, etwa hohe Pik oder hohe Herzkarten.</p>

        <h2>Die Stiche spielen</h2>
        <ol>
          <li>Wer die <strong>Kreuz-2</strong> hat, spielt sie zum ersten Stich aus.</li>
          <li>Jeder muss die Farbe bedienen, wenn er kann. Kannst du nicht, spiel eine beliebige Karte.</li>
          <li>Die höchste Karte der ausgespielten Farbe gewinnt den Stich. Wer gewinnt, spielt zum nächsten aus.</li>
          <li>Im ersten Stich dürfen keine Punkte gespielt werden (keine Herzkarte und nicht die Pik-Dame), außer du hast nichts anderes.</li>
          <li>Herz darf erst ausgespielt werden, wenn es <strong>gebrochen</strong> ist: wenn jemand eine Herzkarte auf eine andere Farbe gespielt hat. Hast du nur noch Herz, darfst du eine ausspielen.</li>
        </ol>

        <h2>Wertung</h2>
        <table className="compare">
          <thead>
            <tr><th>Karte</th><th>Punkte</th></tr>
          </thead>
          <tbody>
            <tr><td>Jede Herzkarte</td><td>1</td></tr>
            <tr><td>Pik-Dame</td><td>13</td></tr>
            <tr><td>Jede andere Karte</td><td>0</td></tr>
          </tbody>
        </table>
        <p>
          In jeder Runde gibt es 26 Punkte. Am Ende der Runde zählt jeder Spieler die Punkte in den Stichen zusammen, die
          er gewonnen hat.
        </p>
        <h3>Alle Punkte holen</h3>
        <p>
          Holt sich ein Spieler <strong>alle 13 Herzkarten und die Pik-Dame</strong> (englisch Shooting the Moon),
          bekommt er 0 Punkte und jeder andere Spieler 26. Das ist riskant: Fehlt dir eine einzige Herzkarte, hast du
          selbst 25 Punkte kassiert.
        </p>

        <h2>Strategie für Hearts</h2>
        <h3>Gib die gefährlichen Karten weiter</h3>
        <p>
          Pik-Ass und Pik-König sind gefährlich: Sie können gezwungen werden, die Dame einzufangen. Gib sie weiter, außer
          du hast genug niedrige Pik, um sie zu schützen. Hohe Herzkarten weiterzugeben ist ebenfalls gut.
        </p>
        <h3>Spiel eine Farbe blank</h3>
        <p>
          Gibst du alle Karten einer kurzen Farbe weiter, kannst du Punkte in die Stiche anderer Spieler abwerfen, wenn
          diese Farbe ausgespielt wird.
        </p>
        <h3>Heb niedrige Karten für später auf</h3>
        <p>
          Mit niedrigen Karten kannst du dich unter einer stechenden Karte wegducken. Behalte in jeder Farbe ein paar,
          damit du spät in der Runde nicht gezwungen bist, einen Stich voller Herzkarten zu gewinnen.
        </p>
        <h3>Treib die Dame heraus</h3>
        <p>
          Hast du weder die Pik-Dame noch die Karten darüber, spiel niedrige Pik aus. Wer die Dame hält, muss sie
          vielleicht in den Stich eines anderen spielen, oder in deinen, wenn du nicht aufpasst.
        </p>
        <h3>Achte auf jemanden, der alle Punkte holen will</h3>
        <p>
          Gewinnt ein Spieler jede Herzkarte, nimm selbst eine Herzkarte, um ihn zu stoppen. Ein einzelner Punkt ist viel
          besser als 26.
        </p>

        <h2>Weitere Kartenspiele</h2>
        <p>
          Du willst einen Partner? Probier <Link href={p("/spades")}>Spades</Link>, bei dem ihr als Team eure Stiche
          ansagt. Für ein ruhiges Spiel allein spiel <Link href={p("/freecell")}>FreeCell</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-mahjong": {
    title: "Mahjong Solitär Regeln, Steine & Anleitung",
    description:
      "Mahjong Solitär lernen: welche Steine frei sind, wie du Paare bildest, die Farben, Winde und Drachen und Strategien, um das Brett abzuräumen.",
    h1: "Mahjong Solitär spielen: Regeln, Steine und Strategie",
    faq: [
      {
        q: "Ist Mahjong Solitär dasselbe wie Mahjong?",
        a: "Nein. Traditionelles Mahjong ist ein Spiel für vier Personen, ein bisschen wie Rommé. Mahjong Solitär nutzt dieselben Steine für ein Paar-Rätsel für eine Person. Online ist mit „Mahjong“ meist die Solitär-Version gemeint.",
      },
      {
        q: "Wann ist ein Mahjong-Stein frei?",
        a: "Wenn kein Stein auf ihm liegt und seine linke oder seine rechte Seite (oder beide) frei ist. Ein Stein mit Nachbarn auf beiden Seiten ist blockiert.",
      },
      {
        q: "Wie viele Steine hat Mahjong Solitär?",
        a: "144 in Sätzen mit Blumen und Jahreszeiten; hier sind es 136, mit den 34 üblichen Sorten je viermal: drei Farben von 1 bis 9, vier Winde und drei Drachen.",
      },
      {
        q: "Kann man jedes Mahjong-Solitär-Spiel gewinnen?",
        a: "Jedes Spiel bei Zolitaire lässt sich gewinnen: Die Steine werden gelegt, indem ein gewonnenes Spiel rückwärts gespielt wird. Wenn du Paare in der falschen Reihenfolge nimmst, kannst du trotzdem feststecken, und dann kannst du etwas rückgängig machen oder mischen.",
      },
      {
        q: "Was passiert, wenn keine Paare mehr übrig sind?",
        a: "Du kannst Züge rückgängig machen, um eine andere Reihenfolge zu probieren, oder die übrigen Steine zu einer neuen Anordnung mischen, die sich noch abräumen lässt.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Mahjong Solitär (Mahjong Solitaire, auch Mahjong Connect, Shanghai oder einfach Mahjong genannt) ist ein
          Rätsel für eine Person mit traditionellen chinesischen Mahjong-Steinen. Die Steine sind in mehreren Schichten
          aufgestapelt, und du räumst das Brett ab, indem du Paare freier Steine findest.
        </p>

        <h2>Das Ziel</h2>
        <p>Räum alle Steine vom Brett, indem du gleiche Paare bildest.</p>

        <h2>Die Steine</h2>
        <p>Das Spiel hat 136 Steine: 34 verschiedene Sorten, von jeder vier Stück.</p>
        <ul>
          <li><strong>Kreise</strong> (Punkte), von 1 bis 9.</li>
          <li><strong>Bambus</strong> (Stäbe), von 1 bis 9.</li>
          <li><strong>Zeichen</strong> (chinesische Zahlzeichen), von 1 bis 9.</li>
          <li><strong>Winde</strong>: Ost, Süd, West und Nord.</li>
          <li><strong>Drachen</strong>: rot, grün und weiß.</li>
        </ul>
        <p>
          Zwei Steine passen zusammen, wenn sie genau dieselbe Sorte sind: eine Kreise 5 mit einer Kreise 5, der Ostwind
          mit dem Ostwind.
        </p>

        <h2>Die Anordnung</h2>
        <p>
          Zolitaire nutzt eine Anordnung, die wir Laterne nennen: vier Schichten Steine, unten breit und in der Mitte zu
          einem kleinen Stapel ansteigend. Höhere Steine verdecken Teile der Steine darunter, du musst dich also von oben
          und von den Rändern nach innen vorarbeiten.
        </p>

        <h2>Die Regeln</h2>
        <h3>Freie Steine</h3>
        <p>Ein Stein ist frei und kann genommen werden, wenn:</p>
        <ul>
          <li>kein Stein auf ihm liegt, auch nicht teilweise, und</li>
          <li>seine linke oder seine rechte Seite frei ist (kein Stein direkt daneben auf dieser Seite, in derselben Schicht).</li>
        </ul>
        <h3>Paare bilden</h3>
        <p>Klick zwei freie Steine derselben Sorte an, und beide werden entfernt.</p>
        <h3>Wenn du feststeckst</h3>
        <p>
          Gibt es keine freien Paare mehr, kannst du etwas rückgängig machen und eine andere Reihenfolge probieren, oder
          die übrigen Steine zu einer neuen Anordnung mischen, die sich noch abräumen lässt.
        </p>

        <h2>Strategien für Mahjong Solitär</h2>
        <h3>Nimm die Steine, die am meisten freilegen</h3>
        <p>
          Hast du die Wahl, entferne Steine, die andere blockieren: Steine oben auf einem Stapel und Steine am Ende langer
          Reihen.
        </p>
        <h3>Öffne die langen Reihen</h3>
        <p>Die längsten Reihen haben die meisten blockierten Steine. Arbeite sie von beiden Enden ab.</p>
        <h3>Zähl die Vierer</h3>
        <p>
          Von jeder Sorte gibt es genau vier Steine. Sind drei frei, überleg dir genau, welche zwei du nimmst: Den dritten
          brauchst du vielleicht für den letzten, der irgendwo anders vergraben ist.
        </p>
        <h3>Begrab kein Paar</h3>
        <p>
          Liegen zwei gleiche Steine übereinander, lässt sich der untere erst freilegen, wenn ein anderer seiner Sorte
          genommen wurde. Nimm den oberen zuerst mit einem anderen Partner.
        </p>
        <h3>Nutz den Tipp, wenn du feststeckst</h3>
        <p>Der Tipp schlägt ein Paar vor, nach dem die meisten Paare offen bleiben.</p>

        <h2>Weitere Spiele zum Ausprobieren</h2>
        <p>
          Du bildest gern Paare? Probier <Link href={p("/pyramid-solitaire")}>Pyramide Solitär</Link>, bei dem Karten
          paarweise 13 ergeben. Oder entspann dich mit <Link href={p("/")}>klassischem Solitär</Link>.
        </p>
      </>
    ),
  },
};
