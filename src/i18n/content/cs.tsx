import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import ContactForm from "@/components/ContactForm";
import { withRef } from "@/lib/ref";
import { localePath } from "../locales";
import type { Content } from "./types";

/**
 * Czech pages. Written for how Czech players search, not word for word from English: "solitaire"
 * (with "pasiáns", "solitér", "Klondike" and "Turn 1 / Draw 1") on the home page, "Pavouk" with
 * "2 barvy" and "4 barvy", "Pyramida", "Srdce" for Hearts and "Mahjong zdarma". Informal ty, and
 * the card terms used in i18n/ui-cs.ts: balíček, odhazovací hromádka, domečky, sloupce, postupky,
 * barvy, volná pole, štych, hlášení, trumf, přebytky.
 */
const p = (path: string) => localePath("cs", path);

export const cs: Content = {
  "/": {
    title: "Solitaire zdarma – Klondike 1 karta (Turn 1)",
    description:
      "Klasický solitaire (pasiáns Klondike) s otáčením po 1 kartě (Turn 1 / Draw 1) na zeleném stole přes celou obrazovku: vracení tahů, zdarma a bez registrace.",
    name: "Solitaire 1 karta (Klondike Turn 1)",
    faq: [
      {
        q: "Je solitaire totéž co Klondike?",
        a: "Ano. Klondike je správný název hry, které většina lidí říká prostě solitaire, solitér nebo pasiáns: sedm sloupců, balíček, ze kterého otáčíš karty, a čtyři domečky, které je potřeba poskládat. Pavouk, FreeCell a Pyramida jsou také pasiánsy, protože se hrají o samotě, ale každý má vlastní pravidla.",
      },
      {
        q: "Co znamená otáčení po 1 kartě?",
        a: "Z balíčku otočíš (lízneš) pokaždé jen jednu kartu. Díky tomu máš na dosah každou kartu v balíčku, a proto je tahle varianta nejsnazší a nejklidnější. Při otáčení po 3 kartách otočíš tři najednou a zahrát můžeš jen tu horní.",
      },
      {
        q: "Dá se každý solitaire vyřešit?",
        a: "Ne. Některá rozdání nejdou vyhrát ani při nejlepší hře, protože potřebná karta leží pod kartami, se kterými nejde pohnout. Otáčení po 1 kartě s neomezeným počtem průchodů balíčkem, jako tady, dává největší šanci.",
      },
      {
        q: "Kolikrát můžu projít balíčkem?",
        a: "Kolikrát chceš. Když balíček dojde, klikni na jeho místo: karty z odhazovací hromádky se do něj vrátí rubem nahoru a začneš další průchod.",
      },
      {
        q: "Můžu na prázdný sloupec položit jakoukoli kartu?",
        a: "Ne. Na prázdný sloupec smíš položit jen krále nebo postupku, která začíná králem.",
      },
      {
        q: "Je tu tlačítko Zpět?",
        a: "Ano, a funguje bez omezení. Tahy můžeš vracet až na začátek hry. Funguje i Ctrl+Z (nebo Cmd+Z na Macu).",
      },
      {
        q: "Můžu stejné rozdání zahrát znovu?",
        a: "Ano. Tlačítko Znovu spustí aktuální rozdání od začátku se všemi kartami na stejných místech, takže můžeš zkusit jinou strategii.",
      },
      {
        q: "Musím něco stahovat nebo si zakládat účet?",
        a: "Ne. Solitaire běží v prohlížeči na počítači, tabletu i mobilu, bez instalace a bez účtu.",
      },
    ],
    body: (
      <>
        <h1>Klasický solitaire s otáčením po 1 kartě</h1>
        <p className="lead">
          Solitaire s otáčením po 1 kartě (anglicky Solitaire Turn 1 nebo Draw 1) je Klondike v nejklidnější podobě:
          karty z balíčku otáčíš po jedné, takže každá zůstává na dosah. Spousta lidí tuhle hru poznala na prvním
          domácím počítači. Tady hraješ na zeleném suknu přes celou obrazovku, s klasickými kartami, neomezeným počtem
          průchodů balíčkem a neomezeným vracením tahů. Bez spěchu a bez časového limitu.
        </p>
        <p>
          Kartu přesuneš tažením, nebo na ni klikni a sama se přesune na nejlepší možné místo. Když je balíček prázdný a
          všechny karty jsou otočené lícem nahoru, klikni na <strong>Dokončit automaticky</strong> a zbytek se sám
          poskládá do domečků. Chceš větší výzvu? Zkus{" "}
          <Link href={p("/solitaire-turn-3")}>solitaire s otáčením po 3 kartách</Link>.
        </p>

        <h2>Jak hrát solitaire</h2>
        <h3>Cíl hry</h3>
        <p>
          Přesuň všech 52 karet do čtyř <strong>domečků</strong> (základních hromádek) vpravo nahoře. Každý domeček patří jedné barvě a
          skládá se popořadě, od esa po krále. Vyhráváš, když jsou všechny čtyři domečky plné.
        </p>
        <h3>Rozložení karet</h3>
        <p>
          Karty leží v sedmi <strong>sloupcích</strong>. První má jednu kartu, druhý dvě a tak dál až po sedm. V každém
          sloupci je lícem nahoru jen poslední karta, ostatní leží pod ní rubem nahoru. Zbývajících 24 karet tvoří{" "}
          <strong>balíček</strong> (talón) vlevo nahoře.
        </p>
        <GuideFigure name="solitaire-layout" locale="cs" />
        <h3>Pravidla</h3>
        <ul>
          <li>Ve sloupcích skládáš karty <strong>sestupně</strong> a <strong>střídavě červenou a černou</strong>: červenou sedmičku na černou osmičku, černou šestku na tu červenou sedmičku.</li>
          <li>Přesunout můžeš otočenou kartu nebo celou postupku, pokud její první karta pasuje tam, kam ji kladeš.</li>
          <li>Když se na vrcholu sloupce objeví karta rubem nahoru, sama se otočí.</li>
          <li>Na prázdný sloupec smíš položit jen krále (nebo postupku, která začíná králem).</li>
          <li>Kliknutím na balíček otočíš kartu na <strong>odhazovací hromádku</strong>. Horní kartu z ní můžeš zahrát do sloupců nebo do domečku.</li>
          <li>Když je balíček prázdný, klikni na něj a odhazovací hromádka se otočí zpátky. Počet průchodů není omezený.</li>
          <li>Domečky se skládají <strong>podle barvy</strong>, od esa. Kartu z domečku si můžeš vzít i zpátky, pokud ji potřebuješ ve sloupcích.</li>
        </ul>
        <h3>Ovládání</h3>
        <ul>
          <li><strong>Nová hra</strong> rozdá nové karty. <strong>Znovu</strong> spustí stejné rozdání ještě jednou.</li>
          <li><strong>Zpět</strong> vrátí poslední tah, kolikrát chceš (Ctrl+Z / Cmd+Z).</li>
          <li><strong>Nápověda</strong> ukáže rozumný tah, když nevíš, co dál.</li>
          <li>Ikona reproduktoru zapíná a vypíná zvuk.</li>
        </ul>

        <h2>Rychlé tipy</h2>
        <ol>
          <li><strong>Nejdřív otáčej skryté karty.</strong> Když vypadají dva tahy stejně dobře, vyber ten, který odkryje kartu.</li>
          <li><strong>Nevyprazdňuj sloupec, pokud nemáš krále, který ho obsadí.</strong> Na volné místo smí jen král.</li>
          <li><strong>Neposílej karty do domečků příliš brzy.</strong> Vyšší karty se často víc hodí ve sloupcích.</li>
          <li><strong>Zkoušej nápady pomocí vracení tahů.</strong> Vyzkoušej jednu cestu a vrať ji, pokud nikam nevede.</li>
        </ol>

        <h2>Solitaire: 1 karta, nebo 3 karty</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 karta</th><th>3 karty</th></tr>
          </thead>
          <tbody>
            <tr><td>Karty z balíčku</td><td>Po jedné</td><td>Po třech, hrát se dá jen s horní</td></tr>
            <tr><td>Dostupné karty z balíčku</td><td>Všechny</td><td>Každá třetí, dokud některou nezahraješ</td></tr>
            <tr><td>Obtížnost</td><td>Snazší a klidnější</td><td>Těžší, vyžaduje plánování</td></tr>
            <tr><td>Pro koho</td><td>Pro začátečníky a na rychlou hru</td><td>Pro zkušené hráče a milovníky klasické výzvy</td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/solitaire-turn-3": {
    title: "Solitaire 3 karty (Turn 3) – hraj zdarma",
    description:
      "Hraj zdarma solitaire s otáčením po 3 kartách (Solitaire Turn 3 / Draw 3): klasická, těžší varianta pasiánsu Klondike, s vracením tahů a bez registrace.",
    name: "Solitaire 3 karty (Klondike s otáčením po třech)",
    faq: [
      {
        q: "Co je solitaire s otáčením po 3 kartách?",
        a: "Je to klasický solitaire (Klondike), ve kterém karty z balíčku přicházejí na odhazovací hromádku po třech. Zahrát se dá jen s horní, takže karty pod ní se uvolní, až když zahraješ kartu, která leží nad nimi.",
      },
      {
        q: "Je těžší než otáčení po jedné?",
        a: "Ano, a výrazně. Při otáčení po 1 kartě máš přístup ke každé kartě v balíčku. Při otáčení po 3 kartách se v jednom průchodu dostaneš jen ke každé třetí, pokud zahraná karta nepřesune pořadí. Proto se víc rozdání zasekne a musíš plánovat dál dopředu.",
      },
      {
        q: "Jsou „Draw 3“ a „Turn 3“ totéž?",
        a: "Ano. Solitaire 3 karty, otáčení po 3 kartách, líznutí 3 karet, Klondike 3 karty a anglicky Turn 3 nebo Draw 3 jsou různé názvy stejného pravidla: z balíčku otočíš pokaždé tři karty.",
      },
      {
        q: "Kolik mám průchodů balíčkem?",
        a: "Bez omezení. Když balíček dojde, klikni na jeho místo, odhazovací hromádka se otočí a můžeš jím projít znovu.",
      },
      {
        q: "Proč se pořadí karet v balíčku změnilo?",
        a: "Protože z odhazovací hromádky odešla karta. Každá odebraná karta změní, které karty se při dalším průchodu dostanou navrch. V tom je celé kouzlo otáčení po 3: zahraná karta z hromádky ti příště může zpřístupnit jinou kartu.",
      },
      {
        q: "Otáčel solitaire ve Windows po 1, nebo po 3 kartách?",
        a: "Původní solitaire ve Windows otáčel ve výchozím nastavení po 3 kartách, s možností přepnout na 1. Proto spousta lidí považuje solitaire s otáčením po 3 kartách za ten „pravý“.",
      },
      {
        q: "Můžu vracet tahy?",
        a: "Ano. Vracení funguje bez omezení, i u otáčení z balíčku, takže se můžeš vrátit a zkusit jinou cestu. Funguje i Ctrl+Z nebo Cmd+Z.",
      },
    ],
    body: (
      <>
        <h1>Solitaire s otáčením po 3 kartách online</h1>
        <p className="lead">
          Solitaire s otáčením po 3 kartách (anglicky Solitaire Turn 3 nebo Draw 3) je tradiční způsob hry: karty z
          balíčku přicházejí na odhazovací hromádku po třech a zahrát se dá jen s horní. Na téhle verzi vyrostla spousta
          lidí, kteří hráli ve Windows. Odměňuje trpělivost a plánování.
        </p>
        <p>
          Stůl, pravidla i ovládání jsou stejné jako u{" "}
          <Link href={p("/")}>solitaire s otáčením po 1 kartě</Link>. Jiný je jen balíček, ale ten rozdíl mění všechno.
        </p>

        <h2>Jak hrát solitaire s otáčením po 3 kartách</h2>
        <h3>Cíl hry</h3>
        <p>Poskládej všech 52 karet do čtyř domečků podle barvy, od esa po krále.</p>
        <h3>Rozložení karet</h3>
        <p>
          Sedm sloupců s jednou až sedmi kartami, v každém je lícem nahoru jen ta poslední. Zbývajících 24 karet tvoří
          balíček.
        </p>
        <h3>Pravidla</h3>
        <ul>
          <li>Kliknutím na balíček otočíš <strong>tři karty</strong> na odhazovací hromádku. Leží do vějíře, takže vidíš všechny tři, ale zahrát můžeš jen horní (pravou).</li>
          <li>Když horní kartu zahraješ, uvolní se ta pod ní, a tak dál.</li>
          <li>Pokud v balíčku zbývají méně než tři karty, otočíš ty, které zbyly.</li>
          <li>Když je balíček prázdný, klikni na něj a odhazovací hromádka se otočí zpátky. Počet průchodů není omezený.</li>
          <li>Všechno ostatní je klasický Klondike: ve sloupcích střídavě červená a černá, na prázdné sloupce jen králové a domečky podle barvy od esa.</li>
        </ul>
        <GuideFigure name="solitaire-turn-3-waste" locale="cs" />

        <h2>Strategie při otáčení po 3 kartách</h2>
        <ol>
          <li><strong>Zapamatuj si balíček při prvním průchodu.</strong> Všímej si, která karta leží navrchu každé trojice. Když se pořadí nezmění, příště přijdou stejné karty.</li>
          <li><strong>Hraním z odhazovací hromádky posouváš pořadí.</strong> Každá odebraná karta posune trojice v dalším průchodu. Může tak vynést navrch zahrabanou kartu, kterou potřebuješ, nebo schovat jinou, která by se hodila.</li>
          <li><strong>Počítej, než zahraješ.</strong> Když je hledaná karta druhá ve své trojici, jedna karta zahraná z hromádky dřív v tomtéž průchodu ji může posunout navrch.</li>
          <li><strong>Nejdřív odkrývej sloupce.</strong> Stejně jako u 1 karty má odkrytí skryté karty obvykle větší cenu než jakýkoli jiný tah.</li>
          <li><strong>Nech si ve sloupcích možnosti.</strong> Karta, která zůstane ve sloupci místo v domečku, může udělat místo kartě z hromádky a přitom změní pořadí balíčku.</li>
          <li><strong>Vracení tahů je tvůj spojenec.</strong> U 3 karet stojí drobné chyby hodně. Vyzkoušej jednu cestu a vrať se, když uvízneš.</li>
        </ol>

        <h2>Jak těžký je solitaire s otáčením po 3 kartách?</h2>
        <p>
          Oproti 1 kartě je to znatelný skok. V každém průchodu zůstávají dvě ze tří karet balíčku skryté, takže můžeš
          uvíznout, i když potřebná karta leží v balíčku. Vyhráváš méně často než u 1 karty a každá výhra je zasloužená.
          Je to stejný hlavolam, jen toho vidíš méně a musíš víc plánovat.
        </p>

        <h2>3 karty, nebo 1 karta</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>3 karty</th><th>1 karta</th></tr>
          </thead>
          <tbody>
            <tr><td>Karty z balíčku</td><td>Tři, hraje se horní</td><td>Jedna</td></tr>
            <tr><td>Dostupné karty z balíčku</td><td>Každá třetí, při hře se posouvá</td><td>Všechny</td></tr>
            <tr><td>Obtížnost</td><td>Těžký</td><td>Snazší</td></tr>
            <tr><td>Hrát</td><td>Právě jsi tady</td><td><Link href={p("/")}>Solitaire 1 karta</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/spider-solitaire": {
    title: "Pavouk (Spider Solitaire) – hraj zdarma",
    description:
      "Hraj zdarma Pavouka (Spider Solitaire) online: klasika s 1 barvou a k tomu 2 a 4 barvy. Postupky od krále po eso, neomezené vracení tahů a nápověda.",
    name: "Pavouk (Spider Solitaire)",
    faq: [
      {
        q: "Je Pavouk s 1 barvou snadný?",
        a: "Je to nejsnazší varianta Pavouka. Všech 104 karet jsou piky, takže každá karta, která pasuje hodnotou, má i správnou barvu, a většina rozdání se dá při pozorné hře vyhrát.",
      },
      {
        q: "Jak vyhrát v Pavoukovi?",
        a: "Poskládej ve sloupcích osm úplných postupek od krále po eso. Každá dokončená postupka zmizí ze stolu, a když zmizí všech osm, vyhráváš.",
      },
      {
        q: "Proč nemůžu rozdat další karty?",
        a: "Před rozdáním z balíčku musí v každém sloupci ležet aspoň jedna karta. Polož kartu nebo postupku na prázdný sloupec a pak rozdej.",
      },
      {
        q: "Můžu na prázdný sloupec položit jakoukoli kartu?",
        a: "Ano. Na rozdíl od klasického solitaire smíš v Pavoukovi na prázdný sloupec položit jakoukoli kartu nebo postupku, nejen krále.",
      },
      {
        q: "Je vracení tahů neomezené?",
        a: "Ano. Zpět vrátí tolik tahů, kolik chceš, včetně rozdání z balíčku. Funguje i Ctrl+Z (nebo Cmd+Z).",
      },
    ],
    body: (
      <>
        <h1>Pavouk online zdarma</h1>
        <p className="lead">
          Pavouk (Spider Solitaire) se hraje se dvěma balíčky karet v deseti sloupcích. Skládej postupky od krále po eso
          a každá úplná postupka zmizí ze stolu. Tohle je verze s 1 barvou, ideální na začátek. Chceš víc? Zkus{" "}
          <Link href={p("/spider-solitaire-2-suits")}>2 barvy</Link> nebo{" "}
          <Link href={p("/spider-solitaire-4-suits")}>4 barvy</Link>.
        </p>

        <h2>Jak hrát Pavouka</h2>
        <h3>Cíl hry</h3>
        <p>Poskládej osm úplných postupek od krále po eso v jedné barvě. Odstraň ze stolu všech osm a vyhraješ.</p>
        <h3>Rozložení karet</h3>
        <p>
          104 karet leží v deseti sloupcích: po šesti v prvních čtyřech a po pěti ve zbývajících, lícem nahoru je jen
          horní karta. Zbylých 50 karet čeká v balíčku na pět rozdání po deseti kartách.
        </p>
        <GuideFigure name="spider-layout" locale="cs" />
        <h3>Pravidla</h3>
        <ul>
          <li>Každou kartu můžeš položit na kartu o jedna vyšší: šestku na sedmičku.</li>
          <li>Postupku můžeš přesunout celou jen tehdy, když je v jedné barvě a ve správném pořadí. V Pavoukovi s 1 barvou to platí pro všechny.</li>
          <li>Na prázdný sloupec smíš položit jakoukoli kartu nebo postupku.</li>
          <li>Když z karty ležící rubem nahoru sundáš ostatní karty, sama se otočí.</li>
          <li>Žádné tahy? Klikni na balíček a na každý sloupec se rozdá jedna karta. Předtím musí v každém sloupci ležet karta.</li>
          <li>Úplná postupka od krále po eso sama zmizí ze stolu.</li>
        </ul>
        <h3>Ovládání</h3>
        <ul>
          <li>Kartu nebo postupku přetáhni, nebo na ni klikni a sama se přesune na nejlepší místo.</li>
          <li><strong>Zpět</strong> funguje bez omezení, <strong>Nápověda</strong> ukáže dobrý tah a <strong>Znovu</strong> spustí stejné rozdání ještě jednou.</li>
        </ul>

        <h2>Rychlé tipy</h2>
        <ol>
          <li><strong>Nejdřív otáčej skryté karty.</strong> Právě ty tě blokují.</li>
          <li><strong>Vyprázdni brzy sloupec.</strong> Je to nejcennější místo ve hře.</li>
          <li><strong>Před každým rozdáním si udělej na stole pořádek.</strong> Nové karty padnou na všechny sloupce, takže nejdřív udělej všechny tahy.</li>
        </ol>

        <h2>1 barva, 2 barvy, nebo 4 barvy?</h2>
        <p>
          Pravidla jsou stejná, mění se jen počet barev. S 1 barvou má každá karta, která pasuje hodnotou, i správnou
          barvu. Se 2 nebo 4 barvami pořád můžeš položit každou kartu na vyšší, ale přesouvají se a mizí jen postupky v
          jedné barvě, takže barvy musíš držet od sebe.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 barva</th><th>2 barvy</th><th>4 barvy</th></tr>
          </thead>
          <tbody>
            <tr><td>Obtížnost</td><td>Snadná až střední</td><td>Náročná</td><td>Těžká</td></tr>
            <tr><td>Hrát</td><td>Tato stránka</td><td><Link href={p("/spider-solitaire-2-suits")}>Pavouk 2 barvy</Link></td><td><Link href={p("/spider-solitaire-4-suits")}>Pavouk 4 barvy</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/spider-solitaire-2-suits": {
    title: "Pavouk 2 barvy (Spider 2 Suits) zdarma",
    description:
      "Hraj zdarma Pavouka na 2 barvy (Spider Solitaire 2 Suits): piky a srdce, dva balíčky, postupky od krále po eso. Neomezené vracení tahů a nápověda.",
    name: "Pavouk 2 barvy",
    faq: [
      {
        q: "Co je Pavouk na 2 barvy?",
        a: "Je to Pavouk, který se hraje jen s piky a srdci: od každé barvy 52 karet. Pravidla jsou stejná jako u Pavouka s 1 barvou, ale přesouvají se a mizí jen postupky v jedné barvě.",
      },
      {
        q: "Je o hodně těžší než 1 barva?",
        a: "Ano. V polovině případů má karta, která pasuje hodnotou, špatnou barvu, takže se postupky míchají a musíš je rovnat. Pro spoustu hráčů jsou 2 barvy nejuspokojivější úroveň: těžká, ale vyhratelná.",
      },
      {
        q: "Můžu položit srdce na pika?",
        a: "Ano, každou kartu můžeš položit na kartu o jedna vyšší. Smíšenou postupku ale nepřesuneš celou a zmizí jen postupka od krále po eso v jedné barvě.",
      },
      {
        q: "Kolik postupek je potřeba k výhře?",
        a: "Osm: čtyři úplné postupky pik a čtyři srdcové.",
      },
    ],
    body: (
      <>
        <h1>Pavouk na 2 barvy</h1>
        <p className="lead">
          Pavouk na 2 barvy (Spider Solitaire 2 Suits) je další krok po 1 barvě: piky a srdce, dva balíčky a deset
          sloupců. Pořád můžeš položit každou kartu na vyšší, ale přesouvají se jen postupky v jedné barvě, takže celá
          hra je o tom, udržet barvy od sebe.
        </p>

        <h2>Jak hrát Pavouka na 2 barvy</h2>
        <h3>Cíl hry</h3>
        <p>Poskládej osm postupek od krále po eso, každou celou z pik, nebo celou ze srdcí. Každá úplná postupka zmizí ze stolu.</p>
        <h3>Rozložení karet</h3>
        <p>
          104 karet (52 pik a 52 srdcí) leží v deseti sloupcích: 54 na stole, s horní kartou lícem nahoru v každém
          sloupci, a 50 v balíčku na pět rozdání po deseti kartách.
        </p>
        <h3>Pravidla</h3>
        <ul>
          <li>Každou kartu můžeš položit na kartu o jedna vyšší, bez ohledu na barvu.</li>
          <li>Postupku můžeš přesunout jen tehdy, když je v jedné barvě a ve správném pořadí.</li>
          <li>Na prázdný sloupec smíš položit jakoukoli kartu nebo postupku.</li>
          <li>Když uvízneš, rozdej karty z balíčku; předtím musí v každém sloupci ležet karta.</li>
          <li>Úplná postupka od krále po eso v jedné barvě sama zmizí ze stolu.</li>
        </ul>

        <h2>Tipy pro 2 barvy</h2>
        <ol>
          <li><strong>Skládej ve stejné barvě, kdykoli to jde.</strong> Srdce na srdci se dá později přesunout; srdce na piku se jako součást postupky nepohne.</li>
          <li><strong>Rovnej pomocí prázdných sloupců.</strong> Odlož karty na prázdný sloupec a rozmotej smíšenou postupku.</li>
          <li><strong>Smíšený tah je v pořádku, když odkryje kartu.</strong> Otočení skryté karty obvykle stojí za nepořádek v postupce.</li>
          <li><strong>Vracej tahy bez obav.</strong> Vyzkoušej tah a vrať se, když nic nepřinese.</li>
        </ol>

        <h2>Kdy rozdávat z balíčku</h2>
        <p>
          V balíčku je pět rozdání po deseti kartách, jedna na každý sloupec, a počítadlo Rozdání ukazuje, kolik jich
          zbývá. Rozdání může zakrýt postupku, kterou právě stavíš, takže nejdřív udělej všechny užitečné tahy: otoč
          skryté karty, spoj postupky ve stejné barvě a zaplň každý prázdný sloupec, protože dokud je nějaký prázdný,
          rozdat nemůžeš.
        </p>

        <h2>Další varianty Pavouka</h2>
        <p>
          Pavouk na 2 barvy je prostředek tří variant: znatelný krok dál než 1 barva, bez neustálých střetů barev, jaké
          přináší 4. S Pavoukem teprve začínáš? Začni s <Link href={p("/spider-solitaire")}>1 barvou</Link>. Chceš
          nejtěžší verzi? Zkus <Link href={p("/spider-solitaire-4-suits")}>Pavouka na 4 barvy</Link>.
        </p>
      </>
    ),
  },

  "/spider-solitaire-4-suits": {
    title: "Pavouk 4 barvy (Spider 4 Suits) zdarma",
    description:
      "Hraj zdarma Pavouka na 4 barvy (Spider Solitaire 4 Suits), nejtěžší variantu: všechny čtyři barvy, dva balíčky a neomezené vracení tahů. Bez registrace.",
    name: "Pavouk 4 barvy",
    faq: [
      {
        q: "Jak těžký je Pavouk na 4 barvy?",
        a: "Je to nejtěžší ze tří variant Pavouka: těžší než 2 barvy a mnohem těžší než 1 barva. Většinou má karta, která pasuje hodnotou, špatnou barvu, takže se postupky zasekávají. Dobří hráči vyhrávají slušnou část rozdání, ale rozhodně ne všechna.",
      },
      {
        q: "Dá se každé rozdání Pavouka na 4 barvy vyhrát?",
        a: "Ne. Některá rozdání vyřešit nejdou, ale s neomezeným vracením tahů vyhraješ mnohem víc, než si myslíš.",
      },
      {
        q: "Čím se liší od Pavouka s 1 barvou?",
        a: "Jen kartami. Pavouk na 4 barvy používá dva běžné balíčky, Pavouk s 1 barvou 104 pik. Pravidla jsou stejná, ale přesouvají se a mizí jen postupky v jedné barvě.",
      },
      {
        q: "Kolik postupek je potřeba k výhře?",
        a: "Osm úplných postupek, dvě v každé barvě.",
      },
    ],
    body: (
      <>
        <h1>Pavouk na 4 barvy</h1>
        <p className="lead">
          Pavouk na 4 barvy (Spider Solitaire 4 Suits) je výzva v plném rozsahu: dva běžné balíčky, všechny čtyři barvy a
          deset sloupců. Počítá se každý tah a vyhrané rozdání Pavouka na 4 barvy je důvod k hrdosti.
        </p>

        <h2>Jak hrát Pavouka na 4 barvy</h2>
        <h3>Cíl hry</h3>
        <p>Poskládej osm postupek od krále po eso, každou v jedné barvě. Každá úplná postupka zmizí ze stolu.</p>
        <h3>Rozložení karet</h3>
        <p>
          Dva zamíchané balíčky: 54 karet v deseti sloupcích s horní kartou lícem nahoru a 50 v balíčku na pět rozdání
          po deseti kartách.
        </p>
        <h3>Co mění čtyři barvy</h3>
        <p>
          Platí pravidla <Link href={p("/spider-solitaire-2-suits")}>Pavouka na 2 barvy</Link>: každou kartu můžeš položit na kartu o jedna vyšší a na prázdný sloupec jakoukoli kartu nebo postupku. Jiné jsou karty. U dvou běžných balíčků mají tři ze čtyř karet, které pasují hodnotou, špatnou barvu, takže rychle vznikají smíšené postupky. Ty nejde přesunout celé a ze stolu zmizí jen postupka od krále po eso v jedné barvě.
        </p>

        <h2>Tipy pro 4 barvy</h2>
        <ol>
          <li><strong>Prázdné sloupce jsou základ.</strong> Se čtyřmi barvami je potřebuješ na rozmotávání smíšených postupek. Udělej si jeden brzy a ber ho jako dílnu.</li>
          <li><strong>Nejdřív stejná barva.</strong> Když pasují dvě karty, vždycky vyber tu ve stejné barvě.</li>
          <li><strong>Nerozdávej příliš brzy.</strong> Každé rozdání zakryje sloupce deseti novými kartami. Nejdřív udělej všechny užitečné tahy.</li>
          <li><strong>Mysli pár tahů dopředu a vracej.</strong> S neomezeným vracením tahů přestává být Pavouk na 4 barvy hrou náhody a stává se hlavolamem.</li>
        </ol>

        <h2>Plán na výhru v Pavoukovi na 4 barvy</h2>
        <ol>
          <li><strong>Zahájení:</strong> odkryj co nejvíc skrytých karet a snaž se vyprázdnit sloupec ještě před prvním rozdáním.</li>
          <li><strong>Střední hra:</strong> používej prázdné sloupce k rozmotávání smíšených postupek a skládej je znovu v jedné barvě.</li>
          <li><strong>Před každým rozdáním:</strong> nech smíšené postupky tam, kde nejméně překážejí, protože na ně za chvíli spadne deset nových karet.</li>
          <li><strong>Závěr:</strong> když balíček dojde, každá dokončená postupka uvolní místo. Nejdřív dodělávej barvy, kterým chybí nejméně.</li>
        </ol>

        <h2>Další varianty Pavouka</h2>
        <p>
          Chceš něco mírnějšího? Zahraj si na <Link href={p("/spider-solitaire-2-suits")}>2 barvy</Link> nebo
          klasického <Link href={p("/spider-solitaire")}>Pavouka s 1 barvou</Link>.
        </p>
      </>
    ),
  },

  "/freecell": {
    title: "FreeCell – solitaire online zdarma",
    description:
      "Hraj zdarma FreeCell (FreeCell Solitaire): všech 52 karet lícem nahoru, čtyři volná pole a téměř každé rozdání vyhratelné. Bez stahování a bez registrace.",
    name: "FreeCell",
    faq: [
      {
        q: "Je to stejný FreeCell jako ve Windows?",
        a: "Ano. FreeCell se pod tímhle názvem proslavil díky Windows a pravidla jsou úplně stejná.",
      },
      {
        q: "Dá se každé rozdání FreeCell vyhrát?",
        a: "Téměř každé. Prakticky každé rozdání jde s dobrým plánem vyhrát; z prvních 32 000 rozdání od Microsoftu se jen jedno nikdy nepodařilo vyřešit.",
      },
      {
        q: "Kolik karet můžu přesunout najednou?",
        a: "Tolik, kolik by šlo přesunout po jedné pomocí volných polí a prázdných sloupců: (volná pole + 1) × 2 za každý prázdný sloupec. Zolitaire tě nechá přetáhnout celou postupku, pokud se vejde.",
      },
      {
        q: "Co se dá položit na volné pole?",
        a: "Jakákoli jednotlivá karta. Volná pole jsou dočasná odkladiště: použij jedno, dostaň se ke kartě pod ní a odloženou kartu pak zahraj dál.",
      },
      {
        q: "Proč karty samy putují do domečků?",
        a: "Karty se odkládají automaticky, když už ve sloupcích nemůžou k ničemu posloužit. Ušetří to klikání a nikdy tě to nestojí tah.",
      },
      {
        q: "Můžu hrát FreeCell s menším počtem volných polí?",
        a: "Ano. Záložkami nad stolem přepínáš mezi čtyřmi, třemi, dvěma a jedním volným polem. Pravidla se nemění, ale s každým polem méně je hra těžší.",
      },
      {
        q: "Je FreeCell totéž co solitaire?",
        a: "Je to pasiáns, ale jiný než Klondike: všechny karty jsou lícem nahoru, není tu balíček a k dispozici máš čtyři volná pole. Výsledek záleží skoro jen na tvé šikovnosti.",
      },
    ],
    body: (
      <>
        <h1>FreeCell online zdarma</h1>
        <p className="lead">
          FreeCell (FreeCell Solitaire), známý z Windows, je pasiáns, ve kterém nic není skryté. Všech 52 karet leží
          lícem nahoru a čtyři volná pole (volné buňky) ti dávají prostor k manévrování. Téměř každé rozdání se dá vyhrát, takže každá
          hra je hlavolam, který má řešení.
        </p>

        <h2>Jak hrát FreeCell</h2>
        <h3>Cíl hry</h3>
        <p>Přesuň všech 52 karet do čtyř domečků, podle barvy, od esa po krále.</p>
        <h3>Rozložení karet</h3>
        <p>
          Všechny karty leží lícem nahoru v osmi sloupcích: po sedmi v prvních čtyřech a po šesti ve zbývajících. Čtyři
          volná pole a čtyři domečky jsou na začátku prázdné.
        </p>
        <GuideFigure name="freecell-layout" locale="cs" />
        <h3>Pravidla</h3>
        <ul>
          <li>Ve sloupcích skládáš karty sestupně, střídavě červenou a černou: červenou osmičku na černou devítku.</li>
          <li>Na prázdné volné pole můžeš odložit jakoukoli jednotlivou kartu.</li>
          <li>Na prázdný sloupec smíš položit jakoukoli kartu nebo postupku.</li>
          <li>Domečky se skládají podle barvy, od esa po krále.</li>
          <li>Postupku můžeš přesunout najednou, pokud máš dost volných polí a prázdných sloupců na přesun karty po kartě.</li>
        </ul>
        <h3>Ovládání</h3>
        <ul>
          <li>Přetahuj karty, nebo na kartu klikni a sama se přesune na nejlepší místo.</li>
          <li><strong>Zpět</strong> funguje bez omezení, <strong>Nápověda</strong> navrhne tah a <strong>Znovu</strong> spustí rozdání ještě jednou.</li>
        </ul>

        <h2>Rychlé tipy</h2>
        <ol>
          <li><strong>Než táhneš, rozhlédni se.</strong> Najdi esa a naplánuj, jak je uvolníš.</li>
          <li><strong>Udržuj volná pole prázdná.</strong> Každé obsazené pole zkracuje postupky, které můžeš přesunout najednou.</li>
          <li><strong>Vyprázdni sloupec.</strong> Má větší cenu než dvě volná pole.</li>
        </ol>

        <h2>Je FreeCell těžký?</h2>
        <p>
          FreeCell se naučíš rychle a ze všech pasiánsů dává jedny z nejlepších šancí na výhru: téměř každé rozdání se dá
          vyřešit. Těžké je plánování. Jeden neuvážený tah na začátku může zaplnit pole a zavést tě do slepé uličky. Pokud
          tě takové výzvy baví, zkus potom{" "}
          <Link href={p("/spider-solitaire-2-suits")}>Pavouka na 2 barvy</Link>.
        </p>

        <h2>Kolik volných polí: 4, 3, 2, nebo 1?</h2>
        <p>
          Klasický FreeCell má čtyři volná pole. Když jich pár ubereš, je stejná hra znatelně těžší: najednou přesuneš
          méně karet a na rovnání sloupců máš méně místa. Přepínáš záložkami nad stolem.
        </p>
        <table className="compare">
          <thead>
            <tr><th>Volná pole</th><th>Obtížnost</th><th>Hrát</th></tr>
          </thead>
          <tbody>
            <tr><td>4</td><td>Klasika: téměř každé rozdání vyhratelné</td><td>Tato stránka</td></tr>
            <tr><td>3</td><td>O něco těžší, většina rozdání vyhratelná</td><td><Link href={p("/freecell-3-cells")}>FreeCell 3 volná pole</Link></td></tr>
            <tr><td>2</td><td>Těžké: hodně rozdání vyhratelných, ale ne všechna</td><td><Link href={p("/freecell-2-cells")}>FreeCell 2 volná pole</Link></td></tr>
            <tr><td>1</td><td>Pro experty: hodně rozdání vyhrát nejde</td><td><Link href={p("/freecell-1-cell")}>FreeCell 1 volné pole</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/freecell-3-cells": {
    title: "FreeCell 3 volná pole (3 Cells) – zdarma",
    description:
      "Hraj zdarma FreeCell se 3 volnými poli (3 Cells): o jedno méně než v klasice, takže se počítá každý tah. Neomezené vracení tahů a nápověda, bez registrace.",
    name: "FreeCell 3 volná pole",
    faq: [
      {
        q: "Jak těžký je FreeCell se 3 volnými poli?",
        a: "Jen o trochu těžší než klasický FreeCell. Většina rozdání se pořád dá vyhrát, ale máš méně prostoru k manévrování a chyby v zahájení víc bolí.",
      },
      {
        q: "Proč můžu najednou přesunout méně karet?",
        a: "Protože postupka putuje kartu po kartě přes volná pole. Se třemi poli a bez prázdného sloupce jsou to nejvýš čtyři karty; každá karta odložená na poli to číslo sníží.",
      },
      {
        q: "Počítají se moje hry se 3 poli zvlášť?",
        a: "Ano. Každá varianta FreeCell má vlastní statistiku odehraných a vyhraných her, takže tvůj výsledek v klasickém FreeCell zůstane nedotčený.",
      },
      {
        q: "Můžu se vrátit ke 4 polím?",
        a: "Kdykoli. Záložkami nad stolem přepneš na čtyři, tři, dvě nebo jedno volné pole.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 3 volná pole</h1>
        <p className="lead">
          Klasický FreeCell, jen s jedním volným polem méně. Je to nejmírnější krok za originál: většina rozdání se pořád
          dá vyhrát, ale už nezbývá rezerva na neopatrný tah a nejpozději ve střední hře poznáš, že ti jedno pole chybí.
        </p>

        <h2>Čím se FreeCell 3 volná pole liší od běžného FreeCell</h2>
        <p>
          Rozdání, osm sloupců i všechna pravidla jsou beze změny převzaté z klasického FreeCell; nové je jen to, že máš
          tři volná pole místo čtyř. To jedno pole znamená víc, než se zdá, protože omezuje délku postupek, které
          přesuneš jedním tahem. Hru ještě neznáš? Pravidla najdeš na stránce{" "}
          <Link href={p("/freecell")}>FreeCell</Link>.
        </p>

        <h2>Kolik karet přesuneš se 3 poli?</h2>
        <p>
          Postupku můžeš přesunout celou jen tehdy, když by šla přeskládat i po jedné přes prázdná pole a sloupce. Se
          třemi volnými poli je to nejvýš tolik karet na jiný sloupec:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Prázdné sloupce</th><th>Karet v jednom tahu</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>4</td></tr>
            <tr><td>1</td><td>8</td></tr>
            <tr><td>2</td><td>16</td></tr>
            <tr><td>3</td><td>32</td></tr>
          </tbody>
        </table>
        <p>Každá karta, která leží na poli, tyhle hodnoty snižuje.</p>

        <h2>Strategie se 3 poli</h2>
        <ol>
          <li><strong>Před každým dlouhým tahem spočítej pole.</strong> Bez prázdného sloupce potřebuje postupka ze čtyř karet všechna tři volná pole. Když na některém leží byť jediná karta, tah nevyjde.</li>
          <li><strong>Neodkládej kartu, které se rychle nezbavíš.</strong> V klasickém FreeCell karta, která uvízne na poli, překáží; se třemi poli ti zabere třetinu místa.</li>
          <li><strong>Pracuj brzy na prázdném sloupci.</strong> Zdvojnásobí délku postupek, které můžeš přesunout, a chybějící pole víc než vynahradí.</li>
          <li><strong>Nejdřív uvolňuj esa a dvojky.</strong> Právě nízké karty hluboko v dlouhých sloupcích ucpávají pole; vyhrab je dřív než cokoli jiného.</li>
        </ol>

        <h2>Dá se FreeCell 3 volná pole vyhrát?</h2>
        <p>
          Většina rozdání FreeCell se 3 poli se dá vyřešit. Rozdíl oproti klasice ucítíš ve střední hře, kdy se musí
          přesunout dlouhé postupky a kvůli chybějícímu poli je musíš dělit na menší tahy. Pokud běžný FreeCell
          vyhráváš bez potíží, je tohle přirozená další výzva.
        </p>

        <h2>Další hry FreeCell</h2>
        <p>
          Zahraj si <Link href={p("/freecell")}>klasický FreeCell</Link> se čtyřmi volnými poli nebo zkus{" "}
          <Link href={p("/freecell-2-cells")}>2 pole</Link> a <Link href={p("/freecell-1-cell")}>1 pole</Link>.
        </p>
      </>
    ),
  },

  "/freecell-2-cells": {
    title: "FreeCell 2 volná pole (2 Cells) – online zdarma",
    description:
      "FreeCell se 2 volnými poli (2 Cells) zdarma: o polovinu méně místa než v klasice, skutečná zkouška plánování. Vracení tahů a nápověda, bez stahování.",
    name: "FreeCell 2 volná pole",
    faq: [
      {
        q: "Dá se každé rozdání FreeCell se 2 poli vyhrát?",
        a: "Ne. Většina vyžaduje jasný plán od prvního tahu a v některých leží nízké karty tak hluboko, že se k nim se dvěma poli nedostaneš, ať uděláš cokoli.",
      },
      {
        q: "Jak nejlépe začít se 2 poli?",
        a: "Najdi sloupec, který vyprázdníš nejmenším počtem tahů, hlavně pokud skrývá esa nebo dvojky. Brzy vyprázdněný sloupec má větší cenu než obě volná pole.",
      },
      {
        q: "Kolik karet můžu najednou přesunout se 2 poli?",
        a: "Až tři bez prázdného sloupce, šest s jedním prázdným sloupcem a dvanáct se dvěma.",
      },
      {
        q: "Jsou 2 pole těžší než 3?",
        a: "Ano, a výrazně. Se třemi poli se dá vyhrát většina rozdání; se dvěma musíš přemýšlet mnohem dál dopředu.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 2 volná pole</h1>
        <p className="lead">
          FreeCell s polovinou obvyklého místa na odkládání. Se dvěma volnými poli nepovedené zahájení nezachráníš
          přehazováním karet sem a tam: musíš si rozdání přečíst, rozhodnout, který sloupec vyprázdníš jako první, a
          držet se plánu. Spousta rozdání se i tak dá vyhrát, ale ne všechna.
        </p>

        <h2>Čím se FreeCell 2 volná pole liší od originálu</h2>
        <p>
          Kromě volných polí je všechno jako v klasickém FreeCell: stejné rozdání, stejných osm sloupců, stejná pravidla.
          Dvě pole místo čtyř znamenají o polovinu méně místa na rovnání sloupců a kratší postupky, které můžeš
          přesouvat. Pokud chceš nejdřív poznat základy, přečti si je na{" "}
          <Link href={p("/freecell")}>stránce FreeCell</Link>.
        </p>

        <h2>Kolik karet přesuneš se 2 poli?</h2>
        <p>
          Několik karet najednou můžeš přesunout jen tehdy, když by to šlo udělat i kartu po kartě přes prázdná pole a
          sloupce. Se dvěma volnými poli z toho vycházejí tyto maximální hodnoty pro tah na jiný sloupec:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Prázdné sloupce</th><th>Nejvíc karet v tahu</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>3</td></tr>
            <tr><td>1</td><td>6</td></tr>
            <tr><td>2</td><td>12</td></tr>
            <tr><td>3</td><td>24</td></tr>
          </tbody>
        </table>
        <p>Když jedno z polí obsadíš, tato čísla klesnou.</p>

        <h2>Strategie se 2 poli</h2>
        <ol>
          <li><strong>Vyber sloupec k vyprázdnění a dotáhni to do konce.</strong> Se dvěma poli je prázdný sloupec tvoje skutečná dílna: dá ti víc než obě pole dohromady. Vyber nejkratší sloupec nebo ten, ve kterém se skrývá nejvíc nízkých karet.</li>
          <li><strong>Co nejdéle drž jedno pole volné.</strong> Když jsou obsazená obě, přesouváš už jen jednotlivé karty a hra se může během pár tahů zaseknout.</li>
          <li><strong>Dlouhé postupky stav jen tam, kde můžou zůstat.</strong> Postupku z pěti karet přesuneš se dvěma poli jen s pomocí prázdného sloupce. Skládej je proto na sloupce, se kterými později nebude potřeba hýbat.</li>
          <li><strong>Vracej tahy brzy, ne až na konci.</strong> Když jsou obě pole obsazená a žádná karta nemůže do domečku, vrať se k tahu, který obsadil druhé pole, a zkus jinou cestu.</li>
        </ol>

        <h2>Dá se FreeCell 2 volná pole vyhrát?</h2>
        <p>
          FreeCell se 2 poli se hraje jako samostatná hra: spousta partií se dá vyhrát rozvážnou hrou, ale některé ne,
          protože prostě chybí místo na vyhrabání potřebných karet. Je to odměna pro ty, kdo rádi naplánují celou partii
          hned při prvním pohledu na stůl.
        </p>

        <h2>Další varianty FreeCell</h2>
        <p>
          Vrať se ke <Link href={p("/freecell")}>klasickému FreeCell</Link> se čtyřmi volnými poli nebo zkus{" "}
          <Link href={p("/freecell-3-cells")}>3 pole</Link> a <Link href={p("/freecell-1-cell")}>1 pole</Link>.
        </p>
      </>
    ),
  },

  "/freecell-1-cell": {
    title: "FreeCell 1 volné pole (1 Cell) – pro experty",
    description:
      "FreeCell s jedním volným polem (1 Cell) zdarma: nejtěžší varianta, pro experty. Stejné rozdání, stejná pravidla. Vracení tahů a nápověda jsou k dispozici.",
    name: "FreeCell 1 volné pole",
    faq: [
      {
        q: "Dá se FreeCell s 1 polem vyhrát?",
        a: "Některá rozdání ano, při velmi přesné hře, ale spousta vůbec. Je to spíš výzva pro zkušené než hra na odpočinek.",
      },
      {
        q: "Kolik karet můžu najednou přesunout s 1 polem?",
        a: "Dvě bez prázdného sloupce, čtyři s jedním prázdným sloupcem. Když je pole obsazené, přesouváš bez prázdného sloupce už jen jednotlivé karty.",
      },
      {
        q: "Je FreeCell s 1 polem nejtěžší varianta?",
        a: "Ze čtyř variant na Zolitaire ano. Nejsnazší je klasický FreeCell se čtyřmi poli, pak 3, 2 a 1 pole.",
      },
      {
        q: "Čím začít, když je 1 pole moc těžké?",
        a: "Záložkami nad stolem si nejdřív vyber FreeCell se 2 nebo 3 poli a vrať se, až tam začneš pravidelně vyhrávat.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 1 volné pole</h1>
        <p className="lead">
          Nejtěžší FreeCell: jedno volné pole a žádná jiná rezerva. Skoro každý tah je potřeba naplánovat dopředu, spousta
          rozdání nejde vyhrát vůbec a výhra je tu skutečný úspěch. Tahle varianta je pro ty, kdo znají klasickou hru
          nazpaměť.
        </p>

        <h2>FreeCell 1 volné pole a klasický FreeCell</h2>
        <p>
          Rozdání i pravidla jsou stejné jako v klasickém FreeCell; mění se jen počet volných polí, ze čtyř na jedno. Už
          nejde o hospodaření s místem, ale o nalezení přesně takového pořadí tahů, které to jedno místo udrží volné.
          Úplná pravidla najdeš na stránce <Link href={p("/freecell")}>FreeCell</Link>.
        </p>

        <h2>Kolik karet přesuneš s 1 polem?</h2>
        <p>
          Jestli jde postupku přesunout celou, závisí na tom, jestli by šla přeskládat i po jedné přes prázdná pole a
          sloupce. S jedním volným polem je to nejvýš tolik karet na jiný sloupec:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Prázdné sloupce</th><th>Karet najednou</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>2</td></tr>
            <tr><td>1</td><td>4</td></tr>
            <tr><td>2</td><td>8</td></tr>
            <tr><td>3</td><td>16</td></tr>
          </tbody>
        </table>
        <p>Pokud už na poli leží karta, jsou hodnoty menší.</p>

        <h2>Strategie s 1 polem</h2>
        <ol>
          <li><strong>Ber pole jako zastávku, ne jako sklad.</strong> Odkládej na něj kartu jen tehdy, když hned umožní tah, a předem si naplánuj, jak ji odtamtud dostaneš.</li>
          <li><strong>Prázdné sloupce rozhodují o všem.</strong> S jedním polem je prázdný sloupec tvoje jediné skutečné pracovní místo. Většina výher začíná tím, že brzy vyprázdníš sloupec a udržíš ho volný.</li>
          <li><strong>Nejdřív si přečti celé rozdání.</strong> Zjisti, kde jsou zahrabaná esa a dvojky, a spočítej, kolik karet leží nad každým z nich. Začni sloupcem, který odkryje nejvíc.</li>
          <li><strong>Zkoušej varianty pomocí vracení tahů.</strong> Odehraj řadu tahů do konce a pak se vrať k poslednímu skutečnému rozhodnutí. Právě tak se rozdání s jedním polem řeší.</li>
        </ol>

        <h2>Dá se FreeCell 1 volné pole vyhrát?</h2>
        <p>
          FreeCell s 1 polem je hlavolam pro experty. Některá rozdání rozlouskneš přesnou hrou, ale spousta se vyřešit
          nedá, ať hraješ sebelépe. Pokud ti rozdání po několika pokusech připadá beznadějné, možná takové opravdu je:
          začni nové, nebo se rozehřej na 2 nebo 3 polích.
        </p>

        <h2>Další hry FreeCell</h2>
        <p>
          Zahraj si <Link href={p("/freecell")}>klasický FreeCell</Link> se čtyřmi volnými poli, nebo sestup o úroveň
          níž, ke <Link href={p("/freecell-3-cells")}>3 polím</Link> nebo{" "}
          <Link href={p("/freecell-2-cells")}>2 polím</Link>.
        </p>
      </>
    ),
  },

  "/pyramid-solitaire": {
    title: "Pyramida (Pyramid Solitaire) – hraj zdarma",
    description:
      "Hraj zdarma Pyramidu (Pyramid Solitaire): spojuj dvojice karet se součtem 13 a rozeber pyramidu, s 1, 3 nebo neomezeným počtem průchodů balíčkem.",
    name: "Pyramida (Pyramid Solitaire)",
    faq: [
      {
        q: "Které karty dají dohromady 13?",
        a: "Eso (1) a dáma (12), dvojka a kluk (11), trojka a desítka, čtyřka a devítka, pětka a osmička, šestka a sedmička. Král má sám o sobě hodnotu 13 a odebírá se bez dvojice.",
      },
      {
        q: "Kolik mám průchodů balíčkem?",
        a: "Rozhoduješ ty: 1 průchod, 3 průchody (obvyklé pravidlo) nebo bez omezení, v záložkách nad stolem.",
      },
      {
        q: "Musím k výhře vyprázdnit balíček?",
        a: "Ne. Vyhráváš, když zmizí všech 28 karet pyramidy.",
      },
      {
        q: "Je Pyramida těžká?",
        a: "Patří k těžším pasiánsům, hlavně s jedním průchodem balíčkem. Bez omezení průchodů se dá vyhrát mnohem víc rozdání.",
      },
      {
        q: "Dá se každé rozdání Pyramidy vyhrát?",
        a: "Ne. V některých rozdáních karta zakrývá jediné karty, se kterými by mohla tvořit dvojici, a nic na tom nezmění. Vracení tahů a víc průchodů pomáhají vyhrávat častěji, ale ne vždycky.",
      },
    ],
    body: (
      <>
        <h1>Pyramida online zdarma</h1>
        <p className="lead">
          Pyramida (Pyramid Solitaire) je rychlá, jednoduchá a překvapivě záludná: odebírej dvojice karet, které dají
          dohromady 13, dokud pyramida nezmizí. Vyber si 1, 3 nebo neomezený počet průchodů balíčkem.
        </p>

        <h2>Jak hrát Pyramidu</h2>
        <h3>Cíl hry</h3>
        <p>Odstraň všech 28 karet pyramidy.</p>
        <h3>Rozložení karet</h3>
        <p>
          28 karet leží lícem nahoru v pyramidě ze sedmi řad a každá karta částečně překrývá dvě karty v řadě nad ní.
          Zbývajících 24 karet tvoří balíček.
        </p>
        <GuideFigure name="pyramid-layout" locale="cs" />
        <h3>Pravidla</h3>
        <ul>
          <li>Odeber dvě volné karty, které dají dohromady 13. Eso má hodnotu 1, kluk 11 a dáma 12.</li>
          <li>Král má hodnotu 13, takže ho odebíráš samotného.</li>
          <li>Karta pyramidy je volná, když na ní už neleží žádná jiná karta.</li>
          <li>Kliknutím na balíček otočíš kartu na odhazovací hromádku. Horní karta hromádky může tvořit dvojici s volnou kartou pyramidy.</li>
          <li>Když balíček dojde, otoč odhazovací hromádku, pokud ti ještě zbývají průchody.</li>
        </ul>
        <h3>Ovládání</h3>
        <ul>
          <li>Klikni na dvě karty a odeberou se jako dvojice, nebo jednu přetáhni na druhou. Na krále stačí kliknout.</li>
          <li><strong>Zpět</strong> funguje bez omezení a <strong>Nápověda</strong> ukáže dvojici.</li>
        </ul>

        <h2>Rychlé tipy</h2>
        <ol>
          <li><strong>Vybírej dvojice, které odkryjí nové karty.</strong> Dvojice z pyramidy má větší cenu než dvojice s kartou z hromádky.</li>
          <li><strong>Pracuj na obou stranách.</strong> Každou kartu blokují dvě karty z řady pod ní, které ji překrývají.</li>
          <li><strong>Zapamatuj si balíček.</strong> Při každém průchodu přicházejí karty ve stejném pořadí.</li>
          <li><strong>Nech si kartu z hromádky, pokud to jde.</strong> Když se její partner v pyramidě brzy uvolní, počkej na něj.</li>
        </ol>

        <h2>1 průchod, 3 průchody, nebo bez omezení</h2>
        <ul>
          <li><strong>1 průchod:</strong> balíčkem projdeš jen jednou. Nejpřísnější pravidlo a nejtěžší výhra.</li>
          <li><strong>3 průchody:</strong> odhazovací hromádku otočíš dvakrát, takže balíčkem projdeš třikrát. Obvyklé pravidlo.</li>
          <li><strong>Bez omezení:</strong> hromádku otáčíš, kolikrát chceš. Nejklidnější hra a nejlepší na učení.</li>
        </ul>

        <h2>Proč některá rozdání nejdou vyhrát</h2>
        <p>
          Pyramida je hra skrytých blokád. Karta uvízne natrvalo, když sama zakrývá karty, se kterými by mohla tvořit
          dvojici: třeba šestka, která překrývá dvě sedmičky, když už ostatní dvě sedmičky zmizely. Žádný průchod
          balíčkem ji neuvolní. Proto tolik záleží na pořadí, v jakém dvojice odebíráš: než nějakou odebereš, podívej se,
          které karty odkryje a jestli jsou jejich partneři ještě ve hře.
        </p>

        <h2>Dvojice se součtem 13</h2>
        <table className="compare">
          <thead>
            <tr><th>Karta</th><th>Hodí se k</th></tr>
          </thead>
          <tbody>
            <tr><td>Eso (1)</td><td>Dáma (12)</td></tr>
            <tr><td>2</td><td>Kluk (11)</td></tr>
            <tr><td>3</td><td>10</td></tr>
            <tr><td>4</td><td>9</td></tr>
            <tr><td>5</td><td>8</td></tr>
            <tr><td>6</td><td>7</td></tr>
            <tr><td>Král (13)</td><td>Odebírá se sám</td></tr>
          </tbody>
        </table>
        <p>
          Baví tě hledat dvojice? Zkus <Link href={p("/mahjong")}>Mahjong</Link>. Chceš něco rychlejšího? Zahraj si <Link href={p("/tripeaks-solitaire")}>TriPeaks</Link>: dávej karty o jedna výš nebo níž a rozeber tři vrcholy.
        </p>
      </>
    ),
  },

  "/spades": {
    title: "Spades (Piky) – karetní hra online zdarma",
    description:
      "Hraj zdarma Spades (Piky) online s počítačovým spoluhráčem proti dvěma soupeřům. Odhadni štychy, uhraj je a hraj do 250, nebo 500 bodů. Bez registrace.",
    name: "Spades",
    faq: [
      {
        q: "Co znamená Spades?",
        a: "Spades jsou anglicky piky, tedy barva, která je v této hře vždycky trumf. I u nás se hra obvykle hraje pod anglickým názvem.",
      },
      {
        q: "Co znamená hlášení 0?",
        a: "Hlášení 0 (Nil) je sázka, že nevezmeš ani jeden štych. Když to vyjde, tvůj tým dostane +100; když vezmeš byť jediný, ztratí 100.",
      },
      {
        q: "Co jsou přebytky?",
        a: "Štychy, které tvůj tým vezme navíc nad svoje hlášení (anglicky bags). Každý má hodnotu 1 bodu, ale za každých 10 přebytků tým ztratí 100 bodů.",
      },
      {
        q: "Kdo je můj spoluhráč?",
        a: "Hráč, který sedí naproti tobě. Tlačítkem Postavy si vybereš, kdo sedí na kterém místě.",
      },
      {
        q: "Kdy můžu vynést pika?",
        a: "Až když jsou piky otevřené (někdo zahrál pika do jiné barvy), nebo když už máš v ruce jen piky.",
      },
      {
        q: "Můžu hrát s jinými lidmi?",
        a: "Zatím ne. Hraješ s počítačovým spoluhráčem proti dvěma počítačovým soupeřům.",
      },
      {
        q: "Kolik bodů je potřeba k výhře ve Spades?",
        a: "Standardní hra se hraje do 500 bodů, kratší do 250. Pokud oba týmy překročí cíl ve stejném rozdání, vyhrává vyšší skóre; při rovnosti se hraje dál.",
      },
      {
        q: "Můžu hlásit Blind Nil?",
        a: "Ne. Blind Nil (hlášení nuly ještě před pohledem do karet) je domácí pravidlo některých stolů. Tady je jen obyčejná nula.",
      },
    ],
    body: (
      <>
        <h1>Spades (Piky) online zdarma</h1>
        <p className="lead">
          Spades (Piky) je klasická karetní hra pro dvojice: se spoluhráčem nahlásíte, kolik štychů vezmete, a pak se
          snažíte hlášení splnit. Piky jsou vždycky trumf. Hraješ s počítačovým spoluhráčem proti dvěma soupeřům, do 250, nebo 500 bodů.
        </p>

        <h2>Jak hrát Spades</h2>
        <h3>Cíl hry</h3>
        <p>Dosáhni jako první tým 500 bodů (nebo 250 v krátké hře) tím, že plníte svá hlášení.</p>

        <h3>Karty a trumf</h3>
        <p>
          Běžný balíček 52 karet, 13 pro každého hráče. Eso je nejvyšší karta, dvojka nejnižší. Piky jsou vždycky trumf:
          každý pik přebije jakoukoli kartu jiné barvy.
        </p>

        <h3>Hlášení</h3>
        <ul>
          <li>Každý dostane 13 karet a nahlásí, kolik štychů čeká, že vezme, od 0 do 13.</li>
          <li>Tvoje hlášení a hlášení spoluhráče dohromady tvoří závazek týmu.</li>
          <li>Hlášení 0 (Nil) je sázka, že nevezmeš žádný štych: +100, když to vyjde, −100, když ne.</li>
        </ul>
        <h3>Průběh hry</h3>
        <ul>
          <li>Přiznávej barvu, pokud můžeš. Pokud ne, zahraj jakoukoli kartu, i pika.</li>
          <li>Štych bere nejvyšší pik; pokud nikdo pika nezahrál, bere ho nejvyšší karta ve vynesené barvě.</li>
          <li>Pika nesmíš vynést, dokud nejsou piky otevřené, ledaže už máš jen piky.</li>
        </ul>
        <h3>Bodování</h3>
        <ul>
          <li>Splněné hlášení: 10 bodů za každý nahlášený štych, +1 za každý přebytek.</li>
          <li>Nesplněné hlášení: −10 bodů za každý nahlášený štych.</li>
          <li>Každých 10 přebytků: −100.</li>
        </ul>

        <h2>Příklady bodování</h2>
        <table className="compare">
          <thead>
            <tr><th>Tvůj tým</th><th>Body</th></tr>
          </thead>
          <tbody>
            <tr><td>Hlásí 5 (3 + 2) a vezme 7 štychů</td><td>+52 a 2 přebytky</td></tr>
            <tr><td>Hlásí 6 a vezme 5 štychů</td><td>−60</td></tr>
            <tr><td>Hlásíš Nil a nevezmeš žádný štych; spoluhráč hlásí 4 a vezme 4</td><td>+140</td></tr>
            <tr><td>Hlásíš Nil, ale vezmeš 2; spoluhráč hlásí 4 a vezme 4</td><td>−58 a 2 přebytky</td></tr>
          </tbody>
        </table>
        <p>Štychy hráče, který hlásil Nil, se nikdy nepočítají do hlášení spoluhráče. Stávají se jen přebytky.</p>

        <h2>Jak probíhá rozdání</h2>
        <p>
          Rozdávající se každé rozdání posune o jedno místo doleva. Hráč vlevo od rozdávajícího hlásí první, pak ostatní
          popořadě, a tentýž hráč vynáší do prvního štychu.
        </p>

        <h2>Rychlé tipy</h2>
        <ol>
          <li><strong>Spočítej jisté štychy.</strong> Esa, dobře krytí králové a vysoké piky.</li>
          <li><strong>Pomáhej spoluhráči.</strong> Když hlásí vysoko, neber mu štychy; když hlásí 0, chraň ho.</li>
          <li><strong>Po splnění hlášení hraj nízko.</strong> Další štychy se mění v přebytky.</li>
          <li><strong>Hlídej počet přebytků.</strong> Při 7 nebo 8 je lepší nahlásit o štych víc než riskovat trest.</li>
        </ol>
        <p>
          Hraješ raději každý sám za sebe? Zahraj si <Link href={p("/hearts")}>Srdce</Link>.
        </p>
      </>
    ),
  },

  "/hearts": {
    title: "Srdce (Hearts) – karetní hra online zdarma",
    description:
      "Hraj zdarma Srdce (Hearts) proti třem počítačovým soupeřům. Pošli tři karty, vyhýbej se srdcím a pikové dámě, nebo seber všechny body najednou.",
    name: "Srdce (Hearts)",
    faq: [
      {
        q: "Jak vyhrát v Srdcích?",
        a: "Mít nejméně bodů, když někdo dosáhne limitu (100 bodů, nebo 50 v krátké hře). Každé sebrané srdce je 1 bod a piková dáma 13.",
      },
      {
        q: "Co znamená sebrat všechny body?",
        a: "Vzít všech 13 srdcí a pikovou dámu v jednom rozdání (anglicky shoot the moon). Ty dostaneš 0 bodů a všichni ostatní po 26.",
      },
      {
        q: "Kterým směrem se posílají karty?",
        a: "Doleva, pak doprava, pak naproti, pak se neposílá vůbec, a všechno začíná znovu.",
      },
      {
        q: "Kdo vynáší první?",
        a: "Ten, kdo má po poslání karet křížovou dvojku, a musí vynést právě ji.",
      },
      {
        q: "Kdy můžu vynést srdce?",
        a: "Když už někdo zahrál srdce do jiné barvy (srdce jsou otevřená), nebo když už máš jen srdce.",
      },
      {
        q: "Kolik hráčů hraje Srdce?",
        a: "Čtyři, každý sám za sebe. Tady hraješ proti třem počítačovým hráčům a kdo to bude, vybíráš ty.",
      },
      {
        q: "Jsou to stejná Srdce jako ve Windows?",
        a: "Ano. Je to hra Hearts, kterou spousta lidí zná z Windows, někdy také Black Lady podle pikové dámy. Pravidla jsou stejná: posílání tří karet, vynáší křížová dvojka a srdce se smí vynést až po jejich otevření.",
      },
    ],
    body: (
      <>
        <h1>Srdce online zdarma</h1>
        <p className="lead">
          Srdce (Hearts) jsou štychová hra, ve které štychy znamenají potíže. Vyhýbej se srdcím a pikové dámě, nebo je
          seber všechny najednou. Hraješ proti třem počítačovým hráčům, do 100, nebo 50 bodů.
        </p>

        <h2>Jak hrát Srdce</h2>
        <h3>Cíl hry</h3>
        <p>Mít nejméně bodů, když někdo dosáhne limitu.</p>
        <h3>Posílání karet</h3>
        <p>
          V každém rozdání vybereš tři karty k poslání: doleva, pak doprava, pak naproti a pak se karty neposílají.
          Posílej karty, které ti můžou uškodit, třeba pikovou dámu nebo vysoká srdce.
        </p>
        <h3>Průběh hry</h3>
        <ul>
          <li>První štych otevírá křížová dvojka.</li>
          <li>Přiznávej barvu, pokud můžeš; pokud ne, zahraj jakoukoli kartu.</li>
          <li>Štych bere nejvyšší karta ve vynesené barvě. Trumf tu není.</li>
          <li>V prvním štychu se nehrají bodované karty, pokud nemáš jinou možnost.</li>
          <li>Srdce se smí vynést, až když jsou srdce otevřená.</li>
        </ul>
        <h3>Bodování</h3>
        <ul>
          <li>Každé srdce: 1 bod. Piková dáma: 13 bodů.</li>
          <li>Pokud sebereš všechny body (všech 26), dostane místo tebe každý z ostatních po 26.</li>
        </ul>

        <h2>Strategie posílání karet</h2>
        <p>Tři poslané karty určují průběh celého rozdání, takže je posílej s plánem.</p>
        <ul>
          <li><strong>Pošli pikové eso a pikového krále,</strong> pokud máš málo pik. Každá z těch karet může vzít štych, do kterého spadne piková dáma.</li>
          <li><strong>Pikovou dámu si nech,</strong> pokud máš čtyři nebo víc nižších pik, za které ji můžeš schovat.</li>
          <li><strong>Zbav se jedné barvy.</strong> Když pošleš poslední dvě nebo tři kříže nebo káry, začneš dřív shazovat srdce.</li>
          <li><strong>Čti, co dostáváš.</strong> Karty poslané tobě jsou označené: prozrazují, čeho se ten hráč chtěl zbavit.</li>
        </ul>

        <h2>Rychlé tipy</h2>
        <ol>
          <li><strong>Počítej body.</strong> V každém rozdání je jich 26. Když už piková dáma a většina srdcí odešly, můžeš bezpečně brát štychy.</li>
          <li><strong>Vynášej nízké piky a vylákej tak pikovou dámu,</strong> když ji nemáš v ruce.</li>
          <li><strong>Nedovol nikomu sebrat všechny body:</strong> vezmi si jedno srdce pro sebe.</li>
        </ol>

        <h2>Srdce, Hearts a klasika z Windows</h2>
        <p>
          Srdce patří k nejoblíbenějším karetním hrám na světě: čtyři hráči, běžný balíček 52 karet a žádní spoluhráči.
          Anglicky se hra jmenuje Hearts nebo Black Lady podle pikové dámy a spousta lidí si ji poprvé zahrála ve
          Windows. Platí známá pravidla: posílají se tři karty, vynáší křížová dvojka a srdce se smí vynést až po jejich
          otevření. Je to jediná hra s jediným cílem: vyhnout se bodům.
        </p>

        <h2>Tvoji soupeři</h2>
        <p>
          Tlačítkem Postavy si vybereš, s kým hraješ: z osmi postav, jako je Robert, učitel v důchodu, nebo Margaret,
          šampionka bridžového klubu. Hraj do 100 bodů, pokud chceš odehrát celou partii, nebo do 50 na krátkou hru.
        </p>
        <p>
          Hraješ raději se spoluhráčem? Zkus <Link href={p("/spades")}>Spades</Link>.
        </p>
      </>
    ),
  },

  "/mahjong": {
    title: "Mahjong zdarma – Mahjong Solitaire online",
    description:
      "Hraj zdarma Mahjong Solitaire, známý také jako Shanghai: spojuj volné, stejné kameny do dvojic, dokud nevyčistíš plochu. Každé rozdání jde vyřešit.",
    name: "Mahjong Solitaire",
    faq: [
      {
        q: "Které kameny můžu odebrat?",
        a: "Volné kameny: takové, na kterých neleží žádný jiný kámen a které mají volnou levou nebo pravou stranu.",
      },
      {
        q: "Dá se každá hra vyhrát?",
        a: "Ano. Každé rozdání je poskládané tak, aby šlo vyčistit, ale když odebíráš dvojice v nešťastném pořadí, můžeš i tak uvíznout.",
      },
      {
        q: "Co když nezbývají žádné dvojice?",
        a: "Vrať tah zpět a zkus jiné pořadí, nebo klikni na Zamíchat a zbývající kameny se rozloží znovu tak, aby hra pořád šla vyhrát.",
      },
      {
        q: "Kolik kamenů má Mahjong Solitaire?",
        a: "136: po čtyřech kusech od 34 různých kamenů (27 číselných kamenů, 4 větry a 3 draci).",
      },
      {
        q: "Je tu časový limit?",
        a: "Ne. Hodiny jen ukazují, jak dlouho hra trvala. Nad každým tahem přemýšlej, jak dlouho chceš.",
      },
    ],
    body: (
      <>
        <h1>Mahjong Solitaire online zdarma</h1>
        <p className="lead">
          Mahjong Solitaire (často prostě Mahjong) je odpočinková hra na hledání dvojic: najdi dvojice stejných volných
          kamenů a vrstvu po vrstvě vyčisti hrací plochu. Tady se dá každé rozdání vyřešit.
        </p>

        <h2>Jak hrát Mahjong</h2>
        <h3>Cíl hry</h3>
        <p>Odstraň z plochy všech 136 kamenů ve stejných dvojicích.</p>
        <h3>Pravidla</h3>
        <ul>
          <li>Klikni na dva stejné volné kameny a odeberou se.</li>
          <li>Kámen je volný, když na něm nic neleží a jeho levá nebo pravá strana je volná.</li>
          <li>Kameny musí být úplně stejné: stejné číslo a barva, nebo stejný vítr či drak.</li>
          <li>Žádné tahy? Vrať tah zpět, vezmi si nápovědu, nebo zbývající kameny zamíchej.</li>
        </ul>
        <h3>Kameny</h3>
        <p>
          Tři barvy s čísly od 1 do 9 (kruhy, bambusy a znaky), čtyři větry a tři draci, každý ve čtyřech kusech:
          dohromady 136 kamenů.
        </p>
        <p>Nejsou tu květiny ani roční období, takže každý kámen pasuje jen ke svému přesnému dvojčeti.</p>
        <ul>
          <li><strong>Kruhy</strong> (také mince nebo tečky): jeden až devět kruhů.</li>
          <li><strong>Bambusy</strong> (nebo hůlky): jedna až devět hůlek. Bambus 1 je nakreslený jako pták.</li>
          <li><strong>Znaky</strong>: čínské číslice od 一 do 九 nad červeným znakem 萬.</li>
          <li><strong>Větry</strong>: východ 東, jih 南, západ 西 a sever 北.</li>
          <li><strong>Draci</strong>: červený 中, zelený 發 a bílý, tedy hladký kámen s modrým rámečkem.</li>
        </ul>
        <p>
          <Link href={p("/guides/how-to-play-mahjong")}>Návod k Mahjongu</Link> popisuje každý kámen podrobně.
        </p>

        <h2>Plocha: čtyři vrstvy, jedna Lucerna</h2>
        <p>
          Každá hra používá stejné rozložení, Lucernu: čtyři vrstvy kamenů, nejširší dole, s malou věží uprostřed. Tvar se
          nemění, ale kameny se pokaždé rozloží znovu, takže žádná hra není stejná jako ta předchozí.
        </p>
        <p>
          Pod plochou jsou dvě počítadla. <strong>Kameny</strong> ukazuje, kolik jich zbývá odebrat.{" "}
          <strong>Dvojice</strong> ukazuje, kolik odpovídajících dvojic je právě teď volných. Když to číslo klesne na jednu
          nebo dvě, zpomal a vybírej pečlivě.
        </p>

        <h2>Mahjong Solitaire, Shanghai a mahjong</h2>
        <p>
          Tenhle hlavolam má spoustu jmen: Mahjong Solitaire, Shanghai, mahjong dvojice nebo prostě Mahjong. Vždycky jde o
          hru pro jednoho, ve které se odebírají dvojice. Tradiční mahjong je něco jiného: čínská hra pro čtyři, ve které
          se kameny berou a odhazují, aby hráč složil vítěznou sestavu, trochu jako v žolících. Kameny jsou stejné, hry
          ne.
        </p>

        <h2>Rychlé tipy</h2>
        <ol>
          <li><strong>Nejdřív rozebírej vysoké komínky.</strong> Kameny pod nimi jsou zablokované, dokud horní nezmizí.</li>
          <li><strong>Dlouhé řady rozebírej z obou konců.</strong></li>
          <li><strong>Když jsou volné tři stejné kameny, chvíli přemýšlej.</strong> Vyber dvojici, která nechá čtvrtý kámen na dosah.</li>
          <li><strong>Vybírej dvojice, které odkryjí kameny.</strong> Pokud máš na výběr, odeber dvojici, pod kterou se něco uvolní.</li>
          <li><strong>Bez spěchu.</strong> Časový limit tu není a klidná, pozorná hra obvykle vyhrává.</li>
        </ol>
        <p>
          Baví tě hledat dvojice? Zkus <Link href={p("/pyramid-solitaire")}>Pyramidu</Link>, ve které se karty spojují do
          dvojic se součtem 13.
        </p>
      </>
    ),
  },

  "/all-games": {
    title: "Všechny hry – solitaire a karetní hry",
    description:
      "Všechny hry Zolitaire zdarma: solitaire po 1 a 3 kartách, Pavouk, FreeCell, Pyramida, TriPeaks, Golf, Spades, Srdce a Mahjong. Bez stahování a registrace.",
    h1: "Všechny hry",
    lede: "Všechny hry jsou zdarma a běží v prohlížeči, bez stahování a bez registrace.",
  },

  "/about": {
    title: "O nás",
    description:
      "Co je Zolitaire, naše další weby s hrami zdarma, kdo je vytvořil a jak nás kontaktovat prostřednictvím kontaktního formuláře.",
    body: (
      <div className="page page-wide">
        <h1>O nás</h1>
        <div className="about-columns">
          <div>
            <p>
              Zolitaire je web se solitaire a karetními hrami zdarma, postavený na jediné myšlence: hra je na prvním
              místě. Každá stránka tě pustí rovnou do hry. Začni <Link href={p("/")}>solitairem</Link> nebo se podívej na{" "}
              <Link href={p("/all-games")}>všechny hry</Link>.
            </p>
            <p>
              Má to připomínat skutečnou hru v karty, ne automat. Stůl je zelené sukno a karty jsou tradiční hrací
              karty. Všechno je co nejblíž skutečné hře: jen hra, jako u kuchyňského stolu.
            </p>
            <p>
              Zolitaire vznikl s myšlenkou na dospělé hráče: na ty, kdo vyrůstali s balíčkem karet na stole, a na každého,
              kdo dává přednost klidné, realistické partii před křiklavou a přeplácanou. Zřetelné karty, nespěchavé tempo a
              nic, co odvádí pozornost od dalšího tahu.
            </p>

            <h2>Naše vize</h2>
            <p>
              Dostat se ke hře by nemělo stát žádnou námahu. Otevřeš web a už hraješ: žádná registrace, žádné stahování,
              žádné menu, kterým musíš nejdřív projít. Karty jsou rozdané hned, jak se stránka načte.
            </p>
            <p>
              Spousta herních webů staví mezi tebe a hru další kroky: založit účet, nainstalovat aplikaci, vybrat režim,
              zavřít vyskakovací okno. My je vynecháváme. Všechno, co není hra, zůstává stranou, takže myslíš jen na
              karty a svůj další tah. Prostě otevři a hraj.
            </p>

            <p>Jestli tě baví Zolitaire, možná tě zaujmou i naše další weby s hrami zdarma:</p>

            <h2>Weby</h2>
            <ul>
              <li><a href={withRef("https://justplaycards.net", "about")}>justplaycards.net</a>: solitaire, Srdce a další karetní hry ve veselém, barevném kresleném stylu</li>
              <li><a href={withRef("https://justplay2048.com", "about")}>justplay2048.com</a>: 2048 a jeho varianty</li>
              <li><a href={withRef("https://justplaysnake.net", "about")}>justplaysnake.net</a>: klasická hra Had</li>
              <li><a href={withRef("https://playwords.org", "about")}>playwords.org</a>: slovní hry jako šibenice a osmisměrky</li>
            </ul>

            <h2>Informace o vlastníkovi a autorovi</h2>
            <p>Dainiel Lim, programátor, vytvořil několik webů s hrami a provozuje je.</p>

            <h3>Kontaktní údaje vlastníka</h3>
            <address>
              Dainiel Lim
              <br />
              Sukuran St, Poblacion
              <br />
              Bongao, Tawi-Tawi
              <br />
              PH 7500
            </address>

            <h2>Poděkování</h2>
            <p>
              Grafika karet pochází z Vector Playing Cards od Byrona Knolla a je volným dílem (public domain).
            </p>
            <p>Avatary postav u stolů karetních her pocházejí z balíčku Spring Avatars z Flaticonu.</p>
          </div>

          <div>
            <h2 className="about-contact-title">Kontakt</h2>
            <p>
              Pošli zprávu přes <a href="#contact-form">kontaktní formulář</a>, nebo napiš na adresu uvedenou v
              kontaktních údajích vlastníka.
            </p>
            <p>
              Není tu pole pro e-mail a jméno je nepovinné, takže můžeš napsat a nemusíš prozradit, kdo jsi. Znamená to
              ale, že ti nemůžeme odpovědět přímo.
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
    title: "Zásady ochrany osobních údajů",
    description:
      "Jaké údaje Zolitaire shromažďuje: žádné účty ani e-maily. Herní data v prohlížeči, logy serveru, Cloudflare, Google Analytics, formulář a AdSense.",
    body: (
      <div className="page">
        <h1>Zásady ochrany osobních údajů</h1>
        <p><em>Poslední aktualizace: listopad 2026</em></p>

        <h2>Co tento web nedělá</h2>
        <p>
          Nejsou tu účty ani registrace a na celém webu se neshromažďují e-mailové adresy. Nic z toho, co děláš u stolu,
          se nikam neodesílá.
        </p>

        <h2>Tvoje herní data</h2>
        <p>
          Počet odehraných a vyhraných her, to, jestli je zapnutý zvuk, tvůj rub karet a to, kdo s tebou sedí u stolů
          Spades a Srdcí, se ukládají do místního úložiště tvého vlastního prohlížeče, aby byly k dispozici při další
          návštěvě. Tato data nikdy neopustí tvoje zařízení, a když vymažeš data prohlížeče, zmizí. Další nastavení
          (například otáčení po 1, nebo 3 kartách) a rozehraná hra se neukládají: zůstanou, dokud se pohybuješ po webu, a
          po obnovení stránky začíná všechno znovu.
        </p>

        <h2>Kontaktní formulář</h2>
        <p>
          Když pošleš zprávu přes <Link href={p("/about") + "#contact-form"}>kontaktní formulář</Link>, zpráva a jméno,
          pokud ho uvedeš, se přes službu Google Apps Script dostanou na účet Google vlastníka webu. Formulář nežádá
          e-mailovou adresu a jméno je nepovinné, takže je jen na tobě, jestli řekneš, kdo jsi. Zprávy se jen čtou; nikdy
          se neprodávají ani nesdílejí.
        </p>

        <h2>Informace shromažďované o návštěvnících</h2>
        <p>
          Jako na většině webů ukládá poskytovatel hostingu standardní logy serveru, například IP adresu, typ
          prohlížeče, odkazující stránku a čas návštěvy, aby mohl web provozovat a chránit.
        </p>
        <p>
          Tento web používá{" "}
          <a href="https://www.cloudflare.com/web-analytics/" target="_blank" rel="noopener noreferrer">Cloudflare Web Analytics</a>{" "}
          pro souhrnné statistiky návštěvnosti, například které stránky se navštěvují a jak často. Nepoužívá cookies a
          nikoho nesleduje na jiných webech.
        </p>
        <p>
          Tento web používá také{" "}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Google Analytics</a>
          , které pomocí cookies počítá návštěvy a zjišťuje, jak se web používá. Vypnout je můžeš{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">doplňkem prohlížeče od Googlu, který Google Analytics blokuje</a>.
        </p>

        <h2>Reklamy</h2>
        <p>
          Tento web zobrazuje reklamy Google AdSense. Google jako externí dodavatel používá cookies, aby zobrazoval
          reklamy na základě předchozích návštěv dané osoby na tomto a jiných webech. Personalizované reklamy můžeš
          vypnout v{" "}
          <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">nastavení reklam Google</a>{" "}
          nebo obecně odmítnout cookies externích dodavatelů na stránce{" "}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">aboutads.info</a>.
        </p>

        <h2>Cookies</h2>
        <p>
          Kromě výše popsaných cookies pro analytiku a reklamy tento web nenastavuje žádné vlastní cookies. Tvůj prohlížeč
          může také ukládat cookies poskytovatele hostingu nebo CDN, které jsou potřeba pro základní provoz.
        </p>

        <h2>Změny těchto zásad</h2>
        <p>Pokud se změní to, co tento web shromažďuje, bude tato stránka odpovídajícím způsobem aktualizována.</p>
      </div>
    ),
  },

  "/terms": {
    title: "Podmínky užívání",
    description:
      "Podmínky užívání solitaire a karetních her zdarma na Zolitaire: osobní použití, reklamy externích dodavatelů a vyloučení záruk.",
    body: (
      <div className="page">
        <h1>Podmínky užívání</h1>
        <p><em>Poslední aktualizace: listopad 2026</em></p>
        <p>Používáním tohoto webu přijímáš tyto podmínky. Pokud s nimi nesouhlasíš, web nepoužívej.</p>

        <h2>Používání webu</h2>
        <p>
          Hry na tomto webu můžeš hrát zdarma, pro osobní, nekomerční použití. Účty tu nejsou. Nepokoušej se narušovat
          provoz webu, přetěžovat ho automatickými požadavky ani znepříjemňovat jeho používání ostatním návštěvníkům.
        </p>

        <h2>Hry</h2>
        <p>
          Solitaire, Pavouk, FreeCell, Pyramida, Spades, Srdce a Mahjong Solitaire jsou tradiční hry, které najdeš na
          spoustě webů a v mnoha aplikacích. Kód, grafika a texty tohoto webu jsou původní tvorbou, s výjimkou materiálů
          uvedených níže, a bez svolení se nesmějí kopírovat ani znovu zveřejňovat.
        </p>

        <h2>Poděkování</h2>
        <p>
          Grafika karet pochází z Vector Playing Cards od Byrona Knolla a je volným dílem. Avatary postav u stolů
          karetních her pocházejí z balíčku Spring Avatars z Flaticonu. Viz stránku{" "}
          <Link href={p("/about")}>O nás</Link>.
        </p>

        <h2>Tvůj postup</h2>
        <p>
          Tvoje statistiky a nastavení (například rub karet) se ukládají ve tvém vlastním prohlížeči. Můžou zmizet, když
          vymažeš data prohlížeče nebo použiješ anonymní okno, a web je nedokáže obnovit.
        </p>

        <h2>Obsah třetích stran</h2>
        <p>
          Tento web zobrazuje reklamy Google AdSense. Tento obsah pochází od Googlu a řídí se jeho vlastními podmínkami a
          zásadami. Odkazy na jiné weby slouží jen pro pohodlí; tento web za jejich obsah neodpovídá.
        </p>

        <h2>Zprávy, které posíláš</h2>
        <p>
          Když posíláš zprávu přes <Link href={p("/about") + "#contact-form"}>kontaktní formulář</Link>, neposílej nic
          protiprávního ani nic, co nechceš, aby si někdo přečetl. Zaslané návrhy se můžou použít ke zlepšení webu.
        </p>

        <h2>Vyloučení záruk</h2>
        <p>
          Web se poskytuje tak, jak je, bez jakýchkoli záruk. V rozsahu povoleném zákonem neodpovídá vlastník webu za
          škody vzniklé jeho používáním.
        </p>

        <h2>Změny</h2>
        <p>
          Tyto podmínky se můžou čas od času aktualizovat. Datum nahoře ukazuje, kdy se naposledy změnily, a další
          používání webu znamená souhlas s aktuální verzí. Jak se zachází s údaji návštěvníků, popisují zvlášť{" "}
          <Link href={p("/privacy")}>zásady ochrany osobních údajů</Link>.
        </p>
      </div>
    ),
  },
};
