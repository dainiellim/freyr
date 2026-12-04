import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * Czech TriPeaks: the game page and its guide. Czech sites (FRVR "Pasiáns Tri Peaks", CrazyGames)
 * keep the English name, so "TriPeaks" leads, like the site's short Czech names (Pyramida, Pavouk),
 * with "pasiáns TriPeaks", Tri Peaks, Three Peaks and Tri Towers alongside. Same ty and card terms
 * as cs.tsx: balíček, odhazovací hromádka, eso, kluk, dáma, král, with card names agreeing in gender.
 */
const p = (path: string) => localePath("cs", path);

export const csTriPeaks: Content = {
  "/tripeaks-solitaire": {
    title: "TriPeaks (Tri Peaks) – pasiáns zdarma online",
    description:
      "Hraj zdarma pasiáns TriPeaks (Tri Peaks, Three Peaks): rozeber tři vrcholy kartami o jedna vyššími nebo nižšími než odhazovací hromádka. Bez stahování.",
    name: "TriPeaks",
    faq: [
      {
        q: "Je Tri Peaks a TriPeaks stejná hra?",
        a: "Ano. TriPeaks, Tri Peaks, Three Peaks, Triple Peaks a Tri Towers jsou názvy téhož pasiánsu: rozebíráš tři vrcholy karet tak, že na odhazovací hromádku dáváš kartu o jedna vyšší nebo nižší než ta nahoře.",
      },
      {
        q: "Můžu v TriPeaks dát krále na eso?",
        a: "S nastavením „Král–eso: ano“ (tady výchozím a ve většině verzí) ano: král a eso se počítají jako sousední, takže král jde na eso a eso na krále. S „ne“ platí přísnější klasické pravidlo a postupka končí u esa a krále.",
      },
      {
        q: "Záleží na barvě?",
        a: "Ne. Počítá se jen hodnota. Na sedmičku můžeš dát jakoukoli šestku nebo jakoukoli osmičku bez ohledu na barvu.",
      },
      {
        q: "Kolikrát můžu projít balíček?",
        a: "Jednou. Když dojde balíček a na vrcholech není karta o jedna vyšší nebo nižší než ta na odhazovací hromádce, hra končí. Tlačítkem Zpět se vrátíš a zkusíš jiné pořadí.",
      },
      {
        q: "Je TriPeaks těžký?",
        a: "Pravidla se naučíš za minutu a hry jsou rychlé, ale mnoho rozdání se vyhrát nedá, hlavně s „Král–eso: ne“. Nejvíc pomáhá dobře volit, když se hodí dvě karty, a nešetřit balíček zbytečně brzy.",
      },
      {
        q: "Je TriPeaks zdarma?",
        a: "Ano. Hraj, kolik chceš, v prohlížeči na telefonu, tabletu nebo počítači, bez stahování a bez registrace.",
      },
    ],
    body: (
      <>
        <h1>TriPeaks (Tri Peaks) – hraj pasiáns zdarma online</h1>
        <p className="lead">
          TriPeaks je rychlý pasiáns, který se naučíš hned: rozebíráš tři vrcholy karet a na odhazovací hromádku dáváš jednu
          kartu po druhé, vždy o jedna vyšší nebo nižší než ta nahoře. Stav dlouhé postupky, šetři balíček a odeber všech 28
          karet.
        </p>

        <h2>Jak hrát TriPeaks</h2>
        <h3>Cíl hry</h3>
        <p>Odebrat všech 28 karet ze tří vrcholů.</p>
        <h3>Rozložení</h3>
        <p>
          28 karet leží ve třech vrcholech, které se dotýkají: tři řady karet lícem dolů se v každém vrcholu zužují do špičky
          a pod nimi je spodní řada deseti karet lícem nahoru. Jedna karta se otočí a začne odhazovací hromádku, zbylých 23
          tvoří balíček.
        </p>
        <GuideFigure name="tripeaks-layout" locale="cs" />
        <h3>Pravidla</h3>
        <ul>
          <li>Otočenou kartu z vrcholů můžeš dát na odhazovací hromádku, když je přesně o jedna vyšší nebo nižší než karta nahoře.</li>
          <li>Barvy nehrají roli. Devítka pasuje na každou osmičku i desítku.</li>
          <li>Karta lícem dolů se otočí, jakmile zmizí obě karty, které ji zakrývají.</li>
          <li>V jedné postupce můžeš jít nahoru i dolů: 6, 7, 8, 7, 6 je v pořádku.</li>
          <li>Když nic nejde, otoč další kartu z balíčku na hromádku. Balíčkem projdeš jen jednou.</li>
          <li>S „Král–eso: ano“ jsou král a eso sousedé, takže postupka může jít dáma, král, eso, 2.</li>
        </ul>
        <h3>Ovládání</h3>
        <ul>
          <li>Klikni na kartu a přesune se na odhazovací hromádku, nebo ji tam přetáhni. Kliknutím na balíček otočíš novou kartu.</li>
          <li><strong>Zpět</strong> funguje bez omezení a <strong>Nápověda</strong> ukáže kartu, kterou můžeš zahrát.</li>
        </ul>

        <h2>Rychlé tipy</h2>
        <ol>
          <li>
            <strong>Stav co nejdelší postupky.</strong> Každá zahraná karta znamená o kartu méně z balíčku. Než začneš, hledej
            nejdelší řetěz, ne jen první kartu, která pasuje.
          </li>
          <li>
            <strong>Nejdřív otáčej zakryté karty.</strong> Když pasují dvě karty, zahraj tu, která otočí kartu lícem dolů.
            Každá nová karta je další šance pokračovat.
          </li>
          <li>
            <strong>Rozebírej všechny tři vrcholy.</strong> Když vyčistíš jeden a ostatní necháš zakryté, později ti dojde
            výběr.
          </li>
          <li>
            <strong>Mysli na další kartu.</strong> Když na šestku pasuje pětka i sedmička, vyber tu, po které ti zůstane karta
            na pokračování.
          </li>
          <li>
            <strong>Počítej balíček.</strong> 23 karet a jeden průchod – každá otočená karta se počítá. Otáčej, až když na
            vrcholech nic nepasuje.
          </li>
        </ol>

        <h2>TriPeaks, Tri Peaks, Three Peaks, nebo Tri Towers?</h2>
        <p>
          Je to stejná hra. TriPeaks vymyslel Robert Hogue v roce 1989; díky Windows se dostal k milionům hráčů a dnes patří
          do kolekce pasiánsů od Microsoftu. Najdeš ho i jako Tri Peaks nebo Tri-Peaks a pod jmény Three Peaks, Triple Peaks
          a Tri Towers podle tří věží karet. Název pravidla nemění: karty o jedna výš nebo níž a tři vrcholy k rozebrání.
        </p>
        <p>
          Nejbližším příbuzným je <Link href={p("/golf-solitaire")}>Golf Solitaire</Link> se stejným pravidlem „o jedna výš
          nebo níž“, jen se sedmi sloupci místo vrcholů. Pyramidu karet má i{" "}
          <Link href={p("/pyramid-solitaire")}>Pyramida</Link>, tam ale odebíráš dvojice se součtem 13.
        </p>

        <h2>Král–eso: ano, nebo ne</h2>
        <p>Tlačítky nad stolem vybereš, jestli se král a eso spojují. Změna nastavení spustí novou hru.</p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Král–eso: ano</th><th>Král–eso: ne</th></tr>
          </thead>
          <tbody>
            <tr><td>Král na eso, eso na krále</td><td>Povoleno</td><td>Zakázáno</td></tr>
            <tr><td>Ukázková postupka</td><td>Kluk, dáma, král, eso, 2</td><td>Kluk, dáma, král a konec</td></tr>
            <tr><td>Obtížnost</td><td>Snazší, nejběžnější pravidlo</td><td>Těžší, přísné klasické pravidlo</td></tr>
          </tbody>
        </table>
        <p>
          S „ano“ král ani eso nikdy nepřeruší postupku, proto se tomu někdy říká snadný TriPeaks. S „ne“ jsou to slepé
          uličky, takže je zahraj brzy, dokud jsou sousední hodnoty ještě ve hře.
        </p>

        <h2>Proč se některá rozdání vyhrát nedají</h2>
        <p>
          TriPeaks schovává 18 z 28 karet lícem dolů a balíčkem projdeš jen jednou. Někdy potřebná karta leží pod kartou,
          která ji potřebuje, nebo zmizí všechny čtyři karty jedné hodnoty dřív, než jsou vrcholy volné. Žádné pořadí to
          nespraví, a proto jsou některá rozdání prohraná od začátku. Zpět je nejlepší učitel: zahraj rozdání znovu, vyber
          druhou kartu tam, kde jsi měl na výběr, a sleduj, kam tě dovede jiná postupka.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-tripeaks-solitaire": {
    published: "2026-12-04",
    title: "Jak hrát TriPeaks: pravidla a tipy",
    description:
      "Jak hrát pasiáns TriPeaks (Tri Peaks): rozložení tří vrcholů, karty o jedna výš nebo níž, král a eso, balíček a strategie, se kterými vyhraješ častěji.",
    h1: "Jak hrát TriPeaks: pravidla a strategie",
    faq: [
      {
        q: "Které karty můžu dát na odhazovací hromádku?",
        a: "Každou otočenou kartu z vrcholů, která je přesně o jedna vyšší nebo nižší než karta nahoře, bez ohledu na barvu. Na sedmičku tak pasuje třeba srdcová šestka i piková osmička.",
      },
      {
        q: "Spojují se král a eso?",
        a: "Jen s nastavením „Král–eso: ano“, které je výchozí na Zolitaire a ve většině verzí. S „ne“ postupka končí u krále a esa.",
      },
      {
        q: "Kdy se otáčejí zakryté karty?",
        a: "Jakmile jsou zahrané obě karty, které ji zakrývají. Spodní řada deseti karet je lícem nahoru od začátku.",
      },
      {
        q: "Můžu balíčkem projít znovu?",
        a: "Ne. 23 karet balíčku otáčíš po jedné a jen jednou. Když dojdou, znovu se nezačíná.",
      },
      {
        q: "Jsou Tri Towers a Three Peaks stejný pasiáns?",
        a: "Ano, jsou to jen jiné názvy. Three Peaks, Triple Peaks a Tri Towers mají stejná pravidla jako TriPeaks.",
      },
      {
        q: "Je TriPeaks totéž co Golf Solitaire?",
        a: "Ne, ale jsou to příbuzní. V obou dáváš na hromádku karty o jedna výš nebo níž. Golf rozkládá sedm sloupců po pěti kartách, všechny lícem nahoru; TriPeaks tři vrcholy, většinou lícem dolů.",
      },
    ],
    body: (
      <>
        <p className="lead">
          TriPeaks (Tri Peaks, známý i jako Three Peaks nebo Tri Towers) je rychlý pasiáns s jednoduchými pravidly: dáváš
          karty o jedna vyšší nebo nižší než karta na odhazovací hromádce a rozebíráš tři vrcholy. Hra trvá pár minut a
          rozdíl mezi začátečníkem a zkušeným hráčem je v tom, kterou kartu zahraje.
        </p>

        <h2>Cíl hry</h2>
        <p>Přesunout všech 28 karet ze stolu na odhazovací hromádku a vyčistit tři vrcholy. Karty, které zbydou v balíčku, se nepočítají.</p>

        <h2>Jak rozložit TriPeaks</h2>
        <ol>
          <li>Zamíchej balíček 52 karet.</li>
          <li>
            Polož vedle sebe tři vrcholy z karet lícem dolů: jednu kartu na špičku každého, pod ni stále širší řady, nejdřív 6
            a pak 9 karet. Dohromady 18 zakrytých karet.
          </li>
          <li>Pod ně dej řadu 10 karet lícem nahoru, která zakryje spodní řadu vrcholů.</li>
          <li>Otoč jednu kartu – to je začátek <strong>odhazovací hromádky</strong>. Zbylých 23 karet je <strong>balíček</strong>.</li>
        </ol>
        <GuideFigure name="tripeaks-layout" locale="cs" />

        <h2>Pravidla</h2>
        <h3>Jak zahrát kartu</h3>
        <p>
          Každou otočenou kartu z vrcholů, která se od karty nahoře liší o jedna, můžeš zahrát: na osmičku pasuje sedmička
          nebo devítka. Barva se nepočítá. Zahraná karta se stane novou kartou nahoře, takže hraješ dál: 5, 6, 7, 6, 5 je
          úplně v pořádku.
        </p>
        <h3>Odkrývání karet</h3>
        <p>
          Každá karta ve vrcholu leží na dvou kartách z řady pod ní. Když obě zmizí, otočí se a můžeš ji zahrát. Karta na
          špičce vrcholu se uvolní až nakonec.
        </p>
        <h3>Balíček</h3>
        <p>
          Když na vrcholech nic nepasuje, otočíš další kartu z balíčku na hromádku a hraješ od ní. Balíčkem projdeš jen jednou.
        </p>
        <h3>Král a eso</h3>
        <table className="compare">
          <thead>
            <tr><th></th><th>Král–eso: ano</th><th>Král–eso: ne</th></tr>
          </thead>
          <tbody>
            <tr><td>Na krále můžeš dát</td><td>Dámu nebo eso</td><td>Jen dámu</td></tr>
            <tr><td>Na eso můžeš dát</td><td>Dvojku nebo krále</td><td>Jen dvojku</td></tr>
            <tr><td>Obtížnost</td><td>Snazší, nejběžnější pravidlo</td><td>Těžší, přísné klasické pravidlo</td></tr>
          </tbody>
        </table>
        <h3>Výhra a prohra</h3>
        <p>
          Vyhraješ, když vyčistíš všechny tři vrcholy. Prohraješ, když dojde balíček a na vrcholech už žádná karta nepasuje.
        </p>

        <h2>Strategie pro TriPeaks</h2>
        <h3>Plánuj nejdelší postupku, ne jen první tah</h3>
        <p>
          Než zahraješ, prohlédni všechny otočené karty a sleduj řetězy. Když je na hromádce šestka a na jedné straně máš 7,
          8, 9 a na druhé jen jednu pětku, jdi nejdřív nahoru. Každá karta v postupce je karta ušetřená z balíčku.
        </p>
        <h3>Vybírej kartu, která odkryje novou</h3>
        <p>
          Když máš dvě možnosti, zahraj tu, která otočí zakrytou kartu. Nová karta je nová šance pokračovat; karta z řady,
          která už je otevřená, nic nového nepřinese.
        </p>
        <h3>Drž vrcholy v rovnováze</h3>
        <p>
          Když se soustředíš na jeden vrchol a dva zbylé necháš být, výběr se rychle zúží. Rozkládej tahy na všechny tři, ať
          máš najednou víc otočených karet.
        </p>
        <h3>Šetři balíček</h3>
        <p>
          23 karet a jeden průchod jsou tvoje hodiny. Otáčej kartu z balíčku jen tehdy, když na vrcholech nic nepasuje, a před
          každou kartou si ještě jednou prohlédni celý stůl.
        </p>
        <h3>Hlídej docházející hodnoty</h3>
        <p>
          Od každé hodnoty jsou jen čtyři karty. Pokud už odešly tři osmičky, sedmičky a devítky na vrcholech se možná nebudou
          mít na co napojit. Zahraj je, dokud jsou sousední hodnoty ve hře, hlavně s „Král–eso: ne“, kde jsou král a eso
          slepé uličky.
        </p>
        <h3>Uč se se Zpět</h3>
        <p>
          Když se hra pokazí, vrať se k poslední volbě a zahraj druhou kartu. Rychle uvidíš, že jeden tah dokáže změnit celou
          postupku.
        </p>

        <h2>Odkud TriPeaks pochází</h2>
        <p>
          TriPeaks vymyslel Robert Hogue v roce 1989 a proslavil se díky Windows. Dnes je v kolekci pasiánsů od Microsoftu
          vedle Klondiku, Pavouka, FreeCellu a Pyramidy. Patří do stejné rodiny jako{" "}
          <Link href={p("/golf-solitaire")}>Golf Solitaire</Link>, který se také hraje kartami o jedna výš nebo níž, ale se
          sedmi otevřenými sloupci.
        </p>

        <h2>Další hry na vyzkoušení</h2>
        <p>
          Baví tě rozebírat pyramidu karet? Zkus <Link href={p("/pyramid-solitaire")}>Pyramidu</Link>, kde odebíráš dvojice se
          součtem 13. Máš chuť na klasiku? Zahraj si <Link href={p("/")}>solitaire</Link>.
        </p>
      </>
    ),
  },
};
