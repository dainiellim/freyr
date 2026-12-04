import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * Dutch TriPeaks: the game page and its guide. Dutch sites (Poki, FRVR) keep the English name, Tri
 * Peaks or TriPeaks; the site calls its games Patience (Piramide Patience), so "TriPeaks Patience"
 * leads, with TriPeaks Solitaire, Tri Peaks, Three Peaks and Tri Towers alongside. Same je and card
 * terms as nl.tsx: stapel, aflegstapel, aas, boer, vrouw, heer.
 */
const p = (path: string) => localePath("nl", path);

export const nlTriPeaks: Content = {
  "/tripeaks-solitaire": {
    title: "TriPeaks Patience (Tri Peaks) – gratis spelen",
    description:
      "Speel gratis TriPeaks Patience (Tri Peaks Solitaire): ruim drie pieken op met kaarten die één hoger of lager zijn dan de aflegstapel. Zonder download.",
    name: "TriPeaks Patience",
    faq: [
      {
        q: "Zijn Tri Peaks en TriPeaks hetzelfde spel?",
        a: "Ja. TriPeaks, Tri Peaks, Three Peaks, Triple Peaks en Tri Towers zijn namen voor dezelfde patience: je ruimt drie pieken van kaarten op door een kaart te spelen die één hoger of lager is dan de bovenste kaart van de aflegstapel.",
      },
      {
        q: "Mag je bij TriPeaks een heer op een aas leggen?",
        a: "Met „Heer–aas: aan” (hier de standaard en de regel in de meeste versies) wel: heer en aas tellen als opeenvolgend, dus de heer mag op de aas en de aas op de heer. Met „uit” geldt de strengere klassieke regel en stopt de reeks bij aas en heer.",
      },
      {
        q: "Maakt de kleur uit?",
        a: "Nee. Alleen de waarde telt. Op een 7 past elke 6 en elke 8, welke kleur of soort ook.",
      },
      {
        q: "Hoe vaak mag je door de stapel?",
        a: "Eén keer. Is de stapel op en ligt er op de pieken geen kaart die één hoger of lager is dan de aflegstapel, dan is het spel voorbij. Met Terug ga je terug en probeer je een andere volgorde.",
      },
      {
        q: "Is TriPeaks Patience moeilijk?",
        a: "De regels leer je in een minuut en een potje is snel gespeeld, maar veel spellen zijn niet te winnen, zeker met „Heer–aas: uit”. Het meeste win je met de juiste keuze als twee kaarten passen, en door de stapel niet te vroeg op te maken.",
      },
      {
        q: "Is TriPeaks gratis?",
        a: "Ja. Speel zoveel potjes als je wilt in je browser op telefoon, tablet of computer, zonder download en zonder account.",
      },
    ],
    body: (
      <>
        <h1>TriPeaks Patience (Tri Peaks) gratis online spelen</h1>
        <p className="lead">
          TriPeaks Patience is snel en makkelijk te leren: je ruimt drie pieken van kaarten op door steeds een kaart te spelen
          die één hoger of lager is dan de bovenste kaart van de aflegstapel. Maak lange reeksen, gebruik de stapel zuinig en
          speel alle 28 kaarten weg om te winnen.
        </p>

        <h2>Zo speel je TriPeaks Patience</h2>
        <h3>Doel</h3>
        <p>Alle 28 kaarten van de drie pieken wegspelen.</p>
        <h3>Opstelling</h3>
        <p>
          28 kaarten liggen in drie aan elkaar grenzende pieken: drie rijen dichte kaarten die in elke piek spits toelopen,
          met daaronder een onderste rij van tien open kaarten. Eén kaart wordt omgedraaid als begin van de aflegstapel; de
          overige 23 vormen de stapel.
        </p>
        <GuideFigure name="tripeaks-layout" locale="nl" />
        <h3>Regels</h3>
        <ul>
          <li>Een open kaart op de pieken mag naar de aflegstapel als hij precies één hoger of lager is dan de bovenste kaart.</li>
          <li>Kleur en soort tellen niet. Een 9 past op elke 8 en elke 10.</li>
          <li>Een dichte kaart draait om zodra beide kaarten die erop liggen weg zijn.</li>
          <li>In één reeks mag je op en neer: 6, 7, 8, 7, 6 is prima.</li>
          <li>Kun je niets spelen, draai dan de volgende kaart van de stapel op de aflegstapel. Je gaat maar één keer door de stapel.</li>
          <li>Met „Heer–aas: aan” liggen heer en aas naast elkaar, dus een reeks kan gaan: vrouw, heer, aas, 2.</li>
        </ul>
        <h3>Bediening</h3>
        <ul>
          <li>Klik op een kaart om hem op de aflegstapel te leggen, of sleep hem erheen. Klik op de stapel voor een nieuwe kaart.</li>
          <li><strong>Terug</strong> is onbeperkt en <strong>Hint</strong> laat een kaart zien die je kunt spelen.</li>
        </ul>

        <h2>Snelle tips</h2>
        <ol>
          <li>
            <strong>Maak je reeks zo lang mogelijk.</strong> Elke gespeelde kaart scheelt een kaart van de stapel. Zoek voor
            je begint naar de langste ketting, niet alleen naar de eerste kaart die past.
          </li>
          <li>
            <strong>Maak eerst dichte kaarten open.</strong> Passen er twee kaarten, speel dan de kaart die een dichte kaart
            vrijmaakt. Elke nieuwe kaart is een extra kans om door te gaan.
          </li>
          <li>
            <strong>Werk aan alle drie de pieken.</strong> Ruim je er één op en laat je de andere dicht, dan heb je later
            weinig keus.
          </li>
          <li>
            <strong>Denk aan de volgende kaart.</strong> Past er op een 6 zowel een 5 als een 7, kies dan degene waarna je nog
            een kaart kunt spelen.
          </li>
          <li>
            <strong>Tel de stapel.</strong> 23 kaarten en één ronde: elke kaart telt. Draai pas als er op de pieken niets past.
          </li>
        </ol>

        <h2>TriPeaks, Tri Peaks, Three Peaks of Tri Towers?</h2>
        <p>
          Het is hetzelfde spel. Robert Hogue bedacht TriPeaks in 1989; via Windows bereikte het miljoenen spelers en
          tegenwoordig zit het in de patiencecollectie van Microsoft. Je ziet het ook als Tri Peaks of Tri-Peaks, en als
          Three Peaks, Triple Peaks of Tri Towers, naar de drie torens van kaarten. De naam verandert niets aan de regels:
          één hoger of lager, en drie pieken om op te ruimen.
        </p>
        <p>
          De naaste verwant is <Link href={p("/golf-solitaire")}>Golf Patience</Link>, met dezelfde regel van één hoger of
          lager maar met zeven kolommen in plaats van pieken. Ook{" "}
          <Link href={p("/pyramid-solitaire")}>Piramide Patience</Link> heeft een piramide van kaarten, maar daar haal je
          paren weg die samen 13 zijn.
        </p>

        <h2>Heer–aas: aan of uit</h2>
        <p>Met de knoppen boven de tafel kies je of heer en aas aansluiten. Wisselen start een nieuw spel.</p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Heer–aas: aan</th><th>Heer–aas: uit</th></tr>
          </thead>
          <tbody>
            <tr><td>Heer op aas, aas op heer</td><td>Mag</td><td>Mag niet</td></tr>
            <tr><td>Voorbeeldreeks</td><td>Boer, vrouw, heer, aas, 2</td><td>Boer, vrouw, heer en klaar</td></tr>
            <tr><td>Moeilijkheid</td><td>Makkelijker, de gewone regel</td><td>Moeilijker, de strenge klassieke regel</td></tr>
          </tbody>
        </table>
        <p>
          Met „aan” breken heer en aas nooit een reeks af; daarom heet dat soms makkelijke TriPeaks. Met „uit” zijn het
          doodlopende wegen, dus speel ze vroeg weg zolang de buurwaarden nog in het spel zijn.
        </p>

        <h2>Waarom sommige spellen niet te winnen zijn</h2>
        <p>
          TriPeaks houdt 18 van de 28 kaarten dicht, en je gaat maar één keer door de stapel. Soms ligt de kaart die je nodig
          hebt onder de kaart die hem nodig heeft, of zijn alle vier kaarten van een waarde op voordat de pieken leeg zijn.
          Geen enkele volgorde lost dat op, dus sommige spellen zijn vanaf het begin verloren. Terug is de beste leraar: speel
          het spel opnieuw, kies de andere kaart waar je kon kiezen en kijk hoe ver een andere reeks komt.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-tripeaks-solitaire": {
    published: "2026-12-04",
    title: "Zo speel je TriPeaks Patience: regels en tips",
    description:
      "Zo speel je TriPeaks Patience (Tri Peaks): de drie pieken opleggen, kaarten één hoger of lager spelen, heer en aas, de stapel en strategieën om vaker te winnen.",
    h1: "Zo speel je TriPeaks Patience: regels en strategie",
    faq: [
      {
        q: "Welke kaarten mogen op de aflegstapel?",
        a: "Elke open kaart op de pieken die precies één hoger of lager is dan de bovenste kaart, ongeacht kleur. Op een 7 passen bijvoorbeeld harten 6 en schoppen 8.",
      },
      {
        q: "Sluiten heer en aas op elkaar aan?",
        a: "Alleen met „Heer–aas: aan”, de standaard op Zolitaire en in de meeste versies. Met „uit” stopt een reeks bij de heer en de aas.",
      },
      {
        q: "Wanneer draaien dichte kaarten om?",
        a: "Zodra beide kaarten die erop liggen gespeeld zijn. De onderste rij van tien kaarten ligt vanaf het begin open.",
      },
      {
        q: "Mag je nog een keer door de stapel?",
        a: "Nee. Je draait de 23 kaarten van de stapel één voor één en maar één keer om. Is hij op, dan begin je niet opnieuw.",
      },
      {
        q: "Zijn Tri Towers en Three Peaks dezelfde patience?",
        a: "Ja, het zijn alleen andere namen. Three Peaks, Triple Peaks en Tri Towers hebben dezelfde regels als TriPeaks.",
      },
      {
        q: "Is TriPeaks hetzelfde als Golf Patience?",
        a: "Nee, maar ze zijn familie. In beide speel je kaarten die één hoger of lager zijn op de aflegstapel. Golf legt zeven kolommen van vijf kaarten, allemaal open; TriPeaks legt drie pieken, grotendeels dicht.",
      },
    ],
    body: (
      <>
        <p className="lead">
          TriPeaks Patience (Tri Peaks, ook Three Peaks of Tri Towers) is een snelle patience met eenvoudige regels: je speelt
          kaarten die één hoger of lager zijn dan de bovenste kaart van de aflegstapel en ruimt zo drie pieken op. Een potje
          duurt een paar minuten, en het verschil tussen een beginner en een geoefende speler zit in welke kaart je speelt.
        </p>

        <h2>Het doel</h2>
        <p>Alle 28 kaarten van de tafel naar de aflegstapel spelen en de drie pieken leegmaken. Kaarten die in de stapel blijven tellen niet.</p>

        <h2>Zo leg je TriPeaks Patience op</h2>
        <ol>
          <li>Schud een spel van 52 kaarten.</li>
          <li>
            Leg drie pieken naast elkaar met dichte kaarten: één kaart bovenop elke piek, daaronder steeds bredere rijen, eerst
            6 en dan 9 kaarten. Samen 18 dichte kaarten.
          </li>
          <li>Leg daaronder een rij van 10 open kaarten die de onderste rij van de pieken bedekt.</li>
          <li>Draai één kaart om als begin van de <strong>aflegstapel</strong>. De overige 23 kaarten vormen de <strong>stapel</strong>.</li>
        </ol>
        <GuideFigure name="tripeaks-layout" locale="nl" />

        <h2>De regels</h2>
        <h3>Een kaart spelen</h3>
        <p>
          Elke open kaart op de pieken die één verschilt van de bovenste kaart mag erop: op een 8 past een 7 of een 9. Kleur
          telt niet. De gespeelde kaart wordt de nieuwe bovenste kaart, dus je speelt gewoon door: 5, 6, 7, 6, 5 is helemaal
          goed.
        </p>
        <h3>Dichte kaarten vrijmaken</h3>
        <p>
          Elke kaart in een piek ligt op twee kaarten van de rij eronder. Zijn die allebei weg, dan draait hij om en kun je
          hem spelen. De kaart bovenop een piek komt als laatste vrij.
        </p>
        <h3>De stapel</h3>
        <p>
          Past er op de pieken niets, dan draai je de volgende kaart van de stapel op de aflegstapel en speel je vanaf die
          kaart verder. Je gaat maar één keer door de stapel.
        </p>
        <h3>Heer en aas</h3>
        <table className="compare">
          <thead>
            <tr><th></th><th>Heer–aas: aan</th><th>Heer–aas: uit</th></tr>
          </thead>
          <tbody>
            <tr><td>Op een heer mag</td><td>Vrouw of aas</td><td>Alleen een vrouw</td></tr>
            <tr><td>Op een aas mag</td><td>2 of heer</td><td>Alleen een 2</td></tr>
            <tr><td>Moeilijkheid</td><td>Makkelijker, de gewone regel</td><td>Moeilijker, de strenge klassieke regel</td></tr>
          </tbody>
        </table>
        <h3>Winnen en verliezen</h3>
        <p>
          Je wint als alle drie de pieken leeg zijn. Je verliest als de stapel op is en er op de pieken geen kaart meer past.
        </p>

        <h2>Strategie voor TriPeaks Patience</h2>
        <h3>Plan de langste reeks, niet alleen de eerste zet</h3>
        <p>
          Bekijk voor je speelt alle open kaarten en volg de kettingen. Ligt er een 6 op de aflegstapel en heb je aan de ene
          kant 7, 8, 9 en aan de andere kant maar één 5, ga dan eerst omhoog. Elke kaart in de reeks is een kaart die je van
          de stapel bespaart.
        </p>
        <h3>Kies de kaart die een nieuwe vrijmaakt</h3>
        <p>
          Heb je twee keuzes, speel dan de kaart die een dichte kaart laat omdraaien. Een nieuwe kaart is een nieuwe kans om
          door te gaan; een kaart uit een rij die al open ligt brengt niets nieuws.
        </p>
        <h3>Houd de pieken in balans</h3>
        <p>
          Werk je alleen aan één piek en blijven de andere twee liggen, dan krimpt je keuze snel. Verdeel je zetten over alle
          drie, zodat er tegelijk meer kaarten open liggen.
        </p>
        <h3>Wees zuinig met de stapel</h3>
        <p>
          23 kaarten en één ronde: de stapel is je klok. Draai alleen als er op de pieken niets past, en bekijk voor elke kaart
          eerst nog eens de hele tafel.
        </p>
        <h3>Let op waarden die opraken</h3>
        <p>
          Van elke waarde zijn er maar vier. Zijn er al drie achten gespeeld, dan kunnen de zevens en negens op de pieken
          moeilijk nog aansluiten. Speel ze terwijl de buurwaarden nog in het spel zijn, vooral met „Heer–aas: uit”, waar heer
          en aas doodlopen.
        </p>
        <h3>Leer van Terug</h3>
        <p>
          Gaat een potje mis, ga dan terug naar je laatste keuze en speel de andere kaart. Je ziet snel dat één zet een hele
          reeks kan veranderen.
        </p>

        <h2>Waar TriPeaks vandaan komt</h2>
        <p>
          Robert Hogue bedacht TriPeaks Patience in 1989 en het werd bekend via Windows. Nu zit het in de patiencecollectie
          van Microsoft, naast Klondike, Spider, FreeCell en Piramide. Het hoort bij dezelfde familie als{" "}
          <Link href={p("/golf-solitaire")}>Golf Patience</Link>, dat ook met één hoger of lager speelt, maar met zeven open
          kolommen.
        </p>

        <h2>Andere spellen om te proberen</h2>
        <p>
          Hou je van een piramide van kaarten afbreken? Probeer <Link href={p("/pyramid-solitaire")}>Piramide Patience</Link>,
          waar je paren van 13 weghaalt. Zin in de klassieker? Speel een potje <Link href={p("/")}>Patience</Link>.
        </p>
      </>
    ),
  },
};
