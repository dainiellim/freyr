import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import ContactForm from "@/components/ContactForm";
import { withRef } from "@/lib/ref";
import { localePath } from "../locales";
import type { Content } from "./types";

/**
 * Norwegian (Bokmål) pages. Written for how Norwegian players search, not word for word from
 * English: "kabal" (with "Klondike" and "Turn 1 / Draw 1") on the home page, "Edderkoppkabal" with
 * "2 farger" and "4 farger", "Pyramidekabal", "Hjerter" for Hearts and "Mahjong gratis". Informal
 * du, and the card terms used in i18n/ui-no.ts: bunken, kastebunken, grunnbunker, kolonner,
 * rekker, farger, ledige celler, stikk, bud, trumf, overstikk.
 */
const p = (path: string) => localePath("no", path);

export const no: Content = {
  "/": {
    title: "Kabal gratis – Klondike 1 kort (Turn 1)",
    description:
      "Spill kabal gratis: klassisk 7-kabal (Klondike) der du snur 1 kort om gangen (Turn 1 / Draw 1), i fullskjerm med ubegrenset angring og hint, uten konto.",
    name: "Kabal 1 kort (Klondike Turn 1)",
    faq: [
      {
        q: "Er kabal det samme som Klondike?",
        a: "Ja. Klondike er det egentlige navnet på spillet de fleste bare kaller kabal eller 7-kabal, etter de sju kolonnene: sju kolonner, en bunke du trekker kort fra, og fire grunnbunker som skal fylles opp. Edderkoppkabal, FreeCell og Pyramidekabal er også kabaler, siden du spiller dem alene, men hver av dem har sine egne regler.",
      },
      {
        q: "Hva betyr det å snu 1 kort?",
        a: "Du snur bare ett kort fra bunken om gangen. Da kan du nå hvert eneste kort i bunken, og det er derfor denne varianten er den letteste og roligste. Med 3 kort snur du tre om gangen, og bare det øverste kan spilles.",
      },
      {
        q: "Går alle kabaler opp?",
        a: "Nei. Noen spill kan ikke vinnes selv med perfekt spill, fordi et kort du trenger, ligger under kort som ikke kan flyttes. Å snu 1 kort med ubegrenset antall runder gjennom bunken, slik som her, gir de beste sjansene.",
      },
      {
        q: "Hvor mange ganger kan jeg gå gjennom bunken?",
        a: "Så mange ganger du vil. Når bunken er tom, klikker du på plassen dens: kastebunken snus tilbake med baksiden opp, og du starter en ny runde.",
      },
      {
        q: "Kan jeg legge hvilket som helst kort på en tom kolonne?",
        a: "Nei. På en tom kolonne kan du bare legge en konge eller en rekke som begynner med en konge.",
      },
      {
        q: "Finnes det en angreknapp?",
        a: "Ja, og den er ubegrenset. Du kan angre trekk helt tilbake til starten av spillet. Ctrl+Z (eller Cmd+Z på Mac) fungerer også.",
      },
      {
        q: "Kan jeg spille det samme spillet en gang til?",
        a: "Ja. Knappen Start på nytt begynner det samme spillet fra starten med alle kortene på de samme plassene, så du kan prøve en annen strategi.",
      },
      {
        q: "Må jeg laste ned noe eller opprette en konto?",
        a: "Nei. Kabalen kjører i nettleseren på PC, nettbrett og mobil, uten installasjon og uten konto.",
      },
    ],
    body: (
      <>
        <h1>Klassisk kabal med 1 kort</h1>
        <p className="lead">
          Kabal med 1 kort (på engelsk Solitaire Turn 1 eller Draw 1) er Klondike, også kalt 7-kabal, i sin roligste form: du snur kortene
          fra bunken ett og ett, så hvert kort er innen rekkevidde. Mange lærte dette spillet på den første PC-en hjemme.
          Her spiller du på grønn filt i fullskjerm, med klassiske kort, ubegrenset antall runder gjennom bunken og
          ubegrenset angring. Ingen hast og ingen tidsfrist.
        </p>
        <p>
          Dra et kort for å flytte det, eller klikk på det, så går det selv til det beste stedet. Når bunken er tom og
          alle kortene ligger med billedsiden opp, klikker du på <strong>Fullfør automatisk</strong>, så legger resten seg
          på grunnbunkene av seg selv. Lyst på en større utfordring? Prøv{" "}
          <Link href={p("/solitaire-turn-3")}>kabal med 3 kort</Link>.
        </p>

        <h2>Slik spiller du kabal</h2>
        <h3>Mål</h3>
        <p>
          Flytt alle 52 kortene til de fire <strong>grunnbunkene</strong> øverst til høyre. Hver grunnbunke hører til én
          farge og bygges i rekkefølge, fra ess til konge. Du vinner når alle fire er fulle.
        </p>
        <h3>Oppleggingen</h3>
        <p>
          Kortene ligger i sju <strong>kolonner</strong>. Den første har ett kort, den andre to og så videre opp til sju.
          I hver kolonne ligger bare det nederste kortet med billedsiden opp, resten ligger under det med baksiden opp.
          De øvrige 24 kortene utgjør <strong>bunken</strong> øverst til venstre.
        </p>
        <GuideFigure name="solitaire-layout" locale="no" />
        <h3>Regler</h3>
        <ul>
          <li>I kolonnene bygger du <strong>nedover</strong> og <strong>annenhver rød og svart</strong>: en rød 7 på en svart 8, en svart 6 på den røde 7-eren.</li>
          <li>Du kan flytte et åpent kort eller en hel rekke, hvis det første kortet i rekken passer der du legger den.</li>
          <li>Når et kort med baksiden opp blir liggende nederst i en kolonne, snus det automatisk.</li>
          <li>På en tom kolonne kan du bare legge en konge (eller en rekke som begynner med en konge).</li>
          <li>Klikk på bunken for å snu et kort over på <strong>kastebunken</strong>. Det øverste kortet der kan spilles til kolonnene eller til en grunnbunke.</li>
          <li>Når bunken er tom, klikker du på den for å snu kastebunken tilbake. Antall runder er ubegrenset.</li>
          <li>Grunnbunkene bygges <strong>i samme farge</strong>, fra ess. Du kan også ta et kort tilbake fra en grunnbunke hvis du trenger det i kolonnene.</li>
        </ul>
        <h3>Kontroller</h3>
        <ul>
          <li><strong>Nytt spill</strong> deler ut nye kort. <strong>Start på nytt</strong> spiller det samme spillet en gang til.</li>
          <li><strong>Angre</strong> tar tilbake det siste trekket, så mange ganger du vil (Ctrl+Z / Cmd+Z).</li>
          <li><strong>Hint</strong> viser et fornuftig trekk når du står fast.</li>
          <li>Høyttalerikonet slår lyden av og på.</li>
        </ul>

        <h2>Raske tips</h2>
        <ol>
          <li><strong>Snu skjulte kort først.</strong> Når to trekk ser like gode ut, velg det som avdekker et kort.</li>
          <li><strong>Ikke tøm en kolonne før du har en konge til den.</strong> Bare en konge kan fylle den tomme plassen.</li>
          <li><strong>Ikke legg kort på grunnbunkene for tidlig.</strong> Høye kort er ofte mer nyttige i kolonnene.</li>
          <li><strong>Test ideer med angring.</strong> Prøv én vei og angre den hvis den ikke fører noe sted.</li>
        </ol>

        <h2>Kabal: 1 kort eller 3 kort</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 kort</th><th>3 kort</th></tr>
          </thead>
          <tbody>
            <tr><td>Kort fra bunken</td><td>Ett om gangen</td><td>Tre om gangen, bare det øverste kan spilles</td></tr>
            <tr><td>Tilgjengelige kort i bunken</td><td>Alle</td><td>Hvert tredje, til du spiller et av dem</td></tr>
            <tr><td>Vanskelighetsgrad</td><td>Lettere og roligere</td><td>Vanskeligere, krever planlegging</td></tr>
            <tr><td>Passer for</td><td>Nybegynnere og en rask runde</td><td>Erfarne spillere og alle som liker den klassiske utfordringen</td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/solitaire-turn-3": {
    title: "Kabal 3 kort (Turn 3) – spill gratis",
    description:
      "Spill kabal med 3 kort gratis (Solitaire Turn 3 / Draw 3): den klassiske, vanskeligere varianten av Klondike, med ubegrenset angring og uten konto.",
    name: "Kabal 3 kort (Klondike med tre kort)",
    faq: [
      {
        q: "Hva er kabal med 3 kort?",
        a: "Det er klassisk kabal (Klondike) der kortene fra bunken legges på kastebunken tre om gangen. Bare det øverste kan spilles, så kortene under blir tilgjengelige først når du spiller kortet som ligger over dem.",
      },
      {
        q: "Er det vanskeligere enn 1 kort?",
        a: "Ja, betydelig. Med 1 kort har du tilgang til hvert kort i bunken. Med 3 kort når du bare hvert tredje kort i én runde, med mindre et kort du spiller, forskyver rekkefølgen. Derfor låser flere spill seg, og du må planlegge lenger fram.",
      },
      {
        q: "Er «Draw 3» og «Turn 3» det samme?",
        a: "Ja. Kabal 3 kort, Klondike 3 kort og på engelsk Turn 3 eller Draw 3 er forskjellige navn på den samme regelen: du snur tre kort fra bunken hver gang.",
      },
      {
        q: "Hvor mange runder gjennom bunken får jeg?",
        a: "Ubegrenset. Når bunken er tom, klikker du på plassen dens for å snu kastebunken og gå gjennom den en gang til.",
      },
      {
        q: "Hvorfor endret rekkefølgen i bunken seg?",
        a: "Fordi et kort ble spilt fra kastebunken. Hvert kort som tas bort, endrer hvilke kort som havner øverst i neste runde. Det er hele poenget med 3 kort: et kort spilt fra kastebunken kan gjøre et annet kort tilgjengelig neste gang.",
      },
      {
        q: "Snudde kabalen i Windows 1 eller 3 kort?",
        a: "Den opprinnelige kabalen i Windows snudde 3 kort som standard, med mulighet for 1. Derfor regner mange kabal med 3 kort som den «ekte».",
      },
      {
        q: "Kan jeg angre trekk?",
        a: "Ja. Angring er ubegrenset, også når du snur kort fra bunken, så du kan gå tilbake og prøve en annen vei. Ctrl+Z eller Cmd+Z fungerer også.",
      },
    ],
    body: (
      <>
        <h1>Kabal med 3 kort på nett</h1>
        <p className="lead">
          Kabal med 3 kort (på engelsk Solitaire Turn 3 eller Draw 3) er den tradisjonelle måten å spille på: kortene
          fra bunken legges på kastebunken tre og tre, og bare det øverste kan spilles. Mange som spilte på Windows,
          vokste opp med denne versjonen. Den belønner tålmodighet og planlegging.
        </p>
        <p>
          Bordet, reglene og kontrollene er de samme som i{" "}
          <Link href={p("/")}>kabal med 1 kort</Link>. Bare bunken er annerledes, men den forskjellen endrer alt.
        </p>

        <h2>Slik spiller du kabal med 3 kort</h2>
        <h3>Mål</h3>
        <p>Legg alle 52 kortene på de fire grunnbunkene etter farge, fra ess til konge.</p>
        <h3>Oppleggingen</h3>
        <p>
          Sju kolonner med fra ett til sju kort, der bare det nederste i hver ligger med billedsiden opp. De øvrige 24
          kortene utgjør bunken.
        </p>
        <h3>Regler</h3>
        <ul>
          <li>Klikk på bunken for å snu <strong>tre kort</strong> over på kastebunken. De ligger i vifte, så du ser alle tre, men du kan bare spille det øverste (det til høyre).</li>
          <li>Når du spiller det øverste kortet, blir kortet under tilgjengelig, og så videre.</li>
          <li>Er det færre enn tre kort igjen i bunken, snur du de som er igjen.</li>
          <li>Når bunken er tom, klikker du på den for å snu kastebunken tilbake. Antall runder er ubegrenset.</li>
          <li>Alt annet er klassisk Klondike: annenhver rød og svart i kolonnene, bare konger på tomme kolonner og grunnbunker i samme farge fra ess.</li>
        </ul>
        <GuideFigure name="solitaire-turn-3-waste" locale="no" />

        <h2>Strategi med 3 kort</h2>
        <ol>
          <li><strong>Lær deg bunken i første runde.</strong> Legg merke til hvilket kort som ligger øverst i hver tregruppe. Endres ikke rekkefølgen, kommer de samme kortene neste gang.</li>
          <li><strong>Når du spiller fra kastebunken, forskyver du rekkefølgen.</strong> Hvert kort du tar, forskyver tregruppene i neste runde. Det kan få fram et begravd kort du trenger, eller skjule et annet som kunne vært nyttig.</li>
          <li><strong>Tell før du spiller.</strong> Er kortet du leter etter, nummer to i sin tregruppe, kan ett kort spilt fra kastebunken tidligere i samme runde flytte det til toppen.</li>
          <li><strong>Åpne kolonnene først.</strong> Akkurat som med 1 kort er det vanligvis verdt mer å avdekke et skjult kort enn noe annet trekk.</li>
          <li><strong>Hold på mulighetene i kolonnene.</strong> Et kort som blir liggende i en kolonne i stedet for på grunnbunken, kan gi plass til et kort fra kastebunken og endrer samtidig rekkefølgen i bunken.</li>
          <li><strong>Angring er din venn.</strong> Med 3 kort koster små feil mye. Prøv én vei og gå tilbake når du står fast.</li>
        </ol>

        <h2>Hvor vanskelig er kabal med 3 kort?</h2>
        <p>
          Det er et tydelig steg opp fra 1 kort. I hver runde er to av tre kort i bunken skjult, så du kan stå fast selv
          om kortet du trenger, ligger i bunken. Du vinner sjeldnere enn med 1 kort, og hver seier er fortjent. Det er
          det samme puslespillet, du ser bare mindre og må planlegge mer.
        </p>

        <h2>3 kort eller 1 kort</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>3 kort</th><th>1 kort</th></tr>
          </thead>
          <tbody>
            <tr><td>Kort fra bunken</td><td>Tre, det øverste kan spilles</td><td>Ett</td></tr>
            <tr><td>Tilgjengelige kort i bunken</td><td>Hvert tredje, forskyves når du spiller</td><td>Alle</td></tr>
            <tr><td>Vanskelighetsgrad</td><td>Vanskelig</td><td>Lettere</td></tr>
            <tr><td>Spill</td><td>Du er her</td><td><Link href={p("/")}>Kabal 1 kort</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/spider-solitaire": {
    title: "Edderkoppkabal (Spider Solitaire) gratis",
    description:
      "Spill Edderkoppkabal (Spider Solitaire) gratis på nett: klassikeren med 1 farge, og i tillegg 2 og 4 farger. Rekker fra konge til ess, angring og hint.",
    name: "Edderkoppkabal (Spider Solitaire)",
    faq: [
      {
        q: "Er Edderkoppkabal med 1 farge lett?",
        a: "Det er den letteste varianten av Edderkoppkabal. Alle 104 kortene er spar, så hvert kort som passer i verdi, har også riktig farge, og de fleste spill kan vinnes med nøye spill.",
      },
      {
        q: "Hvordan vinner man Edderkoppkabal?",
        a: "Bygg åtte hele rekker fra konge til ess i kolonnene. Hver ferdig rekke forsvinner fra bordet, og når alle åtte er borte, har du vunnet.",
      },
      {
        q: "Hvorfor kan jeg ikke dele ut flere kort?",
        a: "Før du deler ut fra bunken, må det ligge minst ett kort i hver kolonne. Legg et kort eller en rekke i den tomme kolonnen, og del så ut.",
      },
      {
        q: "Kan jeg legge hvilket som helst kort på en tom kolonne?",
        a: "Ja. I motsetning til vanlig kabal kan du i Edderkoppkabal legge hvilket som helst kort eller hvilken som helst rekke på en tom kolonne, ikke bare en konge.",
      },
      {
        q: "Er angringen ubegrenset?",
        a: "Ja. Angre tar tilbake så mange trekk du vil, også utdelinger fra bunken. Ctrl+Z (eller Cmd+Z) fungerer også.",
      },
    ],
    body: (
      <>
        <h1>Edderkoppkabal gratis på nett</h1>
        <p className="lead">
          Edderkoppkabal (Spider Solitaire) spilles med to kortstokker i ti kolonner. Bygg rekker fra konge til ess, og
          hver hele rekke forsvinner fra bordet. Dette er versjonen med 1 farge, perfekt å begynne med. Vil du ha mer?
          Prøv <Link href={p("/spider-solitaire-2-suits")}>2 farger</Link> eller{" "}
          <Link href={p("/spider-solitaire-4-suits")}>4 farger</Link>.
        </p>

        <h2>Slik spiller du Edderkoppkabal</h2>
        <h3>Mål</h3>
        <p>Bygg åtte hele rekker fra konge til ess i samme farge. Fjern alle åtte fra bordet, så vinner du.</p>
        <h3>Oppleggingen</h3>
        <p>
          104 kort ligger i ti kolonner: seks i hver av de fire første og fem i hver av de andre, og bare det øverste
          kortet ligger med billedsiden opp. De øvrige 50 kortene venter i bunken på fem utdelinger med ti kort.
        </p>
        <GuideFigure name="spider-layout" locale="no" />
        <h3>Regler</h3>
        <ul>
          <li>Du kan legge et hvilket som helst kort på et kort som er én høyere: en 6 på en 7.</li>
          <li>En rekke kan bare flyttes samlet hvis den er i samme farge og i riktig rekkefølge. Med 1 farge gjelder det alle.</li>
          <li>På en tom kolonne kan du legge hvilket som helst kort eller hvilken som helst rekke.</li>
          <li>Når du flytter kortene vekk fra et kort med baksiden opp, snus det automatisk.</li>
          <li>Ingen trekk? Klikk på bunken for å dele ut ett kort på hver kolonne. Det må ligge et kort i hver kolonne først.</li>
          <li>En hel rekke fra konge til ess forsvinner fra bordet av seg selv.</li>
        </ul>
        <h3>Kontroller</h3>
        <ul>
          <li>Dra et kort eller en rekke, eller klikk på det, så går det selv til det beste stedet.</li>
          <li><strong>Angre</strong> er ubegrenset, <strong>Hint</strong> viser et godt trekk, og <strong>Start på nytt</strong> spiller det samme spillet en gang til.</li>
        </ul>

        <h2>Raske tips</h2>
        <ol>
          <li><strong>Snu skjulte kort først.</strong> Det er de som stenger deg inne.</li>
          <li><strong>Tøm en kolonne tidlig.</strong> Det er den mest verdifulle plassen i spillet.</li>
          <li><strong>Rydd opp før hver utdeling.</strong> De nye kortene havner på alle kolonnene, så gjør alle trekkene dine først.</li>
        </ol>

        <h2>1 farge, 2 farger eller 4 farger?</h2>
        <p>
          Reglene er de samme, det er bare antallet farger (også kalt sorter) som endres. Med 1 farge har hvert kort som passer i verdi,
          også riktig farge. Med 2 eller 4 farger kan du fortsatt legge et hvilket som helst kort på et høyere, men bare
          rekker i samme farge flyttes og forsvinner samlet, så fargene må holdes adskilt.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 farge</th><th>2 farger</th><th>4 farger</th></tr>
          </thead>
          <tbody>
            <tr><td>Vanskelighetsgrad</td><td>Lett til middels</td><td>Krevende</td><td>Vanskelig</td></tr>
            <tr><td>Spill</td><td>Denne siden</td><td><Link href={p("/spider-solitaire-2-suits")}>Edderkoppkabal 2 farger</Link></td><td><Link href={p("/spider-solitaire-4-suits")}>Edderkoppkabal 4 farger</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/spider-solitaire-2-suits": {
    title: "Edderkoppkabal 2 farger (2 Suits) gratis",
    description:
      "Spill Edderkoppkabal med 2 farger gratis (Spider Solitaire 2 Suits): spar og hjerter, to kortstokker, rekker fra konge til ess. Ubegrenset angring og hint.",
    name: "Edderkoppkabal 2 farger",
    faq: [
      {
        q: "Hva er Edderkoppkabal med 2 farger?",
        a: "Det er Edderkoppkabal med 2 sorter, som bare spilles med spar og hjerter: 52 kort av hver farge. Reglene er de samme som med 1 farge, men bare rekker i samme farge flyttes og forsvinner samlet.",
      },
      {
        q: "Er det mye vanskeligere enn 1 farge?",
        a: "Ja. Halvparten av gangene har kortet som passer i verdi, feil farge, så rekkene blandes og må ryddes. For mange spillere er 2 farger det mest tilfredsstillende nivået: vanskelig, men mulig å vinne.",
      },
      {
        q: "Kan jeg legge en hjerter på en spar?",
        a: "Ja, du kan legge et hvilket som helst kort på et kort som er én høyere. En blandet rekke kan likevel ikke flyttes samlet, og bare en rekke fra konge til ess i samme farge forsvinner.",
      },
      {
        q: "Hvor mange rekker må jeg bygge for å vinne?",
        a: "Åtte: fire hele rekker i spar og fire i hjerter.",
      },
    ],
    body: (
      <>
        <h1>Edderkoppkabal med 2 farger</h1>
        <p className="lead">
          Edderkoppkabal med 2 farger (Spider Solitaire 2 Suits) er neste steg etter 1 farge: spar og hjerter, to
          kortstokker og ti kolonner. Du kan fortsatt legge et hvilket som helst kort på et høyere, men bare rekker i
          samme farge kan flyttes samlet, så hele spillet handler om å holde fargene adskilt.
        </p>

        <h2>Slik spiller du Edderkoppkabal med 2 farger</h2>
        <h3>Mål</h3>
        <p>Bygg åtte rekker fra konge til ess, hver av dem bare i spar eller bare i hjerter. Hver hele rekke forsvinner fra bordet.</p>
        <h3>Oppleggingen</h3>
        <p>
          104 kort (52 spar og 52 hjerter) i ti kolonner: 54 på bordet, med det øverste kortet i hver kolonne med
          billedsiden opp, og 50 i bunken til fem utdelinger med ti kort.
        </p>
        <h3>Regler</h3>
        <ul>
          <li>Du kan legge et hvilket som helst kort på et kort som er én høyere, uansett farge.</li>
          <li>En rekke kan bare flyttes hvis den er i samme farge og i riktig rekkefølge.</li>
          <li>På en tom kolonne kan du legge hvilket som helst kort eller hvilken som helst rekke.</li>
          <li>Står du fast, deler du ut fra bunken; det må ligge et kort i hver kolonne først.</li>
          <li>En hel rekke fra konge til ess i samme farge forsvinner fra bordet av seg selv.</li>
        </ul>

        <h2>Tips for 2 farger</h2>
        <ol>
          <li><strong>Bygg i samme farge når du kan.</strong> Hjerter på hjerter kan flyttes senere; hjerter på spar blir liggende når rekken skal flyttes.</li>
          <li><strong>Rydd med tomme kolonner.</strong> Legg kort på en tom kolonne for å løse opp en blandet rekke.</li>
          <li><strong>Et blandet trekk er greit hvis det avdekker et kort.</strong> Å snu et skjult kort er vanligvis verdt rotet i rekken.</li>
          <li><strong>Angre uten å nøle.</strong> Prøv et trekk og gå tilbake hvis det ikke gir noe.</li>
        </ol>

        <h2>Når du bør dele ut fra bunken</h2>
        <p>
          Bunken har fem utdelinger med ti kort, ett per kolonne, og telleren Utdelinger viser hvor mange som er igjen.
          En utdeling kan dekke over rekken du holder på å bygge, så gjør alle nyttige trekk først: snu skjulte kort, slå
          sammen rekker i samme farge og fyll hver tomme kolonne, for så lenge en kolonne er tom, kan du ikke dele ut.
        </p>

        <h2>Andre varianter av Edderkoppkabal</h2>
        <p>
          Edderkoppkabal med 2 farger er midt mellom de tre variantene: et tydelig steg opp fra 1 farge, uten de stadige
          fargekollisjonene du får med 4. Er du ny i Edderkoppkabal? Begynn med{" "}
          <Link href={p("/spider-solitaire")}>1 farge</Link>. Vil du ha den vanskeligste versjonen? Prøv{" "}
          <Link href={p("/spider-solitaire-4-suits")}>Edderkoppkabal med 4 farger</Link>.
        </p>
      </>
    ),
  },

  "/spider-solitaire-4-suits": {
    title: "Edderkoppkabal 4 farger (4 Suits) gratis",
    description:
      "Spill Edderkoppkabal med 4 farger gratis (Spider Solitaire 4 Suits), den vanskeligste varianten: alle fire farger, to kortstokker og ubegrenset angring.",
    name: "Edderkoppkabal 4 farger",
    faq: [
      {
        q: "Hvor vanskelig er Edderkoppkabal med 4 farger?",
        a: "Det er den vanskeligste av de tre variantene: vanskeligere enn 2 farger og mye vanskeligere enn 1 farge. Som regel har kortet som passer i verdi, feil farge, så rekkene låser seg. Gode spillere vinner en god del av spillene, men absolutt ikke alle.",
      },
      {
        q: "Kan alle spill med 4 farger vinnes?",
        a: "Nei. Noen spill går ikke opp, men med ubegrenset angring vinner du langt flere enn du tror.",
      },
      {
        q: "Hva er forskjellen fra Edderkoppkabal med 1 farge?",
        a: "Bare kortene. Med 4 farger brukes to vanlige kortstokker, med 1 farge 104 spar. Reglene er de samme, men bare rekker i samme farge flyttes og forsvinner samlet.",
      },
      {
        q: "Hvor mange rekker må jeg bygge for å vinne?",
        a: "Åtte hele rekker, to i hver farge.",
      },
    ],
    body: (
      <>
        <h1>Edderkoppkabal med 4 farger</h1>
        <p className="lead">
          Edderkoppkabal med 4 farger (Spider Solitaire 4 Suits) er den fulle utfordringen: to vanlige kortstokker, alle
          fire farger og ti kolonner. Hvert trekk teller, og et vunnet spill med 4 farger er noe å være stolt av.
        </p>

        <h2>Slik spiller du Edderkoppkabal med 4 farger</h2>
        <h3>Mål</h3>
        <p>Bygg åtte rekker fra konge til ess, hver i én farge. Hver hele rekke forsvinner fra bordet.</p>
        <h3>Oppleggingen</h3>
        <p>
          To stokkede kortstokker: 54 kort i ti kolonner med det øverste kortet med billedsiden opp, og 50 i bunken til
          fem utdelinger med ti kort.
        </p>
        <h3>Hva fire farger endrer</h3>
        <p>
          Reglene fra <Link href={p("/spider-solitaire-2-suits")}>Edderkoppkabal med 2 farger</Link> gjelder: du kan legge et hvilket som helst kort på et kort som er én høyere, og hvilket som helst kort eller hvilken som helst rekke på en tom kolonne. Det er kortene som er annerledes. Med to vanlige kortstokker har tre av fire kort som passer i verdi, feil farge, så blandede rekker oppstår fort. De kan ikke flyttes samlet, og bare en rekke fra konge til ess i samme farge forsvinner fra bordet.
        </p>

        <h2>Tips for 4 farger</h2>
        <ol>
          <li><strong>Tomme kolonner er alt.</strong> Med fire farger trenger du dem for å løse opp blandede rekker. Lag en tidlig og bruk den som verksted.</li>
          <li><strong>Samme farge først.</strong> Når to kort passer, velg alltid det i samme farge.</li>
          <li><strong>Ikke del ut for tidlig.</strong> Hver utdeling dekker kolonnene med ti nye kort. Gjør alle nyttige trekk først.</li>
          <li><strong>Tenk noen trekk fram og angre.</strong> Med ubegrenset angring blir Edderkoppkabal med 4 farger et puslespill i stedet for et sjansespill.</li>
        </ol>

        <h2>En plan for å vinne med 4 farger</h2>
        <ol>
          <li><strong>Åpningen:</strong> avdekk så mange skjulte kort som mulig, og prøv å tømme en kolonne før første utdeling.</li>
          <li><strong>Midtspillet:</strong> bruk tomme kolonner til å løse opp blandede rekker og bygge dem opp igjen i én farge.</li>
          <li><strong>Før hver utdeling:</strong> la de blandede rekkene ligge der de er minst i veien, for snart faller det ti nye kort over dem.</li>
          <li><strong>Sluttspillet:</strong> når bunken er tom, frigjør hver ferdig rekke plass. Fullfør først fargene som mangler minst.</li>
        </ol>

        <h2>Andre varianter av Edderkoppkabal</h2>
        <p>
          Vil du ha noe mildere? Spill med <Link href={p("/spider-solitaire-2-suits")}>2 farger</Link> eller den klassiske{" "}
          <Link href={p("/spider-solitaire")}>Edderkoppkabalen med 1 farge</Link>.
        </p>
      </>
    ),
  },

  "/freecell": {
    title: "FreeCell – kabal på nett gratis",
    description:
      "Spill FreeCell gratis (FreeCell Solitaire): alle 52 kort med billedsiden opp, fire ledige celler og nesten hvert spill kan vinnes. Uten nedlasting og konto.",
    name: "FreeCell",
    faq: [
      {
        q: "Er dette den samme FreeCell som i Windows?",
        a: "Ja. FreeCell ble kjent under dette navnet takket være Windows, og reglene er nøyaktig de samme.",
      },
      {
        q: "Kan alle FreeCell-spill vinnes?",
        a: "Nesten alle. Praktisk talt hvert spill kan vinnes med en god plan; av Microsofts første 32 000 spill er det bare ett som aldri har blitt løst.",
      },
      {
        q: "Hvor mange kort kan jeg flytte samtidig?",
        a: "Så mange som kunne vært flyttet ett og ett ved hjelp av ledige celler og tomme kolonner: (ledige celler + 1) × 2 for hver tomme kolonne. Zolitaire lar deg dra hele rekken hvis den får plass.",
      },
      {
        q: "Hva kan jeg legge i en ledig celle?",
        a: "Et hvilket som helst enkeltkort. De ledige cellene er midlertidige parkeringsplasser: bruk én for å komme til kortet under, og spill så det parkerte kortet videre.",
      },
      {
        q: "Hvorfor går kortene til grunnbunkene av seg selv?",
        a: "Kortene legges automatisk på grunnbunkene når de ikke lenger kan være til nytte i kolonnene. Det sparer klikk og koster deg aldri et trekk.",
      },
      {
        q: "Kan jeg spille FreeCell med færre ledige celler?",
        a: "Ja. Med fanene over bordet bytter du mellom fire, tre, to og én ledig celle. Reglene endres ikke, men hver celle mindre gjør spillet vanskeligere.",
      },
      {
        q: "Er FreeCell det samme som kabal?",
        a: "Det er en kabal, men en annen enn Klondike: alle kortene ligger åpne, det finnes ingen bunke, og du har fire ledige celler å jobbe med. Utfallet avhenger nesten bare av ferdighetene dine.",
      },
    ],
    body: (
      <>
        <h1>FreeCell gratis på nett</h1>
        <p className="lead">
          FreeCell (FreeCell Solitaire), kjent fra Windows, er kabalen der ingenting er skjult. Alle 52 kortene ligger
          med billedsiden opp, og fire ledige celler gir deg rom til å manøvrere. Nesten hvert spill kan vinnes, så hvert
          spill er et puslespill som har en løsning.
        </p>

        <h2>Slik spiller du FreeCell</h2>
        <h3>Mål</h3>
        <p>Flytt alle 52 kortene til de fire grunnbunkene, etter farge, fra ess til konge.</p>
        <h3>Oppleggingen</h3>
        <p>
          Alle kortene ligger med billedsiden opp i åtte kolonner: sju i hver av de fire første og seks i hver av de
          andre. De fire ledige cellene og de fire grunnbunkene er tomme ved start.
        </p>
        <GuideFigure name="freecell-layout" locale="no" />
        <h3>Regler</h3>
        <ul>
          <li>I kolonnene bygger du nedover, annenhver rød og svart: en rød 8 på en svart 9.</li>
          <li>Et hvilket som helst enkeltkort kan legges i en tom ledig celle.</li>
          <li>På en tom kolonne kan du legge hvilket som helst kort eller hvilken som helst rekke.</li>
          <li>Grunnbunkene bygges i samme farge, fra ess til konge.</li>
          <li>Du kan flytte en rekke samlet hvis du har nok ledige celler og tomme kolonner til å flytte den kort for kort.</li>
        </ul>
        <h3>Kontroller</h3>
        <ul>
          <li>Dra kortene, eller klikk på et kort, så går det selv til det beste stedet.</li>
          <li><strong>Angre</strong> er ubegrenset, <strong>Hint</strong> foreslår et trekk, og <strong>Start på nytt</strong> spiller spillet en gang til.</li>
        </ul>

        <h2>Raske tips</h2>
        <ol>
          <li><strong>Se før du flytter.</strong> Finn essene og legg en plan for å frigjøre dem.</li>
          <li><strong>Hold de ledige cellene tomme.</strong> Hver opptatt celle gjør rekkene du kan flytte samlet, kortere.</li>
          <li><strong>Tøm en kolonne.</strong> Den er verdt mer enn to ledige celler.</li>
        </ol>

        <h2>Er FreeCell vanskelig?</h2>
        <p>
          FreeCell er raskt å lære og gir noen av de beste vinnersjansene av alle kabaler: nesten hvert spill kan løses.
          Det vanskelige er planleggingen. Ett uoverveid trekk tidlig kan fylle cellene og føre deg inn i en blindvei.
          Liker du den slags utfordringer, kan du prøve{" "}
          <Link href={p("/spider-solitaire-2-suits")}>Edderkoppkabal med 2 farger</Link> etterpå.
        </p>

        <h2>Hvor mange ledige celler: 4, 3, 2 eller 1?</h2>
        <p>
          Klassisk FreeCell har fire ledige celler. Tar du bort noen, blir det samme spillet tydelig vanskeligere: du kan
          flytte færre kort samtidig og har mindre plass til å rydde i kolonnene. Du bytter med fanene over bordet.
        </p>
        <table className="compare">
          <thead>
            <tr><th>Ledige celler</th><th>Vanskelighetsgrad</th><th>Spill</th></tr>
          </thead>
          <tbody>
            <tr><td>4</td><td>Klassisk: nesten hvert spill kan vinnes</td><td>Denne siden</td></tr>
            <tr><td>3</td><td>Litt vanskeligere, de fleste spill kan vinnes</td><td><Link href={p("/freecell-3-cells")}>FreeCell 3 celler</Link></td></tr>
            <tr><td>2</td><td>Vanskelig: mange spill kan vinnes, men ikke alle</td><td><Link href={p("/freecell-2-cells")}>FreeCell 2 celler</Link></td></tr>
            <tr><td>1</td><td>For eksperter: mange spill kan ikke vinnes</td><td><Link href={p("/freecell-1-cell")}>FreeCell 1 celle</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/freecell-3-cells": {
    title: "FreeCell 3 celler (3 Cells) – spill gratis",
    description:
      "Spill FreeCell med 3 ledige celler gratis (3 Cells): én mindre enn i klassikeren, så hvert trekk teller. Ubegrenset angring og hint, uten konto.",
    name: "FreeCell 3 celler",
    faq: [
      {
        q: "Hvor vanskelig er FreeCell med 3 ledige celler?",
        a: "Bare litt vanskeligere enn klassisk FreeCell. De fleste spill kan fortsatt vinnes, men du har mindre rom å manøvrere i, og feil i åpningen koster mer.",
      },
      {
        q: "Hvorfor kan jeg flytte færre kort samtidig?",
        a: "Fordi en rekke flyttes kort for kort via de ledige cellene. Med tre celler og ingen tom kolonne blir det høyst fire kort; hvert kort som står parkert i en celle, gjør tallet lavere.",
      },
      {
        q: "Telles spillene mine med 3 celler for seg?",
        a: "Ja. Hver FreeCell-variant har sin egen statistikk over spilte og vunne spill, så resultatet ditt i klassisk FreeCell blir ikke påvirket.",
      },
      {
        q: "Kan jeg gå tilbake til 4 celler?",
        a: "Når som helst. Med fanene over bordet bytter du til fire, tre, to eller én ledig celle.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 3 celler</h1>
        <p className="lead">
          Klassisk FreeCell, bare med én ledig celle mindre. Det er det mildeste steget bort fra originalen: de fleste
          spill kan fortsatt vinnes, men det er ikke lenger rom for et uforsiktig trekk, og senest i midtspillet merker du
          at du mangler en celle.
        </p>

        <h2>Hva skiller FreeCell 3 celler fra vanlig FreeCell</h2>
        <p>
          Utdelingen, de åtte kolonnene og alle reglene er hentet uendret fra klassisk FreeCell; det eneste nye er at du
          har tre ledige celler i stedet for fire. Den ene cellen betyr mer enn man skulle tro, fordi den begrenser hvor
          lange rekker du kan flytte i ett trekk. Kjenner du ikke spillet ennå? Reglene finner du på siden{" "}
          <Link href={p("/freecell")}>FreeCell</Link>.
        </p>

        <h2>Hvor mange kort kan du flytte med 3 celler?</h2>
        <p>
          En rekke kan bare flyttes samlet hvis den også kunne vært flyttet kort for kort via tomme celler og kolonner.
          Med tre ledige celler blir det høyst så mange kort til en annen kolonne:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Tomme kolonner</th><th>Kort i ett trekk</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>4</td></tr>
            <tr><td>1</td><td>8</td></tr>
            <tr><td>2</td><td>16</td></tr>
            <tr><td>3</td><td>32</td></tr>
          </tbody>
        </table>
        <p>Hvert kort som ligger i en celle, gjør disse tallene lavere.</p>

        <h2>Strategi med 3 celler</h2>
        <ol>
          <li><strong>Tell cellene før hvert langt trekk.</strong> Uten tom kolonne trenger en rekke på fire kort alle tre ledige celler. Ligger det så mye som ett kort i en av dem, går ikke trekket.</li>
          <li><strong>Ikke parker et kort du ikke blir kvitt fort.</strong> I klassisk FreeCell er et kort som blir stående fast i en celle, i veien; med tre celler tar det en tredjedel av plassen din.</li>
          <li><strong>Jobb tidlig mot en tom kolonne.</strong> Den dobler lengden på rekkene du kan flytte, og veier mer enn opp for cellen som mangler.</li>
          <li><strong>Frigjør ess og toere først.</strong> Det er de lave kortene dypt nede i lange kolonner som fyller opp cellene; grav dem fram før alt annet.</li>
        </ol>

        <h2>Kan FreeCell 3 celler vinnes?</h2>
        <p>
          De fleste spill med FreeCell 3 celler kan løses. Forskjellen fra klassikeren merker du i midtspillet, når lange
          rekker skal flyttes og den manglende cellen tvinger deg til å dele dem opp i mindre trekk. Vinner du vanlig
          FreeCell uten problemer, er dette den naturlige neste utfordringen.
        </p>

        <h2>Andre FreeCell-spill</h2>
        <p>
          Spill <Link href={p("/freecell")}>klassisk FreeCell</Link> med fire ledige celler, eller prøv{" "}
          <Link href={p("/freecell-2-cells")}>2 celler</Link> og <Link href={p("/freecell-1-cell")}>1 celle</Link>.
        </p>
      </>
    ),
  },

  "/freecell-2-cells": {
    title: "FreeCell 2 celler (2 Cells) – gratis kabal",
    description:
      "FreeCell med 2 ledige celler gratis (2 Cells): halvparten så mye plass som i klassikeren, en ekte test av planleggingen. Angring og hint, uten nedlasting.",
    name: "FreeCell 2 celler",
    faq: [
      {
        q: "Kan alle spill med FreeCell 2 celler vinnes?",
        a: "Nei. De fleste krever en klar plan fra første trekk, og i noen ligger de lave kortene så dypt at du ikke når dem med to celler, uansett hva du gjør.",
      },
      {
        q: "Hva er den beste starten med 2 celler?",
        a: "Finn kolonnen du kan tømme med færrest trekk, særlig hvis den skjuler ess eller toere. En kolonne som tømmes tidlig, er verdt mer enn begge de ledige cellene.",
      },
      {
        q: "Hvor mange kort kan jeg flytte samtidig med 2 celler?",
        a: "Opptil tre uten tom kolonne, seks med én tom kolonne og tolv med to.",
      },
      {
        q: "Er 2 celler vanskeligere enn 3?",
        a: "Ja, tydelig. Med tre celler kan de fleste spill vinnes; med to må du tenke mye lenger fram.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 2 celler</h1>
        <p className="lead">
          FreeCell med halvparten av den vanlige parkeringsplassen. Med to ledige celler kan du ikke redde en mislykket
          åpning ved å flytte kort fram og tilbake: du må lese utdelingen, bestemme hvilken kolonne du tømmer først, og
          holde deg til planen. Mange spill kan likevel vinnes, men ikke alle.
        </p>

        <h2>Hva skiller FreeCell 2 celler fra originalen</h2>
        <p>
          Bortsett fra de ledige cellene er alt som i klassisk FreeCell: samme utdeling, samme åtte kolonner, samme
          regler. To celler i stedet for fire betyr halvparten så mye plass til å rydde i kolonnene og kortere rekker du
          kan flytte. Vil du lære det grunnleggende først, kan du lese det på{" "}
          <Link href={p("/freecell")}>FreeCell-siden</Link>.
        </p>

        <h2>Hvor mange kort kan du flytte med 2 celler?</h2>
        <p>
          Du kan bare flytte flere kort samtidig hvis det også kunne vært gjort kort for kort via tomme celler og
          kolonner. Med to ledige celler gir det disse maksimumsverdiene for et trekk til en annen kolonne:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Tomme kolonner</th><th>Flest kort i ett trekk</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>3</td></tr>
            <tr><td>1</td><td>6</td></tr>
            <tr><td>2</td><td>12</td></tr>
            <tr><td>3</td><td>24</td></tr>
          </tbody>
        </table>
        <p>Når du fyller en av cellene, blir disse tallene lavere.</p>

        <h2>Strategi med 2 celler</h2>
        <ol>
          <li><strong>Velg en kolonne å tømme, og gjør jobben ferdig.</strong> Med to celler er en tom kolonne det egentlige verkstedet ditt: den gir mer enn begge cellene til sammen. Velg den korteste kolonnen eller den som skjuler flest lave kort.</li>
          <li><strong>Hold én celle ledig så lenge som mulig.</strong> Når begge er opptatt, kan du bare flytte enkeltkort, og spillet kan låse seg i løpet av noen få trekk.</li>
          <li><strong>Bygg lange rekker bare der de kan bli liggende.</strong> En rekke på fem kort kan du med to celler bare flytte ved hjelp av en tom kolonne. Bygg dem derfor på kolonner som ikke trenger å flyttes senere.</li>
          <li><strong>Angre tidlig, ikke først på slutten.</strong> Når begge cellene er fulle og ingen kort kan gå til grunnbunkene, går du tilbake til trekket som fylte den andre cellen, og prøver en annen vei.</li>
        </ol>

        <h2>Kan FreeCell 2 celler vinnes?</h2>
        <p>
          FreeCell med 2 celler spilles som et eget spill: mange spill kan vinnes med gjennomtenkt spill, men noen kan
          ikke, fordi det rett og slett ikke er plass til å grave fram kortene du trenger. Det er en belønning for deg som
          liker å planlegge hele spillet allerede ved første blikk på bordet.
        </p>

        <h2>Flere FreeCell-varianter</h2>
        <p>
          Gå tilbake til <Link href={p("/freecell")}>klassisk FreeCell</Link> med fire ledige celler, eller prøv{" "}
          <Link href={p("/freecell-3-cells")}>3 celler</Link> og <Link href={p("/freecell-1-cell")}>1 celle</Link>.
        </p>
      </>
    ),
  },

  "/freecell-1-cell": {
    title: "FreeCell 1 celle (1 Cell) – for eksperter",
    description:
      "FreeCell med én ledig celle gratis (1 Cell): den vanskeligste varianten, for eksperter. Samme utdeling, samme regler. Angring og hint er inkludert.",
    name: "FreeCell 1 celle",
    faq: [
      {
        q: "Kan FreeCell med 1 celle vinnes?",
        a: "Noen spill kan det, med svært presist spill, men mange kan ikke vinnes i det hele tatt. Det er mer en utfordring for erfarne spillere enn et spill for å slappe av.",
      },
      {
        q: "Hvor mange kort kan jeg flytte samtidig med 1 celle?",
        a: "To uten tom kolonne, fire med én tom kolonne. Når cellen er opptatt, kan du uten tom kolonne bare flytte enkeltkort.",
      },
      {
        q: "Er FreeCell med 1 celle den vanskeligste varianten?",
        a: "Av de fire variantene på Zolitaire, ja. Den letteste er klassisk FreeCell med fire celler, deretter 3, 2 og 1 celle.",
      },
      {
        q: "Hvor bør jeg begynne hvis 1 celle er for vanskelig?",
        a: "Velg først FreeCell med 2 eller 3 celler med fanene over bordet, og kom tilbake når du vinner der jevnlig.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 1 celle</h1>
        <p className="lead">
          Den vanskeligste FreeCell: én ledig celle og ingen annen reserve. Nesten hvert trekk må planlegges på forhånd,
          mange spill kan ikke vinnes i det hele tatt, og en seier her er en ekte prestasjon. Denne varianten er for deg
          som kan det klassiske spillet ut og inn.
        </p>

        <h2>FreeCell 1 celle og klassisk FreeCell</h2>
        <p>
          Utdelingen og reglene er de samme som i klassisk FreeCell; bare antallet ledige celler endres, fra fire til én.
          Det handler ikke lenger om å forvalte plassen, men om å finne nøyaktig den rekkefølgen av trekk som holder den
          ene plassen ledig. De fullstendige reglene finner du på siden <Link href={p("/freecell")}>FreeCell</Link>.
        </p>

        <h2>Hvor mange kort kan du flytte med 1 celle?</h2>
        <p>
          Om en rekke kan flyttes samlet, avhenger av om den også kunne vært flyttet kort for kort via tomme celler og
          kolonner. Med én ledig celle blir det høyst så mange kort til en annen kolonne:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Tomme kolonner</th><th>Kort samtidig</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>2</td></tr>
            <tr><td>1</td><td>4</td></tr>
            <tr><td>2</td><td>8</td></tr>
            <tr><td>3</td><td>16</td></tr>
          </tbody>
        </table>
        <p>Ligger det allerede et kort i cellen, blir tallene lavere.</p>

        <h2>Strategi med 1 celle</h2>
        <ol>
          <li><strong>Bruk cellen som et stoppested, ikke et lager.</strong> Legg bare et kort der når det straks gjør et trekk mulig, og planlegg på forhånd hvordan du får det ut igjen.</li>
          <li><strong>Tomme kolonner avgjør alt.</strong> Med én celle er en tom kolonne din eneste egentlige arbeidsplass. De fleste seire begynner med at du tømmer en kolonne tidlig og holder den ledig.</li>
          <li><strong>Les hele utdelingen først.</strong> Finn ut hvor essene og toerne ligger begravd, og tell hvor mange kort som ligger over hvert av dem. Begynn med kolonnen som avdekker mest.</li>
          <li><strong>Test varianter med angring.</strong> Spill en rekke trekk helt ut, og gå så tilbake til den siste virkelige avgjørelsen. Det er slik spill med én celle løses.</li>
        </ol>

        <h2>Kan FreeCell 1 celle vinnes?</h2>
        <p>
          FreeCell med 1 celle er et puslespill for eksperter. Noen spill knekker du med presist spill, men mange kan ikke
          løses, uansett hvor godt du spiller. Virker et spill håpløst etter noen forsøk, er det kanskje nettopp det: start
          et nytt, eller varm opp med 2 eller 3 celler.
        </p>

        <h2>Andre FreeCell-spill</h2>
        <p>
          Spill <Link href={p("/freecell")}>klassisk FreeCell</Link> med fire ledige celler, eller gå et nivå ned, til{" "}
          <Link href={p("/freecell-3-cells")}>3 celler</Link> eller <Link href={p("/freecell-2-cells")}>2 celler</Link>.
        </p>
      </>
    ),
  },

  "/pyramid-solitaire": {
    title: "Pyramidekabal (Pyramid Solitaire) gratis",
    description:
      "Spill Pyramidekabal gratis (Pyramid Solitaire): legg sammen par av kort som blir 13 for å rydde pyramiden, med 1, 3 eller ubegrensede runder i bunken.",
    name: "Pyramidekabal (Pyramid Solitaire)",
    faq: [
      {
        q: "Hvilke kort blir 13 sammen?",
        a: "Ess (1) og dame (12), 2 og knekt (11), 3 og 10, 4 og 9, 5 og 8, 6 og 7. Kongen er verdt 13 alene og fjernes uten par.",
      },
      {
        q: "Hvor mange runder gjennom bunken får jeg?",
        a: "Det velger du selv: 1 runde, 3 runder (den vanlige regelen) eller ubegrenset, med fanene over bordet.",
      },
      {
        q: "Må jeg tømme bunken for å vinne?",
        a: "Nei. Du vinner når alle 28 kortene i pyramiden er borte.",
      },
      {
        q: "Er Pyramidekabal vanskelig?",
        a: "Den er blant de vanskeligere kabalene, særlig med én runde gjennom bunken. Med ubegrensede runder kan langt flere spill vinnes.",
      },
      {
        q: "Kan alle spill med Pyramidekabal vinnes?",
        a: "Nei. I noen spill dekker et kort over de eneste kortene det kunne dannet par med, og ingenting kan endre det. Angring og flere runder hjelper deg å vinne oftere, men ikke alltid.",
      },
    ],
    body: (
      <>
        <h1>Pyramidekabal gratis på nett</h1>
        <p className="lead">
          Pyramidekabal (Pyramid Solitaire) er rask, enkel og overraskende lumsk: fjern par av kort som blir 13 til sammen,
          til pyramiden er borte. Velg 1, 3 eller ubegrensede runder gjennom bunken.
        </p>

        <h2>Slik spiller du Pyramidekabal</h2>
        <h3>Mål</h3>
        <p>Fjern alle 28 kortene i pyramiden.</p>
        <h3>Oppleggingen</h3>
        <p>
          28 kort ligger med billedsiden opp i en pyramide på sju rader, og hvert kort dekker delvis over to kort i raden
          over. De øvrige 24 kortene utgjør bunken.
        </p>
        <GuideFigure name="pyramid-layout" locale="no" />
        <h3>Regler</h3>
        <ul>
          <li>Fjern to frie kort som blir 13 til sammen. Ess er verdt 1, knekt 11 og dame 12.</li>
          <li>Kongen er verdt 13, så den fjerner du alene.</li>
          <li>Et kort i pyramiden er fritt når det ikke lenger ligger noe annet kort over det.</li>
          <li>Klikk på bunken for å snu et kort over på kastebunken. Det øverste kortet der kan danne par med et fritt kort i pyramiden.</li>
          <li>Når bunken er tom, snur du kastebunken hvis du har runder igjen.</li>
        </ul>
        <h3>Kontroller</h3>
        <ul>
          <li>Klikk på to kort for å fjerne dem som et par, eller dra det ene over på det andre. Klikk på en konge for å fjerne den.</li>
          <li><strong>Angre</strong> er ubegrenset, og <strong>Hint</strong> viser et par.</li>
        </ul>

        <h2>Raske tips</h2>
        <ol>
          <li><strong>Velg par som avdekker nye kort.</strong> Et par fra pyramiden er verdt mer enn et par med kortet fra kastebunken.</li>
          <li><strong>Jobb på begge sider.</strong> Hvert kort blokkeres av de to kortene i raden under, som dekker over det.</li>
          <li><strong>Lær deg bunken.</strong> Kortene kommer i samme rekkefølge i hver runde.</li>
          <li><strong>Spar kortet på kastebunken hvis du kan.</strong> Blir partneren i pyramiden snart fri, så vent på den.</li>
        </ol>

        <h2>1 runde, 3 runder eller ubegrenset</h2>
        <ul>
          <li><strong>1 runde:</strong> du går gjennom bunken bare én gang. Den strengeste regelen og vanskeligst å vinne.</li>
          <li><strong>3 runder:</strong> du snur kastebunken to ganger, altså går du gjennom bunken tre ganger. Den vanlige regelen.</li>
          <li><strong>Ubegrenset:</strong> du snur kastebunken så mange ganger du vil. Det roligste spillet og best for å lære.</li>
        </ul>

        <h2>Hvorfor noen spill ikke kan vinnes</h2>
        <p>
          Pyramidekabal er et spill med skjulte blokkeringer. Et kort sitter fast for godt når det selv dekker over kortene
          det kunne dannet par med: for eksempel en 6 som dekker over to 7-ere, når de to andre 7-erne allerede er borte.
          Ingen runde gjennom bunken frigjør den. Derfor betyr rekkefølgen du fjerner parene i, så mye: før du fjerner et
          par, sjekk hvilke kort det avdekker, og om partnerne deres fortsatt er med i spillet.
        </p>

        <h2>Par som blir 13</h2>
        <table className="compare">
          <thead>
            <tr><th>Kort</th><th>Passer med</th></tr>
          </thead>
          <tbody>
            <tr><td>Ess (1)</td><td>Dame (12)</td></tr>
            <tr><td>2</td><td>Knekt (11)</td></tr>
            <tr><td>3</td><td>10</td></tr>
            <tr><td>4</td><td>9</td></tr>
            <tr><td>5</td><td>8</td></tr>
            <tr><td>6</td><td>7</td></tr>
            <tr><td>Konge (13)</td><td>Fjernes alene</td></tr>
          </tbody>
        </table>
        <p>
          Liker du å finne par? Prøv <Link href={p("/mahjong")}>Mahjong</Link>. Lyst på noe raskere? Spill <Link href={p("/tripeaks-solitaire")}>TriPeaks-kabal</Link>: legg kort én høyere eller lavere og rydd tre topper.
        </p>
      </>
    ),
  },

  "/spades": {
    title: "Spades – kortspill på nett gratis",
    description:
      "Spill Spades gratis på nett med en datamakker mot to motstandere. By på stikk, ta dem hjem og spill til 250 eller 500 poeng. Uten konto og nedlasting.",
    name: "Spades",
    faq: [
      {
        q: "Hva betyr Spades?",
        a: "Spades betyr spar på engelsk, fargen som alltid er trumf i dette spillet. Også i Norge spilles det vanligvis under det engelske navnet.",
      },
      {
        q: "Hva betyr et bud på null?",
        a: "Et bud på null (Nil) er et veddemål om at du ikke tar et eneste stikk. Klarer du det, får laget ditt +100; tar du ett eneste stikk, mister laget 100.",
      },
      {
        q: "Hva er overstikk?",
        a: "Stikk laget ditt tar utover budet sitt (på engelsk bags). Hvert er verdt 1 poeng, men for hvert tiende overstikk mister laget 100 poeng.",
      },
      {
        q: "Hvem er makkeren min?",
        a: "Spilleren som sitter overfor deg. Med knappen Figurer velger du hvem som sitter hvor.",
      },
      {
        q: "Når kan jeg spille ut spar?",
        a: "Først når spar er brutt (noen har spilt spar på en annen farge), eller når du bare har spar igjen på hånden.",
      },
      {
        q: "Kan jeg spille mot andre mennesker?",
        a: "Ikke ennå. Du spiller med en datamakker mot to datamotstandere.",
      },
      {
        q: "Hvor mange poeng trengs for å vinne Spades?",
        a: "Et vanlig spill går til 500 poeng, et kortere til 250. Passerer begge lag målet i samme runde, vinner den høyeste poengsummen; ved likt spilles det videre.",
      },
      {
        q: "Kan jeg by Blind Nil?",
        a: "Nei. Blind Nil (å by null før du har sett kortene dine) er en husregel ved noen bord. Her finnes bare vanlig null.",
      },
    ],
    body: (
      <>
        <h1>Spades gratis på nett</h1>
        <p className="lead">
          Spades er et klassisk kortspill for par: by på hvor mange stikk du og makkeren tar, og hold budet. Spar er
          alltid trumf. Du spiller med en datamakker mot to motstandere, til 250 eller 500 poeng.
        </p>

        <h2>Slik spiller du Spades</h2>
        <h3>Mål</h3>
        <p>Bli det første laget som når 500 poeng (eller 250 i et kort spill) ved å holde budene deres.</p>

        <h3>Kort og trumf</h3>
        <p>
          En vanlig kortstokk på 52 kort, 13 til hver spiller. Ess er høyest, 2 lavest. Spar er alltid trumf: hver spar
          slår et hvilket som helst kort i en annen farge.
        </p>

        <h3>Budrunden</h3>
        <ul>
          <li>Alle får 13 kort og byr på hvor mange stikk de regner med å ta, fra 0 til 13.</li>
          <li>Budet ditt og makkerens bud utgjør til sammen lagets kontrakt.</li>
          <li>Et bud på null (Nil) er et veddemål om at du ikke tar et eneste stikk: +100 hvis du klarer det, −100 hvis ikke.</li>
        </ul>
        <h3>Spillet</h3>
        <ul>
          <li>Følg farge hvis du kan. Hvis ikke, kan du spille hvilket som helst kort, også spar.</li>
          <li>Den høyeste sparen tar stikket; har ingen spilt spar, tar det høyeste kortet i utspilt farge stikket.</li>
          <li>Du kan ikke spille ut spar før spar er brutt, med mindre du bare har spar igjen.</li>
        </ul>
        <h3>Poengberegning</h3>
        <ul>
          <li>Holdt bud: 10 poeng for hvert stikk dere bød, +1 for hvert overstikk.</li>
          <li>Brutt bud: −10 poeng for hvert stikk dere bød.</li>
          <li>Hvert tiende overstikk: −100.</li>
        </ul>

        <h2>Eksempler på poengberegning</h2>
        <table className="compare">
          <thead>
            <tr><th>Laget ditt</th><th>Poeng</th></tr>
          </thead>
          <tbody>
            <tr><td>Byr 5 (3 + 2) og tar 7 stikk</td><td>+52 og 2 overstikk</td></tr>
            <tr><td>Byr 6 og tar 5 stikk</td><td>−60</td></tr>
            <tr><td>Du byr null og tar ingen stikk; makkeren byr 4 og tar 4</td><td>+140</td></tr>
            <tr><td>Du byr null, men tar 2; makkeren byr 4 og tar 4</td><td>−58 og 2 overstikk</td></tr>
          </tbody>
        </table>
        <p>Stikkene til en spiller som har budt null, teller aldri med i makkerens bud. De blir bare overstikk.</p>

        <h2>Slik går en runde</h2>
        <p>
          Giveren skifter hver runde og flytter én plass til venstre. Spilleren til venstre for giveren byr først, så de
          andre etter tur, og den samme spilleren spiller ut til det første stikket.
        </p>

        <h2>Raske tips</h2>
        <ol>
          <li><strong>Tell de sikre stikkene.</strong> Ess, godt beskyttede konger og høye spar.</li>
          <li><strong>Hjelp makkeren.</strong> Når makkeren byr høyt, la stikkene ligge; når makkeren byr null, beskytt budet.</li>
          <li><strong>Spill lavt når budet er i havn.</strong> Ekstra stikk blir til overstikk.</li>
          <li><strong>Hold øye med overstikkene.</strong> Ved 7 eller 8 er det bedre å by ett stikk mer enn å risikere straffen.</li>
        </ol>
        <p>
          Spiller du heller alle mot alle? Prøv <Link href={p("/hearts")}>Hjerter</Link>.
        </p>
      </>
    ),
  },

  "/hearts": {
    title: "Hjerter (Hearts) – hjerterfri og spardame gratis",
    description:
      "Spill Hjerter gratis, også kjent som hjerterfri, spardame og Hearts, mot tre datamotstandere. Unngå hjerter og spar dame, eller ta alle poengene.",
    name: "Hjerter (Hearts)",
    faq: [
      {
        q: "Hvordan vinner man Hjerter?",
        a: "Ved å ha færrest poeng når noen når grensen (100 poeng, eller 50 i et kort spill). Hver hjerter du tar, er 1 poeng, og spar dame er 13.",
      },
      {
        q: "Hva betyr det å ta alle poengene?",
        a: "Å ta alle 13 hjerterne og spar dame i samme runde (på engelsk shoot the moon). Du får 0 poeng, og alle de andre får 26 hver.",
      },
      {
        q: "Hvilken vei gis kortene?",
        a: "Til venstre, så til høyre, så over bordet, så ingen utveksling, og så begynner det på nytt.",
      },
      {
        q: "Hvem spiller ut først?",
        a: "Den som har kløver 2 etter utvekslingen, og det kortet må spilles ut.",
      },
      {
        q: "Når kan jeg spille ut hjerter?",
        a: "Når noen allerede har spilt hjerter på en annen farge (hjerter er brutt), eller når du bare har hjerter igjen.",
      },
      {
        q: "Hvor mange spiller Hjerter?",
        a: "Fire, hver for seg. Her spiller du mot tre dataspillere, og du velger selv hvem de er.",
      },
      {
        q: "Er dette det samme som hjerterfri og spardame?",
        a: "Ja, det er samme spill under forskjellige navn: Hjerter, hjerterfri og spardame, på engelsk Hearts eller Black Lady. Noen spiller med en ekstra regel der ruter knekt gir minus 10 poeng. Her gjelder de vanlige reglene uten den, som i Hearts fra Windows: du gir bort tre kort, kløver 2 spiller ut, og hjerter kan først spilles ut når hjerter er brutt.",
      },
    ],
    body: (
      <>
        <h1>Hjerter gratis på nett</h1>
        <p className="lead">
          Hjerter (Hearts), også kalt hjerterfri eller spardame, er et stikkspill der stikk betyr trøbbel. Unngå hjerter og spar dame, eller ta alle sammen på
          én gang. Du spiller mot tre dataspillere, til 100 eller 50 poeng.
        </p>

        <h2>Slik spiller du Hjerter</h2>
        <h3>Mål</h3>
        <p>Ha færrest poeng når noen når grensen.</p>
        <h3>Utveksling av kort</h3>
        <p>
          I hver runde velger du tre kort å gi bort: til venstre, så til høyre, så over bordet, og så gis det ingen kort.
          Gi bort kort som kan skade deg, for eksempel spar dame eller høye hjerter.
        </p>
        <h3>Spillet</h3>
        <ul>
          <li>Kløver 2 åpner det første stikket.</li>
          <li>Følg farge hvis du kan; hvis ikke, kan du spille hvilket som helst kort.</li>
          <li>Det høyeste kortet i utspilt farge tar stikket. Det finnes ingen trumf.</li>
          <li>I det første stikket spiller man ikke poengkort, med mindre man ikke har noe annet valg.</li>
          <li>Hjerter kan først spilles ut når hjerter er brutt.</li>
        </ul>
        <h3>Poengberegning</h3>
        <ul>
          <li>Hver hjerter: 1 poeng. Spar dame: 13 poeng.</li>
          <li>Tar du alle poengene (alle 26), får i stedet hver av de andre 26.</li>
        </ul>

        <h2>Strategi for utvekslingen</h2>
        <p>De tre kortene du gir bort, styrer hele runden, så gi dem bort med en plan.</p>
        <ul>
          <li><strong>Gi bort spar ess og spar konge</strong> hvis du har få spar. Hvert av dem kan ta stikket der spar dame havner.</li>
          <li><strong>Behold spar dame</strong> hvis du har fire eller flere lavere spar å gjemme den bak.</li>
          <li><strong>Bli kvitt én farge.</strong> Gir du bort de to eller tre siste kløverne eller ruterne dine, kan du begynne å kaste hjerter tidligere.</li>
          <li><strong>Les det du får.</strong> Kortene som gis til deg, er merket: de forteller hva den spilleren ville bli kvitt.</li>
        </ul>

        <h2>Raske tips</h2>
        <ol>
          <li><strong>Tell poengene.</strong> Hver runde har 26. Når spar dame og de fleste hjerterne er ute, kan du trygt ta stikk.</li>
          <li><strong>Spill ut lave spar for å lokke fram spar dame</strong> når du ikke har den selv.</li>
          <li><strong>Ikke la noen ta alle poengene:</strong> ta én hjerter selv.</li>
        </ol>

        <h2>Hjerter, hjerterfri, spardame og Hearts</h2>
        <p>
          Hjerter er et av verdens mest populære kortspill: fire spillere, en vanlig kortstokk på 52 kort og ingen
          makkere. På norsk kalles spillet også hjerterfri og spardame, på engelsk Hearts eller Black Lady, og mange spilte det for
          første gang på Windows. De kjente reglene gjelder: tre kort gis bort, kløver 2 spiller ut, og hjerter kan først spilles ut
          når hjerter er brutt. Ett spill med ett mål: å unngå poeng.
        </p>

        <h2>Motstanderne dine</h2>
        <p>
          Med knappen Figurer velger du hvem du spiller mot: blant åtte figurer, som Robert, pensjonert lærer, og Margaret,
          mester i bridgeklubben. Spill til 100 poeng for et helt spill, eller til 50 for en kort runde.
        </p>
        <p>
          Vil du heller spille med makker? Prøv <Link href={p("/spades")}>Spades</Link>.
        </p>
      </>
    ),
  },

  "/mahjong": {
    title: "Mahjong gratis – Mahjong Solitaire på nett",
    description:
      "Spill Mahjong Solitaire gratis, også kjent som Shanghai: finn par av frie, like brikker til brettet er tomt. Hvert spill kan løses.",
    name: "Mahjong Solitaire",
    faq: [
      {
        q: "Hvilke brikker kan jeg ta?",
        a: "Frie brikker: brikker som ikke har noen annen brikke over seg, og som har venstre eller høyre side fri.",
      },
      {
        q: "Kan alle spill vinnes?",
        a: "Ja. Hvert spill er lagt opp slik at brettet kan ryddes, men tar du parene i en uheldig rekkefølge, kan du likevel stå fast.",
      },
      {
        q: "Hva om det ikke er noen par igjen?",
        a: "Angre for å prøve en annen rekkefølge, eller klikk på Stokk, så legges de gjenværende brikkene ut på nytt slik at spillet fortsatt kan vinnes.",
      },
      {
        q: "Hvor mange brikker har Mahjong Solitaire?",
        a: "136: fire eksemplarer av 34 forskjellige brikker (27 tallbrikker, 4 vinder og 3 drager).",
      },
      {
        q: "Er det en tidsfrist?",
        a: "Nei. Klokken viser bare hvor lenge spillet har vart. Tenk så lenge du vil over hvert trekk.",
      },
    ],
    body: (
      <>
        <h1>Mahjong Solitaire gratis på nett</h1>
        <p className="lead">
          Mahjong Solitaire (ofte bare Mahjong) er et avslappende spill der du finner par: let etter par av like, frie
          brikker og rydd brettet lag for lag. Her kan hvert spill løses.
        </p>

        <h2>Slik spiller du Mahjong</h2>
        <h3>Mål</h3>
        <p>Fjern alle 136 brikkene fra brettet i like par.</p>
        <h3>Regler</h3>
        <ul>
          <li>Klikk på to like, frie brikker for å fjerne dem.</li>
          <li>En brikke er fri når ingenting ligger over den, og venstre eller høyre side er fri.</li>
          <li>Brikkene må være helt like: samme tall og farge, eller samme vind eller drage.</li>
          <li>Ingen trekk? Angre, be om et hint eller stokk de gjenværende brikkene.</li>
        </ul>
        <h3>Brikkene</h3>
        <p>
          Tre farger med tall fra 1 til 9 (sirkler, bambus og tegn), fire vinder og tre drager, hver i fire eksemplarer:
          til sammen 136 brikker.
        </p>
        <p>Det er ingen blomster eller årstider, så hver brikke passer bare med sin nøyaktige tvilling.</p>
        <ul>
          <li><strong>Sirkler</strong> (også kalt prikker eller mynter): fra én til ni sirkler.</li>
          <li><strong>Bambus</strong> (eller pinner): fra én til ni bambuspinner. Bambus 1 er tegnet som en fugl.</li>
          <li><strong>Tegn</strong>: kinesiske tall fra 一 til 九 over et rødt 萬.</li>
          <li><strong>Vinder</strong>: øst 東, sør 南, vest 西 og nord 北.</li>
          <li><strong>Drager</strong>: rød 中, grønn 發 og hvit, en blank brikke med blå ramme.</li>
        </ul>
        <p>
          <Link href={p("/guides/how-to-play-mahjong")}>Mahjong-veiledningen</Link> beskriver hver brikke i detalj.
        </p>

        <h2>Brettet: fire lag, én Lanterne</h2>
        <p>
          Hvert spill bruker det samme oppsettet, Lanternen: fire lag med brikker, bredest nederst, med et lite tårn i
          midten. Formen endres ikke, men brikkene legges ut på nytt hver gang, så ingen spill er like.
        </p>
        <p>
          Under brettet er det to tellere. <strong>Brikker</strong> viser hvor mange som er igjen å fjerne.{" "}
          <strong>Par</strong> viser hvor mange like par som er frie akkurat nå. Når det tallet faller til ett eller to,
          bør du senke tempoet og velge med omhu.
        </p>

        <h2>Mahjong Solitaire, Shanghai og mahjong</h2>
        <p>
          Dette puslespillet har mange navn: Mahjong Solitaire, Shanghai, Mahjong Connect eller bare Mahjong. Det er alltid
          spillet for én person der du fjerner par. Tradisjonell mahjong er noe annet: et kinesisk spill for fire, der man
          trekker og kaster brikker for å bygge en vinnende hånd, litt som i rummy. Brikkene er de samme, spillene er det
          ikke.
        </p>

        <h2>Raske tips</h2>
        <ol>
          <li><strong>Ta ned de høye stablene først.</strong> Brikkene under er blokkert til de øverste er borte.</li>
          <li><strong>Åpne lange rader fra begge ender.</strong></li>
          <li><strong>Når tre like brikker er frie, tenk deg om.</strong> Velg paret som lar den fjerde brikken være innen rekkevidde.</li>
          <li><strong>Velg par som avdekker brikker.</strong> Har du et valg, fjern paret som frigjør noe under seg.</li>
          <li><strong>Ta det med ro.</strong> Det er ingen tidsfrist, og rolig, oppmerksomt spill vinner som regel.</li>
        </ol>
        <p>
          Liker du å finne par? Prøv <Link href={p("/pyramid-solitaire")}>Pyramidekabal</Link>, der du legger sammen par av
          kort som blir 13.
        </p>
      </>
    ),
  },

  "/all-games": {
    title: "Alle spill – kabaler og kortspill",
    description:
      "Gratis spill på Zolitaire: kabal med 1 og 3 kort, Edderkoppkabal, FreeCell, Pyramidekabal, TriPeaks, Golfkabal, Spades, Hjerter og Mahjong. Uten nedlasting.",
    h1: "Alle spill",
    lede: "Alle spillene er gratis og kjører i nettleseren, uten nedlasting og uten konto.",
  },

  "/about": {
    title: "Om oss",
    description:
      "Hva Zolitaire er, våre andre nettsteder med gratis spill, hvem som har laget dem, og hvordan du kontakter oss via kontaktskjemaet.",
    body: (
      <div className="page page-wide">
        <h1>Om oss</h1>
        <div className="about-columns">
          <div>
            <p>
              Zolitaire er et nettsted med gratis kabaler og kortspill, bygget rundt én idé: spillet kommer først. Hver side åpner rett i spillet, klart til å spille.
              Begynn med <Link href={p("/")}>kabal</Link> eller se <Link href={p("/all-games")}>alle spillene</Link>.
            </p>
            <p>
              Det skal føles som et ekte kortspill, ikke som en spilleautomat. Bordet er grønn filt, og kortene er
              tradisjonelle spillkort. Alt er så nær det ekte spillet som mulig: bare spillet, som ved kjøkkenbordet.
            </p>
            <p>
              Zolitaire er laget med tanke på voksne spillere: de som vokste opp med en kortstokk på bordet, og alle som
              foretrekker et rolig, realistisk spill fremfor et skrikende og overlesset. Tydelige kort, et rolig tempo og
              ingenting som tar oppmerksomheten bort fra neste trekk.
            </p>

            <h2>Vår visjon</h2>
            <p>
              Å komme i gang med et spill skal ikke kreve noen innsats. Du åpner nettstedet og spiller allerede: ingen
              registrering, ingen nedlasting, ingen meny du må gjennom først. Kortene deles ut i det øyeblikket siden
              lastes.
            </p>
            <p>
              Mange spillnettsteder legger lag mellom deg og spillet: opprette en konto, installere en app, velge en
              modus, lukke et popup-vindu. Vi dropper de lagene. Alt som ikke er spillet, holdes unna, så du bare
              trenger å tenke på kortene og det neste trekket ditt. Bare åpne og spill.
            </p>

            <p>Liker du Zolitaire, kan du også like de andre gratis spillnettstedene våre:</p>

            <h2>Nettsteder</h2>
            <ul>
              <li><a href={withRef("https://justplaycards.net", "about")}>justplaycards.net</a>: kabal, Hjerter og andre kortspill i en munter, fargerik tegneseriestil</li>
              <li><a href={withRef("https://justplay2048.com", "about")}>justplay2048.com</a>: 2048 og variantene</li>
              <li><a href={withRef("https://justplaysnake.net", "about")}>justplaysnake.net</a>: det klassiske Snake-spillet</li>
              <li><a href={withRef("https://playwords.org", "about")}>playwords.org</a>: ordspill som hengemann og ordjakt</li>
            </ul>

            <h2>Om eieren og utvikleren</h2>
            <p>Dainiel Lim, programmerer, har laget og driver flere nettsteder med spill.</p>

            <h3>Eierens kontaktinformasjon</h3>
            <address>
              Dainiel Lim
              <br />
              Sukuran St, Poblacion
              <br />
              Bongao, Tawi-Tawi
              <br />
              PH 7500
            </address>

            <h2>Takk til</h2>
            <p>
              Kortgrafikken kommer fra Vector Playing Cards av Byron Knoll og er i det fri (public domain).
            </p>
            <p>Figurenes avatarer ved kortbordene kommer fra pakken Spring Avatars fra Flaticon.</p>
          </div>

          <div>
            <h2 className="about-contact-title">Kontakt</h2>
            <p>
              Send en melding via <a href="#contact-form">kontaktskjemaet</a>, eller skriv til adressen i eierens
              kontaktinformasjon.
            </p>
            <p>
              Det er ikke noe felt for e-post, og navnet er valgfritt, så du kan skrive uten å si hvem du er. Det betyr
              likevel at vi ikke kan svare deg direkte.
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
    title: "Personvernerklæring",
    description:
      "Hvilke data Zolitaire samler inn: ingen kontoer og ingen e-post. Spilldata i nettleseren, serverlogger, Cloudflare, Google Analytics, skjema og AdSense.",
    body: (
      <div className="page">
        <h1>Personvernerklæring</h1>
        <p><em>Sist oppdatert: november 2026</em></p>

        <h2>Hva dette nettstedet ikke gjør</h2>
        <p>
          Det finnes ingen kontoer eller registrering, og ingen e-postadresser samles inn noe sted på nettstedet. Ingenting
          av det du gjør ved bordet, sendes noe sted.
        </p>

        <h2>Spilldataene dine</h2>
        <p>
          Antall spilte og vunne spill, om lyden er på, kortbaksiden din og hvem som sitter med deg ved Spades- og
          Hjerter-bordene, lagres i den lokale lagringen i din egen nettleser, slik at de er tilgjengelige neste gang du
          kommer. Disse dataene forlater aldri enheten din, og de forsvinner når du sletter nettleserdataene. Andre
          innstillinger (for eksempel 1 eller 3 kort) og spillet du holder på med, lagres ikke: de blir værende mens du
          beveger deg rundt på nettstedet, og når du laster inn siden på nytt, begynner alt fra start.
        </p>

        <h2>Kontaktskjemaet</h2>
        <p>
          Når du sender en melding via <Link href={p("/about") + "#contact-form"}>kontaktskjemaet</Link>, sendes meldingen
          og navnet ditt, hvis du oppgir det, via tjenesten Google Apps Script til Google-kontoen til eieren av
          nettstedet. Skjemaet ber ikke om e-postadresse, og navnet er valgfritt, så du bestemmer selv om du vil si hvem du
          er. Meldingene blir bare lest; de blir aldri solgt eller delt.
        </p>

        <h2>Informasjon som samles inn om besøkende</h2>
        <p>
          Som på de fleste nettsteder lagrer vertsleverandøren vanlige serverlogger, som IP-adresse, nettlesertype,
          henvisende side og tidspunkt for besøket, for å drifte og beskytte nettstedet.
        </p>
        <p>
          Dette nettstedet bruker{" "}
          <a href="https://www.cloudflare.com/web-analytics/" target="_blank" rel="noopener noreferrer">Cloudflare Web Analytics</a>{" "}
          til samlet trafikkstatistikk, for eksempel hvilke sider som besøkes og hvor ofte. Det bruker ikke informasjonskapsler
          og sporer ingen på andre nettsteder.
        </p>
        <p>
          Dette nettstedet bruker også{" "}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Google Analytics</a>
          , som bruker informasjonskapsler til å telle besøk og se hvordan nettstedet brukes. Du kan reservere deg med
          Googles{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">nettlesertillegg for å blokkere Google Analytics</a>.
        </p>

        <h2>Annonser</h2>
        <p>
          Dette nettstedet viser annonser fra Google AdSense. Google bruker som tredjepartsleverandør informasjonskapsler
          til å vise annonser basert på en persons tidligere besøk på dette og andre nettsteder. Du kan slå av
          personaliserte annonser i{" "}
          <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Googles annonseinnstillinger</a>{" "}
          eller generelt avvise informasjonskapsler fra tredjepartsleverandører på{" "}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">aboutads.info</a>.
        </p>

        <h2>Informasjonskapsler</h2>
        <p>
          Utover informasjonskapslene for analyse og annonser som er beskrevet over, setter dette nettstedet ingen egne
          informasjonskapsler. Nettleseren din kan også lagre informasjonskapsler fra vertsleverandøren eller CDN-et som
          trengs for at nettstedet skal fungere.
        </p>

        <h2>Endringer i denne erklæringen</h2>
        <p>Hvis det dette nettstedet samler inn, endres, blir denne siden oppdatert tilsvarende.</p>
      </div>
    ),
  },

  "/terms": {
    title: "Vilkår for bruk",
    description:
      "Vilkårene for å bruke de gratis kabalene og kortspillene på Zolitaire: personlig bruk, annonser fra tredjeparter og ingen garantier.",
    body: (
      <div className="page">
        <h1>Vilkår for bruk</h1>
        <p><em>Sist oppdatert: november 2026</em></p>
        <p>Ved å bruke dette nettstedet godtar du disse vilkårene. Hvis du ikke er enig i dem, ikke bruk nettstedet.</p>

        <h2>Bruk av nettstedet</h2>
        <p>
          Du kan spille spillene på dette nettstedet gratis, til personlig, ikke-kommersiell bruk. Det finnes ingen
          kontoer. Ikke forsøk å forstyrre driften av nettstedet, overbelaste det med automatiske forespørsler eller gjøre
          det vanskeligere for andre besøkende å bruke det.
        </p>

        <h2>Spillene</h2>
        <p>
          Kabal, Edderkoppkabal, FreeCell, Pyramidekabal, Spades, Hjerter og Mahjong Solitaire er tradisjonelle spill som
          finnes på mange nettsteder og i mange apper. Koden, grafikken og tekstene på dette nettstedet er originalt arbeid,
          med unntak av materialet nevnt nedenfor, og kan ikke kopieres eller publiseres på nytt uten tillatelse.
        </p>

        <h2>Takk til</h2>
        <p>
          Kortgrafikken kommer fra Vector Playing Cards av Byron Knoll og er i det fri. Figurenes avatarer ved kortbordene
          kommer fra pakken Spring Avatars fra Flaticon. Se siden <Link href={p("/about")}>Om oss</Link>.
        </p>

        <h2>Fremgangen din</h2>
        <p>
          Statistikken og innstillingene dine (for eksempel kortbaksiden) lagres i din egen nettleser. De kan forsvinne når
          du sletter nettleserdataene eller bruker et privat vindu, og nettstedet kan ikke gjenopprette dem.
        </p>

        <h2>Innhold fra tredjeparter</h2>
        <p>
          Dette nettstedet viser annonser fra Google AdSense. Dette innholdet kommer fra Google og er underlagt Googles egne
          vilkår og retningslinjer. Lenker til andre nettsteder er der bare for enkelhets skyld; dette nettstedet er ikke
          ansvarlig for innholdet deres.
        </p>

        <h2>Meldinger du sender</h2>
        <p>
          Når du sender en melding via <Link href={p("/about") + "#contact-form"}>kontaktskjemaet</Link>, ikke send noe
          ulovlig eller noe du ikke vil at noen skal lese. Forslag du sender inn, kan bli brukt til å forbedre nettstedet.
        </p>

        <h2>Ingen garantier</h2>
        <p>
          Nettstedet leveres som det er, uten noen form for garanti. I den grad loven tillater det, er eieren av
          nettstedet ikke ansvarlig for tap som følge av bruken av det.
        </p>

        <h2>Endringer</h2>
        <p>
          Disse vilkårene kan bli oppdatert fra tid til annen. Datoen øverst viser når de sist ble endret, og fortsatt bruk
          av nettstedet betyr at du godtar den gjeldende versjonen. Hvordan data om besøkende behandles, er beskrevet
          separat i <Link href={p("/privacy")}>personvernerklæringen</Link>.
        </p>
      </div>
    ),
  },
};
