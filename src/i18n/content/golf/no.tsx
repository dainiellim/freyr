import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * Norwegian (Bokmål) Golf: the classic game page, the Putt Putt page and the guide. Norwegian
 * sites (CrazyGames) say "Golfkabal", matching the site's kabal compounds (Pyramidekabal), so it
 * leads with Golf Solitaire beside it. Putt Putt keeps its name as "Putt Putt-kabal", with "lett
 * golfkabal". Same du and card terms as no.tsx and the TriPeaks pages: bunken, kastebunken, ess,
 * knekt, dame, konge, with the suit first in card names (spar dame).
 */
const p = (path: string) => localePath("no", path);

export const noGolf: Content = {
  "/golf-solitaire": {
    title: "Golfkabal (Golf Solitaire) – spill gratis",
    description:
      "Spill Golfkabal gratis: rydd sju kolonner med kort som er én høyere eller lavere enn kastebunken. Klassiske regler, angre og hint, uten nedlasting og konto.",
    name: "Golfkabal",
    faq: [
      {
        q: "Hvordan spiller man Golfkabal?",
        a: "Du legger det nederste kortet i en kolonne på kastebunken hvis det er én høyere eller lavere enn det øverste kortet, uansett farge. Passer ingenting, snur du et kort fra bunken. Du vinner når alle 35 kortene i de sju kolonnene er borte.",
      },
      {
        q: "Kan man legge konge på ess i Golfkabal?",
        a: "I klassisk Golf nei: rekken stopper ved konge og ess. På en konge kan du likevel legge en dame, og på et ess en 2. Vil du at konge og ess skal henge sammen, spill Putt Putt-kabal, den lettere versjonen.",
      },
      {
        q: "Hvorfor heter det Golf?",
        a: "Som i golf vinner den laveste poengsummen. Hvert kort som blir liggende på bordet når du ikke har flere trekk, er ett slag. Tradisjonelt spiller man ni spill som ni hull og legger sammen slagene.",
      },
      {
        q: "Er Golfkabal vanskelig?",
        a: "Klassisk Golf er en av de vanskeligere enkle kabalene: du går én gang gjennom bunken, og konge og ess bryter rekkene, så mange spill kan ikke ryddes helt. Å ende med noen få kort er likevel et godt spill.",
      },
      {
        q: "Er dette det samme som kortspillet Golf med venner?",
        a: "Nei. Det er et annet spill for to eller flere, der alle har fire eller seks kort foran seg og prøver å bytte dem mot lave kort. Golfkabal spiller du alene, med sju kolonner.",
      },
      {
        q: "Er Golfkabal gratis?",
        a: "Ja. Spill så mange runder du vil i nettleseren på mobil, nettbrett eller PC, uten nedlasting og uten konto.",
      },
    ],
    body: (
      <>
        <h1>Golfkabal – spill gratis på nett</h1>
        <p className="lead">
          Golfkabal er en rask kabal der planlegging er alt: alle kortene ligger åpne fra første trekk. Legg kort som er én
          høyere eller lavere, rydd sju kolonner og hold poengsummen lav, akkurat som på en golfbane.
        </p>

        <h2>Slik spiller du Golfkabal</h2>
        <h3>Mål</h3>
        <p>Å rydde alle 35 kortene fra de sju kolonnene, eller la så få som mulig bli igjen.</p>
        <h3>Oppsett</h3>
        <p>
          35 kort legges åpne i sju kolonner med fem kort. Neste kort snus som det første på kastebunken, og de resterende 16
          ligger med baksiden opp i bunken.
        </p>
        <GuideFigure name="golf-layout" locale="no" />
        <h3>Regler</h3>
        <ul>
          <li>Du kan bare spille det nederste kortet i hver kolonne, kortet som ikke har noe oppå seg.</li>
          <li>Det kan legges på kastebunken hvis det er én høyere eller lavere enn det øverste kortet: en 9 passer på hvilken som helst 8 og 10.</li>
          <li>Farge betyr ingenting, og i én rekke kan du gå opp og ned: 4, 5, 6, 5, 4.</li>
          <li>Konge og ess henger ikke sammen: på en konge passer bare en dame, på et ess bare en 2.</li>
          <li>Ingen trekk? Snu det øverste kortet i bunken over på kastebunken og spill videre derfra. Noen andre runde gjennom bunken finnes ikke.</li>
        </ul>
        <h3>Kontroller</h3>
        <ul>
          <li>Trykk eller klikk på det nederste kortet i en kolonne for å legge det på kastebunken, eller dra det. Trykk på bunken for et nytt kort.</li>
          <li><strong>Angre</strong> er ubegrenset, og <strong>Hint</strong> peker ut et kort du kan spille, eller bunken når ingenting passer.</li>
          <li>Telleren <strong>Kort igjen</strong> viser kortene som fortsatt ligger på bordet: det er poengsummen din, jo lavere jo bedre.</li>
        </ul>

        <h2>Raske tips</h2>
        <ol>
          <li>
            <strong>Se over hele bordet først.</strong> Alle kort er synlige, så du kan planlegge en rekke før du flytter ett
            eneste kort. Golf belønner å tenke fremover mer enn noen annen enkel kabal.
          </li>
          <li>
            <strong>Se etter den lengste rekken.</strong> Ligger det en 7 på kastebunken og du ser 8, 9 og 10 nederst i tre
            kolonner, gå oppover. Jo lengre rekke, jo færre kort trenger du fra bunken.
          </li>
          <li>
            <strong>Grav deg fram til kortene du trenger.</strong> Passer to kort, ta det fra kolonnen som dekker kortene du
            leter etter. Det øverste kortet i en kolonne blir ledig først når de fire under er borte.
          </li>
          <li>
            <strong>Spill konger og ess tidlig.</strong> I klassisk Golf er de blindveier: etter en konge bare en dame, etter et
            ess bare en 2. Spill dem mens nabokortene ligger på bordet.
          </li>
          <li>
            <strong>Ikke kast bort bunken.</strong> 16 kort og én runde – snu bare når ingenting på bordet passer.
          </li>
        </ol>

        <h2>Klassisk Golf eller Putt Putt?</h2>
        <p>
          Med fanene over bordet bytter du regler. På denne siden spiller du klassisk, streng Golf. I{" "}
          <Link href={p("/putt-putt-solitaire")}>Putt Putt-kabal</Link> henger konge og ess sammen, så en rekke kan gå dame,
          konge, ess, 2, og du vinner mange flere spill. Noen nettsteder kaller dem vanskelig og lett golfkabal.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Klassisk Golf</th><th>Putt Putt</th></tr>
          </thead>
          <tbody>
            <tr><td>På en konge</td><td>Bare dame</td><td>Dame eller ess</td></tr>
            <tr><td>På et ess</td><td>Bare 2</td><td>2 eller konge</td></tr>
            <tr><td>Vanskelighetsgrad</td><td>Vanskeligere, den klassiske regelen</td><td>Lettere</td></tr>
          </tbody>
        </table>
        <p>
          Det finnes også en enda strengere versjon, Dead King Golf («død konge»), der du ikke kan legge noe på en konge, ikke
          engang en dame. Her kan en dame alltid gå på en konge.
        </p>

        <h2>Poeng som i golf</h2>
        <p>
          Golfkabalen har navnet sitt fra poengene. Når bunken er tom og du står fast, er hvert kort i kolonnene ett slag mot
          deg. Rydder du bordet, går du under par: etter de tradisjonelle reglene trekker hvert kort som er igjen i bunken, fra
          ett slag. Mange spiller ni spill som ni hull og legger sammen, så ett dårlig spill ikke ødelegger hele runden. I{" "}
          <Link href={p("/guides/how-to-play-golf-solitaire")}>guiden til Golfkabal</Link> ser du poengene forklart med
          eksempler.
        </p>

        <h2>Golf og slektningene</h2>
        <p>
          Golfkabal, på engelsk Golf Solitaire, er en tradisjonell kabal som ble lagt med ekte kort lenge før datamaskinene.
          Andre spill bruker samme regel om én opp eller ned: <Link href={p("/tripeaks-solitaire")}>TriPeaks-kabal</Link>{" "}
          bruker den på tre topper med for det meste skjulte kort, og Black Hole («svart hull») samler alle kortene i én bunke
          i midten. Liker du et åpent bord og planlegging, prøv også <Link href={p("/pyramid-solitaire")}>Pyramidekabal</Link>{" "}
          eller <Link href={p("/freecell")}>FreeCell</Link>, der du også ser alle kortene fra starten.
        </p>
      </>
    ),
  },

  "/putt-putt-solitaire": {
    title: "Putt Putt-kabal – lett golfkabal gratis",
    description:
      "Spill Putt Putt-kabal gratis: Golfkabal der konge og ess henger sammen, så rekkene går rundt. Den lette golfkabalen, uten nedlasting og uten konto.",
    name: "Putt Putt-kabal",
    faq: [
      {
        q: "Hva er Putt Putt-kabal?",
        a: "Det er Golfkabal med én annen regel: konge og ess regnes som naboer. Du kan legge konge på ess og ess på konge, så en rekke stopper aldri i endene av kortstokken. På engelsk heter den Putt Putt Solitaire.",
      },
      {
        q: "Er Putt Putt lettere enn Golfkabal?",
        a: "Ja. I klassisk Golf er konger og ess blindveier som bryter rekkene. I Putt Putt er de vanlige kort, så du lager lengre rekker, bruker mindre av bunken og rydder bordet mye oftere.",
      },
      {
        q: "Er Putt Putt det samme som lett golfkabal?",
        a: "Som regel ja. Mange apper og nettsteder kaller regelen med sammenhengende konge og ess lett Golf, og regelen uten vanskelig Golf. Bord, bunke og poeng er like i begge.",
      },
      {
        q: "Betyr fargen noe i Putt Putt-kabal?",
        a: "Nei. Bare verdien teller: på en 5 passer hvilken som helst 4 eller 6, og på en konge hvilken som helst dame eller ess.",
      },
      {
        q: "Hvordan regnes poengene i Putt Putt?",
        a: "Som i golf: kortene som blir igjen på bordet, er slagene dine, så jo færre jo bedre. Rydder du bordet, trekker kortene som er igjen i bunken, fra slag, og du går under par.",
      },
      {
        q: "Er Putt Putt-kabal gratis?",
        a: "Ja. Den er gratis i alle nettlesere, på mobil, nettbrett eller PC, uten nedlasting og uten konto.",
      },
    ],
    body: (
      <>
        <h1>Putt Putt-kabal – lett golfkabal gratis på nett</h1>
        <p className="lead">
          Putt Putt-kabal er den avslappede måten å spille Golfkabal på. Bord, bunke og poeng er de samme, men konge og ess
          henger sammen, så en rekke kan gå fra dame via konge og ess til 2 uten å stoppe.
        </p>

        <h2>Slik fungerer Putt Putt</h2>
        <p>
          Du legger sju kolonner med fem åpne kort, ett kort på kastebunken og 16 i bunken. Det nederste kortet i hver kolonne
          kan spilles hvis verdien ligger ved siden av det øverste på kastebunken; farge teller ikke. Passer ingenting, snur du
          et kort fra bunken, som du går gjennom én gang. Den eneste forskjellen fra{" "}
          <Link href={p("/golf-solitaire")}>Golfkabal</Link> er at endene henger sammen:
        </p>
        <ul>
          <li>På en konge kan du legge en dame <strong>eller et ess</strong>.</li>
          <li>På et ess kan du legge en 2 <strong>eller en konge</strong>.</li>
          <li>Rekker som knekt, dame, konge, ess, 2, 3 eller 3, 2, ess, konge, dame er altså gyldige.</li>
        </ul>
        <p>
          Trykk på det nederste kortet i en kolonne for å spille det, eller dra det til kastebunken; trykk på bunken for et nytt
          kort. Med <strong>Angre</strong> tar du tilbake så mange trekk du vil; står du fast, røper <strong>Hint</strong>{" "}
          neste trekk, og telleren <strong>Kort igjen</strong> holder poengsummen din.
        </p>

        <h2>Hvorfor sammenhengende konge og ess betyr så mye</h2>
        <p>
          En kortstokk har åtte konger og ess. I klassisk Golf er hver av dem en mur: kommer en konge på kastebunken, kan bare
          en dame følge, og etter et ess bare en 2. Én uheldig konge fra bunken kan avslutte en lang rekke. Putt Putt fjerner
          de murene. Derfor vinner du mange flere spill, og mange velger denne versjonen når de vil slappe av.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Putt Putt</th><th>Klassisk Golf</th></tr>
          </thead>
          <tbody>
            <tr><td>Konge og ess</td><td>Henger sammen</td><td>Henger ikke sammen</td></tr>
            <tr><td>Eksempel på rekke</td><td>Dame, konge, ess, 2</td><td>Dame, konge, så bare en annen dame</td></tr>
            <tr><td>Best når du vil</td><td>Slappe av og vinne oftere</td><td>Ha en ekte utfordring</td></tr>
          </tbody>
        </table>
        <p>Fanene over bordet tar deg fra den ene versjonen til den andre, og hver av dem fører egen statistikk.</p>

        <h2>En Putt Putt-rekke steg for steg</h2>
        <p>
          Si at det ligger en knekt på kastebunken, og at de nederste kortene i de sju kolonnene er spar dame, hjerter 5, ruter
          konge, kløver 9, hjerter ess, kløver 2 og ruter 7. Så langt kommer én rekke:
        </p>
        <ol>
          <li>Spar dame på knekten.</li>
          <li>Ruter konge på damen.</li>
          <li>Hjerter ess på kongen. Dette trekket er bare lov i Putt Putt.</li>
          <li>Kløver 2 på esset.</li>
        </ol>
        <p>
          Det er fire kort fra ett kort på kastebunken, og hvert trekk åpner et nytt kort i sin kolonne som kan forlenge rekken.
          I klassisk Golf ville det samme bordet stoppe ved kongen, med mindre en ny dame dukket opp, og neste trekk ville vært
          å snu fra bunken.
        </p>

        <h2>Putt Putt eller klassisk Golf – hva velger du?</h2>
        <p>
          Velg Putt Putt når du vil spille rolig og oftere se et tomt bord. Det er også den beste måten å lære Golf på, for de
          lange rekkene viser hvor viktig planlegging er. Velg klassisk Golf når hvert valg skal bety noe: konge og ess bryter
          rekkene, så rekkefølgen på trekkene avgjør mange flere spill. I begge ligger alle kortene åpne, så det du lærer,
          virker i begge, og <Link href={p("/guides/how-to-play-golf-solitaire")}>guiden til Golfkabal</Link> går gjennom
          strategien for hver av dem.
        </p>

        <h2>Tips til Putt Putt</h2>
        <ol>
          <li>
            <strong>Tenk i en sirkel.</strong> Når endene henger sammen, danner verdiene en ring. En konge på kastebunken er ikke
            lenger et dårlig kort: let etter damer og ess nederst i kolonnene.
          </li>
          <li>
            <strong>Planlegg hele rekken.</strong> Alle kort er synlige, så følg kjeden før du begynner. Velg retningen, opp
            eller ned, som bruker flest kort.
          </li>
          <li>
            <strong>Bryt ned høye kolonner.</strong> Ved to like valg tar du det som åpner kort du snart trenger.
          </li>
          <li>
            <strong>Spar bunken til du står fast.</strong> 16 kort går fort. Snu bare når ingen kort på bordet passer.
          </li>
          <li>
            <strong>Finn en bedre vei med Angre.</strong> Ender et spill med noen kort på bordet, gå tilbake til siste veiskille
            og prøv motsatt retning.
          </li>
        </ol>

        <h2>Hvor navnet kommer fra</h2>
        <p>
          Golfkabal har navnet sitt fra poengene: kort på bordet er slag, og den laveste summen vinner. Putt Putt er engelsk for
          minigolf, den lettere banen. Liker du å spille ett kort opp eller ned, prøv også{" "}
          <Link href={p("/tripeaks-solitaire")}>TriPeaks-kabal</Link>, med samme regel og sammenhengende konge og ess, på tre
          topper av kort.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-golf-solitaire": {
    published: "2026-12-04",
    title: "Golfkabal: regler og slik spiller du",
    description:
      "Lær å spille Golfkabal: de sju kolonnene, kort én høyere eller lavere, bunken, Putt Putt-regelen, poeng som i golf og strategier som gir flere seire.",
    h1: "Slik spiller du Golfkabal: regler og strategi",
    faq: [
      {
        q: "Hvilke kort kan man spille i Golfkabal?",
        a: "Bare det nederste kortet i hver kolonne, og bare hvis verdien er nøyaktig én høyere eller lavere enn det øverste kortet på kastebunken. Farge teller ikke.",
      },
      {
        q: "Hva med kongen i Golfkabal?",
        a: "I klassisk Golf kan bare en dame følge etter en konge, så en konge avslutter ofte en rekke. I Putt Putt kan også et ess følge. I den strenge versjonen med død konge kan ingenting legges på en konge.",
      },
      {
        q: "Hvor mange kort er det i bunken?",
        a: "Seksten – det som er igjen etter de 35 kortene på bordet og det første kortet på kastebunken. Du snur dem ett og ett, og det finnes ingen andre runde.",
      },
      {
        q: "Hvordan regnes poengene i Golfkabal?",
        a: "Hvert kort som blir igjen i kolonnene, er ett slag. Rydder du bordet, er hvert kort i bunken ett slag under par. Laveste sum over ni eller atten spill vinner.",
      },
      {
        q: "Hva er forskjellen på Golf og Putt Putt-kabal?",
        a: "Bare regelen for konge og ess. I Putt Putt henger de sammen, så rekkene kan gå rundt; i klassisk Golf gjør de ikke det. Putt Putt er den letteste av de to.",
      },
      {
        q: "Er Golfkabal det samme som TriPeaks?",
        a: "Nei, selv om du i begge bygger en bunke med kort én høyere eller lavere. Golf starter med sju åpne kolonner med fem kort; TriPeaks med tre topper der 18 av 28 kort ligger skjult.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Golfkabal er et kortspill for én person: du rydder sju åpne kolonner ved å bygge én bunke med kort som er én høyere
          eller lavere. Reglene skjønner du med en gang, alle kortene ligger åpne, og som i ekte golf handler det om lavest
          mulig poengsum.
        </p>

        <h2>Målet</h2>
        <p>
          Å spille alle 35 kortene fra bordet over på kastebunken. Går ikke det, la så få som mulig bli igjen: hvert kort som
          blir liggende, er et slag på scorekortet ditt.
        </p>

        <h2>Slik legger du opp Golfkabal</h2>
        <ol>
          <li>Stokk en kortstokk med 52 kort godt.</li>
          <li>Legg sju kolonner med fem kort, alle åpne og litt over hverandre, så hvert kort synes. Det er 35 kort.</li>
          <li>Snu neste kort ved siden av bunken. Med det starter <strong>kastebunken</strong> (noen bøker kaller den grunnbunken).</li>
          <li>De resterende 16 kortene, med baksiden opp, er <strong>bunken</strong>.</li>
        </ol>
        <GuideFigure name="golf-layout" locale="no" />

        <h2>Reglene</h2>
        <h3>Hvilket kort du kan spille</h3>
        <p>
          Du har alltid sju tilgjengelige kort: det åpne kortet nederst i hver kolonne. Hvert av dem kan legges på kastebunken
          når verdien er nøyaktig én høyere eller lavere enn det øverste kortet. På en 6 passer hvilken som helst 5 eller 7, i
          hvilken som helst farge. Spiller du et kort, blir kortet over det i samme kolonne ledig.
        </p>
        <h3>Å bygge en rekke</h3>
        <p>
          Kortet du spiller, blir det nye øverste kortet, så du spiller videre og bytter retning når du vil. Med en 4 på
          kastebunken er rekken 5, 6, 5, 4, 3 helt i orden.
        </p>
        <h3>Å trekke fra bunken</h3>
        <p>
          Passer ingen av de sju tilgjengelige kortene, snu det øverste kortet i bunken over på kastebunken og spill videre
          derfra. Når bunken først er brukt opp, kan den ikke brukes igjen.
        </p>
        <h3>Konge og ess</h3>
        <table className="compare">
          <thead>
            <tr><th></th><th>Klassisk Golf</th><th>Putt Putt</th><th>Død konge</th></tr>
          </thead>
          <tbody>
            <tr><td>På en konge</td><td>Dame</td><td>Dame eller ess</td><td>Ingenting</td></tr>
            <tr><td>På et ess</td><td>2</td><td>2 eller konge</td><td>2</td></tr>
            <tr><td>Vanskelighetsgrad</td><td>Vanskelig</td><td>Lettere</td><td>Vanskeligst</td></tr>
          </tbody>
        </table>
        <p>
          På Zolitaire kan du spille <Link href={p("/golf-solitaire")}>klassisk Golf</Link> og{" "}
          <Link href={p("/putt-putt-solitaire")}>Putt Putt-kabal</Link>, og bytte med fanene over bordet.
        </p>
        <h3>Slutten på spillet</h3>
        <p>
          Spillet slutter når bordet er tomt, og da har du vunnet, eller når bunken er tom og ingen tilgjengelige kort passer på
          kastebunken. Da teller du det som er igjen.
        </p>

        <h2>Poeng i Golfkabal</h2>
        <p>
          Golf telles som sporten. Hvert spill er et hull, og en runde er vanligvis ni hull, selv om noen spiller alle atten.
        </p>
        <ul>
          <li><strong>Kort igjen på bordet:</strong> ett slag per kort. Å ende med 4 kort gir 4.</li>
          <li><strong>Ryddet bord:</strong> hvert kort i bunken er ett slag under par. Ryddet med 3 kort i bunken gir −3.</li>
          <li><strong>Runden:</strong> legg sammen hullene. Laveste sum vinner, så en god nier kan ende rundt null eller under.</li>
        </ul>
        <p>
          Slik blir et vanskelig spill ikke et tap, bare en bogey – og det er en av grunnene til at Golf er så avslappende.
        </p>

        <h2>Strategi for Golfkabal</h2>
        <h3>Følg rekkene før første trekk</h3>
        <p>
          Siden alle kortene ligger åpne, ligner Golf mer på et puslespill enn de fleste kabaler. Før du spiller, følg de mulige
          kjedene fra kastebunken gjennom de sju tilgjengelige kortene og kortene rett over dem. Det beste første trekket er
          starten på den lengste kjeden du finner.
        </p>
        <h3>Velg kolonne, ikke bare kort</h3>
        <p>
          Ofte viser to kolonner et kort med samme verdi. Ta det fra kolonnen med flest kort, eller fra den som dekker en verdi
          du mangler. Korte kolonner kan vente; kortene deres blir uansett ledige snart.
        </p>
        <h3>Se på konger og ess som murer</h3>
        <p>
          I klassisk Golf slipper en konge på kastebunken bare til en dame. Spill en konge når du har en dame klar til å følge,
          eller på slutten av en rekke når du uansett skulle snu fra bunken. Det samme gjelder ess og toere.
        </p>
        <h3>Tell verdiene</h3>
        <p>
          Det finnes bare fire kort av hver verdi. Er tre niere allerede spilt, har de siste åtterne og tierne på bordet færre
          måter å henge seg på. Legg merke til hvilke verdier som tar slutt, og bruk dem mens de fortsatt henger sammen.
        </p>
        <h3>Trekk bare når du må</h3>
        <p>
          Bunken på 16 kort er reserven din. Hvert kort du sparer, er ett slag mindre hvis du rydder bordet, så snu først når
          ingen av de sju tilgjengelige kortene passer.
        </p>
        <h3>Spill på nytt med Angre</h3>
        <p>
          Ender et spill med kort på bordet, gå tilbake til et tidligere valg og prøv den andre veien. I et åpent spill som Golf
          er det den raskeste måten å lære hvor langt fremover du bør se.
        </p>

        <h2>Golf, kortspillet og slektningene</h2>
        <p>
          Golfkabal (Golf Solitaire) er ikke selskapsspillet Golf, der alle har fire eller seks kort foran seg og bytter dem mot
          lave kort. Det er en klassisk kabal for én person, som deler regelen om én opp eller ned med{" "}
          <Link href={p("/tripeaks-solitaire")}>TriPeaks-kabal</Link>, som gjemmer de fleste kortene i tre topper, og med Black
          Hole, der kort fra vifter på tre havner i én bunke i midten.
        </p>

        <h2>Andre spill å prøve</h2>
        <p>
          Ser du etter enda et åpent spill der planlegging lønner seg, prøv <Link href={p("/freecell")}>FreeCell</Link>, eller
          bryt ned en pyramide av kort med par som blir 13 i <Link href={p("/pyramid-solitaire")}>Pyramidekabal</Link>.
        </p>
      </>
    ),
  },
};
