import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import ContactForm from "@/components/ContactForm";
import { withRef } from "@/lib/ref";
import { localePath } from "../locales";
import type { Content } from "./types";

/**
 * Dutch pages. Written for how Dutch and Flemish players search, not word for word from English:
 * "patience" (with "Klondike", "Solitaire Turn 1 / Draw 1") on the home page, "Spider Solitaire"
 * with "2 kleuren" and "4 kleuren", "Piramide Patience", "Hartenjagen" for Hearts and "Mahjong
 * gratis". Informal je, and the card terms used in i18n/ui-nl.ts: stapel, aflegstapel,
 * eindstapels, kolommen, kleuren, slag, bod, troef, overslagen.
 */
const p = (path: string) => localePath("nl", path);

export const nl: Content = {
  "/": {
    title: "Patience 1 kaart (Turn 1) – klassieke Klondike",
    description:
      "Klassieke patience met 1 kaart (Solitaire Turn 1 / Draw 1) op rustig groen vilt over je hele scherm: onbeperkt terugzetten en hints, gratis en zonder account.",
    name: "Patience 1 kaart (Klondike Turn 1)",
    faq: [
      {
        q: "Is patience hetzelfde als Klondike?",
        a: "Ja. Klondike is de echte naam van het spel dat de meeste mensen gewoon patience of solitaire noemen: zeven kolommen, een stapel om van te trekken en vier eindstapels om te vullen. Spider, FreeCell en Piramide zijn ook patiencespellen, omdat je ze alleen speelt, maar elk heeft eigen regels.",
      },
      {
        q: "Wat betekent 1 kaart omdraaien?",
        a: "Van de stapel draai je telkens maar één kaart om. Zo kun je bij elke kaart in de stapel, en daardoor is dit de makkelijkste en rustigste variant. Bij patience met 3 kaarten draai je er drie tegelijk om en kun je alleen de bovenste spelen.",
      },
      {
        q: "Is elk spel patience te winnen?",
        a: "Nee. Sommige spellen zijn niet te winnen, hoe goed je ook speelt, omdat een kaart die je nodig hebt onder kaarten ligt die niet weg kunnen. Eén kaart omdraaien met onbeperkt vaak door de stapel, zoals hier, geeft je de beste kans.",
      },
      {
        q: "Hoe vaak mag ik door de stapel?",
        a: "Zo vaak je wilt. Is de stapel op, klik dan op de lege plek: de aflegstapel gaat dicht terug en je begint een nieuwe ronde.",
      },
      {
        q: "Mag elke kaart in een lege kolom?",
        a: "Nee. Alleen een heer, of een reeks die met een heer begint, mag in een lege kolom.",
      },
      {
        q: "Kan ik zetten terugzetten?",
        a: "Ja, onbeperkt. Je kunt elke zet terugdraaien tot het begin van het spel. Ctrl+Z (of Cmd+Z op een Mac) werkt ook.",
      },
      {
        q: "Kan ik hetzelfde spel nog eens spelen?",
        a: "Ja. Opnieuw start het huidige spel nog een keer, met alle kaarten op dezelfde plek, zodat je een andere aanpak kunt proberen.",
      },
      {
        q: "Moet ik iets downloaden of een account maken?",
        a: "Nee. Patience werkt in je browser op computer, tablet en telefoon, zonder installatie en zonder account.",
      },
    ],
    body: (
      <>
        <h1>Klassieke patience met 1 kaart</h1>
        <p className="lead">
          Patience met 1 kaart (in het Engels Solitaire Turn 1 of Draw 1) is Klondike op zijn rustigst: je draait de
          stapel kaart voor kaart om, dus elke kaart blijft bereikbaar. Veel mensen leerden het spel kennen op de eerste
          computer thuis. Hier ligt het op groen vilt over je hele scherm, met klassieke kaarten, onbeperkt vaak door de
          stapel en onbeperkt terugzetten. Zonder haast en zonder tijdslimiet.
        </p>
        <p>
          Sleep een kaart om hem te verplaatsen, of klik erop en hij springt naar de beste plek. Is de stapel leeg en
          liggen alle kaarten open, klik dan op <strong>Automatisch afmaken</strong> en de rest gaat vanzelf naar de
          eindstapels. Zin in meer uitdaging? Probeer{" "}
          <Link href={p("/solitaire-turn-3")}>patience met 3 kaarten</Link>.
        </p>

        <h2>Zo speel je patience</h2>
        <h3>Doel</h3>
        <p>
          Breng alle 52 kaarten naar de vier <strong>eindstapels</strong> rechtsboven. Elke eindstapel hoort bij één
          kleur en bouw je op volgorde op, van aas tot heer. Je wint als alle vier de eindstapels vol zijn.
        </p>
        <h3>Opstelling</h3>
        <p>
          De kaarten liggen in zeven <strong>kolommen</strong>. De eerste heeft één kaart, de tweede twee, en zo verder
          tot zeven. In elke kolom ligt alleen de onderste kaart open, de rest ligt dicht. De overige 24 kaarten vormen
          de <strong>stapel</strong> linksboven.
        </p>
        <GuideFigure name="solitaire-layout" locale="nl" />
        <h3>Regels</h3>
        <ul>
          <li>In de kolommen leg je <strong>aflopend</strong> en <strong>om en om rood en zwart</strong> aan: een rode 7 op een zwarte 8, een zwarte 6 op die rode 7.</li>
          <li>Je kunt een open kaart of een hele reeks verplaatsen, zolang de eerste kaart past op de plek waar je hem neerlegt.</li>
          <li>Komt een dichte kaart vrij, dan draait hij om.</li>
          <li>Alleen een heer (of een reeks die met een heer begint) mag in een lege kolom.</li>
          <li>Klik op de stapel om een kaart op de <strong>aflegstapel</strong> te leggen. De bovenste kaart van de aflegstapel kan naar de kolommen of naar een eindstapel.</li>
          <li>Is de stapel leeg, klik er dan op om de aflegstapel weer om te draaien. Je mag onbeperkt vaak door de stapel.</li>
          <li>De eindstapels bouw je op <strong>per kleur</strong>, te beginnen met de aas. Je kunt ook een kaart van een eindstapel terughalen als je hem in de kolommen nodig hebt.</li>
        </ul>
        <h3>Bediening</h3>
        <ul>
          <li><strong>Nieuw spel</strong> deelt nieuwe kaarten. <strong>Opnieuw</strong> start hetzelfde spel nog een keer.</li>
          <li><strong>Terug</strong> zet je laatste zet terug, zo vaak je wilt (Ctrl+Z / Cmd+Z).</li>
          <li><strong>Hint</strong> laat een zinnige zet zien als je vastzit.</li>
          <li>Het luidsprekericoon zet het geluid aan en uit.</li>
        </ul>

        <h2>Snelle tips</h2>
        <ol>
          <li><strong>Draai eerst dichte kaarten om.</strong> Lijken twee zetten even goed, kies dan de zet die een kaart omdraait.</li>
          <li><strong>Maak geen kolom leeg zonder heer om hem te vullen.</strong> Alleen een heer mag op de lege plek.</li>
          <li><strong>Leg kaarten niet te vroeg op de eindstapels.</strong> Hoge kaarten zijn in de kolommen vaak nuttiger.</li>
          <li><strong>Gebruik Terug om dingen uit te proberen.</strong> Probeer een route en zet hem terug als hij nergens heen leidt.</li>
        </ol>

        <h2>Patience met 1 kaart of 3 kaarten</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 kaart</th><th>3 kaarten</th></tr>
          </thead>
          <tbody>
            <tr><td>Kaarten van de stapel</td><td>Eén per keer</td><td>Drie tegelijk, alleen de bovenste is speelbaar</td></tr>
            <tr><td>Bereikbare kaarten in de stapel</td><td>Alle</td><td>Elke derde, tot je er een speelt</td></tr>
            <tr><td>Moeilijkheid</td><td>Makkelijker en rustiger</td><td>Moeilijker, vraagt om planning</td></tr>
            <tr><td>Ideaal voor</td><td>Beginners en snelle spelletjes</td><td>Ervaren spelers en de klassieke uitdaging</td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/solitaire-turn-3": {
    title: "Patience 3 kaarten (Turn 3) – gratis spelen",
    description:
      "Speel gratis patience met 3 kaarten (Solitaire Turn 3 / Draw 3): de klassieke, moeilijkere Klondike-variant, met onbeperkt terugzetten en zonder account.",
    name: "Patience 3 kaarten (Klondike met drie kaarten)",
    faq: [
      {
        q: "Wat is patience met 3 kaarten?",
        a: "Het is klassieke patience (Klondike) waarbij je de stapel per drie kaarten op de aflegstapel legt. Alleen de bovenste kaart is speelbaar, dus de kaarten eronder komen pas vrij als je de kaart erboven hebt gespeeld.",
      },
      {
        q: "Is het moeilijker dan met één kaart?",
        a: "Ja, duidelijk. Met één kaart kun je bij elke kaart in de stapel. Met 3 kaarten kun je per ronde maar bij elke derde, tenzij het spelen van een kaart de volgorde verschuift. Daardoor lopen meer spellen vast en moet je verder vooruit plannen.",
      },
      {
        q: "Is Draw 3 hetzelfde als Turn 3?",
        a: "Ja. Patience met 3 kaarten, 3 kaarten omdraaien, Klondike met 3 kaarten en in het Engels Turn 3 of Draw 3 zijn verschillende namen voor dezelfde regel: je draait telkens drie kaarten van de stapel om.",
      },
      {
        q: "Hoe vaak mag ik door de stapel?",
        a: "Onbeperkt. Is de stapel op, klik dan op de lege plek om de aflegstapel om te draaien en er nog een keer doorheen te gaan.",
      },
      {
        q: "Waarom is de volgorde in de stapel veranderd?",
        a: "Omdat je een kaart van de aflegstapel hebt gespeeld. Elke kaart die je eruit haalt, verandert welke kaarten in de volgende ronde bovenop komen. Dat is precies de kunst van patience met 3 kaarten: een kaart van de aflegstapel spelen kan de volgende keer een andere kaart bereikbaar maken.",
      },
      {
        q: "Draaide de patience van Windows 1 of 3 kaarten om?",
        a: "De oorspronkelijke patience van Windows draaide standaard 3 kaarten om, met de keuze om er maar 1 om te draaien. Daarom zien veel mensen patience met 3 kaarten als de ‘echte’ patience.",
      },
      {
        q: "Kan ik zetten terugzetten?",
        a: "Ja. Terugzetten is onbeperkt, ook als je van de stapel hebt getrokken, dus je kunt teruggaan en een andere route proberen. Ctrl+Z of Cmd+Z werkt ook.",
      },
    ],
    body: (
      <>
        <h1>Patience met 3 kaarten online spelen</h1>
        <p className="lead">
          Patience met 3 kaarten (in het Engels Solitaire Turn 3 of Draw 3) is de traditionele manier van spelen: de
          stapel gaat per drie kaarten naar de aflegstapel en alleen de bovenste is speelbaar. Veel mensen zijn ermee
          opgegroeid op Windows, en het spel beloont geduld en planning.
        </p>
        <p>
          Tafel, regels en bediening zijn hetzelfde als bij{" "}
          <Link href={p("/")}>patience met 1 kaart</Link>. Alleen de stapel werkt anders, maar dat verschil is groot.
        </p>

        <h2>Zo speel je patience met 3 kaarten</h2>
        <h3>Doel</h3>
        <p>Bouw met alle 52 kaarten de vier eindstapels op per kleur, van aas tot heer.</p>
        <h3>Opstelling</h3>
        <p>
          Zeven kolommen met één tot zeven kaarten, waarvan alleen de onderste open ligt. De overige 24 kaarten vormen
          de stapel.
        </p>
        <h3>Regels</h3>
        <ul>
          <li>Klik op de stapel om <strong>drie kaarten</strong> op de aflegstapel te leggen. Ze liggen in een waaier zodat je ze alle drie ziet, maar alleen de bovenste (de rechter) is speelbaar.</li>
          <li>Speel je de bovenste kaart, dan komt de kaart eronder vrij, enzovoort.</li>
          <li>Liggen er minder dan drie kaarten op de stapel, dan gaan de laatste kaarten naar de aflegstapel.</li>
          <li>Is de stapel leeg, klik er dan op om de aflegstapel om te draaien. Je mag onbeperkt vaak door de stapel.</li>
          <li>Verder is alles klassieke Klondike: in de kolommen leg je om en om rood en zwart aan, alleen heren mogen in lege kolommen en de eindstapels bouw je per kleur op vanaf de aas.</li>
        </ul>
        <GuideFigure name="solitaire-turn-3-waste" locale="nl" />

        <h2>Strategie voor patience met 3 kaarten</h2>
        <ol>
          <li><strong>Onthoud de stapel in de eerste ronde.</strong> Let op welke kaart in elk groepje van drie bovenop ligt. Verandert de volgorde niet, dan komen de volgende keer dezelfde kaarten.</li>
          <li><strong>Spelen van de aflegstapel verschuift de volgorde.</strong> Elke kaart die je van de aflegstapel haalt, verschuift de groepjes in de volgende ronde. Dat kan een begraven kaart die je nodig hebt naar boven halen, of een andere verstoppen die je juist wilde.</li>
          <li><strong>Tel voordat je speelt.</strong> Is de kaart die je zoekt de tweede in zijn groepje, dan kan een kaart die je eerder in die ronde van de aflegstapel speelt hem bovenop brengen.</li>
          <li><strong>Speel eerst de kolommen vrij.</strong> Net als bij 1 kaart is een dichte kaart omdraaien meestal meer waard dan elke andere zet.</li>
          <li><strong>Houd opties open in de kolommen.</strong> Een kaart in de kolommen laten in plaats van hem op een eindstapel te leggen, kan ruimte maken voor een kaart van de aflegstapel, en dat verandert meteen de volgorde van de stapel.</li>
          <li><strong>Terug is je vriend.</strong> Bij 3 kaarten kosten kleine fouten veel. Probeer een route en ga terug als je vastloopt.</li>
        </ol>

        <h2>Hoe moeilijk is patience met 3 kaarten?</h2>
        <p>
          Het is een flinke stap vergeleken met 1 kaart. In elke ronde blijven twee van de drie kaarten van de stapel
          verborgen, dus je kunt vastlopen terwijl de kaart die je nodig hebt in de stapel ligt. Je wint minder vaak dan
          met één kaart, en elke overwinning voelt verdiend. Het is dezelfde puzzel, met minder informatie en meer
          planning.
        </p>

        <h2>3 kaarten of 1 kaart</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>3 kaarten</th><th>1 kaart</th></tr>
          </thead>
          <tbody>
            <tr><td>Kaarten van de stapel</td><td>Drie, de bovenste is speelbaar</td><td>Eén</td></tr>
            <tr><td>Bereikbare kaarten in de stapel</td><td>Elke derde, verschuift als je speelt</td><td>Alle</td></tr>
            <tr><td>Moeilijkheid</td><td>Moeilijk</td><td>Makkelijker</td></tr>
            <tr><td>Spelen</td><td>Je bent hier</td><td><Link href={p("/")}>Patience met 1 kaart</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/spider-solitaire": {
    title: "Spider Solitaire – gratis online spelen",
    description:
      "Speel Spider Solitaire gratis online: de klassieker met 1 kleur, plus 2 en 4 kleuren. Reeksen van heer tot aas, onbeperkt terugzetten en hints, zonder account.",
    name: "Spider Solitaire",
    faq: [
      {
        q: "Is Spider met 1 kleur makkelijk?",
        a: "Het is de makkelijkste Spider-variant. Alle 104 kaarten zijn schoppen, dus elke kaart die qua waarde past, heeft ook de goede kleur, en de meeste spellen zijn te winnen als je zorgvuldig speelt.",
      },
      {
        q: "Hoe win je Spider Solitaire?",
        a: "Door in de kolommen acht complete reeksen van heer tot aas te bouwen. Elke complete reeks verdwijnt van de tafel, en als alle acht weg zijn, heb je gewonnen.",
      },
      {
        q: "Waarom kan ik niet meer delen?",
        a: "Elke kolom moet minstens één kaart hebben voordat je van de stapel kunt delen. Leg een kaart of reeks in de lege kolom en deel dan.",
      },
      {
        q: "Mag elke kaart in een lege kolom?",
        a: "Ja. Anders dan bij klassieke patience mag je bij Spider elke kaart of reeks in een lege kolom leggen, niet alleen een heer.",
      },
      {
        q: "Kan ik onbeperkt terugzetten?",
        a: "Ja. Terug zet zo veel zetten terug als je wilt, ook het delen van de stapel. Ctrl+Z (of Cmd+Z) werkt ook.",
      },
    ],
    body: (
      <>
        <h1>Spider Solitaire gratis online spelen</h1>
        <p className="lead">
          Spider Solitaire speel je met twee spellen kaarten en tien kolommen. Bouw reeksen van heer tot aas, en elke
          complete reeks verdwijnt van de tafel. Dit is de versie met 1 kleur, ideaal om mee te beginnen. Zin in meer?
          Probeer <Link href={p("/spider-solitaire-2-suits")}>2 kleuren</Link> of{" "}
          <Link href={p("/spider-solitaire-4-suits")}>4 kleuren</Link>.
        </p>

        <h2>Zo speel je Spider Solitaire</h2>
        <h3>Doel</h3>
        <p>Bouw acht complete reeksen van heer tot aas in één kleur. Ruim alle acht op en je hebt gewonnen.</p>
        <h3>Opstelling</h3>
        <p>
          104 kaarten worden over tien kolommen verdeeld: zes in elk van de eerste vier en vijf in de rest, met alleen de
          bovenste open. De andere 50 kaarten wachten op de stapel, voor vijf delingen van tien kaarten.
        </p>
        <GuideFigure name="spider-layout" locale="nl" />
        <h3>Regels</h3>
        <ul>
          <li>Leg een kaart op een kaart die één hoger is: een 6 op een 7.</li>
          <li>Een reeks kun je alleen in zijn geheel verplaatsen als hij helemaal in één kleur en op volgorde is. Bij Spider met 1 kleur geldt dat voor alle reeksen.</li>
          <li>Elke kaart of reeks mag in een lege kolom.</li>
          <li>Komt een dichte kaart vrij, dan draait hij om.</li>
          <li>Geen zetten meer? Klik op de stapel om op elke kolom één kaart te delen. Elke kolom moet daarvoor een kaart hebben.</li>
          <li>Een complete reeks van heer tot aas verdwijnt vanzelf van de tafel.</li>
        </ul>
        <h3>Bediening</h3>
        <ul>
          <li>Sleep een kaart of reeks, of klik erop en hij springt naar de beste plek.</li>
          <li><strong>Terug</strong> is onbeperkt, <strong>Hint</strong> laat een goede zet zien en <strong>Opnieuw</strong> speelt hetzelfde spel nog een keer.</li>
        </ul>

        <h2>Snelle tips</h2>
        <ol>
          <li><strong>Draai eerst dichte kaarten om.</strong> Die houden je tegen.</li>
          <li><strong>Maak vroeg een kolom leeg.</strong> Een lege kolom is de waardevolste plek in het spel.</li>
          <li><strong>Ruim op voor elke deling.</strong> De nieuwe kaarten komen op alle kolommen, dus doe eerst al je zetten.</li>
        </ol>

        <h2>1 kleur, 2 kleuren of 4 kleuren?</h2>
        <p>
          De regels blijven hetzelfde, alleen het aantal kleuren verandert. Met 1 kleur heeft elke passende kaart ook de
          goede kleur. Met 2 of 4 kleuren mag je nog steeds elke kaart op een hogere leggen, maar alleen reeksen in één
          kleur kun je samen verplaatsen en opruimen, dus je moet de kleuren uit elkaar halen.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 kleur</th><th>2 kleuren</th><th>4 kleuren</th></tr>
          </thead>
          <tbody>
            <tr><td>Moeilijkheid</td><td>Makkelijk tot gemiddeld</td><td>Uitdagend</td><td>Moeilijk</td></tr>
            <tr><td>Spelen</td><td>Deze pagina</td><td><Link href={p("/spider-solitaire-2-suits")}>Spider 2 kleuren</Link></td><td><Link href={p("/spider-solitaire-4-suits")}>Spider 4 kleuren</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/spider-solitaire-2-suits": {
    title: "Spider Solitaire 2 kleuren (2 Suits) gratis",
    description:
      "Speel Spider Solitaire met 2 kleuren (2 Suits) gratis: schoppen en harten, twee spellen kaarten, reeksen van heer tot aas. Met onbeperkt terugzetten en hints.",
    name: "Spider Solitaire 2 kleuren",
    faq: [
      {
        q: "Wat is Spider met 2 kleuren?",
        a: "Spider gespeeld met alleen schoppen en harten: 52 kaarten van elke kleur. De regels zijn hetzelfde als bij Spider met 1 kleur, maar alleen reeksen in één kleur kun je samen verplaatsen en opruimen.",
      },
      {
        q: "Is het veel moeilijker dan 1 kleur?",
        a: "Ja. In de helft van de gevallen heeft de kaart die qua waarde past de verkeerde kleur, dus reeksen raken gemengd en moet je ze uitzoeken. Voor veel spelers is 2 kleuren het leukste niveau: moeilijk, maar goed te winnen.",
      },
      {
        q: "Mag ik een hartenkaart op een schoppenkaart leggen?",
        a: "Ja, elke kaart mag op een kaart die één hoger is. Een gemengde reeks kun je alleen niet in zijn geheel verplaatsen, en alleen een reeks van heer tot aas in één kleur wordt opgeruimd.",
      },
      {
        q: "Hoeveel reeksen heb ik nodig om te winnen?",
        a: "Acht: vier complete reeksen schoppen en vier harten.",
      },
    ],
    body: (
      <>
        <h1>Spider Solitaire met 2 kleuren</h1>
        <p className="lead">
          Spider met 2 kleuren (Spider Solitaire 2 Suits) is de volgende stap na 1 kleur: schoppen en harten, twee
          spellen kaarten en tien kolommen. Je mag nog steeds elke kaart op een hogere leggen, maar alleen reeksen in één
          kleur bewegen samen, dus het spel draait erom de kleuren netjes gescheiden te houden.
        </p>

        <h2>Zo speel je Spider met 2 kleuren</h2>
        <h3>Doel</h3>
        <p>Bouw acht reeksen van heer tot aas, elk helemaal in schoppen of helemaal in harten. Elke complete reeks verdwijnt van de tafel.</p>
        <h3>Opstelling</h3>
        <p>
          104 kaarten (52 schoppen en 52 harten) worden over tien kolommen verdeeld: 54 op tafel, met de bovenste kaart
          van elke kolom open, en 50 op de stapel voor vijf delingen van tien kaarten.
        </p>
        <h3>Regels</h3>
        <ul>
          <li>Leg een kaart op een kaart die één hoger is, in welke kleur dan ook.</li>
          <li>Een reeks mag je alleen verplaatsen als hij in één kleur en op volgorde is.</li>
          <li>Elke kaart of reeks mag in een lege kolom.</li>
          <li>Deel van de stapel als je vastzit; elke kolom moet dan wel een kaart hebben.</li>
          <li>Een complete reeks van heer tot aas in één kleur verdwijnt vanzelf van de tafel.</li>
        </ul>

        <h2>Tips voor 2 kleuren</h2>
        <ol>
          <li><strong>Bouw zo veel mogelijk in dezelfde kleur.</strong> Harten op harten kun je later weer verplaatsen; harten op schoppen beweegt niet mee als deel van een reeks.</li>
          <li><strong>Gebruik lege kolommen om te sorteren.</strong> Parkeer kaarten in een lege kolom om een gemengde reeks uit elkaar te halen.</li>
          <li><strong>Een gemengde zet mag, als er een kaart door omgaat.</strong> Dichte kaarten vrijspelen is een rommelige reeks meestal waard.</li>
          <li><strong>Zet gerust terug.</strong> Probeer een zet en ga terug als hij niets oplevert.</li>
        </ol>

        <h2>Wanneer je van de stapel deelt</h2>
        <p>
          De stapel bevat vijf delingen van tien kaarten, één per kolom, en de teller Delingen laat zien hoeveel er nog
          over zijn. Een deling kan een reeks begraven waar je net aan bouwt. Doe daarom eerst alle nuttige zetten: draai
          dichte kaarten om, voeg reeksen van dezelfde kleur samen en vul elke lege kolom, want zolang er een kolom leeg is,
          kun je niet delen.
        </p>

        <h2>Andere Spider-varianten</h2>
        <p>
          Spider met 2 kleuren is het midden van de drie: een duidelijke stap verder dan 1 kleur, zonder de constante
          kleurbotsingen van 4 kleuren. Nieuw met Spider? Begin met <Link href={p("/spider-solitaire")}>1 kleur</Link>.
          Wil je de moeilijkste versie? Probeer <Link href={p("/spider-solitaire-4-suits")}>Spider Solitaire met 4 kleuren</Link>.
        </p>
      </>
    ),
  },

  "/spider-solitaire-4-suits": {
    title: "Spider Solitaire 4 kleuren (4 Suits) gratis",
    description:
      "Speel Spider Solitaire met 4 kleuren (4 Suits) gratis, de moeilijkste variant: alle vier de kleuren, twee spellen kaarten, onbeperkt terugzetten en hints.",
    name: "Spider Solitaire 4 kleuren",
    faq: [
      {
        q: "Hoe moeilijk is Spider met 4 kleuren?",
        a: "Het is de moeilijkste van de drie Spider-varianten: moeilijker dan 2 kleuren en veel moeilijker dan 1 kleur. Meestal heeft de kaart die qua waarde past de verkeerde kleur, dus lopen reeksen vast. Goede spelers winnen een flink deel van de spellen, maar lang niet allemaal.",
      },
      {
        q: "Is elk spel Spider met 4 kleuren te winnen?",
        a: "Nee. Sommige spellen zijn onoplosbaar, maar met onbeperkt terugzetten win je er veel meer dan je denkt.",
      },
      {
        q: "Wat is het verschil met Spider met 1 kleur?",
        a: "Alleen de kaarten. Spider met 4 kleuren gebruikt twee gewone spellen kaarten, Spider met 1 kleur 104 schoppen. De regels zijn gelijk, maar alleen reeksen in één kleur kun je samen verplaatsen en opruimen.",
      },
      {
        q: "Hoeveel reeksen heb ik nodig om te winnen?",
        a: "Acht complete reeksen, twee in elke kleur.",
      },
    ],
    body: (
      <>
        <h1>Spider Solitaire met 4 kleuren</h1>
        <p className="lead">
          Spider met 4 kleuren (Spider Solitaire 4 Suits) is de volle uitdaging: twee gewone spellen kaarten, alle vier
          de kleuren en tien kolommen. Elke zet telt, en een gewonnen spel Spider met 4 kleuren is iets om trots op te
          zijn.
        </p>

        <h2>Zo speel je Spider met 4 kleuren</h2>
        <h3>Doel</h3>
        <p>Bouw acht reeksen van heer tot aas, elk in één kleur. Elke complete reeks verdwijnt van de tafel.</p>
        <h3>Opstelling</h3>
        <p>
          Twee geschudde spellen kaarten: 54 kaarten in tien kolommen met de bovenste kaart open, en 50 op de stapel voor
          vijf delingen van tien kaarten.
        </p>
        <h3>Wat er verandert met vier kleuren</h3>
        <p>
          De regels zijn die van <Link href={p("/spider-solitaire-2-suits")}>Spider met 2 kleuren</Link>: elke kaart mag op een kaart die één hoger is, en elke kaart of reeks mag in een lege kolom. Anders zijn de kaarten. Met twee gewone spellen hebben drie van de vier kaarten die qua waarde passen de verkeerde kleur, dus ontstaan er snel gemengde reeksen. Die kun je niet in zijn geheel verplaatsen, en alleen een reeks van heer tot aas in één kleur verlaat de tafel.
        </p>

        <h2>Tips voor 4 kleuren</h2>
        <ol>
          <li><strong>Lege kolommen zijn alles.</strong> Met vier kleuren heb je ze nodig om gemengde reeksen uit elkaar te halen. Maak er vroeg een vrij en gebruik hem als werkplek.</li>
          <li><strong>Dezelfde kleur eerst.</strong> Passen twee kaarten, kies dan altijd die in dezelfde kleur.</li>
          <li><strong>Deel niet te vroeg.</strong> Elke deling begraaft je kolommen onder tien nieuwe kaarten. Doe eerst alle nuttige zetten.</li>
          <li><strong>Denk vooruit en zet terug.</strong> Met onbeperkt terugzetten wordt Spider met 4 kleuren van een gokspel een puzzel.</li>
        </ol>

        <h2>Een plan om Spider met 4 kleuren te winnen</h2>
        <ol>
          <li><strong>Opening:</strong> draai zo veel mogelijk dichte kaarten om en probeer voor de eerste deling een kolom leeg te maken.</li>
          <li><strong>Middenspel:</strong> gebruik lege kolommen om gemengde reeksen uit elkaar te halen en ze in één kleur opnieuw op te bouwen.</li>
          <li><strong>Voor elke deling:</strong> leg gemengde reeksen waar ze het minst in de weg zitten, want er vallen zo tien nieuwe kaarten op.</li>
          <li><strong>Eindspel:</strong> is de stapel op, dan maakt elke complete reeks ruimte vrij. Maak eerst de kleuren af die het verst zijn.</li>
        </ol>

        <h2>Andere Spider-varianten</h2>
        <p>
          Liever iets rustigers? Speel met <Link href={p("/spider-solitaire-2-suits")}>2 kleuren</Link> of de klassieke{" "}
          <Link href={p("/spider-solitaire")}>Spider met 1 kleur</Link>.
        </p>
      </>
    ),
  },

  "/freecell": {
    title: "FreeCell patience – gratis online spelen",
    description:
      "Speel FreeCell (FreeCell Solitaire) gratis: alle 52 kaarten open, vier vrije cellen en bijna elk spel is te winnen. Zonder download en zonder account.",
    name: "FreeCell",
    faq: [
      {
        q: "Is dit dezelfde FreeCell als op Windows?",
        a: "Ja. FreeCell werd onder deze naam bekend dankzij Windows, en de regels zijn precies hetzelfde.",
      },
      {
        q: "Is elk spel FreeCell te winnen?",
        a: "Bijna elk. Vrijwel elk spel is met het juiste plan te winnen; van de oorspronkelijke 32.000 spellen van Microsoft is er maar één nooit opgelost.",
      },
      {
        q: "Hoeveel kaarten kan ik tegelijk verplaatsen?",
        a: "Zo veel als je ook één voor één zou kunnen verplaatsen met de vrije cellen en lege kolommen: (vrije cellen + 1) × 2 voor elke lege kolom. Zolitaire laat je de hele reeks slepen als hij past.",
      },
      {
        q: "Wat mag er in een vrije cel?",
        a: "Elke losse kaart. Vrije cellen zijn tijdelijke parkeerplekken: gebruik er een om bij de kaart eronder te komen en speel de geparkeerde kaart daarna verder.",
      },
      {
        q: "Waarom gaan kaarten vanzelf naar de eindstapels?",
        a: "Kaarten gaan automatisch naar de eindstapels zodra ze in de kolommen niet meer nodig kunnen zijn. Dat scheelt klikken en kost je nooit een zet.",
      },
      {
        q: "Kan ik FreeCell met minder vrije cellen spelen?",
        a: "Ja. Met de tabbladen boven de tafel wissel je tussen vier, drie, twee en één vrije cel. De regels blijven gelijk, maar elke cel minder maakt het spel moeilijker.",
      },
      {
        q: "Is FreeCell hetzelfde als patience?",
        a: "Het is een patiencespel, maar anders dan Klondike: alle kaarten liggen open, er is geen stapel en je hebt vier vrije cellen. Het draait bijna helemaal om vaardigheid.",
      },
    ],
    body: (
      <>
        <h1>FreeCell gratis online spelen</h1>
        <p className="lead">
          FreeCell (FreeCell Solitaire), bekend van Windows, is het patiencespel waarin niets verborgen is. Alle 52
          kaarten liggen open, en vier vrije cellen geven je speelruimte. Bijna elk spel is te winnen, dus elk spel is een
          puzzel met een oplossing.
        </p>

        <h2>Zo speel je FreeCell</h2>
        <h3>Doel</h3>
        <p>Breng alle 52 kaarten naar de vier eindstapels, per kleur en van aas tot heer.</p>
        <h3>Opstelling</h3>
        <p>
          Alle kaarten worden open over acht kolommen verdeeld, zeven in de eerste vier en zes in de rest. De vier vrije
          cellen en de vier eindstapels zijn aan het begin leeg.
        </p>
        <GuideFigure name="freecell-layout" locale="nl" />
        <h3>Regels</h3>
        <ul>
          <li>In de kolommen leg je aflopend aan, om en om rood en zwart: een rode 8 op een zwarte 9.</li>
          <li>Elke losse kaart mag in een lege vrije cel.</li>
          <li>Elke kaart of reeks mag in een lege kolom.</li>
          <li>De eindstapels bouw je per kleur op, van aas tot heer.</li>
          <li>Je mag een reeks in één keer verplaatsen als je genoeg vrije cellen en lege kolommen hebt om hem kaart voor kaart te verplaatsen.</li>
        </ul>
        <h3>Bediening</h3>
        <ul>
          <li>Sleep de kaarten, of klik op een kaart en hij springt naar de beste plek.</li>
          <li><strong>Terug</strong> is onbeperkt, <strong>Hint</strong> stelt een zet voor en <strong>Opnieuw</strong> speelt het spel nog een keer.</li>
        </ul>

        <h2>Snelle tips</h2>
        <ol>
          <li><strong>Kijk voordat je zet.</strong> Zoek de azen op en plan hoe je ze vrijspeelt.</li>
          <li><strong>Houd de vrije cellen leeg.</strong> Elke bezette cel maakt de reeksen korter die je in één keer kunt verplaatsen.</li>
          <li><strong>Maak een kolom leeg.</strong> Die is meer waard dan twee vrije cellen.</li>
        </ol>

        <h2>Is FreeCell moeilijk?</h2>
        <p>
          FreeCell leer je snel en het heeft een van de beste winkansen van alle patiencespellen: bijna elk spel is
          oplosbaar. Het moeilijke is het plannen. Eén onbezonnen zet aan het begin kan je cellen vullen en je in een
          doodlopende straat brengen. Hou je van dit soort uitdaging, probeer dan daarna{" "}
          <Link href={p("/spider-solitaire-2-suits")}>Spider met 2 kleuren</Link>.
        </p>

        <h2>Hoeveel vrije cellen: 4, 3, 2 of 1?</h2>
        <p>
          Klassiek FreeCell heeft vier vrije cellen. Haal je er een paar weg, dan wordt hetzelfde spel flink moeilijker:
          je kunt minder kaarten tegelijk verplaatsen en hebt minder ruimte om de kolommen te ordenen. Wisselen doe je met
          de tabbladen boven de tafel.
        </p>
        <table className="compare">
          <thead>
            <tr><th>Vrije cellen</th><th>Moeilijkheid</th><th>Spelen</th></tr>
          </thead>
          <tbody>
            <tr><td>4</td><td>Klassiek: bijna elk spel te winnen</td><td>Deze pagina</td></tr>
            <tr><td>3</td><td>Iets moeilijker, de meeste spellen te winnen</td><td><Link href={p("/freecell-3-cells")}>FreeCell 3 cellen</Link></td></tr>
            <tr><td>2</td><td>Moeilijk: veel spellen te winnen, maar niet alle</td><td><Link href={p("/freecell-2-cells")}>FreeCell 2 cellen</Link></td></tr>
            <tr><td>1</td><td>Voor experts: veel spellen zijn niet te winnen</td><td><Link href={p("/freecell-1-cell")}>FreeCell 1 cel</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/freecell-3-cells": {
    title: "FreeCell 3 cellen (3 Cells) – gratis spelen",
    description:
      "Speel FreeCell met 3 vrije cellen (3 Cells) gratis: één cel minder dan in de klassieker, dus elke zet telt. Onbeperkt terugzetten en hints, zonder account.",
    name: "FreeCell 3 cellen",
    faq: [
      {
        q: "Hoe moeilijk is FreeCell met 3 vrije cellen?",
        a: "Maar een beetje moeilijker dan klassiek FreeCell. De meeste spellen blijven te winnen, maar je hebt minder speelruimte en fouten in de opening wegen zwaarder.",
      },
      {
        q: "Waarom kan ik minder kaarten tegelijk verplaatsen?",
        a: "Omdat een reeks kaart voor kaart via de vrije cellen verhuist. Met drie cellen en geen lege kolom zijn dat er hooguit vier; elke kaart die in een cel geparkeerd staat, verlaagt dat aantal.",
      },
      {
        q: "Worden mijn spellen met 3 cellen apart bijgehouden?",
        a: "Ja. Elke FreeCell-variant houdt eigen statistieken bij van gespeelde en gewonnen spellen, dus je score in klassiek FreeCell blijft ongemoeid.",
      },
      {
        q: "Kan ik terug naar 4 cellen?",
        a: "Altijd. Met de tabbladen boven de tafel kies je vier, drie, twee of één vrije cel.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 3 cellen</h1>
        <p className="lead">
          Klassiek FreeCell, alleen met één vrije cel minder. Het is de zachtste stap voorbij het origineel: de meeste
          spellen zijn nog te winnen, maar er is geen buffer meer voor een slordige zet, en uiterlijk halverwege merk je
          dat je een cel mist.
        </p>

        <h2>Wat FreeCell 3 cellen anders maakt dan gewoon FreeCell</h2>
        <p>
          De deling, de acht kolommen en alle regels komen ongewijzigd uit klassiek FreeCell; nieuw is alleen dat je drie
          vrije cellen hebt in plaats van vier. Die ene cel weegt zwaarder dan je denkt, want hij bepaalt hoe lange
          reeksen je in één zet mag verplaatsen. Ken je het spel nog niet? De regels staan op de pagina{" "}
          <Link href={p("/freecell")}>FreeCell</Link>.
        </p>

        <h2>Hoeveel kaarten verplaats je met 3 cellen?</h2>
        <p>
          Een reeks mag alleen in één keer verhuizen als je hem ook kaart voor kaart via lege cellen en kolommen zou
          kunnen verplaatsen. Met drie vrije cellen zijn dat er hooguit zo veel naar een andere kolom:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Lege kolommen</th><th>Kaarten per zet</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>4</td></tr>
            <tr><td>1</td><td>8</td></tr>
            <tr><td>2</td><td>16</td></tr>
            <tr><td>3</td><td>32</td></tr>
          </tbody>
        </table>
        <p>Elke kaart die in een cel ligt, verlaagt deze aantallen.</p>

        <h2>Strategie met 3 cellen</h2>
        <ol>
          <li><strong>Tel je cellen voor elke lange zet.</strong> Zonder lege kolom heeft een reeks van vier kaarten alle drie de cellen vrij nodig. Ligt daar ook maar één kaart, dan lukt de zet niet.</li>
          <li><strong>Parkeer geen kaart die je niet snel weer kwijtraakt.</strong> In klassiek FreeCell is een vastzittende kaart in een cel lastig; met drie cellen kost hij je een derde van je ruimte.</li>
          <li><strong>Werk vroeg naar een lege kolom toe.</strong> Die verdubbelt elke reeks die je kunt verplaatsen en maakt de ontbrekende cel ruimschoots goed.</li>
          <li><strong>Speel eerst azen en tweeën vrij.</strong> Het zijn de lage kaarten diep in lange kolommen die je cellen verstoppen; graaf ze vóór alles uit.</li>
        </ol>

        <h2>Is FreeCell 3 cellen te winnen?</h2>
        <p>
          De meeste spellen FreeCell 3 cellen zijn oplosbaar. Het verschil met de klassieker voel je in het middenspel,
          als lange reeksen moeten verhuizen en je ze door de ontbrekende cel in kleinere zetten moet opdelen. Win je
          gewoon FreeCell moeiteloos, dan is dit de logische volgende uitdaging.
        </p>

        <h2>Andere FreeCell-spellen</h2>
        <p>
          Speel <Link href={p("/freecell")}>klassiek FreeCell</Link> met vier vrije cellen, of waag je aan{" "}
          <Link href={p("/freecell-2-cells")}>2 cellen</Link> en <Link href={p("/freecell-1-cell")}>1 cel</Link>.
        </p>
      </>
    ),
  },

  "/freecell-2-cells": {
    title: "FreeCell 2 cellen (2 Cells) – gratis patience",
    description:
      "FreeCell met maar 2 vrije cellen (2 Cells) gratis: half zoveel ruimte als in de klassieker, een echte test van je planning. Met terugzetten en hints.",
    name: "FreeCell 2 cellen",
    faq: [
      {
        q: "Is elk spel FreeCell 2 cellen te winnen?",
        a: "Nee. De meeste vragen vanaf de eerste zet om een duidelijk plan, en in sommige liggen de lage kaarten zo diep dat je ze met twee cellen niet bereikt, wat je ook doet.",
      },
      {
        q: "Wat is de beste opening met 2 cellen?",
        a: "Zoek de kolom die je met de minste zetten leeg krijgt, vooral als er azen of tweeën in zitten. Een vroeg leeggemaakte kolom is meer waard dan beide vrije cellen.",
      },
      {
        q: "Hoeveel kaarten mag ik met 2 cellen tegelijk verplaatsen?",
        a: "Tot drie zonder lege kolom, zes met één lege kolom en twaalf met twee.",
      },
      {
        q: "Is 2 cellen moeilijker dan 3?",
        a: "Ja, en dat merk je. Met drie cellen zijn de meeste spellen te winnen; met twee moet je veel verder vooruitdenken.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 2 cellen</h1>
        <p className="lead">
          FreeCell met half zoveel parkeerruimte als normaal. Met maar twee vrije cellen red je een mislukte opening niet
          door kaarten heen en weer te schuiven: je moet de kaarten lezen, beslissen welke kolom je eerst leegmaakt en je
          aan je plan houden. Veel spellen zijn nog steeds te winnen, maar niet allemaal.
        </p>

        <h2>Wat FreeCell 2 cellen anders maakt dan het origineel</h2>
        <p>
          Op de vrije cellen na is alles zoals in klassiek FreeCell: dezelfde deling, dezelfde acht kolommen, dezelfde
          regels. Twee cellen in plaats van vier halveren je ruimte om de kolommen te ordenen en maken de reeksen die je
          mag verplaatsen korter. Wil je eerst de basisregels leren, lees ze dan op de{" "}
          <Link href={p("/freecell")}>FreeCell-pagina</Link>.
        </p>

        <h2>Hoeveel kaarten verplaats je met 2 cellen?</h2>
        <p>
          Meerdere kaarten tegelijk mag je alleen verplaatsen als het ook kaart voor kaart via lege cellen en kolommen
          zou kunnen. Met twee vrije cellen geeft dat deze maxima voor een zet naar een andere kolom:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Lege kolommen</th><th>Maximaal te verplaatsen kaarten</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>3</td></tr>
            <tr><td>1</td><td>6</td></tr>
            <tr><td>2</td><td>12</td></tr>
            <tr><td>3</td><td>24</td></tr>
          </tbody>
        </table>
        <p>Bezet je een van de cellen, dan dalen deze aantallen.</p>

        <h2>Strategie met 2 cellen</h2>
        <ol>
          <li><strong>Kies een kolom om leeg te maken en zet door.</strong> Met twee cellen is een lege kolom je echte werkplek: hij levert meer op dan beide cellen samen. Kies de kortste kolom of de kolom met de meeste lage kaarten.</li>
          <li><strong>Houd zo lang mogelijk één cel vrij.</strong> Zijn beide cellen vol, dan verplaats je alleen nog losse kaarten en kan het spel binnen een paar zetten vastlopen.</li>
          <li><strong>Bouw lange reeksen alleen waar ze kunnen blijven liggen.</strong> Een reeks van vijf kaarten verplaats je met twee cellen alleen met hulp van een lege kolom. Leg reeksen dus aan op kolommen die je later niet meer hoeft te verplaatsen.</li>
          <li><strong>Zet vroeg terug, niet pas aan het eind.</strong> Zijn beide cellen bezet en kan er geen kaart naar de eindstapels, ga dan terug naar de zet die de tweede cel vulde en probeer een andere route.</li>
        </ol>

        <h2>Is FreeCell 2 cellen te winnen?</h2>
        <p>
          FreeCell 2 cellen speelt als een spel op zich: veel partijen zijn met beleid te winnen, maar sommige niet,
          omdat er simpelweg te weinig ruimte is om de nodige kaarten uit te graven. Het beloont iedereen die bij de
          eerste blik op de tafel al de hele partij uitstippelt.
        </p>

        <h2>Meer FreeCell-varianten</h2>
        <p>
          Terug naar <Link href={p("/freecell")}>klassiek FreeCell</Link> met vier vrije cellen, of probeer{" "}
          <Link href={p("/freecell-3-cells")}>3 cellen</Link> en <Link href={p("/freecell-1-cell")}>1 cel</Link>.
        </p>
      </>
    ),
  },

  "/freecell-1-cell": {
    title: "FreeCell 1 cel (1 Cell) – patience voor experts",
    description:
      "FreeCell met maar één vrije cel (1 Cell) gratis: de moeilijkste variant, voor experts. Dezelfde deling, dezelfde regels. Terugzetten en hints inbegrepen.",
    name: "FreeCell 1 cel",
    faq: [
      {
        q: "Is FreeCell met 1 cel te winnen?",
        a: "Sommige spellen wel, met heel precies spel, maar veel helemaal niet. Het is meer een uitdaging voor ervaren spelers dan een spel om bij te ontspannen.",
      },
      {
        q: "Hoeveel kaarten kan ik met 1 cel tegelijk verplaatsen?",
        a: "Twee zonder lege kolom, vier met één lege kolom. Is de cel bezet, dan verplaats je zonder lege kolom alleen nog losse kaarten.",
      },
      {
        q: "Is FreeCell met 1 cel de moeilijkste variant?",
        a: "Van de vier varianten op Zolitaire wel. Het makkelijkst is klassiek FreeCell met vier cellen, daarna volgen 3, 2 en 1 cel.",
      },
      {
        q: "Waar begin ik als 1 cel te moeilijk is?",
        a: "Kies met de tabbladen boven de tafel eerst FreeCell 2 cellen of 3 cellen, en kom terug als je daar geregeld wint.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 1 cel</h1>
        <p className="lead">
          Het moeilijkste FreeCell: één enkele vrije cel en verder geen speelruimte. Bijna elke zet moet je vooruit
          plannen, veel spellen zijn helemaal niet te winnen, en een overwinning hier is een echte prestatie. Deze
          variant is voor iedereen die het klassieke spel door en door kent.
        </p>

        <h2>FreeCell 1 cel vergeleken met klassiek FreeCell</h2>
        <p>
          Deling en regels zijn die van klassiek FreeCell; alleen de vrije cellen krimpen van vier naar één. Het gaat
          dan niet meer om ruimte beheren, maar om precies de volgorde van zetten te vinden die die ene plek vrij houdt.
          De volledige regels staan op de pagina over <Link href={p("/freecell")}>FreeCell</Link>.
        </p>

        <h2>Hoeveel kaarten verplaats je met 1 cel?</h2>
        <p>
          Of een reeks in zijn geheel mag verhuizen, hangt ervan af of je hem ook kaart voor kaart via lege cellen en
          kolommen zou kunnen verplaatsen. Met één vrije cel zijn dat er naar een andere kolom hooguit:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Lege kolommen</th><th>Kaarten tegelijk</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>2</td></tr>
            <tr><td>1</td><td>4</td></tr>
            <tr><td>2</td><td>8</td></tr>
            <tr><td>3</td><td>16</td></tr>
          </tbody>
        </table>
        <p>Ligt er al een kaart in de cel, dan gelden lagere aantallen.</p>

        <h2>Strategie met 1 cel</h2>
        <ol>
          <li><strong>Zie de cel als tussenstap, niet als opslag.</strong> Leg er alleen een kaart in als dat meteen een zet mogelijk maakt, en bedenk vooraf hoe hij er weer uit komt.</li>
          <li><strong>Lege kolommen beslissen alles.</strong> Met één cel is een lege kolom je enige echte werkplek. De meeste overwinningen beginnen met vroeg een kolom leegmaken en die vrijhouden.</li>
          <li><strong>Lees eerst de hele deling.</strong> Zoek uit waar de azen en tweeën begraven liggen en tel hoeveel kaarten erop liggen. Begin met de kolom die het meeste vrijspeelt.</li>
          <li><strong>Gebruik Terug om uit te proberen.</strong> Speel een reeks zetten tot het eind en ga dan terug naar de laatste echte beslissing. Zo los je spellen met één cel op.</li>
        </ol>

        <h2>Is FreeCell 1 cel te winnen?</h2>
        <p>
          FreeCell 1 cel is een denkspel voor experts. Sommige spellen kraak je met exact spel, maar veel zijn
          onoplosbaar, hoe goed je ook speelt. Lijkt een spel na een paar pogingen hopeloos, dan is het dat misschien ook:
          begin een nieuw spel of warm je op met 2 of 3 cellen.
        </p>

        <h2>Andere FreeCell-spellen</h2>
        <p>
          Speel <Link href={p("/freecell")}>klassiek FreeCell</Link> met vier vrije cellen, of ga een stap terug naar{" "}
          <Link href={p("/freecell-3-cells")}>3 cellen</Link> of <Link href={p("/freecell-2-cells")}>2 cellen</Link>.
        </p>
      </>
    ),
  },

  "/pyramid-solitaire": {
    title: "Piramide Patience (Pyramid Solitaire) gratis",
    description:
      "Speel Piramide Patience (Pyramid Solitaire) gratis: maak paren die samen 13 zijn om de piramide af te breken, met 1, 3 of onbeperkt keer door de stapel.",
    name: "Piramide Patience",
    faq: [
      {
        q: "Welke kaarten zijn samen 13?",
        a: "Aas (1) en vrouw (12), 2 en boer (11), 3 en 10, 4 en 9, 5 en 8, 6 en 7. De heer telt in zijn eentje 13 en gaat zonder partner weg.",
      },
      {
        q: "Hoe vaak mag ik door de stapel?",
        a: "Dat kies je zelf: 1 keer, 3 keer (de gebruikelijke regel) of onbeperkt, met de tabbladen boven de tafel.",
      },
      {
        q: "Moet ik de stapel leegspelen om te winnen?",
        a: "Nee. Je wint zodra alle 28 kaarten van de piramide weg zijn.",
      },
      {
        q: "Is Piramide Patience moeilijk?",
        a: "Het is een van de lastigere patiencespellen, vooral als je maar één keer door de stapel mag. Met onbeperkt vaak door de stapel win je veel meer spellen.",
      },
      {
        q: "Is elk spel Piramide te winnen?",
        a: "Nee. In sommige spellen bedekt een kaart precies de kaarten die ze nodig heeft, hoe je ook speelt. Terugzetten en vaker door de stapel helpen je vaker te winnen, maar niet altijd.",
      },
    ],
    body: (
      <>
        <h1>Piramide Patience gratis online spelen</h1>
        <p className="lead">
          Piramide Patience (Pyramid Solitaire) is snel, simpel en verrassend verraderlijk: haal paren kaarten weg die
          samen 13 zijn, tot de piramide verdwenen is. Kies 1, 3 of onbeperkt keer door de stapel.
        </p>

        <h2>Zo speel je Piramide Patience</h2>
        <h3>Doel</h3>
        <p>Haal alle 28 kaarten van de piramide weg.</p>
        <h3>Opstelling</h3>
        <p>
          28 kaarten liggen open in een piramide van zeven rijen, en elke kaart overlapt twee kaarten van de rij erboven.
          De overige 24 kaarten vormen de stapel.
        </p>
        <GuideFigure name="pyramid-layout" locale="nl" />
        <h3>Regels</h3>
        <ul>
          <li>Haal twee vrije kaarten weg die samen 13 zijn. De aas telt 1, de boer 11 en de vrouw 12.</li>
          <li>De heer telt 13 en gaat daarom alleen weg.</li>
          <li>Een kaart van de piramide is vrij als er geen kaart meer op ligt.</li>
          <li>Klik op de stapel om een kaart op de aflegstapel te leggen. De bovenste kaart van de aflegstapel kan een paar vormen met een vrije kaart van de piramide.</li>
          <li>Is de stapel op, draai dan de aflegstapel om als je nog rondes over hebt.</li>
        </ul>
        <h3>Bediening</h3>
        <ul>
          <li>Klik op twee kaarten om ze als paar weg te halen, of sleep de ene op de andere. Klik op een heer om hem weg te halen.</li>
          <li><strong>Terug</strong> is onbeperkt, en <strong>Hint</strong> wijst een paar aan.</li>
        </ul>

        <h2>Snelle tips</h2>
        <ol>
          <li><strong>Kies paren die nieuwe kaarten vrijmaken.</strong> Een paar uit de piramide is meer waard dan een paar met de aflegstapel.</li>
          <li><strong>Werk aan beide kanten.</strong> Elke kaart wordt geblokkeerd door de twee kaarten uit de rij eronder die haar overlappen.</li>
          <li><strong>Onthoud de stapel.</strong> Die komt in elke ronde in dezelfde volgorde.</li>
          <li><strong>Bewaar een kaart op de aflegstapel als het kan.</strong> Komt zijn partner in de piramide zo vrij, wacht er dan op.</li>
        </ol>

        <h2>1 keer, 3 keer of onbeperkt</h2>
        <ul>
          <li><strong>1 keer:</strong> je gaat maar één keer door de stapel. De strengste regel en het moeilijkst te winnen.</li>
          <li><strong>3 keer:</strong> de aflegstapel wordt twee keer omgedraaid, voor drie keer door de stapel. De gebruikelijke regel.</li>
          <li><strong>Onbeperkt:</strong> draai de aflegstapel zo vaak om als je wilt. Het meest ontspannen spel en het best om te leren.</li>
        </ul>

        <h2>Waarom sommige spellen niet te winnen zijn</h2>
        <p>
          Piramide is een spel van verborgen blokkades. Een kaart zit voorgoed vast als ze zelf de kaarten bedekt waarmee
          ze een paar kan vormen: bijvoorbeeld een 6 die twee zevens overlapt, terwijl de andere twee zevens al weg zijn. Geen
          ronde door de stapel kan haar nog bevrijden. Daarom is de volgorde van de paren zo belangrijk: kijk voordat je een
          paar weghaalt welke kaarten het vrijmaakt en of hun partners nog in het spel zijn.
        </p>

        <h2>Paren die samen 13 zijn</h2>
        <table className="compare">
          <thead>
            <tr><th>Kaart</th><th>Past bij</th></tr>
          </thead>
          <tbody>
            <tr><td>Aas (1)</td><td>Vrouw (12)</td></tr>
            <tr><td>2</td><td>Boer (11)</td></tr>
            <tr><td>3</td><td>10</td></tr>
            <tr><td>4</td><td>9</td></tr>
            <tr><td>5</td><td>8</td></tr>
            <tr><td>6</td><td>7</td></tr>
            <tr><td>Heer (13)</td><td>Gaat alleen weg</td></tr>
          </tbody>
        </table>
        <p>
          Hou je van paren maken? Probeer <Link href={p("/mahjong")}>Mahjong</Link>. Zin in iets snellers? Speel <Link href={p("/tripeaks-solitaire")}>TriPeaks Patience</Link>: leg kaarten één hoger of lager en ruim drie pieken op.
        </p>
      </>
    ),
  },

  "/spades": {
    title: "Spades (Schoppen) – gratis kaartspel online",
    description:
      "Speel Spades gratis online met een computerpartner tegen twee computertegenstanders. Bied slagen, haal ze en speel tot 250 of 500 punten. Zonder account.",
    name: "Spades",
    faq: [
      {
        q: "Wat betekent Spades?",
        a: "Spades is Engels voor schoppen, de kleur die in dit spel altijd troef is. Ook in Nederland en Vlaanderen is het spel bekend onder zijn Engelse naam.",
      },
      {
        q: "Wat betekent een bod van 0?",
        a: "Een bod van 0 (Nil) is de belofte dat je geen enkele slag haalt. Lukt het, dan krijgt je team +100; haal je ook maar één slag, dan verliest het 100.",
      },
      {
        q: "Wat zijn overslagen?",
        a: "Slagen die je team boven zijn bod haalt (in het Engels bags). Elke overslag is 1 punt waard, maar elke 10 overslagen kosten je team 100 punten.",
      },
      {
        q: "Wie is mijn partner?",
        a: "De speler die tegenover je zit. Met de knop Spelers kies je wie op welke plek zit.",
      },
      {
        q: "Wanneer mag ik met schoppen uitkomen?",
        a: "Pas als schoppen gebroken is (iemand heeft schoppen op een andere kleur gespeeld) of als je alleen nog schoppen hebt.",
      },
      {
        q: "Kan ik tegen andere mensen spelen?",
        a: "Nog niet. Je speelt met een computerpartner tegen twee computertegenstanders.",
      },
      {
        q: "Hoeveel punten heb je nodig om Spades te winnen?",
        a: "500 is het standaardspel, 250 de kortere variant. Gaan beide teams in dezelfde ronde over het doel, dan wint de hoogste score; bij gelijkspel wordt er doorgespeeld.",
      },
      {
        q: "Kan ik Blind Nil bieden?",
        a: "Nee. Blind Nil (Nil bieden voordat je je kaarten bekijkt) is een huisregel aan sommige tafels. Hier is er alleen de gewone Nil.",
      },
    ],
    body: (
      <>
        <h1>Spades gratis online spelen</h1>
        <p className="lead">
          Spades is het klassieke kaartspel voor partners: bied hoeveel slagen jij en je partner gaan halen, en maak dat
          bod waar. Schoppen is altijd troef. Speel met een computerpartner tegen twee tegenstanders, tot 250 of 500
          punten.
        </p>

        <h2>Zo speel je Spades</h2>
        <h3>Doel</h3>
        <p>Bereik met je team als eerste 500 punten (of 250 in een kort spel) door jullie biedingen waar te maken.</p>

        <h3>Kaarten en troef</h3>
        <p>
          Een gewoon spel van 52 kaarten, 13 voor iedere speler. De aas is de hoogste kaart, de 2 de laagste. Schoppen is
          altijd troef: elke schoppen slaat elke kaart van een andere kleur.
        </p>

        <h3>Het bieden</h3>
        <ul>
          <li>Iedereen krijgt 13 kaarten en biedt hoeveel slagen hij verwacht te halen, van 0 tot 13.</li>
          <li>Jouw bod en dat van je partner vormen samen het contract van je team.</li>
          <li>Een bod van 0 (Nil) is de belofte om geen enkele slag te halen: +100 als het lukt, −100 als het misgaat.</li>
        </ul>
        <h3>Het spel</h3>
        <ul>
          <li>Beken kleur als je kunt. Kun je dat niet, speel dan een willekeurige kaart, ook schoppen.</li>
          <li>De hoogste schoppen wint de slag; ligt er geen schoppen, dan wint de hoogste kaart van de gevraagde kleur.</li>
          <li>Met schoppen mag je pas uitkomen als schoppen gebroken is, tenzij je alleen nog schoppen hebt.</li>
        </ul>
        <h3>Puntentelling</h3>
        <ul>
          <li>Bod gehaald: 10 punten per geboden slag, +1 voor elke overslag.</li>
          <li>Bod niet gehaald: −10 punten per geboden slag.</li>
          <li>Elke 10 overslagen: −100.</li>
        </ul>

        <h2>Voorbeelden van de puntentelling</h2>
        <table className="compare">
          <thead>
            <tr><th>Je team</th><th>Punten</th></tr>
          </thead>
          <tbody>
            <tr><td>Biedt 5 (3 + 2) en haalt 7 slagen</td><td>+52 en 2 overslagen</td></tr>
            <tr><td>Biedt 6 en haalt 5 slagen</td><td>−60</td></tr>
            <tr><td>Jij biedt Nil en haalt geen slag; je partner biedt 4 en haalt 4</td><td>+140</td></tr>
            <tr><td>Jij biedt Nil maar haalt er 2; je partner biedt 4 en haalt 4</td><td>−58 en 2 overslagen</td></tr>
          </tbody>
        </table>
        <p>Slagen van een Nil-speler tellen nooit mee voor het bod van zijn partner. Ze worden alleen overslagen.</p>

        <h2>Zo verloopt een ronde</h2>
        <p>
          De gever schuift elke ronde één plek naar links op. De speler links van de gever biedt als eerste, daarna de
          anderen op volgorde, en dezelfde speler komt uit voor de eerste slag.
        </p>

        <h2>Snelle tips</h2>
        <ol>
          <li><strong>Tel je zekere slagen.</strong> Azen, goed beschermde heren en hoge schoppen.</li>
          <li><strong>Help je partner.</strong> Biedt je partner hoog, pak dan geen slagen af; biedt je partner 0, bescherm die dan.</li>
          <li><strong>Duik weg zodra je bod binnen is.</strong> Extra slagen worden overslagen.</li>
          <li><strong>Houd de overslagen in de gaten.</strong> Bij 7 of 8 kun je beter een slag meer bieden dan de straf riskeren.</li>
        </ol>
        <p>
          Liever ieder voor zich? Speel <Link href={p("/hearts")}>Hartenjagen</Link>.
        </p>
      </>
    ),
  },

  "/hearts": {
    title: "Hartenjagen (Hearts) – gratis kaartspel",
    description:
      "Speel Hartenjagen (Hearts) gratis tegen drie computerspelers. Geef drie kaarten door, ontloop de harten en de schoppenvrouw, of pak in één keer alle punten.",
    name: "Hartenjagen (Hearts)",
    faq: [
      {
        q: "Hoe win je bij Hartenjagen?",
        a: "Door de minste punten te hebben als iemand de grens haalt (100 punten, of 50 in een kort spel). Elke hartenkaart die je krijgt telt 1 punt, de schoppenvrouw 13.",
      },
      {
        q: "Wat betekent alle punten pakken?",
        a: "Alle 13 harten en de schoppenvrouw in dezelfde ronde halen (in het Engels shoot the moon). Jij krijgt 0 punten en alle anderen krijgen er 26.",
      },
      {
        q: "Naar welke kant geef ik kaarten door?",
        a: "Naar links, dan naar rechts, dan naar de overkant, dan wordt er niet doorgegeven, en daarna begint het weer van voren.",
      },
      {
        q: "Wie komt als eerste uit?",
        a: "Wie na het doorgeven klaveren 2 heeft, en die moet met die kaart uitkomen.",
      },
      {
        q: "Wanneer mag ik met harten uitkomen?",
        a: "Als er al een hartenkaart op een andere kleur is gespeeld (de harten zijn gebroken), of als je alleen nog harten hebt.",
      },
      {
        q: "Met hoeveel spelers speel je Hartenjagen?",
        a: "Met vier, ieder voor zich. Hier speel je tegen drie computerspelers en kies je zelf wie dat zijn.",
      },
      {
        q: "Is Hartenjagen hetzelfde als Hearts en Black Lady?",
        a: "Ja. Hearts is de Engelse naam, en Black Lady is een andere Engelse naam, naar de schoppenvrouw. Black Maria is een Britse verwant met extra strafkaarten.",
      },
    ],
    body: (
      <>
        <h1>Hartenjagen gratis online spelen</h1>
        <p className="lead">
          Hartenjagen (Hearts) is het slagenspel waarin slagen slecht nieuws zijn. Ontloop de harten en de
          schoppenvrouw, of pak ze in één keer allemaal. Speel tegen drie computerspelers, tot 100 of 50 punten.
        </p>

        <h2>Zo speel je Hartenjagen</h2>
        <h3>Doel</h3>
        <p>De minste punten hebben als iemand de grens haalt.</p>
        <h3>Doorgeven</h3>
        <p>
          Elke ronde kies je drie kaarten om door te geven: naar links, dan naar rechts, dan naar de overkant, en daarna
          een ronde niet. Geef de kaarten door die jou kunnen schaden, zoals de schoppenvrouw of hoge harten.
        </p>
        <h3>Het spel</h3>
        <ul>
          <li>Klaveren 2 komt uit voor de eerste slag.</li>
          <li>Beken kleur als je kunt; zo niet, speel dan een willekeurige kaart.</li>
          <li>De hoogste kaart van de gevraagde kleur wint de slag. Er is geen troef.</li>
          <li>In de eerste slag speel je geen strafkaarten, tenzij je geen andere keus hebt.</li>
          <li>Met harten mag je pas uitkomen als de harten gebroken zijn.</li>
        </ul>
        <h3>Puntentelling</h3>
        <ul>
          <li>Elke hartenkaart: 1 punt. De schoppenvrouw: 13 punten.</li>
          <li>Pak je alle punten (alle 26), dan krijgen in plaats daarvan alle anderen er 26.</li>
        </ul>

        <h2>Strategie bij het doorgeven</h2>
        <p>De drie kaarten die je doorgeeft, bepalen de hele ronde. Geef ze dus door met een plan.</p>
        <ul>
          <li><strong>Geef schoppenaas en schoppenheer door</strong> als je weinig schoppen hebt. Allebei kunnen ze de slag winnen waarin de schoppenvrouw valt.</li>
          <li><strong>Houd de schoppenvrouw</strong> als je vier of meer lagere schoppen hebt om haar achter te verstoppen.</li>
          <li><strong>Maak een kleur renonce.</strong> Geef je je laatste twee of drie klaveren of ruiten door, dan kun je eerder harten kwijt.</li>
          <li><strong>Lees wat je krijgt.</strong> De kaarten die je doorgegeven krijgt zijn gemarkeerd: ze verraden wat die speler kwijt wilde.</li>
        </ul>

        <h2>Snelle tips</h2>
        <ol>
          <li><strong>Tel de punten.</strong> Elke ronde zijn er 26. Zijn de schoppenvrouw en de meeste harten weg, dan kun je veilig slagen halen.</li>
          <li><strong>Kom uit met lage schoppen om de schoppenvrouw te laten vallen,</strong> als je haar zelf niet hebt.</li>
          <li><strong>Voorkom dat iemand alle punten pakt</strong> door zelf een hartenkaart te nemen.</li>
        </ol>

        <h2>Hartenjagen, Hearts en de Windows-klassieker</h2>
        <p>
          Hartenjagen is een van de populairste kaartspellen ter wereld: vier spelers, een gewoon spel van 52 kaarten en
          geen partners. In het Engels heet het Hearts of Black Lady, naar de schoppenvrouw, en veel mensen speelden het
          voor het eerst op Windows. Aan keukentafels in Nederland en Vlaanderen bestaan veel huisregels, zoals een andere
          waarde voor de schoppenvrouw; hier gelden de bekende internationale regels: drie kaarten doorgeven, klaveren 2
          komt uit en de harten moeten gebroken zijn voordat je ermee uitkomt.
        </p>

        <h2>Je tegenstanders</h2>
        <p>
          Met de knop Spelers kies je tegen wie je speelt: uit acht personages, zoals Robert, gepensioneerd leraar, en
          Margaret, kampioen van de bridgeclub. Speel tot 100 punten voor een volledige partij of tot 50 voor een korte.
        </p>
        <p>
          Liever met een partner? Probeer <Link href={p("/spades")}>Spades</Link>.
        </p>
      </>
    ),
  },

  "/mahjong": {
    title: "Mahjong gratis spelen – Mahjong Solitaire",
    description:
      "Speel Mahjong Solitaire, ook wel Shanghai genoemd, gratis online: zoek paren van vrije, gelijke stenen tot het bord leeg is. Elk spel is op te lossen.",
    name: "Mahjong Solitaire",
    faq: [
      {
        q: "Welke stenen mag ik pakken?",
        a: "Vrije stenen: stenen waar geen andere steen op ligt en waarvan de linker- of rechterkant vrij is.",
      },
      {
        q: "Is elk spel te winnen?",
        a: "Ja. Elk spel is zo opgebouwd dat het leeg te spelen is, maar als je paren in een ongelukkige volgorde pakt, kun je toch vastlopen.",
      },
      {
        q: "Wat als er geen paren meer zijn?",
        a: "Zet iets terug om een andere volgorde te proberen, of klik op Schudden: de overgebleven stenen worden dan zo opnieuw neergelegd dat het spel nog te winnen is.",
      },
      {
        q: "Hoeveel stenen heeft Mahjong Solitaire?",
        a: "136: vier exemplaren van 34 verschillende stenen (27 getalstenen, 4 winden en 3 draken).",
      },
      {
        q: "Is er een tijdslimiet?",
        a: "Nee. De klok laat alleen zien hoe lang een spel duurde. Neem voor elke zet zo veel tijd als je wilt.",
      },
    ],
    body: (
      <>
        <h1>Mahjong Solitaire gratis online spelen</h1>
        <p className="lead">
          Mahjong Solitaire (vaak gewoon Mahjong genoemd) is een ontspannend legspel: zoek paren van gelijke, vrije
          stenen en ruim het bord laag voor laag op. Hier is elk spel op te lossen.
        </p>

        <h2>Zo speel je Mahjong</h2>
        <h3>Doel</h3>
        <p>Haal alle 136 stenen in gelijke paren van het bord.</p>
        <h3>Regels</h3>
        <ul>
          <li>Klik op twee gelijke vrije stenen om ze weg te halen.</li>
          <li>Een steen is vrij als er niets op ligt en zijn linker- of rechterkant vrij is.</li>
          <li>De stenen moeten precies gelijk zijn: hetzelfde getal en dezelfde kleur, of dezelfde wind of draak.</li>
          <li>Zit je vast? Zet iets terug, vraag een hint of schud de overgebleven stenen.</li>
        </ul>
        <h3>De stenen</h3>
        <p>
          Drie kleuren met de getallen 1 tot en met 9 (cirkels, bamboe en karakters), vier winden en drie draken, elk vier
          keer: samen 136 stenen.
        </p>
        <p>Bloem- en seizoenstenen zitten er niet in, dus elke steen past alleen bij zijn exacte tweeling.</p>
        <ul>
          <li><strong>Cirkels</strong> (ook stippen of munten genoemd): één tot negen cirkels.</li>
          <li><strong>Bamboe</strong> (of stokken): één tot negen stokjes. De bamboe 1 is getekend als een vogel.</li>
          <li><strong>Karakters</strong>: de Chinese getallen 一 tot 九 boven het rode teken 萬.</li>
          <li><strong>Winden</strong>: oost 東, zuid 南, west 西 en noord 北.</li>
          <li><strong>Draken</strong>: rood 中, groen 發 en wit, een effen steen met een blauwe rand.</li>
        </ul>
        <p>
          De <Link href={p("/guides/how-to-play-mahjong")}>uitleg van Mahjong Solitaire</Link> bespreekt elke steen in detail.
        </p>

        <h2>Het bord: vier lagen, één Lantaarn</h2>
        <p>
          Elk spel gebruikt dezelfde opstelling, de Lantaarn: vier lagen stenen, onderaan het breedst, met een klein
          torentje in het midden. De vorm blijft gelijk, maar de stenen worden elke keer opnieuw verdeeld, dus geen spel
          speelt hetzelfde.
        </p>
        <p>
          Twee tellers onder het bord helpen je. <strong>Stenen</strong> laat zien hoeveel er nog weg moeten.{" "}
          <strong>Paren</strong> laat zien hoeveel passende paren er op dit moment vrij liggen. Zakt dat naar één of
          twee, neem dan de tijd en kies zorgvuldig.
        </p>

        <h2>Mahjong Solitaire, Shanghai en Mahjong</h2>
        <p>
          Het legspel heeft veel namen: Mahjong Solitaire, Shanghai, Mahjong-paren of gewoon Mahjong. Steeds gaat het om
          dit spel voor één persoon waarin je paren wegspeelt. Traditioneel Mahjong is iets anders: een Chinees spel voor
          vier personen waarin je stenen trekt en weglegt om een winnende hand te vormen, een beetje zoals bij
          Rummikub. De stenen zijn hetzelfde, de spellen niet.
        </p>

        <h2>Snelle tips</h2>
        <ol>
          <li><strong>Maak eerst de hoge stapels vrij.</strong> De stenen eronder zitten vast tot de bovenste weg zijn.</li>
          <li><strong>Werk lange rijen van beide kanten af.</strong></li>
          <li><strong>Liggen er drie gelijke stenen vrij, denk dan even na.</strong> Kies het paar dat de vierde bereikbaar laat.</li>
          <li><strong>Kies paren die stenen vrijmaken.</strong> Heb je de keus, haal dan het paar weg waaronder iets vrijkomt.</li>
          <li><strong>Geen haast.</strong> Er is geen tijdslimiet, en het rustige, zorgvuldige spel wint meestal.</li>
        </ol>
        <p>
          Hou je van paren maken? Probeer <Link href={p("/pyramid-solitaire")}>Piramide Patience</Link>, waarin je kaarten
          koppelt die samen 13 zijn.
        </p>
      </>
    ),
  },

  "/all-games": {
    title: "Alle spellen – patience en kaartspellen",
    description:
      "Alle gratis spellen van Zolitaire: patience met 1 en 3 kaarten, Spider, FreeCell, Piramide, TriPeaks, Golf, Spades, Hartenjagen en Mahjong. Zonder download.",
    h1: "Alle spellen",
    lede: "Alle spellen zijn gratis en werken in je browser, zonder download en zonder account.",
  },

  "/about": {
    title: "Over ons",
    description:
      "Wat Zolitaire is, onze andere websites met gratis spellen, wie ze gemaakt heeft en hoe je ons bereikt via het contactformulier.",
    body: (
      <div className="page page-wide">
        <h1>Over ons</h1>
        <div className="about-columns">
          <div>
            <p>
              Zolitaire is een website met gratis patience en kaartspellen, gebouwd rond één idee: het spel komt eerst.
              Elke pagina opent meteen in het spel, klaar om te spelen. Begin met <Link href={p("/")}>Patience</Link> of bekijk{" "}
              <Link href={p("/all-games")}>alle spellen</Link>.
            </p>
            <p>
              Het moet voelen als een echt spel kaarten, niet als een arcadespel. De tafel is groen vilt en de kaarten
              zijn traditionele speelkaarten. Alles blijft zo dicht mogelijk bij het echte spel: alleen het spel, zoals
              je het aan de keukentafel zou spelen.
            </p>
            <p>
              Zolitaire is gemaakt voor volwassen spelers: voor wie is opgegroeid met een spel kaarten op tafel, en voor
              iedereen die een rustig, realistisch potje verkiest boven een fel, druk spel. Duidelijke kaarten, een
              rustig tempo en niets wat je afleidt van je volgende zet.
            </p>

            <h2>Onze visie</h2>
            <p>
              Aan een spel beginnen hoort geen moeite te kosten. Je opent de website en je speelt al: geen account
              aanmaken, geen download, geen menu om eerst doorheen te klikken. De kaarten worden gedeeld zodra de pagina
              geladen is.
            </p>
            <p>
              Veel spelletjessites zetten drempels tussen jou en het spel: een account aanmaken, een app installeren,
              een modus kiezen, een pop-up wegklikken. Die drempels laten we weg. Alles wat niet het spel is, blijft uit
              de weg, zodat je alleen aan de kaarten en je volgende zet hoeft te denken. Gewoon openen en spelen.
            </p>

            <p>Vind je Zolitaire leuk, dan vind je onze andere gratis spelletjessites misschien ook leuk:</p>

            <h2>De websites</h2>
            <ul>
              <li><a href={withRef("https://justplaycards.net", "about")}>justplaycards.net</a>: patience, hartenjagen en andere kaartspellen in een vrolijke, kleurrijke cartoonstijl</li>
              <li><a href={withRef("https://justplay2048.com", "about")}>justplay2048.com</a>: 2048 en zijn varianten</li>
              <li><a href={withRef("https://justplaysnake.net", "about")}>justplaysnake.net</a>: het klassieke Snake-spel</li>
              <li><a href={withRef("https://playwords.org", "about")}>playwords.org</a>: woordspellen zoals galgje en woordzoeker</li>
            </ul>

            <h2>Gegevens van eigenaar en ontwikkelaar</h2>
            <p>Dainiel Lim, softwareontwikkelaar, heeft verschillende websites met spellen gemaakt en beheert ze.</p>

            <h3>Contactgegevens van de eigenaar</h3>
            <address>
              Dainiel Lim
              <br />
              Sukuran St, Poblacion
              <br />
              Bongao, Tawi-Tawi
              <br />
              PH 7500
            </address>

            <h2>Dankwoord</h2>
            <p>
              De kaartafbeeldingen komen uit Vector Playing Cards van Byron Knoll en zijn vrij van rechten (publiek domein).
            </p>
            <p>De avatars van de spelers aan de kaarttafels komen uit het Spring Avatars-pakket van Flaticon.</p>
          </div>

          <div>
            <h2 className="about-contact-title">Contact</h2>
            <p>
              Stuur een bericht via het <a href="#contact-form">contactformulier</a> of schrijf naar het adres in de
              contactgegevens van de eigenaar.
            </p>
            <p>
              Er is geen veld voor een e-mailadres en je naam is optioneel, dus je kunt schrijven zonder te zeggen wie je
              bent. Dat betekent wel dat we je niet rechtstreeks kunnen antwoorden.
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
    title: "Privacyverklaring",
    description:
      "Welke gegevens Zolitaire verzamelt: geen accounts, geen e-mail. Spelgegevens in je browser, serverlogs, Cloudflare, Google Analytics, contact en AdSense.",
    body: (
      <div className="page">
        <h1>Privacyverklaring</h1>
        <p><em>Laatst bijgewerkt: november 2026</em></p>

        <h2>Wat deze website niet doet</h2>
        <p>
          Er zijn geen accounts en geen registratie, en nergens op de website worden e-mailadressen verzameld. Niets van
          wat je aan de speltafel doet, wordt ergens naartoe gestuurd.
        </p>

        <h2>Je spelgegevens</h2>
        <p>
          Hoeveel spellen je hebt gespeeld en gewonnen, of het geluid aan staat, je kaartachterkant en wie er aan de
          tafels van Spades en Hartenjagen bij je zit, wordt opgeslagen in de lokale opslag van je eigen browser, zodat
          het er bij je volgende bezoek nog is. Deze gegevens verlaten je apparaat nooit, en als je je browsergegevens
          wist, zijn ze weg. Andere instellingen (zoals 1 of 3 kaarten omdraaien) en het spel dat bezig is, worden niet
          opgeslagen: ze blijven bewaard zolang je op de website rondklikt, en als je de pagina herlaadt, begint alles
          opnieuw.
        </p>

        <h2>Het contactformulier</h2>
        <p>
          Als je een bericht stuurt via het <Link href={p("/about") + "#contact-form"}>contactformulier</Link>, gaan het
          bericht en de naam die je opgeeft, als je die opgeeft, via een Google Apps Script-dienst naar het
          Google-account van de eigenaar van de website. Het formulier vraagt niet om een e-mailadres en je naam is
          optioneel, dus je bepaalt zelf of je zegt wie je bent. Berichten worden alleen gelezen; ze worden nooit
          verkocht of gedeeld.
        </p>

        <h2>Gegevens die over bezoekers worden verzameld</h2>
        <p>
          Zoals bij de meeste websites houdt de hostingprovider standaard serverlogs bij, zoals IP-adres, type browser,
          verwijzende pagina en tijdstip van het bezoek, om de website te laten draaien en te beschermen.
        </p>
        <p>
          Deze website gebruikt{" "}
          <a href="https://www.cloudflare.com/web-analytics/" target="_blank" rel="noopener noreferrer">Cloudflare Web Analytics</a>{" "}
          voor geaggregeerde bezoekcijfers, zoals welke pagina's hoe vaak bezocht worden. Het gebruikt geen cookies en
          volgt niemand op andere websites.
        </p>
        <p>
          Deze website gebruikt ook{" "}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Google Analytics</a>
          , dat cookies gebruikt om bezoeken te tellen en te zien hoe de website gebruikt wordt. Je kunt het uitzetten
          met de{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">browser-add-on van Google om Google Analytics uit te schakelen</a>.
        </p>

        <h2>Advertenties</h2>
        <p>
          Deze website toont advertenties van Google AdSense. Google gebruikt als externe partij cookies om advertenties
          te tonen op basis van eerdere bezoeken van iemand aan deze en andere websites. Je kunt gepersonaliseerde
          advertenties uitzetten in de{" "}
          <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">advertentie-instellingen van Google</a>,
          of cookies van externe partijen in het algemeen weigeren via{" "}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">aboutads.info</a>.
        </p>

        <h2>Cookies</h2>
        <p>
          Afgezien van de analyse- en advertentiecookies hierboven plaatst deze website geen eigen cookies. Je browser
          kan daarnaast cookies van de hostingprovider of het CDN bewaren voor de basiswerking.
        </p>

        <h2>Wijzigingen in deze verklaring</h2>
        <p>Als verandert wat deze website verzamelt, wordt deze pagina daarop aangepast.</p>
      </div>
    ),
  },

  "/terms": {
    title: "Gebruiksvoorwaarden",
    description:
      "De voorwaarden voor het gebruik van de gratis patience en kaartspellen van Zolitaire: persoonlijk gebruik, advertenties van derden en geen garantie.",
    body: (
      <div className="page">
        <h1>Gebruiksvoorwaarden</h1>
        <p><em>Laatst bijgewerkt: november 2026</em></p>
        <p>Door deze website te gebruiken, ga je akkoord met deze voorwaarden. Ben je het er niet mee eens, gebruik de website dan niet.</p>

        <h2>Gebruik van de website</h2>
        <p>
          De spellen op deze website mag je gratis spelen voor persoonlijk, niet-commercieel gebruik. Er zijn geen
          accounts. Probeer de website niet te verstoren, niet te overbelasten met geautomatiseerde verzoeken en de
          werking ervan voor andere bezoekers niet te hinderen.
        </p>

        <h2>De spellen</h2>
        <p>
          Patience, Spider, FreeCell, Piramide, Spades, Hartenjagen en Mahjong Solitaire zijn traditionele spellen die op
          veel websites en apps te vinden zijn. De code, afbeeldingen en teksten van deze website zijn eigen werk, met
          uitzondering van het materiaal hieronder, en mogen niet zonder toestemming worden gekopieerd of opnieuw
          gepubliceerd.
        </p>

        <h2>Dankwoord</h2>
        <p>
          De kaartafbeeldingen komen uit Vector Playing Cards van Byron Knoll en zijn vrij van rechten (publiek domein).
          De avatars van de spelers aan de kaarttafels komen uit het Spring Avatars-pakket van Flaticon. Zie de pagina{" "}
          <Link href={p("/about")}>Over ons</Link>.
        </p>

        <h2>Je voortgang</h2>
        <p>
          Je statistieken en instellingen (zoals de kaartachterkant) worden in je eigen browser opgeslagen. Ze kunnen
          verloren gaan als je je browsergegevens wist of een privévenster gebruikt, en de website kan ze niet
          terughalen.
        </p>

        <h2>Inhoud van derden</h2>
        <p>
          Deze website toont advertenties van Google AdSense. Die inhoud komt van Google en valt onder de eigen
          voorwaarden en het eigen beleid van Google. Links naar andere websites zijn er alleen voor het gemak; deze
          website is niet verantwoordelijk voor de inhoud ervan.
        </p>

        <h2>Berichten die je stuurt</h2>
        <p>
          Als je een bericht stuurt via het <Link href={p("/about") + "#contact-form"}>contactformulier</Link>, stuur dan
          niets wat onwettig is en niets wat je liever niet door anderen laat lezen. Suggesties die je stuurt, kunnen worden
          gebruikt om de website te verbeteren.
        </p>

        <h2>Geen garantie</h2>
        <p>
          De website wordt aangeboden zoals hij is, zonder enige garantie. Voor zover de wet het toestaat, is de eigenaar
          van de website niet aansprakelijk voor verlies dat voortkomt uit het gebruik ervan.
        </p>

        <h2>Wijzigingen</h2>
        <p>
          Deze voorwaarden kunnen af en toe worden bijgewerkt. De datum bovenaan laat zien wanneer ze voor het laatst zijn
          gewijzigd, en wie de website blijft gebruiken, gaat akkoord met de actuele versie. Hoe met bezoekersgegevens
          wordt omgegaan, staat apart in de <Link href={p("/privacy")}>privacyverklaring</Link>.
        </p>
      </div>
    ),
  },
};
