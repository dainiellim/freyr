import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * Norwegian (Bokmål) TriPeaks: the game page and its guide. Norwegian sites (FRVR, CrazyGames) keep
 * the English name, and the site names its games as kabal compounds (Pyramidekabal,
 * Edderkoppkabal), so "TriPeaks-kabal" leads, with TriPeaks Solitaire, Tri Peaks, Three Peaks and
 * Tri Towers alongside. Same du and card terms as no.tsx: bunken, kastebunken, ess, knekt, dame,
 * konge, with the suit first in card names (spar dame).
 */
const p = (path: string) => localePath("no", path);

export const noTriPeaks: Content = {
  "/tripeaks-solitaire": {
    title: "TriPeaks-kabal (Tri Peaks) – spill gratis",
    description:
      "Spill TriPeaks-kabal gratis (Tri Peaks, Three Peaks): rydd tre topper med kort som er én høyere eller lavere enn kastebunken. Uten nedlasting og uten konto.",
    name: "TriPeaks-kabal",
    faq: [
      {
        q: "Er Tri Peaks og TriPeaks samme spill?",
        a: "Ja. TriPeaks, Tri Peaks, Three Peaks, Triple Peaks og Tri Towers er navn på den samme kabalen: du rydder tre topper med kort ved å legge et kort som er én høyere eller lavere enn det øverste på kastebunken.",
      },
      {
        q: "Kan man legge konge på ess i TriPeaks?",
        a: "Med «Konge–ess: på» (standard her og regelen i de fleste versjoner) kan du det: konge og ess regnes som naboer, så kongen kan gå på esset og esset på kongen. Med «av» gjelder den strengere klassiske regelen, og rekken stopper ved ess og konge.",
      },
      {
        q: "Betyr fargen noe?",
        a: "Nei. Bare verdien teller. På en 7 kan du legge hvilken som helst 6 eller 8, uansett farge.",
      },
      {
        q: "Hvor mange ganger kan man gå gjennom bunken?",
        a: "Én gang. Når bunken er tom og ingen kort på toppene er én høyere eller lavere enn kastebunken, er spillet over. Med Angre går du tilbake og prøver en annen rekkefølge.",
      },
      {
        q: "Er TriPeaks-kabal vanskelig?",
        a: "Reglene lærer du på et minutt, og et spill går fort, men mange spill kan ikke vinnes, særlig med «Konge–ess: av». Det som hjelper mest, er å velge riktig når to kort passer, og å ikke bruke opp bunken for tidlig.",
      },
      {
        q: "Er TriPeaks gratis?",
        a: "Ja. Spill så mange runder du vil i nettleseren på mobil, nettbrett eller PC, uten nedlasting og uten konto.",
      },
    ],
    body: (
      <>
        <h1>TriPeaks-kabal (Tri Peaks) – spill gratis på nett</h1>
        <p className="lead">
          TriPeaks-kabal er rask og lett å lære: du rydder tre topper med kort ved å legge kort etter kort som er én høyere
          eller lavere enn det øverste på kastebunken. Lag lange rekker, spar på bunken og rydd alle 28 kortene for å vinne.
        </p>

        <h2>Slik spiller du TriPeaks-kabal</h2>
        <h3>Mål</h3>
        <p>Å rydde alle 28 kortene fra de tre toppene.</p>
        <h3>Oppsett</h3>
        <p>
          28 kort legges i tre topper som henger sammen: tre rader med kort med baksiden opp, som spisser seg til i hver
          topp, og under dem en nederste rad med ti åpne kort. Ett kort snus og starter kastebunken, og de resterende 23 er
          bunken.
        </p>
        <GuideFigure name="tripeaks-layout" locale="no" />
        <h3>Regler</h3>
        <ul>
          <li>Et åpent kort på toppene kan legges på kastebunken hvis det er nøyaktig én høyere eller lavere enn det øverste kortet.</li>
          <li>Farge betyr ingenting. En 9 passer på hvilken som helst 8 og hvilken som helst 10.</li>
          <li>Et kort med baksiden opp snus når begge kortene som dekker det, er borte.</li>
          <li>I én rekke kan du gå både opp og ned: 6, 7, 8, 7, 6 er helt greit.</li>
          <li>Kan du ikke legge noe, snur du neste kort fra bunken over på kastebunken. Du går bare én gang gjennom bunken.</li>
          <li>Med «Konge–ess: på» er konge og ess naboer, så en rekke kan gå dame, konge, ess, 2.</li>
        </ul>
        <h3>Kontroller</h3>
        <ul>
          <li>Klikk på et kort for å legge det på kastebunken, eller dra det dit. Klikk på bunken for å snu et nytt kort.</li>
          <li><strong>Angre</strong> er ubegrenset, og <strong>Hint</strong> viser et kort du kan spille.</li>
        </ul>

        <h2>Raske tips</h2>
        <ol>
          <li>
            <strong>Gjør rekkene så lange som mulig.</strong> Hvert kort du spiller, er ett kort mindre fra bunken. Før du
            begynner, se etter den lengste kjeden, ikke bare det første kortet som passer.
          </li>
          <li>
            <strong>Åpne skjulte kort først.</strong> Hvis to kort passer, spill det som snur et kort med baksiden opp. Hvert
            nytt kort er en ny sjanse til å fortsette.
          </li>
          <li>
            <strong>Jobb med alle tre toppene.</strong> Rydder du én og lar de andre ligge skjult, får du lite å velge mellom
            senere.
          </li>
          <li>
            <strong>Tenk på neste kort.</strong> Passer både 5 og 7 på en 6, velg det som gir deg et kort til å fortsette med.
          </li>
          <li>
            <strong>Tell bunken.</strong> 23 kort og én runde – hvert kort teller. Snu bare når ingenting passer på toppene.
          </li>
        </ol>

        <h2>TriPeaks, Tri Peaks, Three Peaks eller Tri Towers?</h2>
        <p>
          Det er samme spill. Robert Hogue fant opp TriPeaks i 1989; gjennom Windows nådde det millioner av spillere, og i dag
          er det med i Microsofts kabalsamling. Du ser det også skrevet Tri Peaks eller Tri-Peaks, og med navnene Three Peaks,
          Triple Peaks og Tri Towers etter de tre tårnene av kort. Navnet endrer ikke reglene: kort én opp eller ned, og tre
          topper å rydde.
        </p>
        <p>
          Nærmeste slektning er <Link href={p("/golf-solitaire")}>Golfkabal</Link>, med samme regel om én opp eller ned, men
          med sju kolonner i stedet for topper. Også <Link href={p("/pyramid-solitaire")}>Pyramidekabal</Link> har en pyramide
          av kort, men der fjerner du par som til sammen blir 13.
        </p>

        <h2>Konge–ess: på eller av</h2>
        <p>Med knappene over bordet velger du om konge og ess henger sammen. Bytter du, starter et nytt spill.</p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Konge–ess: på</th><th>Konge–ess: av</th></tr>
          </thead>
          <tbody>
            <tr><td>Konge på ess, ess på konge</td><td>Lov</td><td>Ikke lov</td></tr>
            <tr><td>Eksempel på rekke</td><td>Knekt, dame, konge, ess, 2</td><td>Knekt, dame, konge og stopp</td></tr>
            <tr><td>Vanskelighetsgrad</td><td>Lettere, den vanligste regelen</td><td>Vanskeligere, den strenge klassiske regelen</td></tr>
          </tbody>
        </table>
        <p>
          Med «på» bryter konge og ess aldri en rekke, og derfor kalles det noen ganger lett TriPeaks. Med «av» er de
          blindveier, så det lønner seg å spille dem tidlig mens nabokortene fortsatt er i spill.
        </p>

        <h2>Hvorfor noen spill ikke kan vinnes</h2>
        <p>
          TriPeaks skjuler 18 av 28 kort med baksiden opp, og du går bare én gang gjennom bunken. Noen ganger ligger kortet du
          trenger under kortet som trenger det, eller alle fire kortene av en verdi er brukt opp før toppene er ryddet. Ingen
          rekkefølge kan rette på det, så noen spill er tapt fra starten. Angre er den beste læreren: spill samme spill på
          nytt, velg det andre kortet der du hadde et valg, og se hvor langt en annen rekke kommer.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-tripeaks-solitaire": {
    published: "2026-12-04",
    title: "Slik spiller du TriPeaks-kabal: regler og tips",
    description:
      "Slik spiller du TriPeaks-kabal (Tri Peaks): oppsett av de tre toppene, kort én høyere eller lavere, konge og ess, bunken og strategier som gir flere seire.",
    h1: "Slik spiller du TriPeaks-kabal: regler og strategi",
    faq: [
      {
        q: "Hvilke kort kan legges på kastebunken?",
        a: "Alle åpne kort på toppene som er nøyaktig én høyere eller lavere enn det øverste kortet, uansett farge. På en 7 passer for eksempel hjerter 6 og spar 8.",
      },
      {
        q: "Henger konge og ess sammen?",
        a: "Bare med «Konge–ess: på», som er standard på Zolitaire og i de fleste versjoner. Med «av» stopper en rekke ved kongen og esset.",
      },
      {
        q: "Når snus skjulte kort?",
        a: "Når begge kortene som dekker det, er spilt. Den nederste raden med ti kort ligger åpen fra starten.",
      },
      {
        q: "Kan man gå gjennom bunken igjen?",
        a: "Nei. De 23 kortene i bunken snus ett og ett og bare én gang. Når den er tom, begynner du ikke på nytt.",
      },
      {
        q: "Er Tri Towers og Three Peaks samme kabal?",
        a: "Ja, det er bare andre navn. Three Peaks, Triple Peaks og Tri Towers har de samme reglene som TriPeaks.",
      },
      {
        q: "Er TriPeaks det samme som Golfkabal?",
        a: "Nei, men de er i slekt. I begge legger du kort som er én høyere eller lavere på kastebunken. Golf legger sju kolonner med fem kort, alle åpne; TriPeaks tre topper, for det meste skjult.",
      },
    ],
    body: (
      <>
        <p className="lead">
          TriPeaks-kabal (Tri Peaks, også kjent som Three Peaks eller Tri Towers) er en rask kabal med enkle regler: du legger
          kort som er én høyere eller lavere enn det øverste på kastebunken, og rydder tre topper. Et spill tar noen minutter,
          og forskjellen på nybegynneren og den erfarne spilleren ligger i hvilket kort man velger.
        </p>

        <h2>Målet</h2>
        <p>Å spille alle 28 kortene fra bordet over på kastebunken og rydde de tre toppene. Kort som blir igjen i bunken, teller ikke.</p>

        <h2>Slik legger du opp TriPeaks-kabal</h2>
        <ol>
          <li>Stokk en kortstokk med 52 kort.</li>
          <li>
            Legg tre topper ved siden av hverandre med baksiden opp: ett kort på toppen av hver, under det stadig bredere rader,
            først 6 og så 9 kort. Til sammen 18 skjulte kort.
          </li>
          <li>Legg under dem en rad med 10 åpne kort som dekker den nederste raden i toppene.</li>
          <li>Snu ett kort – det starter <strong>kastebunken</strong>. De resterende 23 kortene er <strong>bunken</strong>.</li>
        </ol>
        <GuideFigure name="tripeaks-layout" locale="no" />

        <h2>Reglene</h2>
        <h3>Slik spiller du et kort</h3>
        <p>
          Hvert åpent kort på toppene som skiller seg med én fra det øverste kortet, kan legges på: på en 8 passer en 7 eller
          en 9. Farge teller ikke. Kortet du spiller, blir det nye øverste kortet, så du spiller videre: 5, 6, 7, 6, 5 er helt
          i orden.
        </p>
        <h3>Å åpne skjulte kort</h3>
        <p>
          Hvert kort i en topp ligger på to kort i raden under. Når begge er borte, snus det og kan spilles. Kortet på toppen
          av en topp blir ledig helt til slutt.
        </p>
        <h3>Bunken</h3>
        <p>
          Passer ingenting på toppene, snur du neste kort fra bunken over på kastebunken og spiller videre fra det. Du går bare
          én gang gjennom bunken.
        </p>
        <h3>Konge og ess</h3>
        <table className="compare">
          <thead>
            <tr><th></th><th>Konge–ess: på</th><th>Konge–ess: av</th></tr>
          </thead>
          <tbody>
            <tr><td>På en konge kan du legge</td><td>Dame eller ess</td><td>Bare dame</td></tr>
            <tr><td>På et ess kan du legge</td><td>2 eller konge</td><td>Bare 2</td></tr>
            <tr><td>Vanskelighetsgrad</td><td>Lettere, den vanligste regelen</td><td>Vanskeligere, den strenge klassiske regelen</td></tr>
          </tbody>
        </table>
        <h3>Vinne og tape</h3>
        <p>
          Du vinner når alle tre toppene er ryddet. Du taper når bunken er tom og ingen kort på toppene passer lenger.
        </p>

        <h2>Strategi for TriPeaks-kabal</h2>
        <h3>Planlegg den lengste rekken, ikke bare første trekk</h3>
        <p>
          Før du spiller, se over alle åpne kort og følg kjedene. Ligger det en 6 på kastebunken og du har 7, 8, 9 på den ene
          siden og bare én 5 på den andre, gå oppover først. Hvert kort i rekken er et kort du sparer i bunken.
        </p>
        <h3>Velg kortet som åpner et nytt</h3>
        <p>
          Har du to valg, spill kortet som snur et skjult kort. Et nytt kort er en ny sjanse til å fortsette; et kort fra en rad
          som allerede er åpen, gir ingenting nytt.
        </p>
        <h3>Hold toppene i balanse</h3>
        <p>
          Jobber du bare med én topp og lar de to andre ligge, krymper valgene fort. Fordel trekkene på alle tre, så flere kort
          ligger åpne samtidig.
        </p>
        <h3>Spar på bunken</h3>
        <p>
          23 kort og én runde: bunken er klokken din. Snu bare når ingenting passer på toppene, og se over hele bordet én gang
          til før hvert kort.
        </p>
        <h3>Følg med på verdier som tar slutt</h3>
        <p>
          Det finnes bare fire kort av hver verdi. Er tre åttere allerede spilt, kan sjuerne og nierne på toppene få problemer
          med å henge seg på. Spill dem mens nabokortene er i spill, særlig med «Konge–ess: av», der konge og ess er blindveier.
        </p>
        <h3>Lær med Angre</h3>
        <p>
          Går et spill galt, gå tilbake til siste valg og spill det andre kortet. Du ser fort at ett trekk kan forandre en hel
          rekke.
        </p>

        <h2>Hvor TriPeaks kommer fra</h2>
        <p>
          Robert Hogue fant opp TriPeaks i 1989, og kabalen ble kjent gjennom Windows. I dag er den med i Microsofts
          kabalsamling sammen med Klondike, Edderkoppkabal, FreeCell og Pyramide. Den hører til samme familie som{" "}
          <Link href={p("/golf-solitaire")}>Golfkabal</Link>, som også spilles med kort én opp eller ned, men med sju åpne
          kolonner.
        </p>

        <h2>Andre spill å prøve</h2>
        <p>
          Liker du å bryte ned en pyramide av kort? Prøv <Link href={p("/pyramid-solitaire")}>Pyramidekabal</Link>, der du
          fjerner par som blir 13. Lyst på klassikeren? Spill en runde <Link href={p("/")}>kabal</Link>.
        </p>
      </>
    ),
  },
};
