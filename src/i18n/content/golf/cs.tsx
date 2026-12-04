import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * Czech Golf: the classic game page, the Putt Putt page and the guide. Czech sites (CrazyGames.cz)
 * keep "Golf Solitaire", and the site's Klondike is "Solitaire 1 karta", so "Golf Solitaire" leads
 * with "pasiáns Golf" beside it; in running text the game is plain Golf (Golfu, Golfem). Putt Putt
 * keeps its name, with "snadný Golf". Same ty and card terms as cs.tsx and the TriPeaks pages:
 * balíček, odhazovací hromádka, eso, kluk, dáma, král, with card names agreeing in gender.
 */
const p = (path: string) => localePath("cs", path);

export const csGolf: Content = {
  "/golf-solitaire": {
    title: "Golf Solitaire – pasiáns Golf zdarma online",
    description:
      "Hraj zdarma Golf Solitaire: vyčisti sedm sloupců kartami o jedna vyššími nebo nižšími než odhazovací hromádka. Klasická pravidla a nápověda, bez registrace.",
    name: "Golf Solitaire",
    faq: [
      {
        q: "Jak se hraje Golf Solitaire?",
        a: "Poslední kartu kteréhokoli sloupce dáš na odhazovací hromádku, když je o jedna vyšší nebo nižší než karta nahoře, bez ohledu na barvu. Když nic nepasuje, otočíš kartu z balíčku. Vyhraješ, když odebereš všech 35 karet ze sedmi sloupců.",
      },
      {
        q: "Můžu v Golfu dát krále na eso?",
        a: "V klasickém Golfu ne: postupka končí u krále a esa. Na krále ale můžeš dát dámu a na eso dvojku. Pokud chceš, aby se král a eso spojovaly, zahraj si Putt Putt Solitaire, snazší verzi.",
      },
      {
        q: "Proč se to jmenuje Golf?",
        a: "Stejně jako v golfu vyhrává nejnižší skóre. Každá karta, která zůstane na stole, když už nemáš tahy, je jeden úder. Tradičně se hraje devět rozdání jako devět jamek a údery se sčítají.",
      },
      {
        q: "Je Golf Solitaire těžký?",
        a: "Klasický Golf patří k těžším jednoduchým pasiánsům: balíčkem projdeš jednou a král s esem přerušují postupky, takže mnoho rozdání úplně vyčistit nejde. Skončit s pár kartami je i tak dobrá hra.",
      },
      {
        q: "Je to stejné jako karetní hra Golf s kamarády?",
        a: "Ne. To je jiná hra pro dva a více hráčů, kde má každý před sebou čtyři nebo šest karet a mění je za nízké. Golf Solitaire je pasiáns pro jednoho se sedmi sloupci.",
      },
      {
        q: "Je Golf Solitaire zdarma?",
        a: "Ano. Hraj, kolik chceš, v prohlížeči na telefonu, tabletu nebo počítači, bez stahování a bez registrace.",
      },
    ],
    body: (
      <>
        <h1>Golf Solitaire – hraj pasiáns Golf zdarma online</h1>
        <p className="lead">
          Golf Solitaire je rychlý pasiáns, ve kterém rozhoduje plánování: všechny karty vidíš od prvního tahu. Dávej karty o
          jedna vyšší nebo nižší, vyčisti sedm sloupců a drž skóre nízko, jako při kole golfu.
        </p>

        <h2>Jak hrát Golf Solitaire</h2>
        <h3>Cíl hry</h3>
        <p>Odebrat všech 35 karet ze sedmi sloupců, a když to nejde, nechat jich na stole co nejméně.</p>
        <h3>Rozložení</h3>
        <p>
          35 karet se rozdá lícem nahoru do sedmi sloupců po pěti. Další karta se otočí jako první karta odhazovací hromádky
          a zbylých 16 leží lícem dolů v balíčku.
        </p>
        <GuideFigure name="golf-layout" locale="cs" />
        <h3>Pravidla</h3>
        <ul>
          <li>Zahrát můžeš jen poslední kartu každého sloupce – tu, na které nic neleží.</li>
          <li>Na hromádku jde, když je o jedna vyšší nebo nižší než karta nahoře: devítka pasuje na každou osmičku i desítku.</li>
          <li>Barva nehraje roli a v jedné postupce můžeš jít nahoru i dolů: 4, 5, 6, 5, 4.</li>
          <li>Král a eso se nespojují: na krále jde jen dáma, na eso jen dvojka.</li>
          <li>Žádný tah? Otoč vrchní kartu balíčku na hromádku a hraj od ní. Druhý průchod balíčkem není.</li>
        </ul>
        <h3>Ovládání</h3>
        <ul>
          <li>Klepni nebo klikni na poslední kartu sloupce a přesune se na hromádku, nebo ji přetáhni. Klepnutím na balíček otočíš kartu.</li>
          <li><strong>Zpět</strong> funguje bez omezení a <strong>Nápověda</strong> ukáže kartu, kterou můžeš zahrát, nebo balíček, když nic nepasuje.</li>
          <li>Počítadlo <strong>Zbývá</strong> ukazuje karty, které jsou ještě na stole: to je tvoje skóre, čím nižší, tím lepší.</li>
        </ul>

        <h2>Rychlé tipy</h2>
        <ol>
          <li>
            <strong>Před začátkem si prohlédni celý stůl.</strong> Všechny karty jsou vidět, takže postupku naplánuješ dřív,
            než pohneš jedinou kartou. Golf odměňuje myšlení dopředu víc než kterýkoli jiný jednoduchý pasiáns.
          </li>
          <li>
            <strong>Hledej nejdelší postupku.</strong> Když je na hromádce sedmička a dole ve třech sloupcích vidíš 8, 9 a
            10, jdi nahoru. Čím delší řada, tím méně karet potřebuješ z balíčku.
          </li>
          <li>
            <strong>Prokopávej se k potřebným kartám.</strong> Když pasují dvě karty, vezmi tu ze sloupce, který zakrývá
            karty, které hledáš. Horní karta sloupce se uvolní, až zmizí čtyři pod ní.
          </li>
          <li>
            <strong>Krále a esa hraj brzy.</strong> V klasickém Golfu jsou to slepé uličky: po králi jen dáma, po esu jen
            dvojka. Zahraj je, dokud jsou sousední karty na stole.
          </li>
          <li>
            <strong>Neplýtvej balíčkem.</strong> 16 karet a jeden průchod – otáčej, jen když na stole opravdu nic nepasuje.
          </li>
        </ol>

        <h2>Klasický Golf, nebo Putt Putt?</h2>
        <p>
          Záložkami nad stolem přepínáš pravidla. Na této stránce hraješ klasický, přísný Golf. V{" "}
          <Link href={p("/putt-putt-solitaire")}>Putt Putt Solitaire</Link> se král a eso spojují, takže postupka může jít
          dáma, král, eso, 2, a vyhraných rozdání je mnohem víc. Některé weby těmto verzím říkají těžký a snadný Golf.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Klasický Golf</th><th>Putt Putt</th></tr>
          </thead>
          <tbody>
            <tr><td>Na krále</td><td>Jen dáma</td><td>Dáma nebo eso</td></tr>
            <tr><td>Na eso</td><td>Jen dvojka</td><td>Dvojka nebo král</td></tr>
            <tr><td>Obtížnost</td><td>Těžší, klasické pravidlo</td><td>Snazší</td></tr>
          </tbody>
        </table>
        <p>
          Existuje i ještě přísnější verze, Golf s mrtvým králem (Dead King Golf), kde na krále nesmíš dát nic, ani dámu.
          Tady na krále dámu dát můžeš vždycky.
        </p>

        <h2>Skóre jako v golfu</h2>
        <p>
          Golf vděčí za jméno svému skóre. Když dojde balíček a ty se zasekneš, každá karta ve sloupcích je úder proti tobě.
          Když stůl vyčistíš, jdeš pod par: podle tradičních pravidel každá karta, která zůstala v balíčku, odečte jeden úder.
          Hodně hráčů hraje devět her jako devět jamek a všechno sečte, takže jedna nepovedená hra nezkazí celé kolo. Náš{" "}
          <Link href={p("/guides/how-to-play-golf-solitaire")}>návod, jak hrát Golf Solitaire</Link>, ukazuje skóre na
          příkladech.
        </p>

        <h2>Golf a jeho příbuzní</h2>
        <p>
          Pasiáns Golf je tradiční hra, kterou lidé hráli se skutečnými kartami dávno před počítači. Stejné pravidlo „o jedna
          výš nebo níž“ používají i další hry: <Link href={p("/tripeaks-solitaire")}>TriPeaks</Link> ho uplatňuje na tři
          vrcholy převážně zakrytých karet a Černá díra (Black Hole) sbírá všechny karty na jednu hromádku uprostřed. Pokud
          tě baví otevřený stůl a plánování, zkus i <Link href={p("/pyramid-solitaire")}>Pyramidu</Link> nebo{" "}
          <Link href={p("/freecell")}>FreeCell</Link>, kde také vidíš všechny karty od začátku.
        </p>
      </>
    ),
  },

  "/putt-putt-solitaire": {
    title: "Putt Putt Solitaire – snadný Golf zdarma",
    description:
      "Hraj zdarma Putt Putt Solitaire: pasiáns Golf, ve kterém se spojují král a eso, takže postupky jdou dokola. Snadný Golf bez stahování a bez registrace.",
    name: "Putt Putt Solitaire",
    faq: [
      {
        q: "Co je Putt Putt Solitaire?",
        a: "Je to Golf Solitaire s jednou změnou: král a eso se počítají jako sousední. Krále můžeš dát na eso a eso na krále, takže postupka se nikdy nezastaví na koncích.",
      },
      {
        q: "Je Putt Putt snazší než Golf Solitaire?",
        a: "Ano. V klasickém Golfu jsou králové a esa slepé uličky, které přerušují postupky. V Putt Putt jsou to obyčejné karty, takže stavíš delší řady, spotřebuješ méně balíčku a stůl vyčistíš mnohem častěji.",
      },
      {
        q: "Je Putt Putt totéž co snadný Golf?",
        a: "Většinou ano. Mnoho aplikací a webů říká pravidlu se spojeným králem a esem snadný Golf a pravidlu bez spojení těžký Golf. Stůl, balíček i skóre jsou v obou stejné.",
      },
      {
        q: "Záleží v Putt Putt Solitaire na barvě?",
        a: "Ne. Počítá se jen hodnota: na pětku pasuje každá čtyřka i šestka a na krále každá dáma i každé eso.",
      },
      {
        q: "Jak se v Putt Putt počítá skóre?",
        a: "Jako v golfu: karty, které zůstanou na stole, jsou tvoje údery, takže čím méně, tím lépe. Když stůl vyčistíš, karty zbylé v balíčku údery odečítají a jdeš pod par.",
      },
      {
        q: "Je Putt Putt Solitaire zdarma?",
        a: "Ano. Funguje zdarma v každém prohlížeči, na telefonu, tabletu i počítači, bez stahování a bez registrace.",
      },
    ],
    body: (
      <>
        <h1>Putt Putt Solitaire – snadný Golf zdarma online</h1>
        <p className="lead">
          Putt Putt Solitaire je klidnější způsob, jak hrát pasiáns Golf. Stůl, balíček i skóre zůstávají stejné, ale král a
          eso se spojují, takže postupka může jít od dámy přes krále a eso až k dvojce bez zastavení.
        </p>

        <h2>Jak funguje Putt Putt</h2>
        <p>
          Rozložíš sedm sloupců po pěti kartách lícem nahoru, jednu kartu na odhazovací hromádku a 16 do balíčku. Poslední
          kartu každého sloupce můžeš zahrát, když její hodnota sousedí s kartou nahoře; barva se nepočítá. Když nic
          nepasuje, otočíš kartu z balíčku, kterým projdeš jednou. Jediný rozdíl oproti{" "}
          <Link href={p("/golf-solitaire")}>Golf Solitaire</Link> je, že se konce spojují:
        </p>
        <ul>
          <li>Na krále můžeš dát dámu <strong>nebo eso</strong>.</li>
          <li>Na eso můžeš dát dvojku <strong>nebo krále</strong>.</li>
          <li>Platné jsou tedy postupky kluk, dáma, král, eso, 2, 3 nebo 3, 2, eso, král, dáma.</li>
        </ul>
        <p>
          Klepni na poslední kartu sloupce a zahraješ ji, nebo ji přetáhni na hromádku; klepnutím na balíček otočíš kartu.
          Tahy vracíš tlačítkem <strong>Zpět</strong>, kolikrát chceš; když se zasekneš, <strong>Nápověda</strong> prozradí
          další tah a počítadlo <strong>Zbývá</strong> ukazuje tvoje skóre.
        </p>

        <h2>Proč spojení krále a esa tolik mění</h2>
        <p>
          V balíčku je osm králů a es. V klasickém Golfu je každý z nich zeď: když přijde král na hromádku, může na něj jen
          dáma, a po esu jen dvojka. Jediný nešťastný král z balíčku dokáže ukončit dlouhou postupku. Putt Putt tyhle zdi
          odstraňuje. Proto se tu vyhrává mnohem víc rozdání a hodně hráčů si tuhle verzi vybírá, když si chce odpočinout.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Putt Putt</th><th>Klasický Golf</th></tr>
          </thead>
          <tbody>
            <tr><td>Král a eso</td><td>Spojené</td><td>Nespojené</td></tr>
            <tr><td>Ukázková postupka</td><td>Dáma, král, eso, 2</td><td>Dáma, král, pak už jen jiná dáma</td></tr>
            <tr><td>Nejlepší, když chceš</td><td>Odpočinek a víc výher</td><td>Opravdovou výzvu</td></tr>
          </tbody>
        </table>
        <p>Záložky nad stolem tě přenesou z jedné verze do druhé a každá si vede vlastní statistiky.</p>

        <h2>Postupka v Putt Putt krok za krokem</h2>
        <p>
          Řekněme, že na hromádce leží kluk a dole v sedmi sloupcích jsou piková dáma, srdcová pětka, kárový král, křížová
          devítka, srdcové eso, křížová dvojka a kárová sedmička. Podívej se, kam až dojde jediná postupka:
        </p>
        <ol>
          <li>Piková dáma na kluka.</li>
          <li>Kárový král na dámu.</li>
          <li>Srdcové eso na krále. Tenhle tah je povolený jen v Putt Putt.</li>
          <li>Křížová dvojka na eso.</li>
        </ol>
        <p>
          To jsou čtyři karty z jediné karty na hromádce a každý tah ve svém sloupci odkryje novou kartu, která může řadu
          prodloužit. V klasickém Golfu by se tentýž stůl zastavil u krále, pokud by se neobjevila další dáma, a dalším tahem
          by bylo otočení karty z balíčku.
        </p>

        <h2>Putt Putt, nebo klasický Golf – co vybrat?</h2>
        <p>
          Vyber Putt Putt, když chceš klidnou hru a častěji vyčištěný stůl. Je to i nejlepší způsob, jak se Golf naučit,
          protože dlouhé postupky ukážou, jak důležité je plánování. Vyber klasický Golf, když má mít každé rozhodnutí váhu:
          král a eso přerušují řady, takže pořadí tahů rozhoduje mnohem víc her. V obou jsou všechny karty otočené, takže co
          se naučíš, platí v obou, a náš <Link href={p("/guides/how-to-play-golf-solitaire")}>návod ke Golf Solitaire</Link>{" "}
          probírá strategii každé verze.
        </p>

        <h2>Tipy pro Putt Putt</h2>
        <ol>
          <li>
            <strong>Mysli v kruhu.</strong> Když se konce spojují, hodnoty tvoří prsten. Král na hromádce už není špatná karta:
            hledej dámy a esa dole ve sloupcích.
          </li>
          <li>
            <strong>Naplánuj celou postupku.</strong> Všechny karty jsou vidět, takže řetěz sleduj předem. Vyber směr, nahoru
            nebo dolů, který spotřebuje víc karet.
          </li>
          <li>
            <strong>Rozebírej vysoké sloupce.</strong> Při dvou rovnocenných volbách vezmi tu, která odkryje karty, které budeš
            brzy potřebovat.
          </li>
          <li>
            <strong>Balíček si nech na chvíle, kdy se zasekneš.</strong> 16 karet rychle dojde. Otáčej, jen když žádná karta ze
            stolu nepasuje.
          </li>
          <li>
            <strong>Hledej lepší cestu se Zpět.</strong> Když hra skončí s pár kartami na stole, vrať se k poslednímu rozcestí
            a zkus opačný směr.
          </li>
        </ol>

        <h2>Odkud je to jméno</h2>
        <p>
          Golf Solitaire vděčí za jméno skóre: karty na stole jsou údery a vyhrává nejnižší výsledek. Putt Putt je anglicky
          minigolf, tedy snazší hřiště. Jestli tě baví hrát kartou o jedna výš nebo níž, zkus i{" "}
          <Link href={p("/tripeaks-solitaire")}>TriPeaks</Link> se stejným pravidlem a spojeným králem a esem na třech
          vrcholech karet.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-golf-solitaire": {
    published: "2026-12-04",
    title: "Jak hrát Golf Solitaire: pravidla a tipy",
    description:
      "Nauč se hrát Golf Solitaire (pasiáns Golf): sedm sloupců, karty o jedna výš nebo níž, balíček, pravidlo Putt Putt, skóre jako v golfu a strategie pro víc výher.",
    h1: "Jak hrát Golf Solitaire: pravidla a strategie",
    faq: [
      {
        q: "Které karty můžu v Golfu zahrát?",
        a: "Jen poslední kartu každého sloupce a jen tehdy, když je její hodnota přesně o jedna vyšší nebo nižší než karta nahoře na odhazovací hromádce. Barva nehraje roli.",
      },
      {
        q: "Co s králem v Golf Solitaire?",
        a: "V klasickém Golfu může po králi jít jen dáma, takže král často ukončí postupku. V Putt Putt může jít i eso. V přísné verzi s mrtvým králem na krále nesmíš dát nic.",
      },
      {
        q: "Kolik karet má balíček?",
        a: "Šestnáct – tolik zbude po 35 kartách na stole a první kartě odhazovací hromádky. Otáčíš je po jedné a druhý průchod není.",
      },
      {
        q: "Jak se v Golfu počítá skóre?",
        a: "Každá karta, která zůstane ve sloupcích, je jeden úder. Když stůl vyčistíš, každá karta v balíčku je úder pod par. Vyhrává nejnižší součet z devíti nebo osmnácti her.",
      },
      {
        q: "Jaký je rozdíl mezi Golfem a Putt Putt Solitaire?",
        a: "Jen pravidlo krále a esa. V Putt Putt se spojují, takže postupky můžou jít dokola; v klasickém Golfu ne. Putt Putt je z nich snazší.",
      },
      {
        q: "Je Golf Solitaire totéž co TriPeaks?",
        a: "Ne, i když v obou stavíš hromádku kartami o jedna výš nebo níž. Golf začíná sedmi otevřenými sloupci po pěti kartách; TriPeaks třemi vrcholy, ve kterých je 18 z 28 karet lícem dolů.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Golf Solitaire je karetní hra pro jednoho: vyčistíš sedm otevřených sloupců tak, že stavíš jednu hromádku z karet o
          jedna vyšších nebo nižších. Pravidla pochopíš hned, všechny karty jsou vidět a cíl je jako ve skutečném golfu:
          co nejnižší skóre.
        </p>

        <h2>Cíl hry</h2>
        <p>
          Přesunout všech 35 karet ze stolu na odhazovací hromádku. Když to nejde, nechat jich co nejméně, protože každá
          zbylá karta je úder na tvé kartě skóre.
        </p>

        <h2>Jak rozložit Golf Solitaire</h2>
        <ol>
          <li>Pořádně zamíchej balíček 52 karet.</li>
          <li>Rozdej sedm sloupců po pěti kartách, všechny lícem nahoru a mírně překryté, aby byla vidět každá karta. To je 35 karet.</li>
          <li>Další kartu otoč vedle balíčku. Tou začíná <strong>odhazovací hromádka</strong> (některé knihy jí říkají domeček).</li>
          <li>Zbylých 16 karet lícem dolů tvoří <strong>balíček</strong>.</li>
        </ol>
        <GuideFigure name="golf-layout" locale="cs" />

        <h2>Pravidla</h2>
        <h3>Kterou kartu můžeš zahrát</h3>
        <p>
          Vždycky máš k dispozici sedm karet: otočenou kartu dole v každém sloupci. Kterákoli z nich může jít na hromádku,
          když je její hodnota přesně o jedna vyšší nebo nižší než karta nahoře. Na šestku pasuje každá pětka i sedmička v
          jakékoli barvě. Zahraná karta uvolní tu nad ní ve stejném sloupci.
        </p>
        <h3>Stavění postupky</h3>
        <p>
          Zahraná karta se stane novou kartou nahoře, takže hraješ dál a směr měníš, kdy chceš. Se čtyřkou na hromádce je
          řada 5, 6, 5, 4, 3 úplně v pořádku.
        </p>
        <h3>Otáčení z balíčku</h3>
        <p>
          Když žádná ze sedmi dostupných karet nepasuje, otoč vrchní kartu balíčku na hromádku a hraj od ní. Jakmile balíček
          dojde, znovu ho použít nemůžeš.
        </p>
        <h3>Král a eso</h3>
        <table className="compare">
          <thead>
            <tr><th></th><th>Klasický Golf</th><th>Putt Putt</th><th>Mrtvý král</th></tr>
          </thead>
          <tbody>
            <tr><td>Na krále</td><td>Dáma</td><td>Dáma nebo eso</td><td>Nic</td></tr>
            <tr><td>Na eso</td><td>2</td><td>2 nebo král</td><td>2</td></tr>
            <tr><td>Obtížnost</td><td>Těžká</td><td>Snazší</td><td>Nejtěžší</td></tr>
          </tbody>
        </table>
        <p>
          Na Zolitaire si zahraješ <Link href={p("/golf-solitaire")}>klasický Golf</Link> i{" "}
          <Link href={p("/putt-putt-solitaire")}>Putt Putt Solitaire</Link> a přepínáš mezi nimi záložkami nad stolem.
        </p>
        <h3>Konec hry</h3>
        <p>
          Hra končí, když je stůl prázdný – pak jsi vyhrál – nebo když dojde balíček a žádná dostupná karta na hromádku
          nepasuje. Pak spočítáš, co zbylo.
        </p>

        <h2>Skóre v Golf Solitaire</h2>
        <p>
          Golf se počítá jako sport. Každá hra je jamka a kolo má obvykle devět jamek, i když někteří hrají všech osmnáct.
        </p>
        <ul>
          <li><strong>Karty zbylé na stole:</strong> jeden úder za každou. Konec se 4 kartami je skóre 4.</li>
          <li><strong>Vyčištěný stůl:</strong> každá karta v balíčku je úder pod par. Čistý stůl se 3 kartami v balíčku je −3.</li>
          <li><strong>Kolo:</strong> sečti jamky. Vyhrává nejnižší součet, takže dobrá devítka může skončit kolem nuly nebo pod ní.</li>
        </ul>
        <p>
          Díky takovému skóre není těžká hra prohra, jen bogey – a to je jeden z důvodů, proč je Golf tak odpočinkový.
        </p>

        <h2>Strategie pro Golf Solitaire</h2>
        <h3>Projdi postupky před prvním tahem</h3>
        <p>
          Všechny karty jsou otočené, takže Golf připomíná hlavolam víc než většina pasiánsů. Než zahraješ, sleduj možné
          řetězy od karty na hromádce přes sedm dostupných karet a karty těsně nad nimi. Nejlepší první tah je začátek
          nejdelšího řetězu, který najdeš.
        </p>
        <h3>Vybírej sloupec, ne jen kartu</h3>
        <p>
          Často ukazují dva sloupce kartu stejné hodnoty. Vezmi ji ze sloupce s víc kartami nebo z toho, který zakrývá
          hodnotu, která ti chybí. Krátké sloupce můžou počkat, jejich karty se stejně brzy uvolní.
        </p>
        <h3>Ber krále a esa jako zdi</h3>
        <p>
          V klasickém Golfu pustí král na hromádce jen dámu. Krále hraj, když máš připravenou dámu, nebo na konci řady, kdy
          bys stejně otáčel z balíčku. Totéž platí pro esa a dvojky.
        </p>
        <h3>Počítej hodnoty</h3>
        <p>
          Od každé hodnoty jsou jen čtyři karty. Pokud už odešly tři devítky, poslední osmičky a desítky na stole mají méně
          způsobů, jak se napojit. Všímej si, které hodnoty docházejí, a využij je, dokud se ještě napojí.
        </p>
        <h3>Otáčej, jen když musíš</h3>
        <p>
          Balíček o 16 kartách je tvoje rezerva. Každá ušetřená karta je o úder méně, když stůl vyčistíš, takže otáčej, až
          když žádná ze sedmi dostupných karet nepasuje.
        </p>
        <h3>Hraj znovu se Zpět</h3>
        <p>
          Když hra skončí s kartami na stole, vrať se k dřívější volbě a zkus jinou cestu. V otevřené hře, jako je Golf, je
          to nejrychlejší způsob, jak se naučit, jak daleko dopředu se dívat.
        </p>

        <h2>Golf, karetní hra a její příbuzní</h2>
        <p>
          Golf Solitaire není společenská hra Golf, ve které má každý před sebou čtyři nebo šest karet a mění je za nízké. Je
          to klasický pasiáns pro jednoho, který sdílí pravidlo „o jedna výš nebo níž“ s{" "}
          <Link href={p("/tripeaks-solitaire")}>TriPeaks</Link>, jenž schovává většinu karet lícem dolů ve třech vrcholech, a s
          Černou dírou, kde karty z vějířů po třech končí na jedné hromádce uprostřed.
        </p>

        <h2>Další hry na vyzkoušení</h2>
        <p>
          Hledáš další otevřenou hru, ve které se plánování vyplácí? Zkus <Link href={p("/freecell")}>FreeCell</Link>, nebo
          rozeber pyramidu karet dvojicemi se součtem 13 v <Link href={p("/pyramid-solitaire")}>Pyramidě</Link>.
        </p>
      </>
    ),
  },
};
