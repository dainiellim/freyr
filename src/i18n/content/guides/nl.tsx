import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * Dutch how-to-play guides. Same card terms as i18n/ui-nl.ts and the Dutch game pages: stapel,
 * aflegstapel, eindstapels, kolommen, reeksen, kleuren, slag, bod, overslagen, stenen. Informal je.
 */
const p = (path: string) => localePath("nl", path);

export const nlGuides: Content = {
  "/guides": {
    title: "Spelregels en uitleg voor kaartspellen",
    description:
      "Stap-voor-stap uitleg voor Patience, Spider, FreeCell, Piramide, TriPeaks, Golf, Spades, Hartenjagen en Mahjong: opstelling, regels, punten en strategie.",
    h1: "Zo speel je: uitleg en spelregels",
    lede: "Regels, opstelling, puntentelling en strategie voor elk spel op Zolitaire, van de eerste deling tot vaker winnen.",
  },

  "/guides/how-to-play-solitaire": {
    title: "Patience spelregels: 1 of 3 kaarten omdraaien",
    description:
      "Spelregels van patience (Klondike) met 1 of 3 kaarten (Turn 1 / Draw 1 en Turn 3 / Draw 3): delen, elke regel, de stapel, puntentelling en strategie.",
    h1: "Patience spelregels met 1 of 3 kaarten: opstelling, spel en strategie",
    faq: [
      {
        q: "Wat zijn de basisregels van patience?",
        a: "Elk van de vier eindstapels verzamelt één kleur, van aas tot heer. In de zeven kolommen leg je aflopend en om en om rood en zwart aan (een rode 6 op een zwarte 7). Alleen heren mogen in lege kolommen, en als je geen zetten meer hebt, trek je kaarten van de stapel.",
      },
      {
        q: "Hoeveel kaarten worden er bij patience gedeeld?",
        a: "28 kaarten gaan naar de kolommen: één in de eerste, twee in de tweede, tot zeven in de laatste, en alleen de onderste kaart van elke kolom ligt open. De overige 24 kaarten vormen de stapel.",
      },
      {
        q: "Mag je kaarten terugnemen van een eindstapel?",
        a: "Ja. De bovenste kaart van een eindstapel mag terug naar de kolommen als hij daar past. Soms is dat de enige manier om een lagere kaart een plek te geven.",
      },
      {
        q: "Hoeveel procent van de spellen patience is te winnen?",
        a: "Schattingen voor Klondike met 1 kaart en onbeperkt vaak door de stapel gaan ervan uit dat ongeveer 80% van de spellen of meer oplosbaar is, al winnen spelers zonder terugzetten meestal duidelijk minder. Met 3 kaarten is het moeilijker en win je minder spellen.",
      },
      {
        q: "Is patience een denkspel of een geluksspel?",
        a: "Allebei. De deling bepaalt of een spel überhaupt te winnen is, maar in een winbaar spel maken goede keuzes een groot verschil: welke kaart je eerst vrijspeelt, wanneer je een kolom leegmaakt en welke heer je erin legt.",
      },
      {
        q: "Waarom heet het patience?",
        a: "Patience is Frans voor geduld. In Nederland, Vlaanderen en grote delen van Europa heten kaartspellen voor één persoon zo. Klondike is de bekendste, daarom noemen veel mensen het gewoon patience, en ook wel solitaire.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Patience (in het Engels Solitaire, ook wel Klondike) bestaat in twee varianten: met 1 kaart, de ontspannen
          versie, en met 3 kaarten, de klassieke uitdaging. Deze uitleg behandelt het delen, elke regel, wat er aan de
          stapel verandert tussen de varianten, en de strategieën die van een verloren spel een overwinning maken.
        </p>

        <h2>Het doel</h2>
        <p>
          Breng alle 52 kaarten naar de vier <strong>eindstapels</strong>. Elke eindstapel hoort bij één kleur en bouw je
          op volgorde op, van aas tot heer. Zijn alle vier de eindstapels vol, dan heb je gewonnen.
        </p>

        <h2>Zo leg je patience neer</h2>
        <p>Je hebt een gewoon spel van 52 kaarten nodig, zonder jokers. Schud goed, en dan:</p>
        <ol>
          <li>Leg zeven kaarten van links naar rechts in een rij. Draai de eerste om en laat de andere zes dicht liggen.</li>
          <li>Leg vanaf de tweede kolom een nieuwe rij van zes kaarten op de eerste: open op de tweede kolom, dicht op de rest.</li>
          <li>Ga zo door, met elke rij één kaart minder, en draai steeds de eerste kaart van de rij om. Aan het eind heb je zeven kolommen met één tot zeven kaarten, samen 28, en onderaan elke kolom ligt een open kaart.</li>
          <li>Leg de overige 24 kaarten dicht linksboven. Dat is de <strong>stapel</strong>.</li>
          <li>Laat naast de stapel ruimte voor de <strong>aflegstapel</strong> en rechtsboven voor de vier eindstapels.</li>
        </ol>
        <GuideFigure name="solitaire-layout" locale="nl" />

        <h2>De onderdelen van de tafel</h2>
        <ul>
          <li><strong>Kolommen:</strong> de zeven kolommen waarin het meeste spel gebeurt.</li>
          <li><strong>Stapel:</strong> de dichte stapel waarvan je trekt als je geen zetten meer hebt.</li>
          <li><strong>Aflegstapel:</strong> hier komen de kaarten van de stapel. Alleen de bovenste is speelbaar.</li>
          <li><strong>Eindstapels:</strong> vier stapels, één per kleur, opgebouwd van aas tot heer.</li>
        </ul>

        <h2>De regels stap voor stap</h2>
        <h3>1. Aflopend en om en om rood en zwart aanleggen</h3>
        <p>
          In de kolommen mag een kaart op een kaart die één hoger is en de andere kleur heeft: een rode 9 op een zwarte
          10, dan een zwarte 8 op de rode 9. De precieze kleur (schoppen, harten, ruiten, klaveren) maakt hier niet uit,
          alleen rood of zwart.
        </p>
        <h3>2. Reeksen samen verplaatsen</h3>
        <p>
          Een reeks open kaarten op de goede volgorde kun je in zijn geheel verplaatsen, zolang de bovenste kaart past op
          de plek waar je hem neerlegt. Je kunt ook alleen het onderste deel van een reeks verplaatsen.
        </p>
        <h3>3. Dichte kaarten omdraaien</h3>
        <p>
          Heeft een kolom geen open kaart meer, dan draai je de bovenste dichte kaart om. Die verborgen kaarten vrijspelen
          is de kern van het spel.
        </p>
        <h3>4. Alleen heren in lege kolommen</h3>
        <p>In een lege kolom mag een heer of een reeks die met een heer begint, en verder niets.</p>
        <h3>5. Van de stapel trekken</h3>
        <p>
          Zit je vast, draai dan kaarten van de stapel naar de aflegstapel. Wat bovenop de aflegstapel ligt, mag je aan
          een kolom aanleggen of op een eindstapel leggen. Is de stapel op, dan wordt de omgedraaide aflegstapel de nieuwe
          stapel.
        </p>
        <h3>6. De eindstapels per kleur opbouwen</h3>
        <p>
          Elke aas begint een eindstapel. Daarna komt de 2 van dezelfde kleur, de 3, en zo verder tot de heer. Een kaart
          van een eindstapel mag ook terug naar de kolommen als je hem daar nodig hebt.
        </p>

        <h2>1 kaart of 3 kaarten</h2>
        <p>
          De regel die het meest verschilt tussen de varianten, is het aantal kaarten dat je van de stapel trekt. Bij{" "}
          <Link href={p("/")}>1 kaart</Link> trek je er telkens één en is elke kaart in de stapel speelbaar. Bij{" "}
          <Link href={p("/solitaire-turn-3")}>3 kaarten</Link> trek je er drie tegelijk en is alleen de bovenste speelbaar,
          dus de twee eronder zijn onbereikbaar tot je die gespeeld hebt. 3 kaarten is de klassieke uitdaging, 1 kaart
          het ontspannen spel.
        </p>
        <GuideFigure name="solitaire-turn-3-waste" locale="nl" />

        <h2>Puntentelling</h2>
        <p>
          Voor Klondike bestaat geen vaste officiële puntentelling. De meeste computerversies tellen zetten en tijd, en
          de klassieke Windows-versie gaf punten voor elke kaart op een eindstapel. Op Zolitaire houden we het simpel: een
          overwinning is een overwinning, en je zetten, je tijd en je winpercentage worden getoond, zodat je je eigen
          record kunt verbeteren.
        </p>

        <h2>Strategieën om vaker te winnen</h2>
        <h3>Speel eerst de dichte kaarten vrij</h3>
        <p>
          Elke dichte kaart is informatie die je mist. Lijken twee zetten even goed, kies dan de zet die een kaart
          omdraait. De langste kolommen rechts verbergen de meeste kaarten, dus begin daar vroeg aan.
        </p>
        <h3>Maak geen kolom leeg zonder heer om hem te vullen</h3>
        <p>
          In een lege kolom mag alleen een heer. Maak je er een leeg zonder dat er een heer klaarligt, dan heb je zetten
          verspild aan een plek die je nog niet kunt gebruiken.
        </p>
        <h3>Kies de juiste heer</h3>
        <p>
          Heb je voor een lege kolom meerdere heren om uit te kiezen, kijk dan wat er wacht. Een rode vrouw heeft een
          zwarte heer nodig, een zwarte vrouw een rode.
        </p>
        <h3>Leg kaarten niet te vroeg op de eindstapels</h3>
        <p>
          Azen en tweeën mogen meteen omhoog. Hogere kaarten kunnen in de kolommen nuttiger zijn, waar ze lagere kaarten
          van de andere kleur een plek bieden. Leg ze weg als geen kaart ze meer nodig heeft.
        </p>
        <h3>Houd beide kleuren binnen bereik</h3>
        <p>
          Een lange kolom om en om rood en zwart bouwen is prima, maar begraaf niet alle kaarten van één kleur. Zit elke
          zwarte 7 vast, dan kan geen enkele rode 6 bewegen.
        </p>
        <h3>Weet wat er in de stapel zit</h3>
        <p>
          Ga bij 1 kaart één keer door de stapel voordat je een kolom afbreekt: dan weet je welke kaarten er komen. Speel
          bij 3 kaarten voorzichtig van de aflegstapel, want elke kaart die je speelt, verandert welke kaarten de
          volgende keer bovenop liggen.
        </p>
        <h3>Gebruik Terug om dingen uit te proberen</h3>
        <p>
          Kan een beslissing alle kanten op, probeer dan één mogelijkheid en zet hem terug als hij nergens heen leidt.
          Terugzetten is hier onbeperkt, en het goed gebruiken hoort bij goed spelen.
        </p>

        <h2>Een korte geschiedenis van patience</h2>
        <p>
          In Europa werd patience al minstens sinds het eind van de 18e eeuw gespeeld. Klondike zou zijn naam danken aan
          de goldrush in de Klondike in Canada aan het eind van de jaren 1890, en in de 20e eeuw werd het de bekendste
          patience van allemaal. Een enorm publiek kreeg het in 1990, toen Microsoft het met Windows 3.0 meeleverde,
          onder meer om mensen te leren slepen en neerzetten met de muis.
        </p>

        <h2>Meer patience om te proberen</h2>
        <ul>
          <li><Link href={p("/spider-solitaire")}>Spider Solitaire</Link>: twee spellen kaarten, tien kolommen, complete kleuren van heer tot aas.</li>
          <li><Link href={p("/freecell")}>FreeCell</Link>: alle kaarten open, plus vier vrije cellen om mee te werken.</li>
          <li><Link href={p("/pyramid-solitaire")}>Piramide Patience</Link>: haal paren weg die samen 13 zijn.</li>
        </ul>
      </>
    ),
  },

  "/guides/how-to-play-spider-solitaire": {
    title: "Spider Solitaire spelregels en strategie",
    description:
      "Leer Spider Solitaire: de opstelling met twee spellen kaarten, alle regels, het verschil tussen 1, 2 en 4 kleuren en strategieën om vaker te winnen.",
    h1: "Zo speel je Spider Solitaire: regels en strategie",
    faq: [
      {
        q: "Hoeveel kaarten heeft Spider Solitaire?",
        a: "104: twee complete spellen kaarten. Bij Spider met 1 kleur zijn alle 104 kaarten schoppen, bij 2 kleuren schoppen en harten, en bij 4 kleuren zijn het twee gewone spellen kaarten.",
      },
      {
        q: "Kan ik delen als er een kolom leeg is?",
        a: "Nee. Elke kolom moet minstens één kaart hebben voordat je de volgende tien kaarten kunt delen. Vul het gat eerst met een willekeurige kaart of reeks.",
      },
      {
        q: "Moeten complete reeksen in één kleur zijn?",
        a: "Ja. Een reeks wordt alleen opgeruimd als hij van heer tot aas in één kleur loopt. Gemengde reeksen kun je bouwen, maar ze verlaten nooit de tafel.",
      },
      {
        q: "Kan ik een reeks met gemengde kleuren verplaatsen?",
        a: "Nee. Je mag elke kaart op een kaart leggen die één hoger is, in welke kleur ook, maar oppakken kun je alleen een reeks die helemaal in één kleur is.",
      },
      {
        q: "Hoe groot is de kans om Spider Solitaire te winnen?",
        a: "De meeste spellen met 1 kleur zijn met zorgvuldig spel te winnen, 2 kleuren is een echte uitdaging en 4 kleuren is zelfs voor ervaren spelers moeilijk. Onbeperkt terugzetten, zoals hier, vergroot de kansen flink.",
      },
      {
        q: "Waarom heet het Spider Solitaire?",
        a: "Spider is Engels voor spin. Een spin heeft acht poten, en je wint door acht complete reeksen te bouwen.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Spider Solitaire speel je met twee spellen kaarten en tien kolommen. In plaats van kaarten naar eindstapels te
          brengen, bouw je in de kolommen complete reeksen in één kleur van heer tot aas, en elke complete reeks verlaat
          de tafel. Hier lees je alles wat je moet weten, van de eerste deling tot winnen met 4 kleuren.
        </p>

        <h2>Het doel</h2>
        <p>
          Bouw acht complete reeksen, elk van heer tot aas in één kleur. Een complete reeks wordt meteen opgeruimd. Ruim
          alle acht op en je hebt gewonnen.
        </p>

        <h2>Zo leg je Spider Solitaire neer</h2>
        <ol>
          <li>Schud twee spellen kaarten door elkaar: 104 kaarten.</li>
          <li>Deel tien kolommen. De eerste vier krijgen elk zes kaarten, de andere zes elk vijf: samen 54 kaarten.</li>
          <li>Draai de bovenste kaart van elke kolom om. De rest blijft dicht.</li>
          <li>De overige 50 kaarten vormen de <strong>stapel</strong>: vijf delingen van tien kaarten.</li>
        </ol>
        <GuideFigure name="spider-layout" locale="nl" />

        <h2>De regels</h2>
        <h3>Kaarten aanleggen</h3>
        <p>
          Elke kaart mag op een kaart die één hoger is, in welke kleur dan ook: een harten 7 op een schoppen 8 is prima.
          Op een aas mag niets.
        </p>
        <h3>Reeksen verplaatsen</h3>
        <p>
          Je kunt een losse kaart oppakken, of een reeks die <strong>helemaal in één kleur</strong> is en zonder gaten
          aflopend. Een reeks met gemengde kleuren moet je kaart voor kaart uit elkaar halen. Daarom is bouwen in dezelfde
          kleur zo belangrijk.
        </p>
        <h3>Lege kolommen</h3>
        <p>
          In een lege kolom mag elke kaart of reeks, niet alleen een heer. Lege kolommen zijn het waardevolste van het hele
          spel.
        </p>
        <h3>Kaarten omdraaien</h3>
        <p>Worden de open kaarten van een kolom weggehaald, dan draait de dichte kaart eronder om.</p>
        <h3>Delen van de stapel</h3>
        <p>
          Heb je geen zetten meer, deel dan van de stapel: een nieuwe open kaart op elk van de tien kolommen. Delen kan
          alleen als elke kolom minstens één kaart heeft.
        </p>
        <h3>Een reeks afmaken</h3>
        <p>
          Eindigt een kolom met een complete reeks van heer tot aas in één kleur, dan gaat de reeks van tafel. Op Zolitaire
          vliegt hij vanzelf naar boven, naar de complete kleuren.
        </p>

        <h2>1 kleur, 2 kleuren en 4 kleuren</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 kleur</th><th>2 kleuren</th><th>4 kleuren</th></tr>
          </thead>
          <tbody>
            <tr><td>Kleuren in het spel</td><td>Alleen schoppen</td><td>Schoppen en harten</td><td>Alle vier</td></tr>
            <tr><td>Kaarten per kleur</td><td>104</td><td>52</td><td>26</td></tr>
            <tr><td>Moeilijkheid</td><td>Makkelijk tot gemiddeld</td><td>Uitdagend</td><td>Moeilijk</td></tr>
            <tr><td>Ideaal voor</td><td>Het spel leren</td><td>De meeste vaste spelers</td><td>Experts</td></tr>
          </tbody>
        </table>
        <p>
          De regels zijn bij alle drie hetzelfde. Wat verandert, is hoe vaak een kaart die qua waarde past ook de goede
          kleur heeft. Met één kleur past elke kaart ook qua kleur; met vier passen de meeste niet, dus reeksen lopen vast en
          moeten worden uitgezocht. Speel met <Link href={p("/spider-solitaire")}>1 kleur</Link>,{" "}
          <Link href={p("/spider-solitaire-2-suits")}>2 kleuren</Link> of{" "}
          <Link href={p("/spider-solitaire-4-suits")}>4 kleuren</Link>.
        </p>

        <h2>Strategieën voor Spider Solitaire</h2>
        <h3>Bouw waar het kan in dezelfde kleur</h3>
        <p>
          Kan een 6 op twee verschillende zevens, kies dan die in dezelfde kleur. Een reeks in één kleur kun je later in
          zijn geheel verplaatsen; een gemengde reeks blijft liggen waar hij ligt.
        </p>
        <h3>Draai vroeg dichte kaarten om</h3>
        <p>
          De 44 dichte kaarten maken het spel moeilijk. Kies zetten die een kaart omdraaien, en werk aan de kolommen met de
          meeste dichte kaarten.
        </p>
        <h3>Maak een kolom leeg en gebruik hem goed</h3>
        <p>
          Met een lege kolom kun je een gemengde reeks uit elkaar halen, de volgorde van kaarten omwisselen of een heer
          parkeren. Vul hem niet met de eerste de beste kaart: gebruik hem als werkplek en leg er daarna een reeks in die
          met een heer begint.
        </p>
        <h3>Zet hoge kaarten klaar voor de volgende deling</h3>
        <p>
          Elke deling legt een kaart op elke kolom, misschien op een reeks waaraan je net bouwt. Doe voor het delen alle
          zetten die je kunt doen, zodat de nieuwe kaarten terechtkomen waar ze het minst kwaad doen.
        </p>
        <h3>Wees niet bang om vroeg te delen</h3>
        <p>
          Zijn de zinnige zetten op, dan is delen vaak beter dan kaarten heen en weer schuiven. Vul wel eerst elke lege
          kolom, want dat moet toch.
        </p>
        <h3>Terug is je vriend</h3>
        <p>
          Zeker bij 4 kleuren kun je niet ver genoeg vooruitkijken om te weten of elke zet goed is. Probeer een route; sluit
          hij je in, zet hem dan terug en probeer een andere.
        </p>

        <h2>Een korte geschiedenis</h2>
        <p>
          Spider wordt minstens sinds de jaren 1940 gespeeld en was geliefd bij spelers die Klondike te veel van geluk
          vonden afhangen. Enorm populair werd het toen Microsoft het eind jaren 1990 aan Windows toevoegde, en tegenwoordig
          hoort het bij de meest gespeelde patiencespellen op internet.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-freecell": {
    title: "FreeCell spelregels en uitleg: zo win je",
    description:
      "Leer FreeCell: de opstelling, hoe de vrije cellen werken, hoe je reeksen verplaatst en strategieën waarmee je bijna elk spel wint.",
    h1: "Zo speel je FreeCell: regels, opstelling en strategie om te winnen",
    faq: [
      {
        q: "Is elk spel FreeCell te winnen?",
        a: "Bijna elk. Van de oorspronkelijke 32.000 spellen van Microsoft is er maar één, spel nr. 11982, nooit opgelost. Met vier vrije cellen is bijna elk willekeurig spel met het juiste plan te winnen.",
      },
      {
        q: "Hoeveel kaarten kun je bij FreeCell tegelijk verplaatsen?",
        a: "Strikt genomen één voor één. Een reeks kun je echter stap voor stap via de vrije cellen en lege kolommen verplaatsen, daarom laten spellen je hem in één zet verplaatsen als dat zou lukken: tot (vrije cellen + 1) × 2 voor elke lege kolom.",
      },
      {
        q: "Mag elke kaart in een lege kolom?",
        a: "Ja. Bij FreeCell mag elke kaart of reeks een lege kolom vullen. Anders dan bij Klondike hoeft het geen heer te zijn.",
      },
      {
        q: "Kan ik een kaart terugnemen van een eindstapel?",
        a: "Dat verschilt per versie: bij sommige blijft een kaart op de eindstapel liggen. Op Zolitaire kun je de bovenste kaart van een eindstapel terugslepen naar een kolom als je hem nodig hebt. Kaarten gaan pas automatisch naar de eindstapels als geen andere kaart ze nog nodig kan hebben.",
      },
      {
        q: "Wat is het verschil tussen FreeCell en patience?",
        a: "Bij FreeCell liggen alle 52 kaarten open, er is geen stapel, en je hebt vier vrije cellen om kaarten te parkeren. Bijna alles ligt in jouw handen, dus het is een spel van planning in plaats van geluk.",
      },
    ],
    body: (
      <>
        <p className="lead">
          FreeCell is patience waarin niets verborgen is. Alle kaarten liggen open, er is geen stapel om van te trekken en
          vier vrije cellen geven je speelruimte. Bijna elk spel is te winnen, dus bij FreeCell draait het om planning en
          niet om geluk.
        </p>

        <h2>Het doel</h2>
        <p>
          Breng alle 52 kaarten naar de vier <strong>eindstapels</strong>, één per kleur, opgebouwd van aas tot heer.
        </p>

        <h2>Zo leg je FreeCell neer</h2>
        <ol>
          <li>Schud een spel van 52 kaarten.</li>
          <li>Deel alle kaarten open over acht kolommen, van links naar rechts: de eerste vier kolommen krijgen zeven kaarten, de laatste vier zes.</li>
          <li>Laat linksboven ruimte voor vier lege <strong>vrije cellen</strong> en rechtsboven voor vier eindstapels.</li>
        </ol>
        <GuideFigure name="freecell-layout" locale="nl" />

        <h2>De regels</h2>
        <h3>Aanleggen in de kolommen</h3>
        <p>
          Een kaart mag op een kaart die één hoger is en de andere kleur heeft: een rode 5 op een zwarte 6. Alleen de
          onderste kaart van een kolom kun je verplaatsen.
        </p>
        <h3>Vrije cellen</h3>
        <p>
          Elke vrije cel bergt één kaart, welke dan ook. Parkeer er een kaart om bij de kaart eronder te komen, en speel
          hem later terug naar een kolom of een eindstapel zodra dat kan.
        </p>
        <h3>Lege kolommen</h3>
        <p>In een lege kolom mag elke kaart of reeks.</p>
        <h3>Eindstapels</h3>
        <p>Elke eindstapel begint met een aas en wordt in dezelfde kleur opgebouwd tot de heer.</p>
        <h3>Meerdere kaarten verplaatsen</h3>
        <p>
          Officieel verplaats je één kaart tegelijk. Een geordende reeks kun je echter via lege vrije cellen en kolommen
          verschuiven, daarom laten FreeCell-spellen je de hele reeks in één keer verplaatsen als er genoeg ruimte is. Met{" "}
          <em>c</em> lege vrije cellen en <em>k</em> lege kolommen verplaats je (<em>c</em> + 1) × 2<sup><em>k</em></sup>{" "}
          kaarten: 5 kaarten met vier lege cellen, 10 met vier cellen en één lege kolom.
        </p>

        <h2>Strategieën voor FreeCell</h2>
        <h3>Plan voordat je zet</h3>
        <p>
          Alles ligt open, dus kijk eerst. Zoek de azen en tweeën en bekijk wat erop ligt. Je eerste zetten moeten erop
          gericht zijn ze vrij te spelen.
        </p>
        <h3>Houd de vrije cellen vrij</h3>
        <p>
          Elke kaart in een vrije cel is een cel minder om mee te werken en verkleint het aantal kaarten dat je tegelijk
          kunt verplaatsen. Gebruik cellen kort om iets vrij te spelen en maak ze daarna weer leeg.
        </p>
        <h3>Maak een kolom leeg</h3>
        <p>
          Een lege kolom is meer waard dan een vrije cel: hij bergt een hele reeks en verdubbelt de lengte van de reeksen
          die je kunt verplaatsen. Een korte kolom loont het vaak om vroeg op te ruimen.
        </p>
        <h3>Vul niet de laatste cel</h3>
        <p>
          Alle vier de cellen vullen zonder ze weer leeg te kunnen maken, is de meest voorkomende reden om te verliezen.
          Houd altijd een uitweg open.
        </p>
        <h3>Bouw lange reeksen</h3>
        <p>
          Lange reeksen om en om rood en zwart kun je later samen verplaatsen, en ze houden de kaarten op orde voor de
          eindstapels.
        </p>
        <h3>Breng de lage kaarten naar huis</h3>
        <p>
          Lage kaarten die hoog in een kolom begraven liggen, blokkeren alles. Zolitaire legt kaarten automatisch op de
          eindstapels zodra geen andere kaart ze nog nodig kan hebben, dus jij kunt je op het moeilijke deel richten.
        </p>

        <h2>Een korte geschiedenis</h2>
        <p>
          FreeCell werd bekend gemaakt door Paul Alfille, die het in 1978 programmeerde, en wereldberoemd toen Microsoft het
          met Windows 95 meeleverde. De 32.000 genummerde spellen werden een uitdaging voor de hele gemeenschap, en
          spelers bewezen dat ze op één na allemaal te winnen zijn.
        </p>

        <h2>Meer patience</h2>
        <p>
          Hou je van spellen waarin je elke kaart ziet? Probeer{" "}
          <Link href={p("/pyramid-solitaire")}>Piramide Patience</Link>. Voor een langere uitdaging speel je{" "}
          <Link href={p("/spider-solitaire-2-suits")}>Spider Solitaire met 2 kleuren</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-pyramid-solitaire": {
    title: "Piramide Patience spelregels (Pyramid)",
    description:
      "Leer Piramide Patience: de piramide van 28 kaarten, welke paren samen 13 zijn, de stapel en aflegstapel en strategieën om de hele piramide af te breken.",
    h1: "Zo speel je Piramide Patience: regels en strategie",
    faq: [
      {
        q: "Hoeveel zijn de plaatjes waard bij Piramide Patience?",
        a: "De boer is 11, de vrouw 12 en de heer 13. De aas is 1. Een heer is in zijn eentje al 13 en gaat daarom zonder partner weg.",
      },
      {
        q: "Welke paren zijn samen 13?",
        a: "Aas en vrouw, 2 en boer, 3 en 10, 4 en 9, 5 en 8, 6 en 7. Heren gaan alleen.",
      },
      {
        q: "Wanneer is een kaart van de piramide vrij?",
        a: "Als geen van de twee kaarten die erop liggen er nog is (de kaarten uit de rij eronder die hem overlappen). De onderste rij is vanaf het begin vrij.",
      },
      {
        q: "Hoe vaak mag ik door de stapel?",
        a: "Dat hangt af van de regels die je kiest. Zolitaire biedt 1 keer, 3 keer (de gebruikelijke regel) en onbeperkt vaak door de stapel.",
      },
      {
        q: "Is Piramide Patience moeilijk te winnen?",
        a: "Ja, het hoort bij de moeilijkere patiencespellen. Met één keer door de stapel is maar een klein deel van de spellen leeg te spelen. Drie keer of onbeperkt maakt het een stuk vriendelijker.",
      },
      {
        q: "Moet ik de stapel leegspelen om te winnen?",
        a: "Nee. Je wint als je de 28 kaarten van de piramide hebt opgeruimd. Kaarten die nog op de stapel of de aflegstapel liggen, doen er niet toe.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Piramide Patience (Pyramid Solitaire) is een snel spel met simpel rekenwerk: haal paren kaarten weg die samen 13
          zijn, tot de piramide verdwenen is. De regels leer je in een minuut, maar om te winnen heb je echte planning
          nodig.
        </p>

        <h2>Het doel</h2>
        <p>
          Ruim alle 28 kaarten van de piramide op door paren weg te halen die samen 13 zijn, en heren in hun eentje.
        </p>

        <h2>Kaartwaarden</h2>
        <table className="compare">
          <thead>
            <tr><th>Kaart</th><th>Waarde</th><th>Past bij</th></tr>
          </thead>
          <tbody>
            <tr><td>Aas</td><td>1</td><td>Vrouw</td></tr>
            <tr><td>2</td><td>2</td><td>Boer</td></tr>
            <tr><td>3</td><td>3</td><td>10</td></tr>
            <tr><td>4</td><td>4</td><td>9</td></tr>
            <tr><td>5</td><td>5</td><td>8</td></tr>
            <tr><td>6</td><td>6</td><td>7</td></tr>
            <tr><td>Heer</td><td>13</td><td>Gaat alleen weg</td></tr>
          </tbody>
        </table>

        <h2>Zo leg je Piramide Patience neer</h2>
        <ol>
          <li>Schud een spel van 52 kaarten.</li>
          <li>Leg een open piramide van zeven rijen: één kaart helemaal bovenaan, dan twee, en zo verder tot zeven in de onderste rij. Elke kaart overlapt de twee kaarten erboven. Dat zijn 28 kaarten.</li>
          <li>Leg de overige 24 kaarten dicht neer als <strong>stapel</strong>, met ruimte voor een <strong>aflegstapel</strong> ernaast.</li>
        </ol>
        <GuideFigure name="pyramid-layout" locale="nl" />

        <h2>De regels</h2>
        <h3>Vrije kaarten</h3>
        <p>
          Een kaart van de piramide is speelbaar zodra beide kaarten die hem bedekken weg zijn. Aan het begin zijn alleen
          de zeven kaarten van de onderste rij vrij.
        </p>
        <h3>Paren weghalen</h3>
        <p>
          Kies twee vrije kaarten die samen 13 zijn, en ze verdwijnen. Een paar kunnen twee kaarten van de piramide zijn,
          of een kaart van de piramide en de bovenste kaart van de aflegstapel. Heren gaan in hun eentje weg.
        </p>
        <h3>Stapel en aflegstapel</h3>
        <p>
          Klik op de stapel om een kaart naar de aflegstapel te draaien. De bovenste kaart van de aflegstapel kan een paar
          vormen met elke vrije kaart van de piramide. Is de stapel op, dan kun je de aflegstapel omdraaien en er nog eens
          doorheen gaan, zo vaak als je rondes het toelaten: 1, 3 of onbeperkt.
        </p>
        <h3>Winnen en verliezen</h3>
        <p>
          Je wint als de piramide is opgeruimd. Je verliest als er geen paren meer te vormen zijn en je geen rondes door de
          stapel meer over hebt.
        </p>

        <h2>Strategieën voor Piramide Patience</h2>
        <h3>Kijk voordat je een paar maakt</h3>
        <p>
          Vaak past een kaart bij meer dan één partner. Kies het paar dat een nieuwe kaart in de piramide vrijmaakt, in
          plaats van een paar dat alleen de aflegstapel opmaakt.
        </p>
        <h3>Denk van boven naar beneden</h3>
        <p>
          De top van de piramide is het moeilijkst te bereiken. Kijk welke kaarten je nodig hebt om de bovenste rijen vrij
          te spelen, en bewaar hun partners voor hen.
        </p>
        <h3>Ruim beide kanten gelijk op</h3>
        <p>
          Elke kaart wordt geblokkeerd door de twee kaarten uit de rij eronder die haar overlappen. Werk je maar aan één kant, dan blijven de kaarten in het
          midden geblokkeerd. Verdeel je paren over de hele piramide.
        </p>
        <h3>Houd de stapel in de gaten</h3>
        <p>
          De stapel komt elke ronde in dezelfde volgorde. Onthoud in de eerste ronde waar de nuttige kaarten liggen, zodat
          je in de volgende de juiste kaarten van de piramide voor ze kunt bewaren.
        </p>
        <h3>Paren uit de piramide gaan voor paren met de aflegstapel</h3>
        <p>
          Een paar van twee kaarten uit de piramide ruimt twee keer zoveel van de piramide op. Heb je de keus, neem het dan
          en bewaar de kaart van de aflegstapel voor later.
        </p>

        <h2>Meer spellen om te proberen</h2>
        <p>
          Hou je van rekenen, dan vind je <Link href={p("/mahjong")}>Mahjong</Link> waarschijnlijk ook leuk, nog een spel
          waarin je paren maakt. Voor een klassieker probeer je <Link href={p("/")}>Patience</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-spades": {
    title: "Spades (Schoppen) spelregels: bieden en punten",
    description:
      "Leer Spades (Schoppen): delen, bieden met je partner, het bod 0 (Nil), slagen, puntentelling en overslagen, plus strategieën om meer rondes te winnen.",
    h1: "Zo speel je Spades: regels, bieden, puntentelling en strategie",
    faq: [
      {
        q: "Wat betekent het bod 0 (Nil) bij Spades?",
        a: "Een bod van 0, Nil genoemd, is de gok dat je in de ronde geen enkele slag haalt. Lukt dat, dan krijgt je team +100; haal je er ook maar één, dan verliest je team 100. Het bod van je partner telt apart.",
      },
      {
        q: "Wat zijn overslagen bij Spades?",
        a: "Overslagen (in het Engels bags, overtricks of sandbags) zijn slagen die je team boven het eigen bod haalt. Elke overslag is 1 punt waard, maar elke keer dat je team 10 overslagen heeft verzameld, verliest het 100 punten.",
      },
      {
        q: "Mag je altijd met schoppen uitkomen?",
        a: "Nee. Met schoppen mag je pas uitkomen als schoppen gebroken is, dus als iemand een schoppen op een andere kleur heeft gespeeld omdat hij geen kleur kon bekennen. De uitzondering: je hebt alleen nog schoppen in je hand.",
      },
      {
        q: "Wat gebeurt er als je team het bod niet haalt?",
        a: "Je team gaat nat: jullie verliezen 10 punten per gebode slag, en de slagen die jullie wel haalden, tellen niet.",
      },
      {
        q: "Tot hoeveel punten speel je Spades?",
        a: "500 is het gebruikelijke doel, 250 geeft een korter spel. Op Zolitaire kun je allebei kiezen.",
      },
      {
        q: "Wie is mijn partner bij Spades?",
        a: "De speler tegenover je. Op Zolitaire speel je met een computerpartner tegen twee computertegenstanders, en met de knop Spelers kies je wie waar zit.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Spades (Schoppen) is een slagenspel voor vier spelers in twee teams. Voor elke ronde bieden jij en je partner
          hoeveel slagen jullie gaan halen, en dan proberen jullie er precies zoveel te halen. Schoppen is altijd troef,
          en daar komt de naam vandaan. Ken je klaverjassen of bridge, dan voelen slagen en troef meteen vertrouwd.
        </p>

        <h2>Het doel</h2>
        <p>
          Bereik met je team als eerste het doel (500 of 250 punten). Punten krijg je door het bod van je team te halen, en
          je verliest punten als je het niet haalt of te veel extra slagen maakt.
        </p>

        <h2>Spelers en delen</h2>
        <ul>
          <li>Vier spelers: jij en de speler tegenover je vormen een team tegen de andere twee.</li>
          <li>Een gewoon spel van 52 kaarten. De aas is het hoogst: A, H, V, B, 10 tot en met 2.</li>
          <li>De gever deelt alle kaarten één voor één naar links, zodat iedereen er 13 heeft. Elke ronde schuift het geven één plaats naar links.</li>
        </ul>

        <h2>Het bieden</h2>
        <p>
          Als iedereen zijn kaarten heeft bekeken, zegt elke speler om de beurt hoeveel slagen hij verwacht te halen, van 0
          tot 13, te beginnen bij de speler links van de gever. Jouw bod en dat van je partner samen vormen het contract van
          je team.
        </p>
        <h3>Het bod 0 (Nil)</h3>
        <p>
          Een bod van 0, <strong>Nil</strong> genoemd, is bijzonder: het is de gok dat je geen enkele slag haalt. Lukt het,
          dan is het 100 punten waard, mislukt het, dan kost het 100. Het bod van je partner telt apart, en slagen die jij
          haalt, tellen daar niet bij.
        </p>
        <h3>Zo tel je je slagen</h3>
        <p>
          Tel azen en heren in de bijkleuren als waarschijnlijke slagen, hoge schoppen als slagen en elke extra schoppen in
          een lange schoppenkleur als mogelijke extra slag. Een korte bijkleur (twee kaarten of geen) kan slagen opleveren,
          omdat je met schoppen introeft zodra je die kleur niet meer hebt.
        </p>

        <h2>De slagen spelen</h2>
        <ol>
          <li>De speler links van de gever komt in de eerste slag uit met een willekeurige kaart, maar geen schoppen.</li>
          <li>Iedereen moet kleur bekennen als dat kan. Kun je dat niet, dan mag je elke kaart spelen, ook schoppen.</li>
          <li>De hoogste schoppen in de slag wint, of als er geen schoppen in zit, de hoogste kaart van de gevraagde kleur.</li>
          <li>Wie een slag wint, komt uit in de volgende.</li>
          <li>Met schoppen mag je pas uitkomen als schoppen <strong>gebroken</strong> is (op een andere kleur gespeeld), behalve als je alleen nog schoppen hebt.</li>
        </ol>

        <h2>Puntentelling</h2>
        <table className="compare">
          <thead>
            <tr><th>Resultaat</th><th>Punten</th></tr>
          </thead>
          <tbody>
            <tr><td>Team haalt zijn bod</td><td>+10 per gebode slag</td></tr>
            <tr><td>Elke extra slag (overslag)</td><td>+1</td></tr>
            <tr><td>Team haalt zijn bod niet</td><td>−10 per gebode slag</td></tr>
            <tr><td>Nil gehaald</td><td>+100</td></tr>
            <tr><td>Nil mislukt</td><td>−100</td></tr>
            <tr><td>Elke 10 verzamelde overslagen</td><td>−100</td></tr>
          </tbody>
        </table>
        <p>
          Een voorbeeld: biedt je team 5 en haalt het 7 slagen, dan krijgen jullie 50 + 2 = 52 punten en verzamelen jullie
          2 overslagen. Halen jullie er maar 4, dan verliezen jullie 50.
        </p>

        <h2>Strategie voor Spades</h2>
        <h3>Bied eerlijk en haal je bod</h3>
        <p>
          Een gemist bod kost veel meer dan een overslag. Bied bij twijfel iets te laag, maar niet zo laag dat de
          overslagen zich opstapelen.
        </p>
        <h3>Let op het bod van je partner</h3>
        <p>
          Heeft je partner hoog geboden, help dan door geen slagen af te pakken die hij kan winnen. Heeft hij Nil geboden,
          bescherm hem dan: speel hoge kaarten om de slagen te winnen die hij anders zou moeten nemen.
        </p>
        <h3>Tel de schoppen</h3>
        <p>
          Er zijn 13 schoppen. Onthoud hoeveel er al gespeeld zijn, zodat je weet wanneer je lage schoppen een winnaar is
          geworden.
        </p>
        <h3>Speel korte kleuren weg om later in te troeven</h3>
        <p>
          Ben je een korte bijkleur vroeg kwijt, dan kun je die kleur met schoppen introeven als er opnieuw in die
          kleur wordt uitgekomen.
        </p>
        <h3>Duik weg zodra je bod binnen is</h3>
        <p>
          Heeft je team zijn bod gehaald, speel dan laag en win niet meer slagen dan nodig, vooral als je bijna 10
          overslagen hebt.
        </p>
        <h3>Zet de tegenstanders nat</h3>
        <p>
          Heeft het andere team hoog geboden, dan kan elke slag die jij ze afpakt hun bod laten mislukken. Dat is soms meer
          waard dan een overslag vermijden.
        </p>

        <h2>Meer kaartspellen</h2>
        <p>
          Liever ieder voor zich? Probeer <Link href={p("/hearts")}>Hartenjagen</Link>, nog een slagenspel voor vier
          spelers waarin iedereen voor zichzelf speelt, of klassiek <Link href={p("/")}>Patience</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-hearts": {
    title: "Hartenjagen (Hearts) spelregels en uitleg",
    description:
      "Leer Hartenjagen (Hearts): kaarten doorgeven, harten breken, de schoppenvrouw, alle punten halen en strategieën om je eigen score zo laag mogelijk te houden.",
    h1: "Zo speel je Hartenjagen: regels, doorgeven, puntentelling en strategie",
    faq: [
      {
        q: "Wat is alle punten halen bij Hartenjagen?",
        a: "Alle harten en de schoppenvrouw in één ronde binnenhalen (in het Engels Shooting the Moon). In plaats van zelf 26 punten te krijgen, krijgt iedere andere speler er 26 en jij 0.",
      },
      {
        q: "Hoeveel is de schoppenvrouw waard bij Hartenjagen?",
        a: "13 punten, evenveel als alle harten samen. Elke hartenkaart is 1 punt waard.",
      },
      {
        q: "Wie komt bij Hartenjagen als eerste uit?",
        a: "Wie na het doorgeven de klaveren 2 heeft. Met die kaart moet die speler uitkomen.",
      },
      {
        q: "Wanneer mag je met harten uitkomen?",
        a: "Pas als harten gebroken is, dus als iemand een hartenkaart in een slag van een andere kleur heeft gespeeld omdat hij geen kleur kon bekennen. Heb je alleen nog harten, dan mag je er toch een uitkomen.",
      },
      {
        q: "Naar wie geef je bij Hartenjagen kaarten door?",
        a: "De richting wisselt: in de eerste ronde naar links, in de tweede naar rechts, in de derde naar de overkant, en in de vierde wordt niet doorgegeven. Daarna begint het opnieuw.",
      },
      {
        q: "Speel je Hartenjagen overal met dezelfde regels?",
        a: "Nee. In Nederland en Vlaanderen bestaan veel huisregels, zoals een andere waarde voor de schoppenvrouw of extra strafkaarten. Hier speel je de bekende variant uit Windows: harten 1 punt, schoppenvrouw 13 punten.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Hartenjagen (in het Engels Hearts) is een slagenspel waarin je zo weinig mogelijk wilt winnen. Elke hartenkaart
          die je binnenhaalt, kost een punt en de schoppenvrouw 13, dus het doel is ze te ontwijken, of, als je durft, ze
          allemaal te pakken en zo alle punten weg te geven.
        </p>

        <h2>Het doel</h2>
        <p>
          Heb de minste punten als iemand het doel bereikt (100 punten, of 50 in een kort spel). Bij Hartenjagen zijn
          punten slecht.
        </p>

        <h2>Spelers en delen</h2>
        <ul>
          <li>Vier spelers, iedereen speelt voor zichzelf.</li>
          <li>Een gewoon spel van 52 kaarten. De aas is het hoogst. Er is geen troef.</li>
          <li>Alle kaarten worden gedeeld, zodat iedereen er 13 heeft.</li>
        </ul>

        <h2>Kaarten doorgeven</h2>
        <p>
          Voor elke ronde kiest iedereen drie kaarten om aan een andere speler door te geven. De richting wisselt elke
          ronde:
        </p>
        <ol>
          <li>Naar links doorgeven.</li>
          <li>Naar rechts doorgeven.</li>
          <li>Naar de overkant doorgeven.</li>
          <li>Niet doorgeven: je houdt je eigen kaarten.</li>
        </ol>
        <p>Daarna begint de cyclus opnieuw. Geef kaarten door die je zouden schaden, zoals hoge schoppen of hoge harten.</p>

        <h2>De slagen spelen</h2>
        <ol>
          <li>Wie de <strong>klaveren 2</strong> heeft, komt daarmee uit in de eerste slag.</li>
          <li>Iedereen moet kleur bekennen als dat kan. Kun je dat niet, speel dan een willekeurige kaart.</li>
          <li>De hoogste kaart van de gevraagde kleur wint de slag. Wie wint, komt uit in de volgende.</li>
          <li>In de eerste slag mogen geen punten gespeeld worden (geen harten en niet de schoppenvrouw), behalve als je niets anders hebt.</li>
          <li>Met harten mag je pas uitkomen als de harten <strong>gebroken</strong> zijn: als iemand harten op een andere kleur heeft gespeeld. Heb je alleen nog harten, dan mag je er een uitkomen.</li>
        </ol>

        <h2>Puntentelling</h2>
        <table className="compare">
          <thead>
            <tr><th>Kaart</th><th>Punten</th></tr>
          </thead>
          <tbody>
            <tr><td>Elke hartenkaart</td><td>1</td></tr>
            <tr><td>Schoppenvrouw</td><td>13</td></tr>
            <tr><td>Elke andere kaart</td><td>0</td></tr>
          </tbody>
        </table>
        <p>
          Elke ronde zijn er 26 punten te verdelen. Aan het eind van de ronde telt elke speler de punten op in de slagen die
          hij heeft gewonnen.
        </p>
        <h3>Alle punten halen</h3>
        <p>
          Haalt een speler <strong>alle 13 harten en de schoppenvrouw</strong> binnen (in het Engels Shooting the Moon),
          dan krijgt hij 0 punten en iedere andere speler 26. Dat is riskant: mis je één hartenkaart, dan heb je zelf 25
          punten binnengehaald.
        </p>

        <h2>Strategie voor Hartenjagen</h2>
        <h3>Geef de gevaarlijke kaarten door</h3>
        <p>
          Schoppenaas en schoppenheer zijn gevaarlijk: ze kunnen gedwongen worden de vrouw te vangen. Geef ze door,
          behalve als je genoeg lage schoppen hebt om ze te beschermen. Hoge harten doorgeven is ook goed.
        </p>
        <h3>Maak een kleur renonce</h3>
        <p>
          Geef je alle kaarten van een korte kleur door, dan kun je punten in de slagen van anderen dumpen als er in die
          kleur wordt uitgekomen.
        </p>
        <h3>Bewaar lage kaarten voor later</h3>
        <p>
          Met lage kaarten kun je onder een winnende kaart wegduiken. Houd er in elke kleur een paar, zodat je laat in de
          ronde niet gedwongen wordt een slag vol harten te winnen.
        </p>
        <h3>Jaag de vrouw eruit</h3>
        <p>
          Heb je de schoppenvrouw niet en ook geen kaarten erboven, kom dan uit met lage schoppen. Wie de vrouw heeft, moet
          haar misschien in de slag van een ander spelen, of in de jouwe als je niet oplet.
        </p>
        <h3>Let op iemand die alle punten wil halen</h3>
        <p>
          Wint één speler elke hartenkaart, neem dan zelf een hartenkaart om hem te stoppen. Eén punt is veel beter dan 26.
        </p>

        <h2>Meer kaartspellen</h2>
        <p>
          Wil je een partner? Probeer <Link href={p("/spades")}>Spades</Link>, waarin je als team je slagen biedt. Voor een
          rustig spel in je eentje speel je <Link href={p("/freecell")}>FreeCell</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-mahjong": {
    title: "Mahjong spelregels: stenen en uitleg",
    description:
      "Leer Mahjong Solitaire: welke stenen vrij zijn, hoe je paren maakt, de kleuren, winden en draken, en strategieën om het hele bord leeg te spelen.",
    h1: "Zo speel je Mahjong: regels, stenen en strategie",
    faq: [
      {
        q: "Is Mahjong Solitaire hetzelfde als mahjong?",
        a: "Nee. Traditioneel mahjong is een spel voor vier personen, een beetje zoals Rummikub. Mahjong Solitaire gebruikt dezelfde stenen voor een puzzel voor één persoon waarin je paren maakt. Online bedoelen mensen met mahjong meestal deze solitaire-versie.",
      },
      {
        q: "Wanneer is een mahjongsteen vrij?",
        a: "Als er geen steen op ligt en de linker- of rechterkant (of allebei) vrij is. Een steen met buren aan beide kanten zit vast.",
      },
      {
        q: "Hoeveel stenen heeft Mahjong Solitaire?",
        a: "144 in sets met bloemen en seizoenen; hier zijn het er 136, met de 34 gewone soorten elk vier keer: drie kleuren van 1 tot 9, vier winden en drie draken.",
      },
      {
        q: "Is elk spel Mahjong te winnen?",
        a: "Elk spel op Zolitaire is te winnen: de stenen worden neergelegd door een gewonnen spel achterstevoren te spelen. Neem je paren in de verkeerde volgorde, dan kun je toch vastlopen, en dan kun je iets terugzetten of schudden.",
      },
      {
        q: "Wat gebeurt er als er geen paren meer zijn?",
        a: "Je kunt zetten terugzetten om een andere volgorde te proberen, of de overgebleven stenen schudden tot een nieuwe opstelling die nog leeg te spelen is.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Mahjong Solitaire (ook Mahjong Connect, Shanghai of gewoon Mahjong genoemd) is een puzzel voor één persoon met
          traditionele Chinese mahjongstenen. De stenen liggen in meerdere lagen op elkaar, en je speelt het bord leeg
          door paren vrije stenen te vinden.
        </p>

        <h2>Het doel</h2>
        <p>Haal alle stenen van het bord door gelijke paren te maken.</p>

        <h2>De stenen</h2>
        <p>Het spel heeft 136 stenen: 34 verschillende soorten, van elk vier.</p>
        <ul>
          <li><strong>Cirkels</strong> (stippen), van 1 tot 9.</li>
          <li><strong>Bamboe</strong> (stokjes), van 1 tot 9.</li>
          <li><strong>Karakters</strong> (Chinese cijfers), van 1 tot 9.</li>
          <li><strong>Winden</strong>: oost, zuid, west en noord.</li>
          <li><strong>Draken</strong>: rood, groen en wit.</li>
        </ul>
        <p>
          Twee stenen vormen een paar als ze precies dezelfde soort zijn: een cirkels 5 met een cirkels 5, de oostenwind
          met de oostenwind.
        </p>

        <h2>De opstelling</h2>
        <p>
          Zolitaire gebruikt een opstelling die we Lantaarn noemen: vier lagen stenen, breed onderaan en in het midden
          oplopend tot een kleine stapel. Hogere stenen bedekken delen van de stenen eronder, dus je werkt van boven en van
          de randen naar binnen.
        </p>

        <h2>De regels</h2>
        <h3>Vrije stenen</h3>
        <p>Een steen is vrij en kan worden weggenomen als:</p>
        <ul>
          <li>er geen steen op ligt, ook niet gedeeltelijk, en</li>
          <li>de linker- of rechterkant vrij is (aan die kant ligt in dezelfde laag geen steen direct ernaast).</li>
        </ul>
        <h3>Paren maken</h3>
        <p>Klik op twee vrije stenen van dezelfde soort, en ze verdwijnen allebei.</p>
        <h3>Als je vastzit</h3>
        <p>
          Zijn er geen vrije paren meer, dan kun je iets terugzetten en een andere volgorde proberen, of de overgebleven
          stenen schudden tot een nieuwe opstelling die nog leeg te spelen is.
        </p>

        <h2>Strategieën voor Mahjong</h2>
        <h3>Neem de stenen die het meest vrijmaken</h3>
        <p>
          Heb je de keus, haal dan stenen weg die andere blokkeren: stenen boven op een stapel en stenen aan het eind van
          lange rijen.
        </p>
        <h3>Open de lange rijen</h3>
        <p>De langste rijen hebben de meeste geblokkeerde stenen. Werk ze vanaf beide kanten af.</p>
        <h3>Tel de viertallen</h3>
        <p>
          Van elke soort zijn er precies vier stenen. Zijn er drie vrij, bedenk dan goed welke twee je neemt: de derde heb
          je misschien nodig voor de laatste, die ergens anders begraven ligt.
        </p>
        <h3>Begraaf geen paar</h3>
        <p>
          Liggen twee gelijke stenen op elkaar, dan krijg je de onderste pas vrij als er een andere van die soort is
          weggenomen. Neem de bovenste eerst weg met een andere partner.
        </p>
        <h3>Gebruik de hint als je vastzit</h3>
        <p>De hint stelt een paar voor waarna de meeste paren open blijven.</p>

        <h2>Meer spellen om te proberen</h2>
        <p>
          Hou je van paren maken? Probeer <Link href={p("/pyramid-solitaire")}>Piramide Patience</Link>, waarin kaarten
          per paar samen 13 zijn. Of ontspan met <Link href={p("/")}>klassiek Patience</Link>.
        </p>
      </>
    ),
  },
};
