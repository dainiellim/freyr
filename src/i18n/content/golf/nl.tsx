import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * Dutch Golf: the classic game page, the Putt Putt page and the guide. Dutch players search the
 * English "Golf Solitaire"; the site calls its games Patience (Piramide Patience, TriPeaks Patience),
 * so "Golf Patience" leads with Golf Solitaire beside it. Putt Putt keeps its name, with
 * "makkelijke Golf". Same je and card terms as nl.tsx: stapel, aflegstapel, aas, boer, vrouw, heer.
 */
const p = (path: string) => localePath("nl", path);

export const nlGolf: Content = {
  "/golf-solitaire": {
    title: "Golf Patience (Golf Solitaire) – gratis spelen",
    description:
      "Speel gratis Golf Patience: ruim zeven kolommen op met kaarten die één hoger of lager zijn dan de aflegstapel. Klassieke regels, terug en hints, zonder account.",
    name: "Golf Patience",
    faq: [
      {
        q: "Hoe speel je Golf Patience?",
        a: "Je legt de onderste kaart van een kolom op de aflegstapel als hij één hoger of lager is dan de bovenste kaart, ongeacht kleur. Past er niets, dan draai je een kaart van de stapel om. Je wint als alle 35 kaarten van de zeven kolommen weg zijn.",
      },
      {
        q: "Mag je bij Golf Patience een heer op een aas leggen?",
        a: "Bij de klassieke Golf niet: de reeks stopt bij heer en aas. Op een heer mag wel een vrouw en op een aas een 2. Wil je dat heer en aas aansluiten, speel dan Putt Putt Patience, de makkelijkere versie.",
      },
      {
        q: "Waarom heet het Golf?",
        a: "Net als bij golf wint de laagste score. Elke kaart die op tafel blijft als je geen zetten meer hebt, telt als één slag. Traditioneel speel je negen spellen als negen holes en tel je de slagen op.",
      },
      {
        q: "Is Golf Patience moeilijk?",
        a: "Klassieke Golf is een van de moeilijkere eenvoudige patiences: je gaat maar één keer door de stapel en heer en aas breken reeksen af, dus veel spellen krijg je niet helemaal leeg. Eindigen met een paar kaarten is al een goed potje.",
      },
      {
        q: "Is dit hetzelfde als het kaartspel Golf met vrienden?",
        a: "Nee. Dat is een ander spel voor twee of meer spelers, waarbij iedereen vier of zes kaarten voor zich heeft en die probeert te ruilen voor lage kaarten. Golf Patience speel je alleen, met zeven kolommen.",
      },
      {
        q: "Is Golf Patience gratis?",
        a: "Ja. Speel zoveel potjes als je wilt in je browser op telefoon, tablet of computer, zonder download en zonder account.",
      },
    ],
    body: (
      <>
        <h1>Golf Patience gratis online spelen</h1>
        <p className="lead">
          Golf Patience is een snelle patience waarin vooruitdenken alles is: alle kaarten liggen vanaf het begin open. Speel
          kaarten die één hoger of lager zijn, ruim zeven kolommen op en houd je score laag, net als op een golfbaan.
        </p>

        <h2>Zo speel je Golf Patience</h2>
        <h3>Doel</h3>
        <p>Alle 35 kaarten uit de zeven kolommen wegspelen, of er zo weinig mogelijk overhouden.</p>
        <h3>Opstelling</h3>
        <p>
          35 kaarten liggen open in zeven kolommen van vijf. De volgende kaart wordt omgedraaid als eerste kaart van de
          aflegstapel, en de overige 16 vormen de dichte stapel.
        </p>
        <GuideFigure name="golf-layout" locale="nl" />
        <h3>Regels</h3>
        <ul>
          <li>Je kunt alleen de onderste kaart van elke kolom spelen, de kaart waar niets op ligt.</li>
          <li>Hij mag op de aflegstapel als hij één hoger of lager is dan de bovenste kaart: een 9 past op elke 8 en elke 10.</li>
          <li>Kleur telt niet, en in één reeks mag je op en neer: 4, 5, 6, 5, 4.</li>
          <li>Heer en aas sluiten niet aan: op een heer past alleen een vrouw, op een aas alleen een 2.</li>
          <li>Geen zet? Draai de bovenste kaart van de stapel op de aflegstapel en speel vanaf daar. Een tweede ronde door de stapel is er niet.</li>
        </ul>
        <h3>Bediening</h3>
        <ul>
          <li>Tik of klik op de onderste kaart van een kolom om hem af te leggen, of sleep hem. Tik op de stapel voor een nieuwe kaart.</li>
          <li><strong>Terug</strong> is onbeperkt en <strong>Hint</strong> wijst een speelbare kaart aan, of de stapel als er niets past.</li>
          <li>De teller <strong>Kaarten over</strong> toont de kaarten die nog op tafel liggen: dat is je score, hoe lager hoe beter.</li>
        </ul>

        <h2>Snelle tips</h2>
        <ol>
          <li>
            <strong>Bekijk eerst de hele tafel.</strong> Alle kaarten zijn zichtbaar, dus je kunt een reeks plannen voor je
            één kaart verplaatst. Golf beloont vooruitdenken meer dan elke andere eenvoudige patience.
          </li>
          <li>
            <strong>Zoek de langste reeks.</strong> Ligt er een 7 op de aflegstapel en zie je 8, 9 en 10 onder in drie
            kolommen, ga dan omhoog. Hoe langer de reeks, hoe minder kaarten je van de stapel nodig hebt.
          </li>
          <li>
            <strong>Graaf naar de kaarten die je nodig hebt.</strong> Passen er twee, kies dan de kaart uit de kolom die de
            kaarten bedekt die je zoekt. De bovenste kaart van een kolom komt pas vrij als de vier eronder weg zijn.
          </li>
          <li>
            <strong>Speel heren en azen vroeg weg.</strong> Bij klassieke Golf zijn het doodlopende wegen: na een heer alleen
            een vrouw, na een aas alleen een 2. Speel ze terwijl de buurkaarten nog op tafel liggen.
          </li>
          <li>
            <strong>Verspil de stapel niet.</strong> 16 kaarten en één ronde: draai pas als er op tafel echt niets past.
          </li>
        </ol>

        <h2>Klassieke Golf of Putt Putt?</h2>
        <p>
          Met de tabbladen boven de tafel wissel je van regels. Op deze pagina speel je klassieke, strenge Golf. Bij{" "}
          <Link href={p("/putt-putt-solitaire")}>Putt Putt Patience</Link> sluiten heer en aas aan, dus een reeks kan gaan
          vrouw, heer, aas, 2, en win je veel meer spellen. Sommige sites noemen ze moeilijke en makkelijke Golf.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Klassieke Golf</th><th>Putt Putt</th></tr>
          </thead>
          <tbody>
            <tr><td>Op een heer</td><td>Alleen een vrouw</td><td>Vrouw of aas</td></tr>
            <tr><td>Op een aas</td><td>Alleen een 2</td><td>2 of heer</td></tr>
            <tr><td>Moeilijkheid</td><td>Moeilijker, de klassieke regel</td><td>Makkelijker</td></tr>
          </tbody>
        </table>
        <p>
          Er is ook een nog strengere versie, Dead King Golf („dode heer”), waarin op een heer helemaal niets mag, zelfs geen
          vrouw. Hier mag een vrouw altijd op een heer.
        </p>

        <h2>Scoren zoals bij golf</h2>
        <p>
          Golf Patience dankt zijn naam aan de score. Is de stapel op en zit je vast, dan telt elke kaart die nog in de
          kolommen ligt als een slag tegen je. Maak je de tafel leeg, dan kom je onder par: volgens de traditionele regels
          haalt elke kaart die nog in de stapel zit een slag af. Veel spelers spelen negen potjes als negen holes en tellen
          alles op, zodat één slecht spel de ronde niet verpest. In onze{" "}
          <Link href={p("/guides/how-to-play-golf-solitaire")}>uitleg van Golf Patience</Link> zie je de score met
          voorbeelden.
        </p>

        <h2>Golf en zijn familie</h2>
        <p>
          Golf Patience, in het Engels Golf Solitaire, is een traditionele patience die al lang voor de computer met echte
          kaarten werd gespeeld. Andere spellen gebruiken dezelfde regel van één hoger of lager:{" "}
          <Link href={p("/tripeaks-solitaire")}>TriPeaks Patience</Link> past hem toe op drie pieken met vooral dichte
          kaarten, en Black Hole („zwart gat”) verzamelt alle kaarten op één stapel in het midden. Hou je van een open tafel
          en plannen, probeer dan ook <Link href={p("/pyramid-solitaire")}>Piramide Patience</Link> of{" "}
          <Link href={p("/freecell")}>FreeCell</Link>, waar je ook alle kaarten vanaf het begin ziet.
        </p>
      </>
    ),
  },

  "/putt-putt-solitaire": {
    title: "Putt Putt Patience – makkelijke Golf gratis",
    description:
      "Speel gratis Putt Putt Patience: Golf Patience waarin heer en aas aansluiten, zodat reeksen rondgaan. De makkelijke Golf, zonder download en zonder account.",
    name: "Putt Putt Patience",
    faq: [
      {
        q: "Wat is Putt Putt Patience?",
        a: "Het is Golf Patience met één andere regel: heer en aas tellen als opeenvolgend. Je mag een heer op een aas leggen en een aas op een heer, dus een reeks stopt nooit aan de uiteinden. In het Engels heet het Putt Putt Solitaire.",
      },
      {
        q: "Is Putt Putt makkelijker dan Golf Patience?",
        a: "Ja. Bij klassieke Golf zijn heren en azen doodlopende wegen die reeksen afbreken. Bij Putt Putt zijn het gewone kaarten, dus maak je langere reeksen, gebruik je minder van de stapel en krijg je de tafel veel vaker leeg.",
      },
      {
        q: "Is Putt Putt hetzelfde als makkelijke Golf?",
        a: "Meestal wel. Veel apps en sites noemen de regel met aansluitende heer en aas makkelijke Golf en de regel zonder moeilijke Golf. Tafel, stapel en score zijn bij allebei gelijk.",
      },
      {
        q: "Telt de kleur bij Putt Putt Patience?",
        a: "Nee. Alleen de waarde telt: op een 5 past elke 4 of 6, en op een heer elke vrouw of aas.",
      },
      {
        q: "Hoe werkt de score bij Putt Putt?",
        a: "Zoals bij golf: de kaarten die op tafel blijven zijn je slagen, dus hoe minder hoe beter. Maak je de tafel leeg, dan halen de kaarten die nog in de stapel zitten slagen af en kom je onder par.",
      },
      {
        q: "Is Putt Putt Patience gratis?",
        a: "Ja. Het is gratis in elke browser, op telefoon, tablet of computer, zonder download en zonder account.",
      },
    ],
    body: (
      <>
        <h1>Putt Putt Patience: makkelijke Golf gratis online</h1>
        <p className="lead">
          Putt Putt Patience is de ontspannen manier om Golf Patience te spelen. Tafel, stapel en score blijven hetzelfde,
          maar heer en aas sluiten aan, dus een reeks kan van vrouw via heer en aas door naar 2 zonder te stoppen.
        </p>

        <h2>Zo werkt Putt Putt</h2>
        <p>
          Je legt zeven kolommen van vijf open kaarten, één kaart op de aflegstapel en 16 in de stapel. De onderste kaart van
          elke kolom mag op de aflegstapel als zijn waarde ernaast ligt; kleur telt niet. Past er niets, dan draai je een
          kaart van de stapel om, waar je één keer doorheen gaat. Het enige verschil met{" "}
          <Link href={p("/golf-solitaire")}>Golf Patience</Link> is dat de uiteinden aansluiten:
        </p>
        <ul>
          <li>Op een heer mag een vrouw <strong>of een aas</strong>.</li>
          <li>Op een aas mag een 2 <strong>of een heer</strong>.</li>
          <li>Reeksen als boer, vrouw, heer, aas, 2, 3 of 3, 2, aas, heer, vrouw zijn dus geldig.</li>
        </ul>
        <p>
          Tik op de onderste kaart van een kolom om hem te spelen, of sleep hem naar de aflegstapel; tik op de stapel voor een
          nieuwe kaart. Met <strong>Terug</strong> neem je zoveel zetten terug als je wilt; zit je vast, dan verklapt{" "}
          <strong>Hint</strong> je volgende zet, en de teller <strong>Kaarten over</strong> houdt je score bij.
        </p>

        <h2>Waarom aansluitende heer en aas zoveel uitmaakt</h2>
        <p>
          Een spel kaarten heeft acht heren en azen. Bij klassieke Golf is elk daarvan een muur: komt er een heer op de
          aflegstapel, dan kan alleen een vrouw volgen, en na een aas alleen een 2. Eén ongelukkige heer van de stapel kan een
          lange reeks beëindigen. Putt Putt haalt die muren weg. Daarom win je veel meer spellen, en kiezen veel spelers deze
          versie om te ontspannen.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Putt Putt</th><th>Klassieke Golf</th></tr>
          </thead>
          <tbody>
            <tr><td>Heer en aas</td><td>Sluiten aan</td><td>Sluiten niet aan</td></tr>
            <tr><td>Voorbeeldreeks</td><td>Vrouw, heer, aas, 2</td><td>Vrouw, heer, dan alleen nog een vrouw</td></tr>
            <tr><td>Het beste voor</td><td>Ontspannen en vaker winnen</td><td>Een echte uitdaging</td></tr>
          </tbody>
        </table>
        <p>De tabbladen boven de tafel brengen je van de ene versie naar de andere, en elke versie houdt eigen statistieken bij.</p>

        <h2>Een Putt Putt-reeks stap voor stap</h2>
        <p>
          Stel dat er een boer op de aflegstapel ligt en de onderste kaarten van de zeven kolommen schoppen vrouw, harten 5,
          ruiten heer, klaveren 9, harten aas, klaveren 2 en ruiten 7 zijn. Zo ver komt één reeks:
        </p>
        <ol>
          <li>Schoppen vrouw op de boer.</li>
          <li>Ruiten heer op de vrouw.</li>
          <li>Harten aas op de heer. Deze zet mag alleen bij Putt Putt.</li>
          <li>Klaveren 2 op de aas.</li>
        </ol>
        <p>
          Dat zijn vier kaarten vanaf één kaart op de aflegstapel, en elke zet legt in zijn kolom een nieuwe kaart vrij die
          de reeks kan verlengen. Bij klassieke Golf stopt dezelfde tafel bij de heer, tenzij er nog een vrouw opduikt, en is
          je volgende zet een kaart van de stapel.
        </p>

        <h2>Putt Putt of klassieke Golf: wat kies je?</h2>
        <p>
          Kies Putt Putt als je rustig wilt spelen en vaker een lege tafel wilt zien. Het is ook de beste manier om Golf te
          leren, want lange reeksen laten zien hoe belangrijk plannen is. Kies klassieke Golf als elke beslissing moet tellen:
          heer en aas breken reeksen af, dus de volgorde van je zetten beslist veel meer spellen. In beide liggen alle kaarten
          open, dus wat je leert werkt bij allebei, en onze{" "}
          <Link href={p("/guides/how-to-play-golf-solitaire")}>uitleg van Golf Patience</Link> behandelt de strategie van
          elke versie.
        </p>

        <h2>Tips voor Putt Putt</h2>
        <ol>
          <li>
            <strong>Denk in een cirkel.</strong> Met aansluitende uiteinden vormen de waarden een ring. Een heer op de
            aflegstapel is geen slechte kaart meer: zoek vrouwen en azen onder in de kolommen.
          </li>
          <li>
            <strong>Plan de hele reeks.</strong> Alle kaarten zijn zichtbaar, dus volg de ketting voor je begint. Kies de
            richting, omhoog of omlaag, die de meeste kaarten gebruikt.
          </li>
          <li>
            <strong>Breek hoge kolommen af.</strong> Bij twee gelijke keuzes neem je de zet die kaarten vrijlegt die je snel
            nodig hebt.
          </li>
          <li>
            <strong>Bewaar de stapel voor als je vastzit.</strong> 16 kaarten zijn zo op. Draai alleen als geen enkele kaart
            op tafel past.
          </li>
          <li>
            <strong>Zoek met Terug een betere route.</strong> Eindigt een spel met een paar kaarten op tafel, ga dan terug
            naar de laatste splitsing en probeer de andere kant op.
          </li>
        </ol>

        <h2>Waar de naam vandaan komt</h2>
        <p>
          Golf Patience dankt zijn naam aan de score: kaarten op tafel zijn slagen en de laagste score wint. Putt Putt is
          Engels voor midgetgolf, de makkelijkere baan. Speel je graag één hoger of lager, probeer dan ook{" "}
          <Link href={p("/tripeaks-solitaire")}>TriPeaks Patience</Link>, met dezelfde regel en aansluitende heer en aas, op
          drie pieken van kaarten.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-golf-solitaire": {
    published: "2026-12-04",
    title: "Golf Patience: regels en hoe je het speelt",
    description:
      "Leer Golf Patience spelen: de zeven kolommen, kaarten één hoger of lager, de stapel, de Putt Putt-regel, scoren zoals bij golf en strategie om vaker te winnen.",
    h1: "Zo speel je Golf Patience: regels en strategie",
    faq: [
      {
        q: "Welke kaarten mag je spelen bij Golf Patience?",
        a: "Alleen de onderste kaart van elke kolom, en alleen als zijn waarde precies één hoger of lager is dan de bovenste kaart van de aflegstapel. Kleur telt niet.",
      },
      {
        q: "Hoe zit het met de heer bij Golf Patience?",
        a: "Bij klassieke Golf mag na een heer alleen een vrouw, dus een heer beëindigt vaak een reeks. Bij Putt Putt mag er ook een aas op. In de strenge versie met dode heer mag er niets op een heer.",
      },
      {
        q: "Hoeveel kaarten zitten er in de stapel?",
        a: "Zestien, wat overblijft na de 35 kaarten op tafel en de eerste kaart van de aflegstapel. Je draait ze één voor één om en er is geen tweede ronde.",
      },
      {
        q: "Hoe werkt de score bij Golf Patience?",
        a: "Elke kaart die in de kolommen blijft is één slag. Maak je de tafel leeg, dan is elke kaart die nog in de stapel zit een slag onder par. De laagste som over negen of achttien spellen wint.",
      },
      {
        q: "Wat is het verschil tussen Golf en Putt Putt Patience?",
        a: "Alleen de regel voor heer en aas. Bij Putt Putt sluiten ze aan, dus reeksen kunnen rondgaan; bij klassieke Golf niet. Putt Putt is de makkelijkste van de twee.",
      },
      {
        q: "Is Golf Patience hetzelfde als TriPeaks?",
        a: "Nee, al bouw je bij allebei een stapel met kaarten één hoger of lager. Golf begint met zeven open kolommen van vijf kaarten; TriPeaks met drie pieken waarin 18 van de 28 kaarten dicht liggen.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Golf Patience is een kaartspel voor één persoon: je ruimt zeven open kolommen op door één stapel te bouwen met
          kaarten die één hoger of lager zijn. De regels heb je zo door, alle kaarten liggen open, en net als bij echt golf
          gaat het om de laagste score.
        </p>

        <h2>Het doel</h2>
        <p>
          Alle 35 kaarten van de tafel naar de aflegstapel spelen. Lukt dat niet, houd er dan zo weinig mogelijk over: elke
          kaart die blijft liggen is een slag op je scorekaart.
        </p>

        <h2>Zo leg je Golf Patience op</h2>
        <ol>
          <li>Schud een spel van 52 kaarten goed.</li>
          <li>Leg zeven kolommen van vijf kaarten, allemaal open en een beetje over elkaar, zodat je elke kaart ziet. Dat zijn 35 kaarten.</li>
          <li>Draai de volgende kaart om naast de stapel. Daarmee begint de <strong>aflegstapel</strong> (sommige boeken noemen hem de basisstapel).</li>
          <li>De overige 16 kaarten vormen dicht de <strong>stapel</strong>.</li>
        </ol>
        <GuideFigure name="golf-layout" locale="nl" />

        <h2>De regels</h2>
        <h3>Welke kaart je kunt spelen</h3>
        <p>
          Je hebt altijd zeven beschikbare kaarten: de open kaart onder in elke kolom. Elk daarvan mag op de aflegstapel als
          de waarde precies één hoger of lager is dan de bovenste kaart. Op een 6 past elke 5 of 7, in elke kleur. Speel je
          een kaart, dan komt de kaart erboven in dezelfde kolom vrij.
        </p>
        <h3>Een reeks bouwen</h3>
        <p>
          De gespeelde kaart wordt de nieuwe bovenste kaart, dus je speelt door en wisselt van richting wanneer je wilt. Met
          een 4 op de aflegstapel is de reeks 5, 6, 5, 4, 3 helemaal goed.
        </p>
        <h3>Van de stapel trekken</h3>
        <p>
          Past geen van de zeven beschikbare kaarten, draai dan de bovenste kaart van de stapel op de aflegstapel en speel
          vanaf daar. Is de stapel eenmaal op, dan kun je hem niet opnieuw gebruiken.
        </p>
        <h3>Heer en aas</h3>
        <table className="compare">
          <thead>
            <tr><th></th><th>Klassieke Golf</th><th>Putt Putt</th><th>Dode heer</th></tr>
          </thead>
          <tbody>
            <tr><td>Op een heer</td><td>Vrouw</td><td>Vrouw of aas</td><td>Niets</td></tr>
            <tr><td>Op een aas</td><td>2</td><td>2 of heer</td><td>2</td></tr>
            <tr><td>Moeilijkheid</td><td>Moeilijk</td><td>Makkelijker</td><td>Het moeilijkst</td></tr>
          </tbody>
        </table>
        <p>
          Op Zolitaire speel je <Link href={p("/golf-solitaire")}>klassieke Golf</Link> en{" "}
          <Link href={p("/putt-putt-solitaire")}>Putt Putt Patience</Link>, en wissel je met de tabbladen boven de tafel.
        </p>
        <h3>Einde van het spel</h3>
        <p>
          Het spel eindigt als de tafel leeg is, dan heb je gewonnen, of als de stapel op is en geen beschikbare kaart nog op
          de aflegstapel past. Dan tel je wat er over is.
        </p>

        <h2>De score bij Golf Patience</h2>
        <p>
          Golf telt zoals de sport. Elk spel is een hole, en een ronde is meestal negen holes, al spelen sommigen ze alle
          achttien.
        </p>
        <ul>
          <li><strong>Kaarten op tafel:</strong> één slag per kaart. Eindigen met 4 kaarten is een score van 4.</li>
          <li><strong>Lege tafel:</strong> elke kaart in de stapel is een slag onder par. Leeg met 3 kaarten in de stapel is −3.</li>
          <li><strong>De ronde:</strong> tel de holes op. De laagste som wint, dus een goede negen kan rond nul of eronder eindigen.</li>
        </ul>
        <p>
          Zo is een lastig spel geen nederlaag maar gewoon een bogey, en dat is een van de redenen waarom Golf zo ontspannend is.
        </p>

        <h2>Strategie voor Golf Patience</h2>
        <h3>Volg de reeksen voor je eerste zet</h3>
        <p>
          Omdat alle kaarten open liggen, lijkt Golf meer op een puzzel dan de meeste patiences. Volg voor je speelt de
          mogelijke kettingen vanaf de aflegstapel via de zeven beschikbare kaarten en de kaarten direct daarboven. De beste
          eerste zet is het begin van de langste ketting die je vindt.
        </p>
        <h3>Kies de kolom, niet alleen de kaart</h3>
        <p>
          Vaak laten twee kolommen een kaart van dezelfde waarde zien. Neem die uit de kolom met de meeste kaarten, of uit de
          kolom die een waarde bedekt die je mist. Korte kolommen kunnen wachten; hun kaarten komen toch snel vrij.
        </p>
        <h3>Zie heren en azen als muren</h3>
        <p>
          Bij klassieke Golf laat een heer op de aflegstapel alleen een vrouw toe. Speel een heer als er een vrouw klaarligt
          om te volgen, of aan het eind van een reeks als je toch van de stapel zou trekken. Hetzelfde geldt voor azen en tweeën.
        </p>
        <h3>Tel de waarden</h3>
        <p>
          Van elke waarde zijn er maar vier. Zijn er al drie negens gespeeld, dan hebben de laatste achten en tienen op tafel
          minder manieren om aan te sluiten. Let op welke waarden opraken en gebruik ze zolang ze nog aansluiten.
        </p>
        <h3>Trek alleen als het moet</h3>
        <p>
          De stapel van 16 kaarten is je reserve. Elke kaart die je bewaart is een slag minder als je de tafel leegmaakt, dus
          draai pas als geen van de zeven beschikbare kaarten past.
        </p>
        <h3>Speel opnieuw met Terug</h3>
        <p>
          Eindigt een spel met kaarten op tafel, ga dan terug naar een eerdere keuze en probeer de andere weg. In een open
          spel als Golf is dat de snelste manier om te leren hoe ver je vooruit moet kijken.
        </p>

        <h2>Golf, het kaartspel en zijn familie</h2>
        <p>
          Golf Patience (Golf Solitaire) is niet het gezelschapsspel Golf, waarin iedereen vier of zes kaarten voor zich heeft
          en ze ruilt voor lage kaarten. Het is een klassieke patience voor één persoon, die de regel van één hoger of lager
          deelt met <Link href={p("/tripeaks-solitaire")}>TriPeaks Patience</Link>, dat de meeste kaarten dicht in drie
          pieken verstopt, en met Black Hole, waarin kaarten uit waaiers van drie op één stapel in het midden belanden.
        </p>

        <h2>Andere spellen om te proberen</h2>
        <p>
          Zoek je nog een open spel waarin plannen loont, probeer dan <Link href={p("/freecell")}>FreeCell</Link>, of breek
          een piramide van kaarten af met paren van 13 in <Link href={p("/pyramid-solitaire")}>Piramide Patience</Link>.
        </p>
      </>
    ),
  },
};
