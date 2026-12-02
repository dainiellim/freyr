import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * Czech how-to-play guides. Same card terms as i18n/ui-cs.ts and the Czech game pages: balíček,
 * odhazovací hromádka, domečky, sloupce, postupky, barvy, volná pole, štych, hlášení, přebytky,
 * kameny. Informal ty.
 */
const p = (path: string) => localePath("cs", path);

export const csGuides: Content = {
  "/guides": {
    title: "Návody: pravidla solitaire a karetních her",
    description:
      "Návody krok za krokem k solitaire, Pavoukovi, FreeCell, Pyramidě, Spades, Srdcím a Mahjongu: rozložení karet, pravidla, bodování a strategie pro víc výher.",
    h1: "Jak hrát: návody",
    lede: "Pravidla, rozložení karet, bodování a strategie pro každou hru na Zolitaire, od prvního rozdání po další výhry.",
  },

  "/guides/how-to-play-solitaire": {
    title: "Pravidla solitaire: otáčení po 1 nebo 3 kartách",
    description:
      "Pravidla pasiánsu Klondike s otáčením po 1 nebo 3 kartách (Turn 1 / Draw 1 a Turn 3 / Draw 3): rozložení, všechna pravidla, balíček, bodování a strategie.",
    h1: "Pravidla solitaire s otáčením po 1 nebo 3 kartách: rozložení, hra a strategie",
    faq: [
      {
        q: "Jaká jsou základní pravidla solitaire?",
        a: "Každý ze čtyř domečků sbírá jednu barvu, od esa po krále. V sedmi sloupcích skládáš karty sestupně a střídavě červenou a černou (červenou šestku na černou sedmičku). Na prázdné sloupce smějí jen králové, a když ti dojdou tahy, otáčíš karty z balíčku.",
      },
      {
        q: "Kolik karet se v solitaire rozkládá?",
        a: "28 karet přijde do sloupců: jedna do prvního, dvě do druhého, až po sedm v posledním, a lícem nahoru je jen poslední karta každého sloupce. Zbývajících 24 karet tvoří balíček.",
      },
      {
        q: "Můžu vzít kartu zpátky z domečku?",
        a: "Ano. Horní karta domečku se může vrátit do sloupců, pokud tam pasuje. Někdy je to jediný způsob, jak udělat místo pro nižší kartu.",
      },
      {
        q: "Kolik procent rozdání solitaire jde vyhrát?",
        a: "Odhady pro Klondike s otáčením po 1 kartě a neomezeným počtem průchodů uvádějí, že se dá vyřešit asi 80 % rozdání nebo víc, i když hráči bez vracení tahů obvykle vyhrávají znatelně méně. Při otáčení po 3 kartách je to těžší a vyhrává se méně často.",
      },
      {
        q: "Je solitaire hra šikovnosti, nebo štěstí?",
        a: "Obojí. Rozdání rozhoduje, jestli se vůbec dá vyhrát, ale ve vyhratelném rozdání dělají dobrá rozhodnutí obrovský rozdíl: kterou kartu odkryješ jako první, kdy vyprázdníš sloupec a kterého krále na něj položíš.",
      },
      {
        q: "Odkud pochází slovo pasiáns?",
        a: "Z francouzského slova patience, tedy trpělivost. V češtině se tak říká všem karetním hrám pro jednoho hráče a solitaire a solitér jsou jen jiná jména pro totéž. Klondike je ze všech nejznámější, proto mu spousta lidí říká prostě solitaire.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Solitaire (pasiáns Klondike, někdy také solitér) má dvě varianty: s otáčením po 1 kartě, tu klidnou, a po 3
          kartách, klasickou výzvu. Tenhle návod vysvětluje rozložení karet, každé pravidlo, co se mezi variantami mění na
          balíčku, a strategie, které z prohraného rozdání udělají výhru.
        </p>

        <h2>Cíl hry</h2>
        <p>
          Přesuň všech 52 karet do čtyř <strong>domečků</strong> (základních hromádek). Každý domeček patří jedné barvě a
          skládá se popořadě, od esa po krále. Když jsou všechny čtyři plné, vyhráváš.
        </p>

        <h2>Jak rozložit solitaire</h2>
        <p>Potřebuješ běžný balíček 52 karet, bez žolíků. Pořádně zamíchej a pak:</p>
        <ol>
          <li>Polož sedm karet do řady zleva doprava. První otoč lícem nahoru, ostatních šest nech rubem nahoru.</li>
          <li>Od druhého sloupce polož na první řadu další řadu šesti karet: lícem nahoru na druhý sloupec, rubem nahoru na ostatní.</li>
          <li>Pokračuj, s každou řadou o kartu kratší, a vždycky otoč lícem nahoru první kartu řady. Nakonec máš sedm sloupců s jednou až sedmi kartami, dohromady 28, a na konci každého sloupce leží karta lícem nahoru.</li>
          <li>Zbývajících 24 karet polož rubem nahoru vlevo nahoru. To je <strong>balíček</strong>, někdy také talón.</li>
          <li>Vedle balíčku nech místo pro <strong>odhazovací hromádku</strong> a vpravo nahoře pro čtyři domečky.</li>
        </ol>
        <GuideFigure name="solitaire-layout" locale="cs" />

        <h2>Části stolu</h2>
        <ul>
          <li><strong>Sloupce:</strong> sedm sloupců, ve kterých se odehrává většina hry.</li>
          <li><strong>Balíček:</strong> hromádka rubem nahoru, ze které otáčíš karty, když ti dojdou tahy.</li>
          <li><strong>Odhazovací hromádka:</strong> sem přicházejí karty z balíčku. Hrát se dá jen s horní.</li>
          <li><strong>Domečky:</strong> čtyři hromádky, jedna pro každou barvu, skládané od esa po krále.</li>
        </ul>

        <h2>Pravidla krok za krokem</h2>
        <h3>1. Skládej sestupně, střídavě červenou a černou</h3>
        <p>
          Ve sloupcích můžeš kartu položit na kartu o jedna vyšší a opačné barvy: červenou devítku na černou desítku, pak
          černou osmičku na červenou devítku. Konkrétní barva (piky, srdce, káry, kříže) tu nehraje roli, počítá se jen
          červená, nebo černá.
        </p>
        <h3>2. Přesouvej postupky celé</h3>
        <p>
          Postupku karet lícem nahoru ve správném pořadí můžeš přesunout celou, pokud její první karta pasuje tam, kam ji
          kladeš. Můžeš přesunout i jen spodní část postupky.
        </p>
        <h3>3. Otáčej skryté karty</h3>
        <p>
          Když ve sloupci nezůstane žádná karta lícem nahoru, otočíš horní skrytou. Odkrývání těchhle skrytých karet je
          jádro celé hry.
        </p>
        <h3>4. Na prázdné sloupce jen králové</h3>
        <p>Na prázdný sloupec smíš položit krále nebo postupku, která začíná králem, nic jiného.</p>
        <h3>5. Otáčej karty z balíčku</h3>
        <p>
          Když uvízneš, otáčej karty z balíčku na odhazovací hromádku. Horní kartu z ní můžeš přiložit do sloupce nebo do
          domečku. Když balíček dojde, otočená odhazovací hromádka se stane novým balíčkem.
        </p>
        <h3>6. Skládej domečky podle barvy</h3>
        <p>
          Každé eso zakládá domeček. Pak přichází dvojka stejné barvy, trojka a tak dál až po krále. Kartu z domečku si
          můžeš vzít i zpátky do sloupců, pokud ji tam potřebuješ.
        </p>

        <h2>1 karta, nebo 3 karty</h2>
        <p>
          Pravidlo, které obě varianty nejvíc odlišuje, je počet karet otáčených z balíčku. U{" "}
          <Link href={p("/")}>1 karty</Link> otáčíš po jedné a hrát se dá s každou kartou v balíčku. U{" "}
          <Link href={p("/solitaire-turn-3")}>3 karet</Link> otáčíš tři najednou a hrát se dá jen s horní, takže dvě pod
          ní jsou mimo dosah, dokud ji nezahraješ. 3 karty jsou klasická výzva, 1 karta je klidná hra.
        </p>
        <GuideFigure name="solitaire-turn-3-waste" locale="cs" />

        <h2>Bodování</h2>
        <p>
          Klondike nemá jedno oficiální bodování. Většina počítačových verzí počítá tahy a čas a klasická verze z Windows
          dávala body za každou kartu v domečku. Na Zolitaire je to jednoduché: výhra je výhra a tvoje tahy, čas a podíl
          výher jsou vidět, takže můžeš překonat vlastní rekord.
        </p>

        <h2>Strategie pro víc výher</h2>
        <h3>Nejdřív odkrývej skryté karty</h3>
        <p>
          Každá skrytá karta je informace, která ti chybí. Když vypadají dva tahy stejně dobře, vyber ten, který otočí
          kartu. Nejdelší sloupce vpravo skrývají nejvíc karet, takže se jim věnuj brzy.
        </p>
        <h3>Nevyprazdňuj sloupec bez krále, který ho obsadí</h3>
        <p>
          Na prázdný sloupec smí jen král. Když ho uvolníš a nemáš krále připraveného, utratíš tahy za místo, které zatím
          nemůžeš využít.
        </p>
        <h3>Vyber správného krále</h3>
        <p>
          Když máš na prázdný sloupec na výběr několik králů, podívej se, co čeká. Červená dáma potřebuje černého krále a
          černá dáma červeného.
        </p>
        <h3>Neposílej karty do domečků příliš brzy</h3>
        <p>
          Esa a dvojky hned nahoru. Vyšší karty se můžou víc hodit ve sloupcích, kde dávají místo nižším kartám opačné
          barvy. Odkládej je, až když je žádná karta nepotřebuje.
        </p>
        <h3>Drž obě barvy na dosah</h3>
        <p>
          Dlouhý sloupec se střídáním červených a černých karet je skvělý, ale nezahrab všechny karty jedné barvy. Když
          uvízne každá černá sedmička, žádná červená šestka se nepohne.
        </p>
        <h3>Měj přehled o balíčku</h3>
        <p>
          U 1 karty projdi balíček jednou, než začneš rozebírat sloupec: budeš vědět, jaké karty přijdou. U 3 karet hraj z
          odhazovací hromádky opatrně, protože každá zahraná karta změní, které karty se příště dostanou navrch.
        </p>
        <h3>Zkoušej nápady pomocí vracení tahů</h3>
        <p>
          Když může rozhodnutí dopadnout oběma způsoby, zkus jednu možnost a vrať ji, pokud nikam nevede. Vracení tahů tu
          funguje bez omezení a umět ho používat patří k dobré hře.
        </p>

        <h2>Krátká historie solitaire</h2>
        <p>
          V Evropě se pasiánsy hrají přinejmenším od konce 18. století. Klondike prý dostal jméno podle zlaté horečky na
          Klondiku v Kanadě na konci 90. let 19. století a ve 20. století se stal vůbec nejznámějším pasiánsem. Obrovské
          publikum získal v roce 1990, když ho Microsoft přidal do Windows 3.0, mimo jiné proto, aby lidi naučil
          přetahovat myší.
        </p>

        <h2>Další pasiánsy k vyzkoušení</h2>
        <ul>
          <li><Link href={p("/spider-solitaire")}>Pavouk</Link>: dva balíčky, deset sloupců, celé barvy od krále po eso.</li>
          <li><Link href={p("/freecell")}>FreeCell</Link>: všechny karty lícem nahoru a k tomu čtyři volná pole na práci.</li>
          <li><Link href={p("/pyramid-solitaire")}>Pyramida</Link>: odebírej dvojice karet, které dají dohromady 13.</li>
        </ul>
      </>
    ),
  },

  "/guides/how-to-play-spider-solitaire": {
    title: "Pravidla Pavouka (Spider Solitaire)",
    description:
      "Nauč se Pavouka: rozložení se dvěma balíčky, všechna pravidla, rozdíl mezi 1, 2 a 4 barvami a strategie, které ti přinesou víc vyhraných her.",
    h1: "Jak hrát Pavouka: pravidla a strategie",
    faq: [
      {
        q: "Kolik karet má Pavouk?",
        a: "104: dva celé balíčky. V Pavoukovi s 1 barvou je všech 104 karet piky, u 2 barev piky a srdce a u 4 barev jsou to dva běžné balíčky.",
      },
      {
        q: "Můžu rozdat z balíčku, když je sloupec prázdný?",
        a: "Ne. Před rozdáním dalších deseti karet musí v každém sloupci ležet aspoň jedna karta. Nejdřív zaplň mezeru jakoukoli kartou nebo postupkou.",
      },
      {
        q: "Musí být dokončené postupky v jedné barvě?",
        a: "Ano. Postupka zmizí jen tehdy, když jde od krále po eso v jedné barvě. Smíšené postupky skládat můžeš, ale ze stolu nikdy neodejdou.",
      },
      {
        q: "Můžu přesunout postupku ve smíšených barvách?",
        a: "Ne. Každou kartu můžeš položit na kartu o jedna vyšší bez ohledu na barvu, ale zvednout můžeš jen postupku celou v jedné barvě.",
      },
      {
        q: "Jaké jsou šance na výhru v Pavoukovi?",
        a: "Většina rozdání s 1 barvou se dá při pozorné hře vyhrát, 2 barvy jsou skutečná výzva a 4 barvy jsou těžké i pro zkušené hráče. Neomezené vracení tahů, jako tady, šance výrazně zvyšuje.",
      },
      {
        q: "Proč se hra jmenuje Pavouk?",
        a: "Pavouk má osm nohou a vyhráváš, když poskládáš osm úplných postupek.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Pavouk (Spider Solitaire) se hraje se dvěma balíčky v deseti sloupcích. Místo odkládání karet do domečků
          skládáš ve sloupcích úplné postupky jedné barvy od krále po eso a každá dokončená postupka opouští stůl. Tady se
          dozvíš všechno, od rozdání po výhru na 4 barvy.
        </p>

        <h2>Cíl hry</h2>
        <p>
          Poskládej osm úplných postupek, každou od krále po eso v jedné barvě. Dokončená postupka hned zmizí. Odstraň
          všech osm a vyhraješ.
        </p>

        <h2>Jak rozložit Pavouka</h2>
        <ol>
          <li>Zamíchej dohromady dva balíčky: 104 karet.</li>
          <li>Rozlož deset sloupců. První čtyři dostanou po šesti kartách, zbylých šest po pěti: dohromady 54 karet.</li>
          <li>Otoč lícem nahoru horní kartu každého sloupce. Ostatní zůstanou rubem nahoru.</li>
          <li>Zbylých 50 karet tvoří <strong>balíček</strong>: pět rozdání po deseti kartách.</li>
        </ol>
        <GuideFigure name="spider-layout" locale="cs" />

        <h2>Pravidla</h2>
        <h3>Přikládání karet</h3>
        <p>
          Každou kartu můžeš položit na kartu o jedna vyšší bez ohledu na barvu: srdcová sedmička na pikovou osmičku je v
          pořádku. Na eso se nedá položit nic.
        </p>
        <h3>Přesouvání postupek</h3>
        <p>
          Zvednout můžeš jednotlivou kartu nebo postupku, která je <strong>celá v jedné barvě</strong> a klesá bez mezer.
          Postupku ve smíšených barvách musíš rozebrat kartu po kartě. Proto je skládání ve stejné barvě tak důležité.
        </p>
        <h3>Prázdné sloupce</h3>
        <p>
          Na prázdný sloupec smíš položit jakoukoli kartu nebo postupku, nejen krále. Prázdné sloupce jsou to nejcennější
          v celé hře.
        </p>
        <h3>Otáčení karet</h3>
        <p>Když ze sloupce odejdou karty lícem nahoru, skrytá karta pod nimi se otočí.</p>
        <h3>Rozdávání z balíčku</h3>
        <p>
          Když ti dojdou tahy, rozdej z balíčku: jednu novou kartu lícem nahoru na každý z deseti sloupců. Rozdat můžeš jen
          tehdy, když v každém sloupci leží aspoň jedna karta.
        </p>
        <h3>Dokončení postupky</h3>
        <p>
          Když sloupec končí úplnou postupkou od krále po eso v jedné barvě, postupka odejde ze stolu. Na Zolitaire sama
          odletí nahoru k dokončeným barvám.
        </p>

        <h2>1 barva, 2 barvy a 4 barvy</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 barva</th><th>2 barvy</th><th>4 barvy</th></tr>
          </thead>
          <tbody>
            <tr><td>Barvy ve hře</td><td>Jen piky</td><td>Piky a srdce</td><td>Všechny čtyři</td></tr>
            <tr><td>Karet v každé barvě</td><td>104</td><td>52</td><td>26</td></tr>
            <tr><td>Obtížnost</td><td>Snadná až střední</td><td>Náročná</td><td>Těžká</td></tr>
            <tr><td>Pro koho</td><td>Na naučení hry</td><td>Pro většinu pravidelných hráčů</td><td>Pro experty</td></tr>
          </tbody>
        </table>
        <p>
          Pravidla jsou ve všech třech stejná. Mění se to, jak často má karta, která pasuje hodnotou, i správnou barvu. S
          jednou barvou pasuje vždycky; se čtyřmi většinou ne, takže se postupky zasekávají a musíš je rovnat. Zahraj si
          na <Link href={p("/spider-solitaire")}>1 barvu</Link>,{" "}
          <Link href={p("/spider-solitaire-2-suits")}>2 barvy</Link> nebo{" "}
          <Link href={p("/spider-solitaire-4-suits")}>4 barvy</Link>.
        </p>

        <h2>Strategie v Pavoukovi</h2>
        <h3>Skládej ve stejné barvě, kdykoli to jde</h3>
        <p>
          Když může šestka jít na dvě různé sedmičky, vyber tu ve stejné barvě. Postupku v jedné barvě pak můžeš přesunout
          celou; smíšená zůstane tam, kde leží.
        </p>
        <h3>Odkrývej skryté karty brzy</h3>
        <p>
          Hru dělá těžkou právě 44 skrytých karet. Vybírej tahy, které odkryjí kartu, a pracuj na sloupcích s největším
          počtem skrytých karet.
        </p>
        <h3>Vyprázdni sloupec a dobře ho využij</h3>
        <p>
          Prázdný sloupec ti dovolí rozmotat smíšenou postupku, prohodit pořadí karet nebo odložit krále. Nezaplňuj ho
          první kartou, která se nabízí: používej ho jako dílnu a pak na něj polož postupku, která začíná králem.
        </p>
        <h3>Připrav vysoké karty před dalším rozdáním</h3>
        <p>
          Každé rozdání položí kartu na každý sloupec, možná i na postupku, kterou právě stavíš. Před rozdáním udělej
          všechny možné tahy, aby nové karty padly tam, kde nejméně uškodí.
        </p>
        <h3>Neboj se rozdat brzy</h3>
        <p>
          Když ti dojdou smysluplné tahy, je rozdání často lepší než přehazování karet sem a tam. Nejdřív ale zaplň každý
          prázdný sloupec, protože to stejně udělat musíš.
        </p>
        <h3>Vracení tahů je tvůj spojenec</h3>
        <p>
          Zvlášť u 4 barev se nedá dohlédnout dost daleko, jestli je každý tah dobrý. Vyzkoušej jednu cestu; když tě
          zablokuje, vrať ji a zkus jinou.
        </p>

        <h2>Krátká historie</h2>
        <p>
          Pavouk se hraje přinejmenším od 40. let 20. století. Oblíbili si ho hráči, kterým Klondike příliš záležel na
          štěstí. Obrovskou popularitu získal, když ho Microsoft koncem 90. let přidal do Windows, a dnes patří k
          nejhranějším pasiánsům na internetu.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-freecell": {
    title: "FreeCell pravidla: jak hrát a vyhrávat",
    description:
      "Nauč se FreeCell: rozložení karet, jak fungují volná pole, jak přesouvat postupky a strategie, díky kterým vyhraješ téměř každé rozdání.",
    h1: "Jak hrát FreeCell: pravidla, rozložení a strategie na výhru",
    faq: [
      {
        q: "Dá se každé rozdání FreeCell vyhrát?",
        a: "Téměř každé. Z prvních 32 000 rozdání od Microsoftu se jen jedno, rozdání č. 11982, nikdy nepodařilo vyřešit. Se čtyřmi volnými poli se dá s dobrým plánem vyhrát skoro každé náhodné rozdání.",
      },
      {
        q: "Kolik karet se dá ve FreeCell přesunout najednou?",
        a: "Přísně vzato po jedné. Postupku jde ale přeskládat krok za krokem přes volná pole a prázdné sloupce, a proto ti hry dovolí přesunout ji jedním tahem, pokud by to vyšlo: až (volná pole + 1) × 2 za každý prázdný sloupec.",
      },
      {
        q: "Můžu na prázdný sloupec položit jakoukoli kartu?",
        a: "Ano. Ve FreeCell může prázdný sloupec obsadit jakákoli karta nebo postupka. Na rozdíl od Klondike to nemusí být král.",
      },
      {
        q: "Můžu vzít kartu zpátky z domečku?",
        a: "Pravidla se liší: v některých verzích zůstává karta v domečku natrvalo. Na Zolitaire můžeš horní kartu domečku přetáhnout zpátky do sloupce, pokud ji potřebuješ. Karty se odkládají automaticky, až když je žádná jiná karta už nemůže potřebovat.",
      },
      {
        q: "Čím se FreeCell liší od obyčejného solitaire?",
        a: "Ve FreeCell leží všech 52 karet lícem nahoru, není tu balíček a na odkládání karet máš čtyři volná pole. Skoro všechno záleží na tobě, takže je to hra plánování, ne štěstí.",
      },
    ],
    body: (
      <>
        <p className="lead">
          FreeCell je pasiáns, ve kterém nic není skryté. Všechny karty leží lícem nahoru, není tu balíček, ze kterého se
          otáčí, a čtyři volná pole ti dávají prostor k manévrování. Téměř každé rozdání se dá vyhrát, takže ve FreeCell
          rozhoduje plánování, ne štěstí.
        </p>

        <h2>Cíl hry</h2>
        <p>
          Přesuň všech 52 karet do čtyř <strong>domečků</strong>, jednoho pro každou barvu, skládaných od esa po krále.
        </p>

        <h2>Jak rozložit FreeCell</h2>
        <ol>
          <li>Zamíchej balíček 52 karet.</li>
          <li>Rozlož všechny karty lícem nahoru do osmi sloupců zleva doprava: první čtyři sloupce dostanou po sedmi kartách, poslední čtyři po šesti.</li>
          <li>Vlevo nahoře nech místo pro čtyři prázdná <strong>volná pole</strong> (volné buňky) a vpravo nahoře pro čtyři domečky.</li>
        </ol>
        <GuideFigure name="freecell-layout" locale="cs" />

        <h2>Pravidla</h2>
        <h3>Skládání ve sloupcích</h3>
        <p>
          Kartu můžeš položit na kartu o jedna vyšší a opačné barvy: červenou pětku na černou šestku. Pohnout se dá jen
          s poslední kartou sloupce.
        </p>
        <h3>Volná pole</h3>
        <p>
          Každé volné pole pojme jednu kartu, jakoukoli. Odlož tam kartu, dostaň se ke kartě pod ní a později ji
          zahraj zpátky do sloupce nebo do domečku, jakmile to jde.
        </p>
        <h3>Prázdné sloupce</h3>
        <p>Na prázdný sloupec smíš položit jakoukoli kartu nebo postupku.</p>
        <h3>Domečky</h3>
        <p>Každý domeček začíná esem a roste ve stejné barvě až po krále.</p>
        <h3>Přesouvání více karet</h3>
        <p>
          Oficiálně přesouváš karty po jedné. Seřazenou postupku jde ale přeskládat přes prázdná volná pole a sloupce, a
          proto hry FreeCell dovolují přesunout celou postupku najednou, pokud je dost místa. S <em>p</em> prázdnými poli
          a <em>s</em> prázdnými sloupci přesuneš (<em>p</em> + 1) × 2<sup><em>s</em></sup> karet: 5 karet se čtyřmi
          prázdnými poli, 10 se čtyřmi poli a jedním prázdným sloupcem.
        </p>

        <h2>Strategie ve FreeCell</h2>
        <h3>Plánuj, než táhneš</h3>
        <p>
          Všechno leží lícem nahoru, takže se nejdřív dívej. Najdi esa a dvojky a zjisti, co na nich leží. První tahy by
          měly vést k jejich uvolnění.
        </p>
        <h3>Udržuj volná pole prázdná</h3>
        <p>
          Každá karta na volném poli znamená o jedno pole na práci méně a kratší postupky, které můžeš přesunout najednou.
          Používej pole jen nakrátko, na odkrytí karty, a pak je zase vyprázdni.
        </p>
        <h3>Vyprázdni sloupec</h3>
        <p>
          Prázdný sloupec má větší cenu než volné pole: pojme celou postupku a zdvojnásobí délku postupek, které můžeš
          přesunout. Krátký sloupec se často vyplatí rozebrat brzy.
        </p>
        <h3>Nezaplňuj poslední pole</h3>
        <p>
          Zaplnit všechna čtyři pole bez možnosti je vyprázdnit je nejčastější příčina prohry. Vždycky si nech únikovou
          cestu.
        </p>
        <h3>Stav dlouhé postupky</h3>
        <p>
          Dlouhé postupky střídavě červených a černých karet se dají později přesunout dohromady a navíc drží karty v
          pořadí pro domečky.
        </p>
        <h3>Vyváděj nízké karty</h3>
        <p>
          Nízké karty zahrabané vysoko ve sloupci blokují všechno. Zolitaire sám odkládá karty do domečků, když je žádná
          jiná karta už nemůže potřebovat, takže se můžeš soustředit na tu těžkou část.
        </p>

        <h2>Krátká historie</h2>
        <p>
          FreeCell zpopularizoval Paul Alfille, který ho naprogramoval v roce 1978, a slavným se stal, když ho Microsoft
          přidal do Windows 95. Jeho 32 000 číslovaných rozdání se stalo výzvou pro celou komunitu a hráči dokázali, že se
          dají vyhrát všechna až na jedno.
        </p>

        <h2>Další pasiánsy</h2>
        <p>
          Baví tě hry, ve kterých vidíš každou kartu? Zkus <Link href={p("/pyramid-solitaire")}>Pyramidu</Link>. Na delší
          výzvu si zahraj <Link href={p("/spider-solitaire-2-suits")}>Pavouka na 2 barvy</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-pyramid-solitaire": {
    title: "Pravidla Pyramidy (Pyramid Solitaire)",
    description:
      "Nauč se Pyramidu: pyramida z 28 karet, které dvojice dají dohromady 13, balíček a odhazovací hromádka a strategie, díky kterým rozebereš celou pyramidu.",
    h1: "Jak hrát Pyramidu: pravidla a strategie",
    faq: [
      {
        q: "Jakou hodnotu mají v Pyramidě obrázky?",
        a: "Kluk má hodnotu 11, dáma 12 a král 13. Eso má hodnotu 1. Král sám dává 13, takže se odebírá bez dvojice.",
      },
      {
        q: "Které dvojice dají dohromady 13?",
        a: "Eso a dáma, dvojka a kluk, trojka a desítka, čtyřka a devítka, pětka a osmička, šestka a sedmička. Králové odcházejí sami.",
      },
      {
        q: "Kdy je karta pyramidy volná?",
        a: "Když už není ani jedna ze dvou karet, které na ní leží (karet z řady pod ní, které ji překrývají). Nejnižší řada je volná od začátku.",
      },
      {
        q: "Kolikrát můžu projít balíčkem?",
        a: "Záleží na zvolených pravidlech. Zolitaire nabízí 1 průchod, 3 průchody (obvyklé pravidlo) a průchody bez omezení.",
      },
      {
        q: "Je těžké vyhrát Pyramidu?",
        a: "Ano, patří k těžším pasiánsům. S jedním průchodem balíčkem se dá vyřešit jen malá část rozdání. Tři nebo neomezené průchody dělají hru mnohem shovívavější.",
      },
      {
        q: "Musím k výhře vyprázdnit balíček?",
        a: "Ne. Vyhráváš, když odebereš 28 karet pyramidy. Karty, které zůstaly v balíčku nebo na odhazovací hromádce, nehrají roli.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Pyramida (Pyramid Solitaire) je rychlá hra s jednoduchým počítáním: odebírej dvojice karet, které dají
          dohromady 13, dokud pyramida nezmizí. Pravidla se naučíš za minutu, ale k výhře je potřeba skutečné plánování.
        </p>

        <h2>Cíl hry</h2>
        <p>
          Odstraň všech 28 karet pyramidy tím, že odebíráš dvojice se součtem 13 a samotné krále.
        </p>

        <h2>Hodnoty karet</h2>
        <table className="compare">
          <thead>
            <tr><th>Karta</th><th>Hodnota</th><th>Hodí se k</th></tr>
          </thead>
          <tbody>
            <tr><td>Eso</td><td>1</td><td>Dáma</td></tr>
            <tr><td>2</td><td>2</td><td>Kluk</td></tr>
            <tr><td>3</td><td>3</td><td>10</td></tr>
            <tr><td>4</td><td>4</td><td>9</td></tr>
            <tr><td>5</td><td>5</td><td>8</td></tr>
            <tr><td>6</td><td>6</td><td>7</td></tr>
            <tr><td>Král</td><td>13</td><td>Odebírá se sám</td></tr>
          </tbody>
        </table>

        <h2>Jak rozložit Pyramidu</h2>
        <ol>
          <li>Zamíchej balíček 52 karet.</li>
          <li>Polož lícem nahoru pyramidu ze sedmi řad: jedna karta úplně nahoře, pak dvě a tak dál až po sedm v nejnižší řadě. Každá karta částečně překrývá dvě karty nad sebou. Dohromady je to 28 karet.</li>
          <li>Zbývajících 24 karet polož rubem nahoru jako <strong>balíček</strong>, s místem vedle pro <strong>odhazovací hromádku</strong>.</li>
        </ol>
        <GuideFigure name="pyramid-layout" locale="cs" />

        <h2>Pravidla</h2>
        <h3>Volné karty</h3>
        <p>
          S kartou pyramidy se dá hrát, když zmizí obě karty, které ji zakrývají. Na začátku je volných jen sedm karet
          nejnižší řady.
        </p>
        <h3>Odebírání dvojic</h3>
        <p>
          Vyber dvě volné karty, které dají dohromady 13, a zmizí. Dvojici můžou tvořit dvě karty pyramidy, nebo karta
          pyramidy a horní karta odhazovací hromádky. Králové se odebírají sami.
        </p>
        <h3>Balíček a odhazovací hromádka</h3>
        <p>
          Kliknutím na balíček otočíš kartu na odhazovací hromádku. Horní karta hromádky může tvořit dvojici s každou
          volnou kartou pyramidy. Když balíček dojde, můžeš hromádku otočit a projít jí znovu, tolikrát, kolik dovolují
          průchody: 1, 3, nebo bez omezení.
        </p>
        <h3>Výhra a prohra</h3>
        <p>
          Vyhráváš, když pyramida zmizí. Prohráváš, když už nejde vytvořit žádnou dvojici a nezbývají ti průchody
          balíčkem.
        </p>

        <h2>Strategie v Pyramidě</h2>
        <h3>Rozhlédni se, než vytvoříš dvojici</h3>
        <p>
          Karta často pasuje k víc než jednomu partnerovi. Vyber dvojici, která v pyramidě odkryje novou kartu, ne
          takovou, která jen spotřebuje kartu z odhazovací hromádky.
        </p>
        <h3>Mysli shora dolů</h3>
        <p>
          Vrchol pyramidy je nejhůř dostupný. Zjisti, jaké karty potřebuješ k uvolnění horních řad, a jejich partnery si
          pro ně šetři.
        </p>
        <h3>Rozebírej obě strany rovnoměrně</h3>
        <p>
          Každou kartu blokují dvě karty z řady pod ní, které ji překrývají. Když pracuješ jen na jedné straně, karty
          uprostřed zůstanou zablokované. Rozkládej dvojice po celé pyramidě.
        </p>
        <h3>Sleduj balíček</h3>
        <p>
          Balíček přichází v každém průchodu ve stejném pořadí. Při prvním průchodu si zapamatuj, kde leží užitečné karty:
          v dalším pak budeš šetřit správné karty pyramidy.
        </p>
        <h3>Dvojice z pyramidy před dvojicemi s hromádkou</h3>
        <p>
          Dvojice ze dvou karet pyramidy z ní odebere dvakrát víc. Pokud máš na výběr, vezmi ji a kartu z odhazovací
          hromádky si nech na později.
        </p>

        <h2>Další hry k vyzkoušení</h2>
        <p>
          Pokud tě baví počítat, nejspíš si oblíbíš i <Link href={p("/mahjong")}>Mahjong</Link>, další hra na hledání
          dvojic. Na klasiku si zahraj <Link href={p("/")}>solitaire</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-spades": {
    title: "Spades (Piky) pravidla: hlášení a bodování",
    description:
      "Nauč se Spades (Piky): rozdání, hlášení se spoluhráčem, nula (Nil), štychy, bodování a přebytky a strategie, které ti přinesou víc vyhraných rozdání.",
    h1: "Jak hrát Spades: pravidla, hlášení, bodování a strategie",
    faq: [
      {
        q: "Co znamená ve Spades hlášení 0 (Nil)?",
        a: "Hlášení 0, kterému se říká Nil, je sázka, že v rozdání nevezmeš ani jeden štych. Když to vyjde, tvůj tým dostane +100; když vezmeš byť jediný, tým ztratí 100. Hlášení spoluhráče se počítá zvlášť.",
      },
      {
        q: "Co jsou ve Spades přebytky?",
        a: "Přebytky (anglicky bags, overtricks nebo sandbags) jsou štychy, které tým vezme navíc nad svoje hlášení. Každý má hodnotu 1 bodu, ale za každých 10 nasbíraných přebytků tým ztratí 100 bodů.",
      },
      {
        q: "Můžu vynášet piky kdykoli?",
        a: "Ne. Pika smíš vynést, až když jsou piky otevřené, tedy když někdo zahrál pika do jiné barvy, protože neměl vynesenou barvu. Výjimka: v ruce ti zůstaly jen piky.",
      },
      {
        q: "Co se stane, když tým nesplní hlášení?",
        a: "Tým prohraje závazek: ztratí 10 bodů za každý nahlášený štych a štychy, které vzal, se vůbec nepočítají.",
      },
      {
        q: "Do kolika bodů se Spades hrají?",
        a: "Nejčastěji do 500, 250 dává kratší partii. Na Zolitaire si můžeš vybrat obojí.",
      },
      {
        q: "Kdo je ve Spades můj spoluhráč?",
        a: "Hráč, který sedí naproti tobě. Na Zolitaire hraješ s počítačovým spoluhráčem proti dvěma počítačovým soupeřům a tlačítkem Postavy si vybereš, kdo kde sedí.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Spades (Piky) je štychová hra pro čtyři hráče ve dvou týmech. Před každým rozdáním ty a tvůj spoluhráč
          nahlásíte, kolik štychů vezmete, a pak se snažíte vzít přesně tolik. Piky jsou vždycky trumf a odtud název hry.
          Pokud hraješ mariáš nebo bridž, budou ti štychy a trumfy povědomé.
        </p>

        <h2>Cíl hry</h2>
        <p>
          Dosáhni jako první tým cílového počtu bodů (500, nebo 250). Body získáváte splněním hlášení týmu a ztrácíte je,
          když ho nesplníte nebo vezmete příliš mnoho štychů navíc.
        </p>

        <h2>Hráči a rozdání</h2>
        <ul>
          <li>Čtyři hráči: ty a hráč naproti tvoříte tým proti zbylým dvěma.</li>
          <li>Běžný balíček 52 karet. Eso je nejvyšší: A, K, Q, J, 10 až po 2.</li>
          <li>Rozdávající rozdá všechny karty po jedné doleva, takže každý má 13. S každým rozdáním se rozdávání posune o jedno místo doleva.</li>
        </ul>

        <h2>Hlášení</h2>
        <p>
          Když si všichni prohlédnou karty, každý hráč popořadě nahlásí, kolik štychů čeká, že vezme, od 0 do 13, počínaje
          hráčem vlevo od rozdávajícího. Tvoje hlášení a hlášení spoluhráče se sečtou do závazku týmu.
        </p>
        <h3>Hlášení 0 (Nil)</h3>
        <p>
          Hlášení 0, kterému se říká <strong>Nil</strong>, je výjimečné: je to sázka, že nevezmeš žádný štych. Když to
          vyjde, má hodnotu 100 bodů, když ne, stojí 100. Hlášení spoluhráče se počítá zvlášť a štychy, které vezmeš, se
          do něj nezapočítávají.
        </p>
        <h3>Jak spočítat svoje štychy</h3>
        <p>
          Esa a krále ve vedlejších barvách počítej jako pravděpodobné štychy, vysoké piky jako štychy a každého dalšího
          pika z dlouhé barvy jako možný štych navíc. Krátká vedlejší barva (dvě karty nebo žádná) může přinést štychy,
          protože až ti dojde, přebiješ ji pikem.
        </p>

        <h2>Průběh hry</h2>
        <ol>
          <li>Hráč vlevo od rozdávajícího vynáší do prvního štychu jakoukoli kartu kromě pika.</li>
          <li>Každý musí přiznat barvu, pokud může. Pokud nemůžeš, zahraješ jakoukoli kartu, i pika.</li>
          <li>Štych bere nejvyšší pik, nebo, pokud v něm žádné piky nejsou, nejvyšší karta ve vynesené barvě.</li>
          <li>Kdo štych vezme, vynáší do dalšího.</li>
          <li>Piky se nesmějí vynášet, dokud nejsou <strong>otevřené</strong> (zahrané do jiné barvy), ledaže máš jen piky.</li>
        </ol>

        <h2>Bodování</h2>
        <table className="compare">
          <thead>
            <tr><th>Výsledek</th><th>Body</th></tr>
          </thead>
          <tbody>
            <tr><td>Tým splní hlášení</td><td>+10 za každý nahlášený štych</td></tr>
            <tr><td>Každý štych navíc (přebytek)</td><td>+1</td></tr>
            <tr><td>Tým nesplní hlášení</td><td>−10 za každý nahlášený štych</td></tr>
            <tr><td>Nil splněn</td><td>+100</td></tr>
            <tr><td>Nil nesplněn</td><td>−100</td></tr>
            <tr><td>Každých 10 nasbíraných přebytků</td><td>−100</td></tr>
          </tbody>
        </table>
        <p>
          Příklad: když tým hlásí 5 a vezme 7 štychů, dostane 50 + 2 = 52 bodů a nasbírá 2 přebytky. Když vezme jen 4,
          ztratí 50.
        </p>

        <h2>Strategie ve Spades</h2>
        <h3>Hlášení poctivě odhadni a splň</h3>
        <p>
          Nesplněné hlášení stojí mnohem víc než přebytek. V případě pochybností raději o něco sniž, ale ne tolik, aby se
          začaly hromadit přebytky.
        </p>
        <h3>Pamatuj na hlášení spoluhráče</h3>
        <p>
          Když spoluhráč nahlásil hodně, pomoz mu a neber štychy, které může vzít on. Když nahlásil Nil, chraň ho: hraj
          vysoké karty a ber štychy, které by jinak musel vzít on.
        </p>
        <h3>Počítej piky</h3>
        <p>
          Piků je 13. Pamatuj si, kolik jich už vyšlo: tak poznáš, kdy se tvůj nízký pik stal kartou, která bere.
        </p>
        <h3>Zbav se krátkých barev a později přebíjej</h3>
        <p>
          Když se brzy zbavíš krátké vedlejší barvy, přebiješ ji pikem, až do ní někdo znovu vynese.
        </p>
        <h3>Uber plyn, když je hlášení splněné</h3>
        <p>
          Když tým splní hlášení, hraj nízko a neber víc štychů, než je potřeba, zvlášť když se blížíte k 10 přebytkům.
        </p>
        <h3>Dostaň soupeře do nesplněného hlášení</h3>
        <p>
          Když druhý tým nahlásil hodně, každý štych, který mu vezmeš, může znamenat, že hlášení nesplní. Někdy to má
          větší cenu než vyhnout se přebytku.
        </p>

        <h2>Další karetní hry</h2>
        <p>
          Hraješ raději každý sám za sebe? Zkus <Link href={p("/hearts")}>Srdce</Link>, další štychovou hru pro čtyři, ve
          které si každý počítá jen svoje body, nebo klasický <Link href={p("/")}>solitaire</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-hearts": {
    title: "Srdce (Hearts): pravidla a jak hrát",
    description:
      "Nauč se Srdce (Hearts): posílání karet, otevření srdcí, piková dáma, sebrání všech bodů a strategie, díky kterým udržíš nízké skóre.",
    h1: "Jak hrát Srdce: pravidla, posílání karet, bodování a strategie",
    faq: [
      {
        q: "Co znamená v Srdcích sebrat všechny body?",
        a: "Vzít všechna srdce a pikovou dámu v jednom rozdání (anglicky Shooting the Moon). Místo 26 bodů pro tebe dostane 26 každý z ostatních hráčů a ty máš 0.",
      },
      {
        q: "Kolik bodů má v Srdcích piková dáma?",
        a: "13 bodů, tolik co všechna srdce dohromady. Každé srdce má hodnotu 1 bodu.",
      },
      {
        q: "Kdo v Srdcích vynáší první?",
        a: "Hráč, který má po poslání karet křížovou dvojku. Musí ji vynést.",
      },
      {
        q: "Kdy se smí vynést srdce?",
        a: "Až když jsou srdce otevřená, tedy když někdo přihodil srdce do štychu v jiné barvě, protože neměl vynesenou barvu. Pokud ti zůstala jen srdce, smíš srdce vynést i tak.",
      },
      {
        q: "Kterým směrem se v Srdcích posílají karty?",
        a: "Směr se mění: v prvním rozdání doleva, ve druhém doprava, ve třetím hráči naproti a ve čtvrtém se karty neposílají. Pak cyklus začíná znovu.",
      },
      {
        q: "Jsou to stejná Srdce jako ve Windows?",
        a: "Ano. Je to Hearts, hra, kterou spousta lidí zná z Windows. Pravidla jsou stejná: posílají se tři karty, každé srdce je bod, piková dáma 13 bodů a cílem je mít co nejméně.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Srdce (anglicky Hearts) jsou štychová hra, ve které chceš vzít co nejméně. Každé srdce, které vezmeš, stojí bod,
          a piková dáma 13, takže cílem je jim se vyhnout, nebo, pokud máš odvahu, je sebrat všechna a tím získat všechny
          body.
        </p>

        <h2>Cíl hry</h2>
        <p>
          Mít nejméně bodů, když někdo dosáhne hranice (100 bodů, nebo 50 v krátké partii). V Srdcích jsou body špatné.
        </p>

        <h2>Hráči a rozdání</h2>
        <ul>
          <li>Čtyři hráči, každý hraje sám za sebe.</li>
          <li>Běžný balíček 52 karet. Eso je nejvyšší. Trumf není.</li>
          <li>Rozdají se všechny karty, takže každý má 13.</li>
        </ul>

        <h2>Posílání karet</h2>
        <p>
          Před každým rozdáním každý vybere tři karty a pošle je jinému hráči. Směr se s každým rozdáním mění:
        </p>
        <ol>
          <li>Doleva.</li>
          <li>Doprava.</li>
          <li>Hráči naproti.</li>
          <li>Bez posílání: nechá si každý svoje karty.</li>
        </ol>
        <p>Pak cyklus začíná znovu. Posílej karty, které by ti uškodily, třeba vysoké piky nebo vysoká srdce.</p>

        <h2>Průběh hry</h2>
        <ol>
          <li>Hráč s <strong>křížovou dvojkou</strong> ji vynese do prvního štychu.</li>
          <li>Každý musí přiznat barvu, pokud může. Pokud nemůžeš, zahraj jakoukoli kartu.</li>
          <li>Štych bere nejvyšší karta ve vynesené barvě. Kdo ho vezme, vynáší do dalšího.</li>
          <li>V prvním štychu se nesmějí hrát body (žádné srdce ani piková dáma), pokud nemáš nic jiného.</li>
          <li>Srdce se nesmějí vynášet, dokud nejsou <strong>otevřená</strong>: dokud někdo nepřihodí srdce do jiné barvy. Pokud máš jen srdce, smíš srdce vynést.</li>
        </ol>

        <h2>Bodování</h2>
        <table className="compare">
          <thead>
            <tr><th>Karta</th><th>Body</th></tr>
          </thead>
          <tbody>
            <tr><td>Každé srdce</td><td>1</td></tr>
            <tr><td>Piková dáma</td><td>13</td></tr>
            <tr><td>Každá jiná karta</td><td>0</td></tr>
          </tbody>
        </table>
        <p>
          V každém rozdání je 26 bodů. Na konci rozdání si každý hráč sečte body ve štyších, které vzal.
        </p>
        <h3>Sebrání všech bodů</h3>
        <p>
          Pokud hráč vezme <strong>všech 13 srdcí a pikovou dámu</strong> (anglicky Shooting the Moon), dostane 0 bodů a
          každý z ostatních 26. Je to riskantní: když ti chybí jediné srdce, nasbíráš 25 bodů ty.
        </p>

        <h2>Strategie v Srdcích</h2>
        <h3>Pošli nebezpečné karty</h3>
        <p>
          Pikové eso a pikový král jsou nebezpeční: můžou být donuceni vzít dámu. Pošli je, pokud nemáš dost nízkých pik,
          které je ochrání. Poslat vysoká srdce je také dobrý nápad.
        </p>
        <h3>Zbav se celé barvy</h3>
        <p>
          Když pošleš všechny karty z krátké barvy, můžeš pak shazovat body do štychů ostatních hráčů, když někdo do té
          barvy vynese.
        </p>
        <h3>Nech si nízké karty na později</h3>
        <p>
          Nízké karty ti dovolí podlézt štych pod vyšší kartou. Nech si pár v každé barvě, ať na konci rozdání nemusíš
          brát štych plný srdcí.
        </p>
        <h3>Vytáhni dámu</h3>
        <p>
          Pokud nemáš pikovou dámu ani karty vyšší než ona, vynášej nízké piky. Kdo dámu drží, může být donucen přihodit ji
          do cizího štychu, nebo do tvého, když nedáváš pozor.
        </p>
        <h3>Pozor na hráče, který sbírá všechno</h3>
        <p>
          Když jeden hráč bere každé srdce, vezmi si jedno srdce a zastav ho. Jeden bod je mnohem lepší než 26.
        </p>

        <h2>Další karetní hry</h2>
        <p>
          Chceš hrát se spoluhráčem? Zkus <Link href={p("/spades")}>Spades</Link>, ve kterých hlásíte štychy jako tým. Na
          klidnou hru o samotě si vyber <Link href={p("/freecell")}>FreeCell</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-mahjong": {
    title: "Mahjong pravidla: kameny a jak hrát",
    description:
      "Nauč se Mahjong (Mahjong Solitaire): které kameny jsou volné, jak spojovat dvojice, barvy, větry a draci a strategie, díky kterým vyčistíš hrací plochu.",
    h1: "Jak hrát Mahjong: pravidla, kameny a strategie",
    faq: [
      {
        q: "Je Mahjong Solitaire totéž co mahjong?",
        a: "Ne. Tradiční mahjong je hra pro čtyři hráče, trochu jako žolíky. Mahjong Solitaire používá stejné kameny pro hlavolam na hledání dvojic pro jednoho hráče. Na internetu slovo mahjong obvykle znamená právě verzi solitaire.",
      },
      {
        q: "Kdy je kámen volný?",
        a: "Když na něm nic neleží a jeho levá nebo pravá strana (nebo obě) je volná. Kámen se sousedy na obou stranách je zablokovaný.",
      },
      {
        q: "Kolik kamenů má Mahjong Solitaire?",
        a: "144 v sadách s květinami a ročními obdobími; tady je jich 136, tedy 34 běžných druhů po čtyřech: tři barvy od 1 do 9, čtyři větry a tři draci.",
      },
      {
        q: "Dá se každá plocha Mahjongu vyřešit?",
        a: "Každá plocha na Zolitaire se dá vyhrát: kameny se skládají tak, že se vyhraná partie odehraje pozpátku. Když ale odebereš dvojice ve špatném pořadí, můžeš uvíznout, a pak můžeš tah vrátit nebo kameny zamíchat.",
      },
      {
        q: "Co dělat, když už nejsou žádné dvojice?",
        a: "Můžeš vrátit tahy a zkusit jiné pořadí, nebo zbývající kameny zamíchat do nového rozložení, které se pořád dá vyčistit.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Mahjong Solitaire (také Mahjong Connect, Shanghai nebo prostě Mahjong) je hlavolam pro jednoho hráče s
          tradičními čínskými kameny na mahjong. Kameny leží v několika vrstvách a ty čistíš plochu tím, že hledáš dvojice
          volných kamenů.
        </p>

        <h2>Cíl hry</h2>
        <p>Odstraň z plochy všechny kameny tak, že je spojíš do stejných dvojic.</p>

        <h2>Kameny</h2>
        <p>Hra má 136 kamenů: 34 různých druhů, každý po čtyřech kusech.</p>
        <ul>
          <li><strong>Kruhy</strong> (tečky), od 1 do 9.</li>
          <li><strong>Bambusy</strong> (hůlky), od 1 do 9.</li>
          <li><strong>Znaky</strong> (čínské číslice), od 1 do 9.</li>
          <li><strong>Větry</strong>: východní, jižní, západní a severní.</li>
          <li><strong>Draci</strong>: červený, zelený a bílý.</li>
        </ul>
        <p>
          Dva kameny tvoří dvojici, když jsou přesně stejného druhu: 5 kruhů a 5 kruhů, východní vítr a východní vítr.
        </p>

        <h2>Rozložení</h2>
        <p>
          Zolitaire používá rozložení, kterému říkáme Lucerna: čtyři vrstvy kamenů, široké dole a stoupající k malé
          hromádce uprostřed. Vyšší kameny zakrývají části kamenů pod nimi, takže pracuješ shora a od okrajů ke středu.
        </p>

        <h2>Pravidla</h2>
        <h3>Volné kameny</h3>
        <p>Kámen je volný a dá se odebrat, když:</p>
        <ul>
          <li>na něm neleží žádný kámen, ani částečně, a</li>
          <li>jeho levá nebo pravá strana je volná (na té straně ve stejné vrstvě těsně vedle neleží žádný kámen).</li>
        </ul>
        <h3>Spojování dvojic</h3>
        <p>Klikni na dva volné kameny stejného druhu a oba zmizí.</p>
        <h3>Když uvízneš</h3>
        <p>
          Když už nejsou žádné volné dvojice, můžeš vrátit tah a zkusit jiné pořadí, nebo zbývající kameny zamíchat do
          nového rozložení, které se pořád dá vyčistit.
        </p>

        <h2>Strategie v Mahjongu</h2>
        <h3>Odebírej kameny, které odkryjí nejvíc</h3>
        <p>
          Když máš na výběr, odebírej kameny, které blokují jiné: ty na vrcholu hromádky a ty na koncích dlouhých řad.
        </p>
        <h3>Otvírej dlouhé řady</h3>
        <p>Nejdelší řady mají nejvíc zablokovaných kamenů. Rozebírej je z obou konců.</p>
        <h3>Počítej čtveřice</h3>
        <p>
          Od každého druhu jsou přesně čtyři kameny. Když jsou volné tři, rozmysli si, které dva odebereš: třetí může být
          potřeba pro ten poslední, zahrabaný jinde.
        </p>
        <h3>Nezahrab dvojici</h3>
        <p>
          Když leží dva stejné kameny jeden na druhém, spodní neodkryješ, dokud neodebereš jiný kámen toho druhu. Nejdřív
          odeber horní s jiným partnerem.
        </p>
        <h3>Když uvízneš, použij nápovědu</h3>
        <p>Nápověda ukáže dvojici, po jejímž odebrání zůstane nejvíc otevřených dvojic.</p>

        <h2>Další hry k vyzkoušení</h2>
        <p>
          Baví tě hledat dvojice? Zkus <Link href={p("/pyramid-solitaire")}>Pyramidu</Link>, ve které dvojice karet dají
          dohromady 13. Nebo si odpočiň u <Link href={p("/")}>klasického solitaire</Link>.
        </p>
      </>
    ),
  },
};
