import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * Norwegian (Bokmål) how-to-play guides. Same card terms as i18n/ui-no.ts and the Norwegian game
 * pages: bunken, kastebunken, grunnbunker, kolonner, rekker, farger, ledige celler, stikk, bud,
 * overstikk, brikker. Informal du.
 */
const p = (path: string) => localePath("no", path);

export const noGuides: Content = {
  "/guides": {
    title: "Veiledninger: regler for kabal og kortspill",
    description:
      "Veiledninger til kabal, Edderkoppkabal, FreeCell, Pyramidekabal, TriPeaks, Golfkabal, Spades, Hjerter og Mahjong: opplegging, regler, poeng og strategi.",
    h1: "Slik spiller du: veiledninger",
    lede: "Regler, opplegging, poengberegning og strategi for hvert spill på Zolitaire, fra første utdeling til neste seier.",
  },

  "/guides/how-to-play-solitaire": {
    title: "Kabalregler: 1 eller 3 kort fra bunken",
    description:
      "Reglene for Klondike-kabal med 1 eller 3 kort (Turn 1 / Draw 1 og Turn 3 / Draw 3): oppleggingen, alle reglene, bunken, poengberegning og strategi.",
    h1: "Kabal med 1 eller 3 kort: opplegging, regler og strategi",
    faq: [
      {
        q: "Hva er de grunnleggende reglene for kabal?",
        a: "Hver av de fire grunnbunkene samler én farge, fra ess til konge. I de sju kolonnene bygger du nedover og annenhver rød og svart (en rød 6 på en svart 7). Bare konger kan legges på tomme kolonner, og når du går tom for trekk, snur du kort fra bunken.",
      },
      {
        q: "Hvor mange kort legges ut i kabal?",
        a: "28 kort går til kolonnene: ett i den første, to i den andre, opp til sju i den siste, og bare det nederste kortet i hver kolonne ligger med billedsiden opp. De øvrige 24 kortene utgjør bunken.",
      },
      {
        q: "Kan man ta et kort tilbake fra en grunnbunke?",
        a: "Ja. Det øverste kortet på en grunnbunke kan gå tilbake til kolonnene hvis det passer der. Noen ganger er det den eneste måten å få plass til et lavere kort på.",
      },
      {
        q: "Hvor mange prosent av kabalene går opp?",
        a: "Anslag for Klondike med 1 kort og ubegrensede runder sier at rundt 80 % av spillene eller mer kan løses, selv om spillere uten angring vanligvis vinner tydelig færre. Med 3 kort er det vanskeligere, og du vinner sjeldnere.",
      },
      {
        q: "Er kabal et ferdighetsspill eller et sjansespill?",
        a: "Begge deler. Utdelingen avgjør om spillet i det hele tatt kan vinnes, men i et spill som kan vinnes, gjør gode valg en enorm forskjell: hvilket kort du avdekker først, når du tømmer en kolonne, og hvilken konge du legger der.",
      },
      {
        q: "Hvor kommer ordet kabal fra?",
        a: "Ordet kom til norsk via fransk cabale, som går tilbake til hebraisk kabbala, og lever også i uttrykket «å få kabalen til å gå opp». Som kortspill er kabal navnet på alle kortspill for én person, og Klondike er den mest kjente av dem, så mange sier bare kabal om den.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Kabal (Klondike, også kalt 7-kabal, på engelsk Solitaire) har to varianter: med 1 kort, den rolige, og med 3 kort, den
          klassiske utfordringen. Denne veiledningen forklarer oppleggingen, hver regel, hva som endres i bunken mellom
          variantene, og strategiene som gjør et tapt spill om til en seier.
        </p>

        <h2>Mål</h2>
        <p>
          Flytt alle 52 kortene til de fire <strong>grunnbunkene</strong>. Hver grunnbunke hører til én farge og bygges i
          rekkefølge, fra ess til konge. Når alle fire er fulle, har du vunnet.
        </p>

        <h2>Slik legger du opp kabalen</h2>
        <p>Du trenger en vanlig kortstokk på 52 kort, uten jokere. Stokk godt, og så:</p>
        <ol>
          <li>Legg sju kort på rad fra venstre mot høyre. Snu det første med billedsiden opp, og la de andre seks ligge med baksiden opp.</li>
          <li>Fra den andre kolonnen legger du en ny rad med seks kort over den første: med billedsiden opp på den andre kolonnen og baksiden opp på resten.</li>
          <li>Fortsett, med ett kort mindre for hver rad, og snu hver gang det første kortet i raden. Til slutt har du sju kolonner med fra ett til sju kort, til sammen 28, og nederst i hver kolonne ligger et kort med billedsiden opp.</li>
          <li>Legg de øvrige 24 kortene med baksiden opp øverst til venstre. Det er <strong>bunken</strong>.</li>
          <li>Ved siden av bunken lar du det være plass til <strong>kastebunken</strong>, og øverst til høyre til de fire grunnbunkene.</li>
        </ol>
        <GuideFigure name="solitaire-layout" locale="no" />

        <h2>Delene av bordet</h2>
        <ul>
          <li><strong>Kolonnene:</strong> sju kolonner der det meste av spillet foregår.</li>
          <li><strong>Bunken:</strong> en bunke med baksiden opp som du trekker kort fra når du går tom for trekk.</li>
          <li><strong>Kastebunken:</strong> her havner kortene fra bunken. Bare det øverste kan spilles.</li>
          <li><strong>Grunnbunkene:</strong> fire bunker, én for hver farge, bygget fra ess til konge.</li>
        </ul>

        <h2>Reglene steg for steg</h2>
        <h3>1. Bygg nedover, annenhver rød og svart</h3>
        <p>
          I kolonnene kan du legge et kort på et kort som er én høyere og har motsatt farge: en rød 9 på en svart 10, så en
          svart 8 på den røde 9-eren. Selve fargen (spar, hjerter, ruter, kløver) spiller ingen rolle her, bare om kortet er
          rødt eller svart.
        </p>
        <h3>2. Flytt hele rekker</h3>
        <p>
          En rekke med åpne kort i riktig rekkefølge kan flyttes samlet hvis det første kortet i rekken passer der du
          legger den. Du kan også flytte bare den nederste delen av en rekke.
        </p>
        <h3>3. Snu skjulte kort</h3>
        <p>
          Når en kolonne ikke har noe åpent kort igjen, snur du det øverste skjulte kortet. Å avdekke disse skjulte kortene
          er kjernen i spillet.
        </p>
        <h3>4. Bare konger på tomme kolonner</h3>
        <p>På en tom kolonne kan du legge en konge eller en rekke som begynner med en konge, ingenting annet.</p>
        <h3>5. Trekk fra bunken</h3>
        <p>
          Når du står fast, snur du kort fra bunken over på kastebunken. Det øverste kortet der kan legges i en kolonne
          eller på en grunnbunke. Når bunken er tom, blir den snudde kastebunken en ny bunke.
        </p>
        <h3>6. Bygg grunnbunkene i samme farge</h3>
        <p>
          Hvert ess starter en grunnbunke. Så kommer 2-eren i samme farge, 3-eren og så videre opp til kongen. Du kan også
          ta et kort fra en grunnbunke tilbake til kolonnene hvis du trenger det der.
        </p>

        <h2>1 kort eller 3 kort</h2>
        <p>
          Regelen som skiller de to variantene mest, er hvor mange kort du snur fra bunken. Med{" "}
          <Link href={p("/")}>1 kort</Link> snur du ett om gangen, og hvert kort i bunken kan spilles. Med{" "}
          <Link href={p("/solitaire-turn-3")}>3 kort</Link> snur du tre om gangen, og bare det øverste kan spilles, så de
          to under er utenfor rekkevidde til du spiller det. 3 kort er den klassiske utfordringen, 1 kort er det rolige
          spillet.
        </p>
        <GuideFigure name="solitaire-turn-3-waste" locale="no" />

        <h2>Poengberegning</h2>
        <p>
          Klondike har ingen offisiell poengberegning. De fleste dataversjoner teller trekk og tid, og den klassiske
          Windows-versjonen ga poeng for hvert kort på en grunnbunke. På Zolitaire er det enkelt: en seier er en seier, og
          trekkene, tiden og vinnerprosenten din vises, så du kan slå din egen rekord.
        </p>

        <h2>Strategier for flere seire</h2>
        <h3>Avdekk skjulte kort først</h3>
        <p>
          Hvert skjult kort er informasjon du mangler. Når to trekk ser like gode ut, velg det som snur et kort. De lengste
          kolonnene til høyre skjuler flest kort, så ta tak i dem tidlig.
        </p>
        <h3>Ikke tøm en kolonne uten en konge til den</h3>
        <p>
          Bare en konge kan legges på en tom kolonne. Tømmer du den uten en konge klar, bruker du trekk på en plass du
          ikke kan bruke ennå.
        </p>
        <h3>Velg riktig konge</h3>
        <p>
          Når du kan velge mellom flere konger til en tom kolonne, se hva som venter. En rød dame trenger en svart konge, og
          en svart dame en rød.
        </p>
        <h3>Ikke legg kort på grunnbunkene for tidlig</h3>
        <p>
          Ess og toere kan gå opp med en gang. Høyere kort kan være mer nyttige i kolonnene, der de gir plass til lavere
          kort i motsatt farge. Legg dem opp når ingen kort lenger trenger dem.
        </p>
        <h3>Hold begge fargene innen rekkevidde</h3>
        <p>
          En lang kolonne med annenhver rød og svart er flott, men ikke begrav alle kortene av én farge. Sitter hver svart 7
          fast, kan ingen rød 6 flytte seg.
        </p>
        <h3>Vit hva som ligger i bunken</h3>
        <p>
          Med 1 kort kan du gå gjennom bunken én gang før du bryter opp en kolonne: da vet du hvilke kort som kommer. Med 3
          kort bør du spille forsiktig fra kastebunken, for hvert kort du spiller, endrer hvilke kort som havner øverst
          neste gang.
        </p>
        <h3>Test ideer med angring</h3>
        <p>
          Når en avgjørelse kan gå begge veier, prøv én mulighet og angre den hvis den ikke fører noe sted. Angring er
          ubegrenset her, og å bruke den godt er en del av å spille godt.
        </p>

        <h2>Litt kabalhistorie</h2>
        <p>
          Kabaler har vært spilt i Europa i hvert fall siden slutten av 1700-tallet. Klondike har visstnok fått navnet sitt
          fra gullrushet i Klondike i Canada på slutten av 1890-tallet, og ble på 1900-tallet den mest kjente kabalen av
          alle. Et enormt publikum fikk den i 1990, da Microsoft tok den med i Windows 3.0, blant annet for å lære folk å
          dra og slippe med musen.
        </p>

        <h2>Andre kabaler å prøve</h2>
        <ul>
          <li><Link href={p("/spider-solitaire")}>Edderkoppkabal</Link>: to kortstokker, ti kolonner, hele farger fra konge til ess.</li>
          <li><Link href={p("/freecell")}>FreeCell</Link>: alle kortene åpne, pluss fire ledige celler å jobbe med.</li>
          <li><Link href={p("/pyramid-solitaire")}>Pyramidekabal</Link>: fjern par av kort som blir 13 til sammen.</li>
        </ul>
      </>
    ),
  },

  "/guides/how-to-play-spider-solitaire": {
    title: "Regler for Edderkoppkabal (Spider Solitaire)",
    description:
      "Lær Edderkoppkabal: oppleggingen med to kortstokker, alle reglene, forskjellen på 1, 2 og 4 farger, og strategiene som gir deg flere seire.",
    h1: "Slik spiller du Edderkoppkabal: regler og strategi",
    faq: [
      {
        q: "Hvor mange kort har Edderkoppkabal?",
        a: "104: to hele kortstokker. Med 1 farge er alle 104 kortene spar, med 2 farger spar og hjerter, og med 4 farger er det to vanlige kortstokker.",
      },
      {
        q: "Kan jeg dele ut fra bunken når en kolonne er tom?",
        a: "Nei. Før du deler ut ti nye kort, må det ligge minst ett kort i hver kolonne. Fyll hullet med et hvilket som helst kort eller en hvilken som helst rekke først.",
      },
      {
        q: "Må ferdige rekker være i samme farge?",
        a: "Ja. En rekke forsvinner bare når den går fra konge til ess i samme farge. Blandede rekker kan du bygge, men de forlater aldri bordet.",
      },
      {
        q: "Kan jeg flytte en rekke i blandede farger?",
        a: "Nei. Du kan legge et hvilket som helst kort på et kort som er én høyere uansett farge, men du kan bare løfte en rekke som er helt i samme farge.",
      },
      {
        q: "Hva er vinnersjansene i Edderkoppkabal?",
        a: "De fleste spill med 1 farge kan vinnes med nøye spill, 2 farger er en ekte utfordring, og 4 farger er vanskelig selv for erfarne spillere. Ubegrenset angring, som her, øker sjansene tydelig.",
      },
      {
        q: "Hvorfor heter den Edderkoppkabal?",
        a: "En edderkopp har åtte bein, og du vinner ved å bygge åtte hele rekker.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Edderkoppkabal (Spider Solitaire) spilles med to kortstokker i ti kolonner. I stedet for å legge kort på
          grunnbunker bygger du hele rekker i én farge fra konge til ess i kolonnene, og hver ferdig rekke forlater bordet.
          Her lærer du alt, fra utdelingen til en seier med 4 farger.
        </p>

        <h2>Mål</h2>
        <p>
          Bygg åtte hele rekker, hver fra konge til ess i én farge. En ferdig rekke forsvinner med en gang. Fjern alle åtte,
          så har du vunnet.
        </p>

        <h2>Slik legger du opp Edderkoppkabal</h2>
        <ol>
          <li>Stokk to kortstokker sammen: 104 kort.</li>
          <li>Legg ut ti kolonner. De fire første får seks kort hver, de seks andre fem: til sammen 54 kort.</li>
          <li>Snu det øverste kortet i hver kolonne med billedsiden opp. Resten blir liggende med baksiden opp.</li>
          <li>De øvrige 50 kortene utgjør <strong>bunken</strong>: fem utdelinger med ti kort.</li>
        </ol>
        <GuideFigure name="spider-layout" locale="no" />

        <h2>Regler</h2>
        <h3>Å legge kort</h3>
        <p>
          Du kan legge et hvilket som helst kort på et kort som er én høyere, uansett farge: hjerter 7 på spar 8 er greit.
          På et ess kan ingenting legges.
        </p>
        <h3>Å flytte rekker</h3>
        <p>
          Du kan løfte et enkeltkort eller en rekke som er <strong>helt i samme farge</strong> og går nedover uten hull. En
          rekke i blandede farger må tas fra hverandre kort for kort. Derfor er det så viktig å bygge i samme farge.
        </p>
        <h3>Tomme kolonner</h3>
        <p>
          På en tom kolonne kan du legge hvilket som helst kort eller hvilken som helst rekke, ikke bare en konge. Tomme
          kolonner er det mest verdifulle i hele spillet.
        </p>
        <h3>Å snu kort</h3>
        <p>Når de åpne kortene i en kolonne er flyttet, snus det skjulte kortet under dem.</p>
        <h3>Å dele ut fra bunken</h3>
        <p>
          Når du går tom for trekk, deler du ut fra bunken: ett nytt, åpent kort på hver av de ti kolonnene. Du kan bare
          dele ut når det ligger minst ett kort i hver kolonne.
        </p>
        <h3>En ferdig rekke</h3>
        <p>
          Når en kolonne slutter med en hel rekke fra konge til ess i samme farge, forlater rekken bordet. På Zolitaire
          flyr den selv opp til de ferdige fargene.
        </p>

        <h2>1 farge, 2 farger og 4 farger</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 farge</th><th>2 farger</th><th>4 farger</th></tr>
          </thead>
          <tbody>
            <tr><td>Farger i spillet</td><td>Bare spar</td><td>Spar og hjerter</td><td>Alle fire</td></tr>
            <tr><td>Kort i hver farge</td><td>104</td><td>52</td><td>26</td></tr>
            <tr><td>Vanskelighetsgrad</td><td>Lett til middels</td><td>Krevende</td><td>Vanskelig</td></tr>
            <tr><td>Passer for</td><td>Å lære spillet</td><td>De fleste faste spillere</td><td>Eksperter</td></tr>
          </tbody>
        </table>
        <p>
          Reglene er de samme i alle tre, enten du kaller dem farger eller sorter. Det som endres, er hvor ofte et kort som passer i verdi, også har riktig farge.
          Med én farge passer det alltid; med fire som regel ikke, så rekkene låser seg og må ryddes. Spill med{" "}
          <Link href={p("/spider-solitaire")}>1 farge</Link>,{" "}
          <Link href={p("/spider-solitaire-2-suits")}>2 farger</Link> eller{" "}
          <Link href={p("/spider-solitaire-4-suits")}>4 farger</Link>.
        </p>

        <h2>Strategier i Edderkoppkabal</h2>
        <h3>Bygg i samme farge når du kan</h3>
        <p>
          Kan en 6 gå på to forskjellige 7-ere, velg den i samme farge. En rekke i samme farge kan senere flyttes samlet; en
          blandet blir liggende der den er.
        </p>
        <h3>Avdekk skjulte kort tidlig</h3>
        <p>
          Det er de 44 skjulte kortene som gjør spillet vanskelig. Velg trekk som avdekker et kort, og jobb med kolonnene
          som har flest skjulte kort.
        </p>
        <h3>Tøm en kolonne og bruk den godt</h3>
        <p>
          En tom kolonne lar deg løse opp en blandet rekke, bytte rekkefølgen på kort eller parkere en konge. Ikke fyll den
          med det første kortet som byr seg: bruk den som verksted, og legg så en rekke som begynner med en konge der.
        </p>
        <h3>Gjør klar høye kort før neste utdeling</h3>
        <p>
          Hver utdeling legger et kort på hver kolonne, kanskje på rekken du holder på å bygge. Gjør alle mulige trekk før
          du deler ut, så de nye kortene havner der de gjør minst skade.
        </p>
        <h3>Ikke vær redd for å dele ut tidlig</h3>
        <p>
          Når du går tom for meningsfulle trekk, er det ofte bedre å dele ut enn å flytte kort fram og tilbake. Fyll
          likevel hver tomme kolonne først, for det må du uansett.
        </p>
        <h3>Angring er din venn</h3>
        <p>
          Særlig med 4 farger er det umulig å se langt nok fram til å vite om hvert trekk er godt. Prøv én vei; hvis den
          stenger deg inne, angre og prøv en annen.
        </p>

        <h2>Litt historie</h2>
        <p>
          Edderkoppkabal har vært spilt i hvert fall siden 1940-tallet. Den ble populær blant spillere som syntes Klondike
          var for avhengig av flaks. Enorm popularitet fikk den da Microsoft la den til i Windows på slutten av 1990-tallet,
          og i dag er den blant de mest spilte kabalene på nettet.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-freecell": {
    title: "FreeCell-regler: slik spiller og vinner du",
    description:
      "Lær FreeCell: oppleggingen, hvordan de ledige cellene fungerer, hvordan du flytter rekker, og strategiene som lar deg vinne nesten hvert spill.",
    h1: "Slik spiller du FreeCell: regler, opplegging og vinnerstrategi",
    faq: [
      {
        q: "Kan alle FreeCell-spill vinnes?",
        a: "Nesten alle. Av Microsofts første 32 000 spill er det bare ett, spill nr. 11982, som aldri har blitt løst. Med fire ledige celler kan nesten hvert tilfeldig spill vinnes med en god plan.",
      },
      {
        q: "Hvor mange kort kan man flytte samtidig i FreeCell?",
        a: "Strengt tatt ett om gangen. En rekke kan likevel flyttes steg for steg via ledige celler og tomme kolonner, og derfor lar spillene deg flytte den i ett trekk hvis det ville gått: opptil (ledige celler + 1) × 2 for hver tomme kolonne.",
      },
      {
        q: "Kan jeg legge hvilket som helst kort på en tom kolonne?",
        a: "Ja. I FreeCell kan en tom kolonne fylles med hvilket som helst kort eller hvilken som helst rekke. I motsetning til Klondike trenger det ikke å være en konge.",
      },
      {
        q: "Kan jeg ta et kort tilbake fra en grunnbunke?",
        a: "Reglene varierer: i noen versjoner blir et kort på en grunnbunke liggende for godt. På Zolitaire kan du dra det øverste kortet på en grunnbunke tilbake til en kolonne hvis du trenger det. Kortene legges automatisk opp først når ingen andre kort lenger kan trenge dem.",
      },
      {
        q: "Hva skiller FreeCell fra vanlig kabal?",
        a: "I FreeCell ligger alle 52 kortene åpne, det finnes ingen bunke, og du har fire ledige celler til å parkere kort. Nesten alt avhenger av deg, så det er et planleggingsspill, ikke et sjansespill.",
      },
    ],
    body: (
      <>
        <p className="lead">
          FreeCell er kabalen der ingenting er skjult. Alle kortene ligger åpne, det finnes ingen bunke å trekke fra, og
          fire ledige celler gir deg rom til å manøvrere. Nesten hvert spill kan vinnes, så i FreeCell er det planleggingen
          som teller, ikke flaksen.
        </p>

        <h2>Mål</h2>
        <p>
          Flytt alle 52 kortene til de fire <strong>grunnbunkene</strong>, én for hver farge, bygget fra ess til konge.
        </p>

        <h2>Slik legger du opp FreeCell</h2>
        <ol>
          <li>Stokk en kortstokk på 52 kort.</li>
          <li>Legg ut alle kortene med billedsiden opp i åtte kolonner fra venstre mot høyre: de fire første kolonnene får sju kort hver, de fire siste seks.</li>
          <li>Øverst til venstre lar du det være plass til fire tomme <strong>ledige celler</strong>, og øverst til høyre til fire grunnbunker.</li>
        </ol>
        <GuideFigure name="freecell-layout" locale="no" />

        <h2>Regler</h2>
        <h3>Å bygge i kolonnene</h3>
        <p>
          Du kan legge et kort på et kort som er én høyere og har motsatt farge: en rød 5 på en svart 6. Bare det nederste
          kortet i en kolonne kan flyttes.
        </p>
        <h3>Ledige celler</h3>
        <p>
          Hver ledig celle har plass til ett kort, et hvilket som helst. Parker et kort der for å komme til kortet under, og
          spill det tilbake til en kolonne eller en grunnbunke så snart det går.
        </p>
        <h3>Tomme kolonner</h3>
        <p>På en tom kolonne kan du legge hvilket som helst kort eller hvilken som helst rekke.</p>
        <h3>Grunnbunkene</h3>
        <p>Hver grunnbunke begynner med et ess og bygges i samme farge opp til kongen.</p>
        <h3>Å flytte flere kort</h3>
        <p>
          Offisielt flytter du kortene ett og ett. En ordnet rekke kan likevel flyttes via tomme ledige celler og
          kolonner, og derfor lar FreeCell-spill deg flytte en hel rekke samtidig hvis det er plass nok. Med <em>c</em>{" "}
          tomme celler og <em>k</em> tomme kolonner kan du flytte (<em>c</em> + 1) × 2<sup><em>k</em></sup> kort: 5 kort
          med fire tomme celler, 10 med fire celler og én tom kolonne.
        </p>

        <h2>Strategier i FreeCell</h2>
        <h3>Planlegg før du flytter</h3>
        <p>
          Alt ligger åpent, så se deg om først. Finn essene og toerne, og se hva som ligger over dem. De første trekkene bør
          føre til at de blir frigjort.
        </p>
        <h3>Hold de ledige cellene tomme</h3>
        <p>
          Hvert kort i en ledig celle betyr én celle mindre å jobbe med og kortere rekker du kan flytte samtidig. Bruk
          cellene kort for å avdekke noe, og tøm dem så igjen.
        </p>
        <h3>Tøm en kolonne</h3>
        <p>
          En tom kolonne er verdt mer enn en ledig celle: den har plass til en hel rekke og dobler lengden på rekkene du kan
          flytte. Det lønner seg ofte å bryte opp en kort kolonne tidlig.
        </p>
        <h3>Ikke fyll den siste cellen</h3>
        <p>
          Å fylle alle fire cellene uten mulighet til å tømme dem er den vanligste grunnen til tap. La alltid en vei ut stå
          åpen.
        </p>
        <h3>Bygg lange rekker</h3>
        <p>
          Lange rekker med annenhver rød og svart kan senere flyttes sammen, og de holder samtidig kortene i orden for
          grunnbunkene.
        </p>
        <h3>Få fram de lave kortene</h3>
        <p>
          Lave kort som ligger begravd høyt oppe i en kolonne, blokkerer alt. Zolitaire legger selv kort på grunnbunkene når
          ingen andre kort lenger kan trenge dem, så du kan konsentrere deg om den vanskelige delen.
        </p>

        <h2>Litt historie</h2>
        <p>
          FreeCell ble gjort populær av Paul Alfille, som programmerte den i 1978, og ble berømt da Microsoft tok den med i
          Windows 95. De 32 000 nummererte spillene ble en utfordring for et helt fellesskap, og spillerne beviste at alle
          unntatt ett kan vinnes.
        </p>

        <h2>Andre kabaler</h2>
        <p>
          Liker du spill der du ser hvert kort? Prøv <Link href={p("/pyramid-solitaire")}>Pyramidekabal</Link>. For en lengre
          utfordring kan du spille <Link href={p("/spider-solitaire-2-suits")}>Edderkoppkabal med 2 farger</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-pyramid-solitaire": {
    title: "Regler for Pyramidekabal (Pyramid Solitaire)",
    description:
      "Lær Pyramidekabal: pyramiden på 28 kort, hvilke par som blir 13, bunken og kastebunken, og strategiene som lar deg rydde hele pyramiden.",
    h1: "Slik spiller du Pyramidekabal: regler og strategi",
    faq: [
      {
        q: "Hva er bildekortene verdt i Pyramidekabal?",
        a: "Knekt er verdt 11, dame 12 og konge 13. Ess er verdt 1. Kongen er 13 alene, så den fjernes uten par.",
      },
      {
        q: "Hvilke par blir 13 til sammen?",
        a: "Ess og dame, 2 og knekt, 3 og 10, 4 og 9, 5 og 8, 6 og 7. Kongene går ut alene.",
      },
      {
        q: "Når er et kort i pyramiden fritt?",
        a: "Når ingen av de to kortene som ligger over det (kortene i raden under som dekker det), er igjen. Den nederste raden er fri fra starten.",
      },
      {
        q: "Hvor mange ganger kan jeg gå gjennom bunken?",
        a: "Det avhenger av reglene du velger. Zolitaire har 1 runde, 3 runder (den vanlige regelen) og ubegrensede runder.",
      },
      {
        q: "Er Pyramidekabal vanskelig å vinne?",
        a: "Ja, den er blant de vanskeligere kabalene. Med én runde gjennom bunken kan bare en liten del av spillene løses. Tre eller ubegrensede runder gjør spillet mye mildere.",
      },
      {
        q: "Må jeg tømme bunken for å vinne?",
        a: "Nei. Du vinner når du har fjernet de 28 kortene i pyramiden. Kort som er igjen i bunken eller på kastebunken, spiller ingen rolle.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Pyramidekabal (Pyramid Solitaire) er et raskt spill med enkel regning: fjern par av kort som blir 13 til sammen,
          til pyramiden er borte. Reglene lærer du på et minutt, men for å vinne trenger du ekte planlegging.
        </p>

        <h2>Mål</h2>
        <p>
          Fjern alle 28 kortene i pyramiden ved å ta bort par som blir 13, og konger alene.
        </p>

        <h2>Kortverdier</h2>
        <table className="compare">
          <thead>
            <tr><th>Kort</th><th>Verdi</th><th>Passer med</th></tr>
          </thead>
          <tbody>
            <tr><td>Ess</td><td>1</td><td>Dame</td></tr>
            <tr><td>2</td><td>2</td><td>Knekt</td></tr>
            <tr><td>3</td><td>3</td><td>10</td></tr>
            <tr><td>4</td><td>4</td><td>9</td></tr>
            <tr><td>5</td><td>5</td><td>8</td></tr>
            <tr><td>6</td><td>6</td><td>7</td></tr>
            <tr><td>Konge</td><td>13</td><td>Fjernes alene</td></tr>
          </tbody>
        </table>

        <h2>Slik legger du opp Pyramidekabal</h2>
        <ol>
          <li>Stokk en kortstokk på 52 kort.</li>
          <li>Legg en pyramide på sju rader med billedsiden opp: ett kort helt øverst, så to og så videre, til sju i den nederste raden. Hvert kort dekker delvis over to kort over seg. Det blir 28 kort til sammen.</li>
          <li>Legg de øvrige 24 kortene med baksiden opp som <strong>bunken</strong>, med plass ved siden av til <strong>kastebunken</strong>.</li>
        </ol>
        <GuideFigure name="pyramid-layout" locale="no" />

        <h2>Regler</h2>
        <h3>Frie kort</h3>
        <p>
          Et kort i pyramiden kan spilles når begge kortene som dekker det, er borte. Ved start er bare de sju kortene i den
          nederste raden frie.
        </p>
        <h3>Å fjerne par</h3>
        <p>
          Velg to frie kort som blir 13 til sammen, så forsvinner de. Et par kan være to kort fra pyramiden, eller et kort
          fra pyramiden og det øverste kortet på kastebunken. Konger fjernes alene.
        </p>
        <h3>Bunken og kastebunken</h3>
        <p>
          Klikk på bunken for å snu et kort over på kastebunken. Det øverste kortet der kan danne par med hvilket som helst
          fritt kort i pyramiden. Når bunken er tom, kan du snu kastebunken og gå gjennom den igjen, så mange ganger
          rundene tillater: 1, 3 eller ubegrenset.
        </p>
        <h3>Seier og tap</h3>
        <p>
          Du vinner når pyramiden er borte. Du taper når ingen flere par kan dannes, og du ikke har flere runder igjen
          gjennom bunken.
        </p>

        <h2>Strategier i Pyramidekabal</h2>
        <h3>Se deg om før du lager et par</h3>
        <p>
          Ofte passer et kort med mer enn én partner. Velg paret som avdekker et nytt kort i pyramiden, ikke et som bare
          bruker opp kortet på kastebunken.
        </p>
        <h3>Tenk ovenfra og ned</h3>
        <p>
          Toppen av pyramiden er vanskeligst å nå. Finn ut hvilke kort du trenger for å frigjøre de øverste radene, og spar
          partnerne deres til dem.
        </p>
        <h3>Ta ned begge sider jevnt</h3>
        <p>
          Hvert kort blokkeres av de to kortene i raden under, som dekker det. Jobber du bare på én side, blir kortene i
          midten liggende blokkert. Fordel parene over hele pyramiden.
        </p>
        <h3>Følg med på bunken</h3>
        <p>
          Bunken kommer i samme rekkefølge i hver runde. Merk deg i første runde hvor de nyttige kortene ligger, så du kan
          spare de riktige kortene i pyramiden til neste runde.
        </p>
        <h3>Par fra pyramiden før par med kastebunken</h3>
        <p>
          Et par med to kort fra pyramiden fjerner dobbelt så mye fra den. Har du et valg, ta det, og spar kortet på
          kastebunken til senere.
        </p>

        <h2>Andre spill å prøve</h2>
        <p>
          Liker du å regne, vil du sannsynligvis også like <Link href={p("/mahjong")}>Mahjong</Link>, et annet spill der du
          finner par. For en klassiker kan du spille <Link href={p("/")}>kabal</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-spades": {
    title: "Spades-regler: bud og poengberegning",
    description:
      "Lær Spades: utdelingen, bud sammen med makkeren, null (Nil), stikk, poengberegning og overstikk, og strategiene som gir deg flere vunne runder.",
    h1: "Slik spiller du Spades: regler, bud, poeng og strategi",
    faq: [
      {
        q: "Hva betyr et bud på null (Nil) i Spades?",
        a: "Et bud på null, kalt Nil, er et veddemål om at du ikke tar ett eneste stikk i runden. Klarer du det, får laget ditt +100; tar du så mye som ett stikk, mister laget 100. Makkerens bud regnes for seg.",
      },
      {
        q: "Hva er overstikk i Spades?",
        a: "Overstikk (på engelsk bags, overtricks eller sandbags) er stikk et lag tar utover budet sitt. Hvert er verdt 1 poeng, men for hvert tiende overstikk laget samler, mister det 100 poeng.",
      },
      {
        q: "Kan man spille ut spar når som helst?",
        a: "Nei. Du kan først spille ut spar når spar er brutt, altså når noen har spilt spar på en annen farge fordi de ikke kunne følge farge. Unntak: du har bare spar igjen på hånden.",
      },
      {
        q: "Hva skjer når et lag ikke klarer budet?",
        a: "Laget går bet: det mister 10 poeng for hvert stikk det bød, og stikkene det tok, teller ikke i det hele tatt.",
      },
      {
        q: "Hvor mange poeng spiller man Spades til?",
        a: "Som regel 500, og 250 gir et kortere spill. På Zolitaire kan du velge begge.",
      },
      {
        q: "Hvem er makkeren min i Spades?",
        a: "Spilleren som sitter overfor deg. På Zolitaire spiller du med en datamakker mot to datamotstandere, og med knappen Figurer velger du hvem som sitter hvor.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Spades er et stikkspill for fire personer i to lag. Før hver runde byr du og makkeren på hvor mange stikk dere
          tar, og så prøver dere å ta nøyaktig så mange. Spar er alltid trumf, og det er derfor spillet heter Spades (spar på
          engelsk). Har du spilt bridge eller amerikaner, kjenner du igjen stikk og trumf.
        </p>

        <h2>Mål</h2>
        <p>
          Bli det første laget som når målet (500 eller 250 poeng). Dere får poeng ved å holde lagets bud og mister dem når
          dere ikke klarer det, eller tar for mange ekstra stikk.
        </p>

        <h2>Spillere og utdeling</h2>
        <ul>
          <li>Fire spillere: du og spilleren overfor er et lag mot de to andre.</li>
          <li>En vanlig kortstokk på 52 kort. Ess er høyest: A, K, Q, J, 10 ned til 2.</li>
          <li>Giveren deler ut alle kortene ett og ett mot venstre, så hver får 13. For hver runde går utdelingen én plass videre til venstre.</li>
        </ul>

        <h2>Budrunden</h2>
        <p>
          Når alle har sett kortene sine, byr hver spiller etter tur på hvor mange stikk de regner med å ta, fra
          0 til 13, med start hos spilleren til venstre for giveren. Budet ditt og makkerens bud legges sammen til lagets
          kontrakt.
        </p>
        <h3>Bud på null (Nil)</h3>
        <p>
          Et bud på null, kalt <strong>Nil</strong>, er spesielt: det er et veddemål om at du ikke tar noe stikk. Klarer du
          det, er det verdt 100 poeng, ellers koster det 100. Makkerens bud regnes for seg, og stikkene du tar, telles ikke
          med i det.
        </p>
        <h3>Slik teller du stikkene dine</h3>
        <p>
          Regn ess og konger i sidefargene som sannsynlige stikk, høye spar som stikk, og hver ekstra spar i en lang farge
          som et mulig ekstra stikk. En kort sidefarge (to kort eller ingen) kan gi stikk, for når du er tom i den, kan du
          trumfe med spar.
        </p>

        <h2>Spillet</h2>
        <ol>
          <li>Spilleren til venstre for giveren spiller ut til det første stikket med et hvilket som helst kort unntatt spar.</li>
          <li>Alle må følge farge hvis de kan. Kan du ikke, spiller du et hvilket som helst kort, også spar.</li>
          <li>Stikket tas av den høyeste sparen, eller, hvis det ikke er spar i stikket, av det høyeste kortet i utspilt farge.</li>
          <li>Den som tar stikket, spiller ut til det neste.</li>
          <li>Spar kan ikke spilles ut før spar er <strong>brutt</strong> (spilt på en annen farge), med mindre du bare har spar.</li>
        </ol>

        <h2>Poengberegning</h2>
        <table className="compare">
          <thead>
            <tr><th>Resultat</th><th>Poeng</th></tr>
          </thead>
          <tbody>
            <tr><td>Laget holder budet</td><td>+10 for hvert stikk det bød</td></tr>
            <tr><td>Hvert ekstra stikk (overstikk)</td><td>+1</td></tr>
            <tr><td>Laget går bet</td><td>−10 for hvert stikk det bød</td></tr>
            <tr><td>Nil holdt</td><td>+100</td></tr>
            <tr><td>Nil brutt</td><td>−100</td></tr>
            <tr><td>Hvert tiende overstikk</td><td>−100</td></tr>
          </tbody>
        </table>
        <p>
          Eksempel: byr laget 5 og tar 7 stikk, får det 50 + 2 = 52 poeng og samler 2 overstikk. Tar det bare 4, mister det
          50.
        </p>

        <h2>Strategi i Spades</h2>
        <h3>By ærlig og hold budet</h3>
        <p>
          Å gå bet koster mye mer enn et overstikk. Er du i tvil, by litt lavere, men ikke så lavt at overstikkene begynner
          å hope seg opp.
        </p>
        <h3>Husk makkerens bud</h3>
        <p>
          Har makkeren budt høyt, hjelp til og ikke ta stikk makkeren kan ta. Har makkeren budt null, beskytt budet: spill
          høye kort for å ta stikk som makkeren ellers måtte ha tatt.
        </p>
        <h3>Tell sparene</h3>
        <p>
          Det finnes 13 spar. Hold rede på hvor mange som er spilt, så du vet når den lave sparen din har blitt et kort som
          tar stikk.
        </p>
        <h3>Bli kvitt korte farger for å trumfe senere</h3>
        <p>
          Blir du tidlig kvitt en kort sidefarge, kan du trumfe den med spar når noen spiller den ut igjen.
        </p>
        <h3>Ta det rolig når budet er i havn</h3>
        <p>
          Når laget har nådd budet sitt, spill lavt og ta ikke flere stikk enn nødvendig, særlig når dere nærmer dere 10
          overstikk.
        </p>
        <h3>Sett motstanderne bet</h3>
        <p>
          Har det andre laget budt høyt, kan hvert stikk du tar fra dem, få dem til å gå bet. Noen ganger er det verdt mer
          enn å unngå et overstikk.
        </p>

        <h2>Andre kortspill</h2>
        <p>
          Spiller du heller hver for deg? Prøv <Link href={p("/hearts")}>Hjerter</Link>, et annet stikkspill for fire der
          hver spiller bare teller sine egne poeng, eller klassisk <Link href={p("/")}>kabal</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-hearts": {
    title: "Hjerter-regler: hjerterfri og spardame (Hearts)",
    description:
      "Lær Hjerter, også kalt hjerterfri og spardame (Hearts): utveksling av kort, når hjerter er brutt, spar dame, å ta alle poengene og strategi.",
    h1: "Slik spiller du Hjerter: regler, utveksling, poeng og strategi",
    faq: [
      {
        q: "Hva betyr det å ta alle poengene i Hjerter?",
        a: "Å ta alle hjerterne og spar dame i samme runde (på engelsk Shooting the Moon). I stedet for å få 26 poeng gir du 26 til hver av de andre spillerne, og selv får du 0.",
      },
      {
        q: "Hvor mye er spar dame verdt i Hjerter?",
        a: "13 poeng, like mye som alle hjerterne til sammen. Hver hjerter er verdt 1 poeng.",
      },
      {
        q: "Hvem spiller ut først i Hjerter?",
        a: "Den som har kløver 2 etter utvekslingen. Det kortet må spilles ut.",
      },
      {
        q: "Når kan man spille ut hjerter?",
        a: "Først når hjerter er brutt, altså når noen har lagt en hjerter i et stikk i en annen farge fordi de ikke kunne følge farge. Har du bare hjerter igjen, kan du likevel spille ut hjerter.",
      },
      {
        q: "Hvilken vei gis kortene i Hjerter?",
        a: "Retningen skifter: i første runde til venstre, i andre til høyre, i tredje til spilleren overfor, og i fjerde gis det ingen kort. Så begynner det på nytt.",
      },
      {
        q: "Er Hjerter det samme som hjerterfri og spardame?",
        a: "Ja, det er samme spill, også kjent som Hearts fra Windows. Noen spiller spardame med en ekstra regel der ruter knekt gir minus 10 poeng; den bruker vi ikke her. Ellers er reglene de samme: du gir bort tre kort, hver hjerter er et poeng, spar dame er 13 poeng, og målet er å få færrest mulig.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Hjerter (også kalt hjerterfri eller spardame, på engelsk Hearts) er et stikkspill der du vil ta så lite som mulig. Hver hjerter du tar, koster ett
          poeng, og spar dame 13, så målet er å unngå dem, eller, hvis du tør, å ta alle sammen og dermed alle poengene.
        </p>

        <h2>Mål</h2>
        <p>
          Ha færrest poeng når noen når grensen (100 poeng, eller 50 i et kort spill). I Hjerter er poeng noe dårlig.
        </p>

        <h2>Spillere og utdeling</h2>
        <ul>
          <li>Fire spillere, hver for seg.</li>
          <li>En vanlig kortstokk på 52 kort. Ess er høyest. Det finnes ingen trumf.</li>
          <li>Alle kortene deles ut, så hver får 13.</li>
        </ul>

        <h2>Utveksling av kort</h2>
        <p>
          Før hver runde velger alle tre kort og gir dem til en annen spiller. Retningen skifter for hver runde:
        </p>
        <ol>
          <li>Til venstre.</li>
          <li>Til høyre.</li>
          <li>Til spilleren overfor.</li>
          <li>Ingen utveksling: alle beholder kortene sine.</li>
        </ol>
        <p>Så begynner det på nytt. Gi bort kort som kunne skadet deg, for eksempel høye spar eller høye hjerter.</p>

        <h2>Spillet</h2>
        <ol>
          <li>Den som har <strong>kløver 2</strong>, spiller den ut til det første stikket.</li>
          <li>Alle må følge farge hvis de kan. Kan du ikke, spill et hvilket som helst kort.</li>
          <li>Det høyeste kortet i utspilt farge tar stikket. Den som tar det, spiller ut til det neste.</li>
          <li>I det første stikket kan det ikke spilles poeng (ingen hjerter og ikke spar dame), med mindre du ikke har noe annet.</li>
          <li>Hjerter kan ikke spilles ut før hjerter er <strong>brutt</strong>: før noen har lagt en hjerter på en annen farge. Har du bare hjerter, kan du spille ut hjerter.</li>
        </ol>

        <h2>Poengberegning</h2>
        <table className="compare">
          <thead>
            <tr><th>Kort</th><th>Poeng</th></tr>
          </thead>
          <tbody>
            <tr><td>Hver hjerter</td><td>1</td></tr>
            <tr><td>Spar dame</td><td>13</td></tr>
            <tr><td>Alle andre kort</td><td>0</td></tr>
          </tbody>
        </table>
        <p>
          Hver runde har 26 poeng. På slutten av runden legger hver spiller sammen poengene i stikkene sine.
        </p>
        <h3>Å ta alle poengene</h3>
        <p>
          Tar en spiller <strong>alle 13 hjerterne og spar dame</strong> (på engelsk Shooting the Moon), får spilleren 0
          poeng, og hver av de andre 26. Det er risikabelt: mangler du én hjerter, er det du som sitter igjen med 25 poeng.
        </p>

        <h2>Strategi i Hjerter</h2>
        <h3>Gi bort farlige kort</h3>
        <p>
          Spar ess og spar konge er farlige: de kan bli tvunget til å ta damen. Gi dem bort, med mindre du har nok lave spar
          til å beskytte dem. Å gi bort høye hjerter er også en god idé.
        </p>
        <h3>Bli kvitt en hel farge</h3>
        <p>
          Gir du bort alle kortene i en kort farge, kan du senere kaste poeng i de andres stikk når noen spiller ut den
          fargen.
        </p>
        <h3>Spar lave kort til senere</h3>
        <p>
          Lave kort lar deg gå under et stikk med et høyere kort. Behold noen i hver farge, så du ikke må ta et stikk fullt
          av hjerter mot slutten av runden.
        </p>
        <h3>Lokk fram damen</h3>
        <p>
          Har du verken spar dame eller kort som er høyere enn den, spill ut lave spar. Den som har damen, kan bli tvunget
          til å legge den i noen andres stikk, eller i ditt, hvis du ikke passer på.
        </p>
        <h3>Pass deg for en spiller som tar alt</h3>
        <p>
          Tar én spiller hver eneste hjerter, ta én hjerter selv for å stoppe det. Ett poeng er mye bedre enn 26.
        </p>

        <h2>Andre kortspill</h2>
        <p>
          Vil du spille med makker? Prøv <Link href={p("/spades")}>Spades</Link>, der dere byr på stikk som et lag. For et
          rolig spill alene kan du velge <Link href={p("/freecell")}>FreeCell</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-mahjong": {
    title: "Mahjong-regler: brikkene og slik spiller du",
    description:
      "Lær Mahjong (Mahjong Solitaire): hvilke brikker som er frie, hvordan du finner par, farger, vinder og drager, og strategiene som rydder brettet.",
    h1: "Slik spiller du Mahjong: regler, brikker og strategi",
    faq: [
      {
        q: "Er Mahjong Solitaire det samme som mahjong?",
        a: "Nei. Tradisjonell mahjong er et spill for fire, litt som rummy. Mahjong Solitaire bruker de samme brikkene til et puslespill for én person der du finner par. På nettet betyr ordet mahjong som regel nettopp solitaire-versjonen.",
      },
      {
        q: "Når er en brikke fri?",
        a: "Når ingenting ligger over den, og venstre eller høyre side (eller begge) er fri. En brikke med naboer på begge sider er blokkert.",
      },
      {
        q: "Hvor mange brikker har Mahjong Solitaire?",
        a: "144 i sett med blomster og årstider; her er det 136, altså 34 vanlige typer med fire av hver: tre farger fra 1 til 9, fire vinder og tre drager.",
      },
      {
        q: "Kan alle Mahjong-brett løses?",
        a: "Alle brett på Zolitaire kan vinnes: brikkene legges ut ved å spille et vunnet spill baklengs. Fjerner du par i feil rekkefølge, kan du likevel stå fast, og da kan du angre eller stokke brikkene.",
      },
      {
        q: "Hva gjør jeg når det ikke er flere par?",
        a: "Du kan angre trekk og prøve en annen rekkefølge, eller stokke de gjenværende brikkene til et nytt oppsett som fortsatt kan ryddes.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Mahjong Solitaire (også kalt Mahjong Connect, Shanghai eller bare Mahjong) er et puslespill for én person med de
          tradisjonelle kinesiske mahjongbrikkene. Brikkene ligger i flere lag, og du rydder brettet ved å finne par av frie
          brikker.
        </p>

        <h2>Mål</h2>
        <p>Fjern alle brikkene fra brettet ved å sette dem sammen i like par.</p>

        <h2>Brikkene</h2>
        <p>Spillet har 136 brikker: 34 forskjellige typer, fire av hver.</p>
        <ul>
          <li><strong>Sirkler</strong> (prikker), fra 1 til 9.</li>
          <li><strong>Bambus</strong> (pinner), fra 1 til 9.</li>
          <li><strong>Tegn</strong> (kinesiske tall), fra 1 til 9.</li>
          <li><strong>Vinder</strong>: øst, sør, vest og nord.</li>
          <li><strong>Drager</strong>: rød, grønn og hvit.</li>
        </ul>
        <p>
          To brikker danner et par når de er nøyaktig av samme type: 5 sirkler og 5 sirkler, østavind og østavind.
        </p>

        <h2>Oppsettet</h2>
        <p>
          Zolitaire bruker et oppsett vi kaller Lanternen: fire lag med brikker, brede nederst og stigende mot en liten
          stabel i midten. Høyere brikker dekker deler av brikkene under, så du jobber ovenfra og fra kantene mot midten.
        </p>

        <h2>Regler</h2>
        <h3>Frie brikker</h3>
        <p>En brikke er fri og kan tas når:</p>
        <ul>
          <li>ingen brikke ligger over den, ikke engang delvis, og</li>
          <li>venstre eller høyre side er fri (ingen brikke ligger rett ved siden av på den siden, i samme lag).</li>
        </ul>
        <h3>Å finne par</h3>
        <p>Klikk på to frie brikker av samme type, så forsvinner begge.</p>
        <h3>Når du står fast</h3>
        <p>
          Er det ingen frie par igjen, kan du angre et trekk og prøve en annen rekkefølge, eller stokke de gjenværende
          brikkene til et nytt oppsett som fortsatt kan ryddes.
        </p>

        <h2>Strategier i Mahjong</h2>
        <h3>Ta brikkene som avdekker mest</h3>
        <p>
          Når du kan velge, fjern brikker som blokkerer andre: de på toppen av en stabel og de i endene av lange rader.
        </p>
        <h3>Åpne lange rader</h3>
        <p>De lengste radene har flest blokkerte brikker. Ta dem fra begge ender.</p>
        <h3>Tell firerne</h3>
        <p>
          Det finnes nøyaktig fire brikker av hver type. Er tre av dem frie, tenk over hvilke to du tar: den tredje kan
          trengs til den siste, som ligger begravd et annet sted.
        </p>
        <h3>Ikke begrav et par</h3>
        <p>
          Ligger to like brikker oppå hverandre, kan du ikke avdekke den nederste før du har fjernet en annen brikke av samme
          type. Ta den øverste med en annen partner først.
        </p>
        <h3>Bruk hint når du står fast</h3>
        <p>Hint viser paret som etterlater flest åpne par når det er fjernet.</p>

        <h2>Andre spill å prøve</h2>
        <p>
          Liker du å finne par? Prøv <Link href={p("/pyramid-solitaire")}>Pyramidekabal</Link>, der par av kort blir 13 til
          sammen. Eller slapp av med <Link href={p("/")}>klassisk kabal</Link>.
        </p>
      </>
    ),
  },
};
