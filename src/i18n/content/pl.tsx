import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import ContactForm from "@/components/ContactForm";
import { withRef } from "@/lib/ref";
import { localePath } from "../locales";
import type { Content } from "./types";

/**
 * Polish pages. Written for how Polish players search, not word for word from English: "pasjans"
 * (with "Klondike", "Solitaire Turn 1 / Draw 1") on the home page, "Pasjans Pająk" with "2 kolory"
 * and "4 kolory", "Pasjans Piramida", "Kierki" for Hearts and "Mahjong za darmo". Informal ty,
 * and the card terms used in i18n/ui-pl.ts: talia, karty odkryte, stosy końcowe, kolumny,
 * kolory, lewa, deklaracja, atut, nadróbki.
 */
const p = (path: string) => localePath("pl", path);

export const pl: Content = {
  "/": {
    title: "Pasjans 1 karta (Turn 1) – klasyczny Klondike",
    description:
      "Klasyczny pasjans z dobieraniem po 1 karcie (Solitaire Turn 1 / Draw 1) na zielonym stole na cały ekran: cofanie bez limitu i podpowiedzi, za darmo i bez konta.",
    name: "Pasjans 1 karta (Klondike Turn 1)",
    faq: [
      {
        q: "Czy pasjans to to samo co Klondike?",
        a: "Tak. Klondike to właściwa nazwa gry, którą większość ludzi nazywa po prostu pasjansem: siedem kolumn, talia, z której dobierasz karty, i cztery stosy końcowe do ułożenia. Pająk, FreeCell i Piramida to też pasjanse, bo gra się w nie w pojedynkę, ale każdy ma własne zasady.",
      },
      {
        q: "Co znaczy dobieranie po 1 karcie?",
        a: "Z talii odkrywasz za każdym razem tylko jedną kartę. Dzięki temu każda karta w talii jest w zasięgu, i właśnie dlatego ta odmiana jest najłatwiejsza i najspokojniejsza. W pasjansie z dobieraniem po 3 karty odkrywasz trzy naraz, a zagrać można tylko wierzchnią.",
      },
      {
        q: "Czy każdy pasjans da się ułożyć?",
        a: "Nie. Niektórych rozdań nie da się wygrać nawet przy najlepszej grze, bo potrzebna karta leży pod kartami, których nie da się ruszyć. Dobieranie po 1 karcie z nieograniczoną liczbą przejść przez talię, tak jak tutaj, daje największe szanse.",
      },
      {
        q: "Ile razy mogę przejść przez talię?",
        a: "Ile tylko chcesz. Gdy talia się skończy, kliknij jej miejsce: karty odkryte wrócą do niej zakryte i zaczniesz kolejne przejście.",
      },
      {
        q: "Czy na pustą kolumnę można położyć dowolną kartę?",
        a: "Nie. Na pustą kolumnę można położyć tylko króla albo sekwencję, która zaczyna się od króla.",
      },
      {
        q: "Czy jest przycisk Cofnij?",
        a: "Tak, i działa bez limitu. Możesz cofać ruchy aż do początku gry. Działa też Ctrl+Z (lub Cmd+Z na Macu).",
      },
      {
        q: "Czy mogę zagrać to samo rozdanie jeszcze raz?",
        a: "Tak. Przycisk Od nowa zaczyna bieżące rozdanie od początku, z kartami na tych samych miejscach, więc możesz spróbować innej strategii.",
      },
      {
        q: "Czy muszę coś pobierać albo zakładać konto?",
        a: "Nie. Pasjans działa w przeglądarce na komputerze, tablecie i telefonie, bez instalacji i bez konta.",
      },
    ],
    body: (
      <>
        <h1>Klasyczny pasjans z dobieraniem po 1 karcie</h1>
        <p className="lead">
          Pasjans z dobieraniem po 1 karcie (po angielsku Solitaire Turn 1 lub Draw 1) to Klondike w najspokojniejszej
          odsłonie: karty z talii odkrywasz pojedynczo, więc każda pozostaje w zasięgu. Wiele osób poznało tę grę na
          pierwszym domowym komputerze. Tutaj grasz na zielonym suknie na całym ekranie, z klasycznymi kartami,
          nieograniczoną liczbą przejść przez talię i cofaniem bez limitu. Bez pośpiechu i bez limitu czasu.
        </p>
        <p>
          Przeciągnij kartę, żeby ją przenieść, albo kliknij ją, a sama trafi na najlepsze możliwe miejsce. Gdy talia
          jest pusta, a wszystkie karty są odkryte, kliknij <strong>Dokończ automatycznie</strong>, a reszta sama
          powędruje na stosy końcowe. Masz ochotę na większe wyzwanie? Spróbuj{" "}
          <Link href={p("/solitaire-turn-3")}>pasjansa z dobieraniem po 3 karty</Link>.
        </p>

        <h2>Jak grać w pasjansa</h2>
        <h3>Cel gry</h3>
        <p>
          Przenieś wszystkie 52 karty na cztery <strong>stosy końcowe</strong> w prawym górnym rogu. Każdy stos należy do
          jednego koloru i układa się go po kolei, od asa do króla. Wygrywasz, gdy wszystkie cztery stosy są pełne.
        </p>
        <h3>Rozkład kart</h3>
        <p>
          Karty leżą w siedmiu <strong>kolumnach</strong>. Pierwsza ma jedną kartę, druga dwie i tak dalej, aż do
          siedmiu. W każdej kolumnie odkryta jest tylko ostatnia karta, reszta leży pod nią zakryta. Pozostałe 24 karty
          tworzą <strong>talię</strong> w lewym górnym rogu.
        </p>
        <GuideFigure name="solitaire-layout" locale="pl" />
        <h3>Zasady</h3>
        <ul>
          <li>W kolumnach układasz karty <strong>malejąco</strong> i <strong>na przemian czerwone i czarne</strong>: czerwoną 7 na czarną 8, czarną 6 na tę czerwoną 7.</li>
          <li>Możesz przenieść odkrytą kartę albo całą sekwencję, jeśli jej pierwsza karta pasuje tam, gdzie ją kładziesz.</li>
          <li>Gdy zakryta karta znajdzie się na wierzchu kolumny, sama się odwraca.</li>
          <li>Na pustą kolumnę możesz położyć tylko króla (albo sekwencję, która zaczyna się od króla).</li>
          <li>Kliknij talię, żeby odkryć kartę na stos <strong>kart odkrytych</strong>. Wierzchnią kartę z tego stosu możesz zagrać do kolumn albo na stos końcowy.</li>
          <li>Gdy talia jest pusta, kliknij ją, żeby odwrócić karty odkryte z powrotem. Liczba przejść jest nieograniczona.</li>
          <li>Stosy końcowe układa się <strong>według koloru</strong>, zaczynając od asa. Kartę ze stosu końcowego możesz też zabrać z powrotem, jeśli potrzebujesz jej w kolumnach.</li>
        </ul>
        <h3>Sterowanie</h3>
        <ul>
          <li><strong>Nowa gra</strong> rozdaje nowe karty. <strong>Od nowa</strong> zaczyna to samo rozdanie jeszcze raz.</li>
          <li><strong>Cofnij</strong> cofa ostatni ruch, ile razy chcesz (Ctrl+Z / Cmd+Z).</li>
          <li><strong>Podpowiedź</strong> pokazuje sensowny ruch, gdy nie wiesz, co dalej.</li>
          <li>Ikona głośnika włącza i wyłącza dźwięk.</li>
        </ul>

        <h2>Krótkie wskazówki</h2>
        <ol>
          <li><strong>Najpierw odkrywaj zakryte karty.</strong> Gdy dwa ruchy wyglądają równie dobrze, wybierz ten, który odsłania kartę.</li>
          <li><strong>Nie opróżniaj kolumny, jeśli nie masz króla, który ją zajmie.</strong> Na wolne miejsce może trafić tylko król.</li>
          <li><strong>Nie odkładaj kart na stosy końcowe zbyt wcześnie.</strong> Wysokie karty często bardziej przydają się w kolumnach.</li>
          <li><strong>Sprawdzaj pomysły z pomocą cofania.</strong> Wypróbuj jedną drogę i cofnij ją, jeśli prowadzi donikąd.</li>
        </ol>

        <h2>Pasjans: 1 karta czy 3 karty</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 karta</th><th>3 karty</th></tr>
          </thead>
          <tbody>
            <tr><td>Karty z talii</td><td>Jedna naraz</td><td>Trzy naraz, zagrać można tylko wierzchnią</td></tr>
            <tr><td>Dostępne karty z talii</td><td>Wszystkie</td><td>Co trzecia, dopóki którejś nie zagrasz</td></tr>
            <tr><td>Trudność</td><td>Łatwiejszy i spokojniejszy</td><td>Trudniejszy, wymaga planowania</td></tr>
            <tr><td>Dla kogo</td><td>Dla początkujących i na szybką grę</td><td>Dla doświadczonych graczy i miłośników klasycznego wyzwania</td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/solitaire-turn-3": {
    title: "Pasjans 3 karty (Turn 3) – graj za darmo",
    description:
      "Graj za darmo w pasjansa z dobieraniem po 3 karty (Solitaire Turn 3 / Draw 3): klasyczna, trudniejsza odmiana Klondike, z cofaniem bez limitu i bez rejestracji.",
    name: "Pasjans 3 karty (Klondike z dobieraniem po trzy)",
    faq: [
      {
        q: "Czym jest pasjans z dobieraniem po 3 karty?",
        a: "To klasyczny pasjans (Klondike), w którym karty z talii trafiają na stos kart odkrytych po trzy naraz. Zagrać można tylko wierzchnią, więc karty pod nią stają się dostępne dopiero wtedy, gdy zagrasz kartę leżącą wyżej.",
      },
      {
        q: "Czy jest trudniejszy niż z dobieraniem po jednej?",
        a: "Tak, i to wyraźnie. Przy dobieraniu po 1 karcie masz dostęp do każdej karty w talii. Przy dobieraniu po 3 w jednym przejściu sięgasz tylko po co trzecią, chyba że zagranie karty przesunie kolejność. Dlatego więcej rozdań się blokuje i trzeba planować dalej naprzód.",
      },
      {
        q: "Czy „Draw 3” i „Turn 3” to to samo?",
        a: "Tak. Pasjans 3 karty, dobieranie po 3 karty, Klondike 3 karty, a po angielsku Turn 3 albo Draw 3 to różne nazwy tej samej zasady: z talii odkrywasz za każdym razem trzy karty.",
      },
      {
        q: "Ile mam przejść przez talię?",
        a: "Bez limitu. Gdy talia się skończy, kliknij jej miejsce, żeby odwrócić karty odkryte i przejść przez nią jeszcze raz.",
      },
      {
        q: "Dlaczego kolejność kart w talii się zmieniła?",
        a: "Bo ze stosu kart odkrytych została zagrana karta. Każda zabrana karta zmienia to, które karty znajdą się na wierzchu w następnym przejściu. Na tym polega cały urok dobierania po 3: zagranie karty z odkrytych może następnym razem udostępnić inną kartę.",
      },
      {
        q: "Czy pasjans w Windows dobierał 1 czy 3 karty?",
        a: "Oryginalny pasjans w Windows domyślnie dobierał 3 karty, z opcją dobierania po 1. Dlatego wiele osób uważa pasjansa z dobieraniem po 3 karty za ten „prawdziwy”.",
      },
      {
        q: "Czy mogę cofać ruchy?",
        a: "Tak. Cofanie działa bez limitu, także przy dobieraniu z talii, więc możesz wrócić i spróbować innej drogi. Działa też Ctrl+Z albo Cmd+Z.",
      },
    ],
    body: (
      <>
        <h1>Pasjans z dobieraniem po 3 karty online</h1>
        <p className="lead">
          Pasjans z dobieraniem po 3 karty (po angielsku Solitaire Turn 3 lub Draw 3) to tradycyjny sposób gry: karty z
          talii trafiają na stos kart odkrytych po trzy, a zagrać można tylko wierzchnią. Na tej wersji wychowało się
          wiele osób grających w Windows. Nagradza cierpliwość i planowanie.
        </p>
        <p>
          Stół, zasady i sterowanie są takie same jak w{" "}
          <Link href={p("/")}>pasjansie z dobieraniem po 1 karcie</Link>. Inna jest tylko talia, ale ta różnica
          zmienia wszystko.
        </p>

        <h2>Jak grać w pasjansa z dobieraniem po 3 karty</h2>
        <h3>Cel gry</h3>
        <p>Ułóż wszystkie 52 karty na czterech stosach końcowych według koloru, od asa do króla.</p>
        <h3>Rozkład kart</h3>
        <p>
          Siedem kolumn, od jednej do siedmiu kart, w każdej odkryta jest tylko ostatnia. Pozostałe 24 karty tworzą
          talię.
        </p>
        <h3>Zasady</h3>
        <ul>
          <li>Kliknij talię, żeby odkryć <strong>trzy karty</strong> na stos kart odkrytych. Leżą wachlarzem, więc widzisz wszystkie trzy, ale zagrać możesz tylko wierzchnią (prawą).</li>
          <li>Gdy zagrasz wierzchnią kartę, dostępna staje się ta pod nią, i tak dalej.</li>
          <li>Jeśli w talii zostało mniej niż trzy karty, odkrywasz te, które zostały.</li>
          <li>Gdy talia jest pusta, kliknij ją, żeby odwrócić karty odkryte. Liczba przejść jest nieograniczona.</li>
          <li>Wszystko inne to klasyczny Klondike: w kolumnach karty na przemian czerwone i czarne, na puste kolumny tylko króle, a stosy końcowe według koloru od asa.</li>
        </ul>
        <GuideFigure name="solitaire-turn-3-waste" locale="pl" />

        <h2>Strategia przy dobieraniu po 3 karty</h2>
        <ol>
          <li><strong>Zapamiętaj talię w pierwszym przejściu.</strong> Zwracaj uwagę, która karta leży na wierzchu każdej trójki. Jeśli kolejność się nie zmieni, następnym razem wyjdą te same karty.</li>
          <li><strong>Grając z kart odkrytych, przesuwasz kolejność.</strong> Każda zabrana karta przesuwa trójki w następnym przejściu. Może to wydobyć na wierzch zakopaną kartę, której potrzebujesz, albo ukryć inną, która by się przydała.</li>
          <li><strong>Licz, zanim zagrasz.</strong> Jeśli szukana karta jest druga w swojej trójce, zagranie wcześniej w tym przejściu jednej karty z odkrytych może ją wysunąć na wierzch.</li>
          <li><strong>Najpierw odkrywaj kolumny.</strong> Tak jak przy 1 karcie, odsłonięcie zakrytej karty jest zwykle warte więcej niż każdy inny ruch.</li>
          <li><strong>Zostawiaj sobie możliwości w kolumnach.</strong> Karta zostawiona w kolumnie zamiast na stosie końcowym może zrobić miejsce dla karty z odkrytych, a przy okazji zmienia kolejność talii.</li>
          <li><strong>Cofanie to twój sprzymierzeniec.</strong> Przy 3 kartach drobne błędy dużo kosztują. Sprawdź jedną drogę i wróć, gdy utkniesz.</li>
        </ol>

        <h2>Jak trudny jest pasjans z dobieraniem po 3 karty?</h2>
        <p>
          To wyraźny skok w porównaniu z 1 kartą. W każdym przejściu dwie z trzech kart talii pozostają ukryte, więc
          możesz utknąć, choć potrzebna karta leży w talii. Wygrywasz rzadziej niż przy 1 karcie i każda wygrana jest
          zasłużona. To ta sama łamigłówka, tylko widzisz mniej i musisz więcej planować.
        </p>

        <h2>3 karty czy 1 karta</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>3 karty</th><th>1 karta</th></tr>
          </thead>
          <tbody>
            <tr><td>Karty z talii</td><td>Trzy, grywalna jest wierzchnia</td><td>Jedna</td></tr>
            <tr><td>Dostępne karty z talii</td><td>Co trzecia, przesuwa się przy grze</td><td>Wszystkie</td></tr>
            <tr><td>Trudność</td><td>Trudny</td><td>Łatwiejszy</td></tr>
            <tr><td>Graj</td><td>Jesteś tutaj</td><td><Link href={p("/")}>Pasjans 1 karta</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/spider-solitaire": {
    title: "Pasjans Pająk (Spider Solitaire) za darmo",
    description:
      "Graj za darmo w Pasjansa Pająka (Spider Solitaire) online: klasyk z 1 kolorem, a do tego 2 i 4 kolory. Sekwencje od króla do asa, cofanie i podpowiedzi.",
    name: "Pasjans Pająk",
    faq: [
      {
        q: "Czy Pająk z 1 kolorem jest łatwy?",
        a: "To najłatwiejsza odmiana Pająka. Wszystkie 104 karty to piki, więc każda karta pasująca wartością ma też właściwy kolor, a większość rozdań da się wygrać przy uważnej grze.",
      },
      {
        q: "Jak wygrać w Pasjansa Pająka?",
        a: "Ułóż w kolumnach osiem pełnych sekwencji od króla do asa. Każda ukończona sekwencja znika ze stołu, a gdy znikną wszystkie osiem, wygrywasz.",
      },
      {
        q: "Dlaczego nie mogę rozdać kolejnych kart?",
        a: "Przed rozdaniem z talii w każdej kolumnie musi leżeć co najmniej jedna karta. Połóż kartę albo sekwencję na pustej kolumnie, a potem rozdaj.",
      },
      {
        q: "Czy na pustą kolumnę można położyć dowolną kartę?",
        a: "Tak. Inaczej niż w klasycznym pasjansie, w Pająku na pustą kolumnę możesz położyć dowolną kartę albo sekwencję, nie tylko króla.",
      },
      {
        q: "Czy cofanie jest bez limitu?",
        a: "Tak. Cofnij cofa tyle ruchów, ile chcesz, łącznie z rozdaniem z talii. Działa też Ctrl+Z (lub Cmd+Z).",
      },
    ],
    body: (
      <>
        <h1>Pasjans Pająk online za darmo</h1>
        <p className="lead">
          W Pasjansa Pająka (Spider Solitaire) gra się dwiema taliami w dziesięciu kolumnach. Układaj sekwencje od króla
          do asa, a każda pełna sekwencja znika ze stołu. To wersja z 1 kolorem, idealna na początek. Chcesz więcej?
          Spróbuj <Link href={p("/spider-solitaire-2-suits")}>2 kolorów</Link> albo{" "}
          <Link href={p("/spider-solitaire-4-suits")}>4 kolorów</Link>.
        </p>

        <h2>Jak grać w Pasjansa Pająka</h2>
        <h3>Cel gry</h3>
        <p>Ułóż osiem pełnych sekwencji od króla do asa w jednym kolorze. Usuń ze stołu wszystkie osiem, a wygrasz.</p>
        <h3>Rozkład kart</h3>
        <p>
          104 karty leżą w dziesięciu kolumnach: po sześć w pierwszych czterech i po pięć w pozostałych, a odkryta jest
          tylko wierzchnia. Pozostałe 50 kart czeka w talii na pięć rozdań po dziesięć kart.
        </p>
        <GuideFigure name="spider-layout" locale="pl" />
        <h3>Zasady</h3>
        <ul>
          <li>Każdą kartę możesz położyć na karcie o jeden wyższej: 6 na 7.</li>
          <li>Sekwencję można przenieść w całości tylko wtedy, gdy jest w jednym kolorze i w dobrej kolejności. W Pająku z 1 kolorem dotyczy to wszystkich.</li>
          <li>Na pustą kolumnę możesz położyć dowolną kartę albo sekwencję.</li>
          <li>Gdy zdejmiesz karty z zakrytej karty, odwraca się ona automatycznie.</li>
          <li>Brak ruchów? Kliknij talię, żeby rozdać po jednej karcie na każdą kolumnę. Wcześniej w każdej kolumnie musi leżeć karta.</li>
          <li>Pełna sekwencja od króla do asa sama znika ze stołu.</li>
        </ul>
        <h3>Sterowanie</h3>
        <ul>
          <li>Przeciągnij kartę albo sekwencję, albo kliknij ją, a sama trafi na najlepsze miejsce.</li>
          <li><strong>Cofnij</strong> działa bez limitu, <strong>Podpowiedź</strong> pokazuje dobry ruch, a <strong>Od nowa</strong> zaczyna to samo rozdanie jeszcze raz.</li>
        </ul>

        <h2>Krótkie wskazówki</h2>
        <ol>
          <li><strong>Najpierw odkrywaj zakryte karty.</strong> To one cię blokują.</li>
          <li><strong>Wcześnie opróżnij kolumnę.</strong> To najcenniejsze miejsce w grze.</li>
          <li><strong>Uporządkuj stół przed każdym rozdaniem.</strong> Nowe karty spadną na wszystkie kolumny, więc najpierw wykonaj wszystkie ruchy.</li>
        </ol>

        <h2>1 kolor, 2 kolory czy 4 kolory?</h2>
        <p>
          Zasady są te same, zmienia się tylko liczba kolorów. Przy 1 kolorze każda pasująca karta ma też właściwy
          kolor. Przy 2 lub 4 kolorach nadal możesz położyć każdą kartę na wyższej, ale razem przenoszą się i znikają
          tylko sekwencje w jednym kolorze, więc kolory trzeba rozdzielać.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 kolor</th><th>2 kolory</th><th>4 kolory</th></tr>
          </thead>
          <tbody>
            <tr><td>Trudność</td><td>Łatwy do średniego</td><td>Wymagający</td><td>Trudny</td></tr>
            <tr><td>Graj</td><td>Ta strona</td><td><Link href={p("/spider-solitaire-2-suits")}>Pająk 2 kolory</Link></td><td><Link href={p("/spider-solitaire-4-suits")}>Pająk 4 kolory</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/spider-solitaire-2-suits": {
    title: "Pasjans Pająk 2 kolory (2 Suits) za darmo",
    description:
      "Graj za darmo w Pasjansa Pająka na 2 kolory (Spider Solitaire 2 Suits): piki i kiery, dwie talie, sekwencje od króla do asa. Cofanie bez limitu i podpowiedzi.",
    name: "Pasjans Pająk 2 kolory",
    faq: [
      {
        q: "Czym jest Pająk na 2 kolory?",
        a: "To Pająk, w którego gra się tylko pikami i kierami: po 52 karty każdego koloru. Zasady są takie same jak w Pająku z 1 kolorem, ale razem przenoszą się i znikają tylko sekwencje w jednym kolorze.",
      },
      {
        q: "Czy jest dużo trudniejszy niż 1 kolor?",
        a: "Tak. W połowie przypadków karta pasująca wartością ma zły kolor, więc sekwencje się mieszają i trzeba je porządkować. Dla wielu graczy 2 kolory to najbardziej satysfakcjonujący poziom: trudny, ale do wygrania.",
      },
      {
        q: "Czy mogę położyć kiera na pika?",
        a: "Tak, każdą kartę możesz położyć na karcie o jeden wyższej. Mieszanej sekwencji nie da się jednak przenieść w całości, a znika tylko sekwencja od króla do asa w jednym kolorze.",
      },
      {
        q: "Ile sekwencji trzeba ułożyć, żeby wygrać?",
        a: "Osiem: cztery pełne sekwencje pików i cztery kierów.",
      },
    ],
    body: (
      <>
        <h1>Pasjans Pająk na 2 kolory</h1>
        <p className="lead">
          Pająk na 2 kolory (Spider Solitaire 2 Suits) to kolejny krok po 1 kolorze: piki i kiery, dwie talie i dziesięć
          kolumn. Nadal możesz położyć każdą kartę na wyższej, ale razem przenoszą się tylko sekwencje w jednym kolorze,
          więc cała gra polega na tym, żeby trzymać kolory osobno.
        </p>

        <h2>Jak grać w Pająka na 2 kolory</h2>
        <h3>Cel gry</h3>
        <p>Ułóż osiem sekwencji od króla do asa, każdą w całości z pików albo w całości z kierów. Każda pełna sekwencja znika ze stołu.</p>
        <h3>Rozkład kart</h3>
        <p>
          104 karty (52 piki i 52 kiery) leżą w dziesięciu kolumnach: 54 na stole, z odkrytą wierzchnią kartą w każdej
          kolumnie, i 50 w talii na pięć rozdań po dziesięć kart.
        </p>
        <h3>Zasady</h3>
        <ul>
          <li>Każdą kartę możesz położyć na karcie o jeden wyższej, bez względu na kolor.</li>
          <li>Sekwencję możesz przenieść tylko wtedy, gdy jest w jednym kolorze i w dobrej kolejności.</li>
          <li>Na pustą kolumnę możesz położyć dowolną kartę albo sekwencję.</li>
          <li>Gdy utkniesz, rozdaj karty z talii; wcześniej w każdej kolumnie musi leżeć karta.</li>
          <li>Pełna sekwencja od króla do asa w jednym kolorze sama znika ze stołu.</li>
        </ul>

        <h2>Wskazówki na 2 kolory</h2>
        <ol>
          <li><strong>Układaj w tym samym kolorze, kiedy tylko się da.</strong> Kier na kierze da się potem przenieść; kier na piku nie ruszy się jako część sekwencji.</li>
          <li><strong>Porządkuj za pomocą pustych kolumn.</strong> Odłóż karty na pustą kolumnę, żeby rozplątać mieszaną sekwencję.</li>
          <li><strong>Mieszany ruch jest w porządku, jeśli odsłania kartę.</strong> Odkrycie zakrytej karty zwykle jest warte bałaganu w sekwencji.</li>
          <li><strong>Cofaj bez obaw.</strong> Wypróbuj ruch i wróć, jeśli nic nie daje.</li>
        </ol>

        <h2>Kiedy rozdawać karty z talii</h2>
        <p>
          W talii jest pięć rozdań po dziesięć kart, po jednej na kolumnę, a licznik Rozdania pokazuje, ile ich zostało.
          Rozdanie może przykryć sekwencję, którą właśnie budujesz, więc najpierw wykonaj wszystkie przydatne ruchy:
          odkryj zakryte karty, połącz sekwencje w tym samym kolorze i zapełnij każdą pustą kolumnę, bo dopóki jakaś
          jest pusta, nie możesz rozdać.
        </p>

        <h2>Inne odmiany Pająka</h2>
        <p>
          Pająk na 2 kolory to środek trzech odmian: wyraźny krok dalej niż 1 kolor, bez ciągłych zderzeń kolorów,
          jakie są przy 4. Dopiero zaczynasz przygodę z Pająkiem? Zacznij od <Link href={p("/spider-solitaire")}>1 koloru</Link>. Chcesz
          najtrudniejszej wersji? Spróbuj <Link href={p("/spider-solitaire-4-suits")}>Pasjansa Pająka na 4 kolory</Link>.
        </p>
      </>
    ),
  },

  "/spider-solitaire-4-suits": {
    title: "Pasjans Pająk 4 kolory (4 Suits) za darmo",
    description:
      "Graj za darmo w Pasjansa Pająka na 4 kolory (Spider Solitaire 4 Suits), najtrudniejszą odmianę: wszystkie cztery kolory, dwie talie i cofanie bez limitu.",
    name: "Pasjans Pająk 4 kolory",
    faq: [
      {
        q: "Jak trudny jest Pająk na 4 kolory?",
        a: "To najtrudniejsza z trzech odmian Pająka: trudniejsza niż 2 kolory i dużo trudniejsza niż 1 kolor. Najczęściej karta pasująca wartością ma zły kolor, więc sekwencje się blokują. Dobrzy gracze wygrywają sporą część rozdań, ale zdecydowanie nie wszystkie.",
      },
      {
        q: "Czy każde rozdanie Pająka na 4 kolory da się wygrać?",
        a: "Nie. Niektóre rozdania są nie do ułożenia, ale z cofaniem bez limitu wygrasz dużo więcej, niż myślisz.",
      },
      {
        q: "Czym różni się od Pająka z 1 kolorem?",
        a: "Tylko kartami. Pająk na 4 kolory używa dwóch zwykłych talii, a Pająk z 1 kolorem 104 pików. Zasady są te same, ale razem przenoszą się i znikają tylko sekwencje w jednym kolorze.",
      },
      {
        q: "Ile sekwencji trzeba ułożyć, żeby wygrać?",
        a: "Osiem pełnych sekwencji, po dwie w każdym kolorze.",
      },
    ],
    body: (
      <>
        <h1>Pasjans Pająk na 4 kolory</h1>
        <p className="lead">
          Pająk na 4 kolory (Spider Solitaire 4 Suits) to pełne wyzwanie: dwie zwykłe talie, wszystkie cztery kolory i
          dziesięć kolumn. Liczy się każdy ruch, a wygrane rozdanie Pająka na 4 kolory to powód do dumy.
        </p>

        <h2>Jak grać w Pająka na 4 kolory</h2>
        <h3>Cel gry</h3>
        <p>Ułóż osiem sekwencji od króla do asa, każdą w jednym kolorze. Każda pełna sekwencja znika ze stołu.</p>
        <h3>Rozkład kart</h3>
        <p>
          Dwie potasowane talie: 54 karty w dziesięciu kolumnach z odkrytą wierzchnią kartą i 50 w talii na pięć rozdań
          po dziesięć kart.
        </p>
        <h3>Co zmieniają cztery kolory</h3>
        <p>
          Obowiązują zasady <Link href={p("/spider-solitaire-2-suits")}>Pająka na 2 kolory</Link>: każdą kartę możesz położyć na karcie o jeden wyższej, a na pustą kolumnę dowolną kartę albo sekwencję. Inne są karty. Przy dwóch zwykłych taliach trzy z czterech kart pasujących wartością mają zły kolor, więc szybko powstają mieszane sekwencje. Nie da się ich przenieść w całości, a ze stołu znika tylko sekwencja od króla do asa w jednym kolorze.
        </p>

        <h2>Wskazówki na 4 kolory</h2>
        <ol>
          <li><strong>Puste kolumny to podstawa.</strong> Przy czterech kolorach potrzebujesz ich, żeby rozplątywać mieszane sekwencje. Zrób jedną wcześnie i traktuj ją jak warsztat.</li>
          <li><strong>Najpierw ten sam kolor.</strong> Gdy pasują dwie karty, zawsze wybieraj tę w tym samym kolorze.</li>
          <li><strong>Nie rozdawaj za wcześnie.</strong> Każde rozdanie przykrywa kolumny dziesięcioma nowymi kartami. Najpierw wykonaj wszystkie przydatne ruchy.</li>
          <li><strong>Myśl kilka ruchów naprzód i cofaj.</strong> Z cofaniem bez limitu Pająk na 4 kolory przestaje być grą losową i staje się łamigłówką.</li>
        </ol>

        <h2>Plan na wygraną w Pająku na 4 kolory</h2>
        <ol>
          <li><strong>Otwarcie:</strong> odkryj jak najwięcej zakrytych kart i postaraj się opróżnić kolumnę przed pierwszym rozdaniem.</li>
          <li><strong>Środek gry:</strong> używaj pustych kolumn, żeby rozplątywać mieszane sekwencje i układać je na nowo w jednym kolorze.</li>
          <li><strong>Przed każdym rozdaniem:</strong> zostaw mieszane sekwencje tam, gdzie najmniej przeszkadzają, bo zaraz spadnie na nie dziesięć nowych kart.</li>
          <li><strong>Końcówka:</strong> gdy talia się skończy, każda ukończona sekwencja zwalnia miejsce. Najpierw domykaj kolory, którym brakuje najmniej.</li>
        </ol>

        <h2>Inne odmiany Pająka</h2>
        <p>
          Wolisz coś łagodniejszego? Zagraj na <Link href={p("/spider-solitaire-2-suits")}>2 kolory</Link> albo w
          klasycznego <Link href={p("/spider-solitaire")}>Pająka z 1 kolorem</Link>.
        </p>
      </>
    ),
  },

  "/freecell": {
    title: "FreeCell – pasjans online za darmo",
    description:
      "Graj za darmo we FreeCell (FreeCell Solitaire): wszystkie 52 karty odkryte, cztery wolne komórki i prawie każde rozdanie do wygrania. Bez pobierania, bez konta.",
    name: "FreeCell",
    faq: [
      {
        q: "Czy to ten sam FreeCell co w Windows?",
        a: "Tak. FreeCell zyskał sławę pod tą nazwą dzięki Windows, a zasady są dokładnie takie same.",
      },
      {
        q: "Czy każde rozdanie FreeCell da się wygrać?",
        a: "Prawie każde. Praktycznie każde rozdanie da się wygrać z dobrym planem; z pierwszych 32 000 rozdań Microsoftu tylko jednego nigdy nie udało się rozwiązać.",
      },
      {
        q: "Ile kart mogę przenieść naraz?",
        a: "Tyle, ile dałoby się przenieść pojedynczo z pomocą wolnych komórek i pustych kolumn: (wolne komórki + 1) × 2 za każdą pustą kolumnę. Zolitaire pozwala przeciągnąć całą sekwencję, jeśli się zmieści.",
      },
      {
        q: "Co można położyć w wolnej komórce?",
        a: "Dowolną pojedynczą kartę. Wolne komórki to tymczasowe miejsca postojowe: użyj jednej, żeby dostać się do karty pod spodem, a potem zagraj odłożoną kartę dalej.",
      },
      {
        q: "Dlaczego karty same trafiają na stosy końcowe?",
        a: "Karty odkładają się automatycznie, gdy w kolumnach nie mogą się już do niczego przydać. Oszczędza to kliknięć i nigdy nie kosztuje cię ruchu.",
      },
      {
        q: "Czy mogę grać we FreeCell z mniejszą liczbą wolnych komórek?",
        a: "Tak. Zakładkami nad stołem przełączasz między czterema, trzema, dwiema i jedną wolną komórką. Zasady się nie zmieniają, ale każda komórka mniej sprawia, że gra jest trudniejsza.",
      },
      {
        q: "Czy FreeCell to to samo co pasjans?",
        a: "To pasjans, ale inny niż Klondike: wszystkie karty są odkryte, nie ma talii, a do dyspozycji masz cztery wolne komórki. Wynik zależy niemal wyłącznie od umiejętności.",
      },
    ],
    body: (
      <>
        <h1>FreeCell online za darmo</h1>
        <p className="lead">
          FreeCell (FreeCell Solitaire), znany z Windows, to pasjans, w którym nic nie jest ukryte. Wszystkie 52 karty
          leżą odkryte, a cztery wolne komórki dają ci pole manewru. Prawie każde rozdanie da się wygrać, więc każda gra
          to łamigłówka z rozwiązaniem.
        </p>

        <h2>Jak grać we FreeCell</h2>
        <h3>Cel gry</h3>
        <p>Przenieś wszystkie 52 karty na cztery stosy końcowe, według koloru, od asa do króla.</p>
        <h3>Rozkład kart</h3>
        <p>
          Wszystkie karty leżą odkryte w ośmiu kolumnach: po siedem w pierwszych czterech i po sześć w pozostałych.
          Cztery wolne komórki i cztery stosy końcowe są na początku puste.
        </p>
        <GuideFigure name="freecell-layout" locale="pl" />
        <h3>Zasady</h3>
        <ul>
          <li>W kolumnach układasz karty malejąco, na przemian czerwone i czarne: czerwoną 8 na czarną 9.</li>
          <li>Dowolna pojedyncza karta może trafić do pustej wolnej komórki.</li>
          <li>Na pustą kolumnę możesz położyć dowolną kartę albo sekwencję.</li>
          <li>Stosy końcowe układa się według koloru, od asa do króla.</li>
          <li>Sekwencję możesz przenieść naraz, jeśli masz dość wolnych komórek i pustych kolumn, żeby przenieść ją karta po karcie.</li>
        </ul>
        <h3>Sterowanie</h3>
        <ul>
          <li>Przeciągaj karty albo kliknij kartę, a sama trafi na najlepsze miejsce.</li>
          <li><strong>Cofnij</strong> działa bez limitu, <strong>Podpowiedź</strong> proponuje ruch, a <strong>Od nowa</strong> zaczyna rozdanie jeszcze raz.</li>
        </ul>

        <h2>Krótkie wskazówki</h2>
        <ol>
          <li><strong>Popatrz, zanim ruszysz.</strong> Znajdź asy i zaplanuj, jak je uwolnić.</li>
          <li><strong>Trzymaj wolne komórki puste.</strong> Każda zajęta komórka skraca sekwencje, które możesz przenieść naraz.</li>
          <li><strong>Opróżnij kolumnę.</strong> Jest warta więcej niż dwie wolne komórki.</li>
        </ol>

        <h2>Czy FreeCell jest trudny?</h2>
        <p>
          FreeCell szybko się poznaje i daje jedne z najlepszych szans na wygraną spośród wszystkich pasjansów: prawie
          każde rozdanie da się ułożyć. Trudne jest planowanie. Jeden nieprzemyślany ruch na początku może zapełnić
          komórki i zaprowadzić cię w ślepy zaułek. Jeśli lubisz takie wyzwania, spróbuj potem{" "}
          <Link href={p("/spider-solitaire-2-suits")}>Pająka na 2 kolory</Link>.
        </p>

        <h2>Ile wolnych komórek: 4, 3, 2 czy 1?</h2>
        <p>
          Klasyczny FreeCell ma cztery wolne komórki. Jeśli zabierzesz kilka, ta sama gra robi się wyraźnie trudniejsza:
          możesz przenieść naraz mniej kart i masz mniej miejsca na porządkowanie kolumn. Przełączasz się zakładkami nad
          stołem.
        </p>
        <table className="compare">
          <thead>
            <tr><th>Wolne komórki</th><th>Trudność</th><th>Graj</th></tr>
          </thead>
          <tbody>
            <tr><td>4</td><td>Klasyka: prawie każde rozdanie do wygrania</td><td>Ta strona</td></tr>
            <tr><td>3</td><td>Trochę trudniej, większość rozdań do wygrania</td><td><Link href={p("/freecell-3-cells")}>FreeCell 3 komórki</Link></td></tr>
            <tr><td>2</td><td>Trudno: wiele rozdań do wygrania, ale nie wszystkie</td><td><Link href={p("/freecell-2-cells")}>FreeCell 2 komórki</Link></td></tr>
            <tr><td>1</td><td>Dla ekspertów: wielu rozdań nie da się wygrać</td><td><Link href={p("/freecell-1-cell")}>FreeCell 1 komórka</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/freecell-3-cells": {
    title: "FreeCell 3 komórki (3 Cells) – graj za darmo",
    description:
      "Graj za darmo we FreeCell z 3 wolnymi komórkami (3 Cells): o jedną mniej niż w klasyku, więc liczy się każdy ruch. Cofanie bez limitu i podpowiedzi, bez konta.",
    name: "FreeCell 3 komórki",
    faq: [
      {
        q: "Jak trudny jest FreeCell z 3 wolnymi komórkami?",
        a: "Tylko trochę trudniejszy niż klasyczny FreeCell. Większość rozdań nadal da się wygrać, ale masz mniej pola manewru, a błędy w otwarciu ważą więcej.",
      },
      {
        q: "Dlaczego mogę przenieść naraz mniej kart?",
        a: "Bo sekwencja wędruje karta po karcie przez wolne komórki. Z trzema komórkami i bez pustej kolumny to najwyżej cztery karty; każda karta zaparkowana w komórce zmniejsza tę liczbę.",
      },
      {
        q: "Czy moje gry z 3 komórkami liczą się osobno?",
        a: "Tak. Każda odmiana FreeCell ma własne statystyki rozegranych i wygranych gier, więc twój wynik w klasycznym FreeCell pozostaje nietknięty.",
      },
      {
        q: "Czy mogę wrócić do 4 komórek?",
        a: "W każdej chwili. Zakładkami nad stołem przełączasz na cztery, trzy, dwie albo jedną wolną komórkę.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 3 komórki</h1>
        <p className="lead">
          Klasyczny FreeCell, tylko z jedną wolną komórką mniej. To najłagodniejszy krok poza oryginał: większość rozdań
          nadal da się wygrać, ale nie ma już zapasu na nieuważny ruch, a najpóźniej w środku gry poczujesz, że brakuje
          ci komórki.
        </p>

        <h2>Czym FreeCell 3 komórki różni się od zwykłego FreeCell</h2>
        <p>
          Rozdanie, osiem kolumn i wszystkie zasady pochodzą bez zmian z klasycznego FreeCell; nowe jest tylko to, że
          masz trzy wolne komórki zamiast czterech. Ta jedna komórka znaczy więcej, niż się wydaje, bo ogranicza
          długość sekwencji, które możesz przenieść jednym ruchem. Nie znasz jeszcze gry? Zasady znajdziesz na stronie{" "}
          <Link href={p("/freecell")}>FreeCell</Link>.
        </p>

        <h2>Ile kart przeniesiesz z 3 komórkami?</h2>
        <p>
          Sekwencję możesz przenieść w całości tylko wtedy, gdy dałoby się ją też przełożyć pojedynczo przez puste
          komórki i kolumny. Z trzema wolnymi komórkami to najwyżej tyle kart na inną kolumnę:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Puste kolumny</th><th>Kart w jednym ruchu</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>4</td></tr>
            <tr><td>1</td><td>8</td></tr>
            <tr><td>2</td><td>16</td></tr>
            <tr><td>3</td><td>32</td></tr>
          </tbody>
        </table>
        <p>Każda karta leżąca w komórce obniża te wartości.</p>

        <h2>Strategia z 3 komórkami</h2>
        <ol>
          <li><strong>Przed każdym długim ruchem policz komórki.</strong> Bez pustej kolumny sekwencja z czterech kart potrzebuje wszystkich trzech wolnych komórek. Jeśli leży tam choć jedna karta, ruch się nie uda.</li>
          <li><strong>Nie parkuj karty, której szybko się nie pozbędziesz.</strong> W klasycznym FreeCell karta, która utknęła w komórce, przeszkadza; przy trzech komórkach zabiera ci jedną trzecią miejsca.</li>
          <li><strong>Wcześnie pracuj na pustą kolumnę.</strong> Podwaja długość sekwencji, które możesz przenieść, i z nawiązką wyrównuje brak komórki.</li>
          <li><strong>Najpierw uwalniaj asy i dwójki.</strong> To niskie karty głęboko w długich kolumnach zapychają komórki; wykop je przed wszystkim innym.</li>
        </ol>

        <h2>Czy FreeCell 3 komórki da się wygrać?</h2>
        <p>
          Większość rozdań FreeCell 3 komórki da się ułożyć. Różnicę względem klasyka poczujesz w środku gry, gdy długie
          sekwencje muszą się przenieść, a przez brakującą komórkę trzeba je dzielić na mniejsze ruchy. Jeśli zwykły
          FreeCell wygrywasz bez trudu, to naturalne następne wyzwanie.
        </p>

        <h2>Inne gry FreeCell</h2>
        <p>
          Zagraj w <Link href={p("/freecell")}>klasyczny FreeCell</Link> z czterema wolnymi komórkami albo spróbuj{" "}
          <Link href={p("/freecell-2-cells")}>2 komórek</Link> i <Link href={p("/freecell-1-cell")}>1 komórki</Link>.
        </p>
      </>
    ),
  },

  "/freecell-2-cells": {
    title: "FreeCell 2 komórki (2 Cells) – pasjans za darmo",
    description:
      "FreeCell z 2 wolnymi komórkami (2 Cells) za darmo: o połowę mniej miejsca niż w klasyku, prawdziwy test planowania. Cofanie i podpowiedzi, bez pobierania.",
    name: "FreeCell 2 komórki",
    faq: [
      {
        q: "Czy każde rozdanie FreeCell 2 komórki da się wygrać?",
        a: "Nie. Większość wymaga jasnego planu od pierwszego ruchu, a w niektórych niskie karty leżą tak głęboko, że z dwiema komórkami ich nie dosięgniesz, cokolwiek zrobisz.",
      },
      {
        q: "Jak najlepiej zacząć z 2 komórkami?",
        a: "Znajdź kolumnę, którą opróżnisz najmniejszą liczbą ruchów, zwłaszcza jeśli kryje asy albo dwójki. Wcześnie opróżniona kolumna jest warta więcej niż obie wolne komórki.",
      },
      {
        q: "Ile kart mogę przenieść naraz z 2 komórkami?",
        a: "Do trzech bez pustej kolumny, sześć z jedną pustą kolumną i dwanaście z dwiema.",
      },
      {
        q: "Czy 2 komórki są trudniejsze niż 3?",
        a: "Tak, i to wyraźnie. Z trzema komórkami większość rozdań da się wygrać; z dwiema musisz myśleć dużo dalej naprzód.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 2 komórki</h1>
        <p className="lead">
          FreeCell z połową zwykłego miejsca na parkowanie. Przy dwóch wolnych komórkach nieudanego otwarcia nie uratujesz
          przekładaniem kart tam i z powrotem: musisz przeczytać rozdanie, zdecydować, którą kolumnę opróżnisz najpierw,
          i trzymać się planu. Wiele rozdań i tak da się wygrać, ale nie wszystkie.
        </p>

        <h2>Czym FreeCell 2 komórki różni się od oryginału</h2>
        <p>
          Poza wolnymi komórkami wszystko jest jak w klasycznym FreeCell: to samo rozdanie, te same osiem kolumn, te same
          zasady. Dwie komórki zamiast czterech to o połowę mniej miejsca na porządkowanie kolumn i krótsze sekwencje,
          które możesz przenosić. Jeśli chcesz najpierw poznać podstawy, przeczytaj je na{" "}
          <Link href={p("/freecell")}>stronie FreeCell</Link>.
        </p>

        <h2>Ile kart przeniesiesz z 2 komórkami?</h2>
        <p>
          Kilka kart naraz możesz przenieść tylko wtedy, gdy dałoby się to zrobić też karta po karcie przez puste
          komórki i kolumny. Przy dwóch wolnych komórkach daje to takie maksymalne wartości dla ruchu na inną kolumnę:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Puste kolumny</th><th>Najwięcej kart w ruchu</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>3</td></tr>
            <tr><td>1</td><td>6</td></tr>
            <tr><td>2</td><td>12</td></tr>
            <tr><td>3</td><td>24</td></tr>
          </tbody>
        </table>
        <p>Gdy zajmiesz jedną z komórek, te liczby spadają.</p>

        <h2>Strategia z 2 komórkami</h2>
        <ol>
          <li><strong>Wybierz kolumnę do opróżnienia i doprowadź to do końca.</strong> Przy dwóch komórkach pusta kolumna jest twoim prawdziwym warsztatem: daje więcej niż obie komórki razem. Wybierz najkrótszą kolumnę albo tę, w której kryje się najwięcej niskich kart.</li>
          <li><strong>Jak najdłużej trzymaj jedną komórkę wolną.</strong> Gdy obie są zajęte, przenosisz już tylko pojedyncze karty, a gra może utknąć w kilka ruchów.</li>
          <li><strong>Długie sekwencje buduj tylko tam, gdzie mogą zostać.</strong> Sekwencję z pięciu kart przeniesiesz z dwiema komórkami tylko z pomocą pustej kolumny. Układaj je więc na kolumnach, których potem nie trzeba ruszać.</li>
          <li><strong>Cofaj wcześnie, nie dopiero na końcu.</strong> Gdy obie komórki są zajęte i żadna karta nie może trafić na stosy końcowe, wróć do ruchu, który zajął drugą komórkę, i spróbuj innej drogi.</li>
        </ol>

        <h2>Czy FreeCell 2 komórki da się wygrać?</h2>
        <p>
          We FreeCell 2 komórki gra się jak w osobną grę: wiele partii da się wygrać rozważną grą, ale niektórych nie, bo po
          prostu brakuje miejsca, żeby wykopać potrzebne karty. To nagroda dla tych, którzy lubią zaplanować całą
          partię już przy pierwszym spojrzeniu na stół.
        </p>

        <h2>Więcej odmian FreeCell</h2>
        <p>
          Wróć do <Link href={p("/freecell")}>klasycznego FreeCell</Link> z czterema wolnymi komórkami albo spróbuj{" "}
          <Link href={p("/freecell-3-cells")}>3 komórek</Link> i <Link href={p("/freecell-1-cell")}>1 komórki</Link>.
        </p>
      </>
    ),
  },

  "/freecell-1-cell": {
    title: "FreeCell 1 komórka (1 Cell) – dla ekspertów",
    description:
      "FreeCell z jedną wolną komórką (1 Cell) za darmo: najtrudniejsza odmiana, dla ekspertów. To samo rozdanie, te same zasady. Cofanie i podpowiedzi w zestawie.",
    name: "FreeCell 1 komórka",
    faq: [
      {
        q: "Czy FreeCell z 1 komórką da się wygrać?",
        a: "Niektóre rozdania tak, przy bardzo dokładnej grze, ale wielu w ogóle nie. To raczej wyzwanie dla doświadczonych niż gra na odprężenie.",
      },
      {
        q: "Ile kart mogę przenieść naraz z 1 komórką?",
        a: "Dwie bez pustej kolumny, cztery z jedną pustą kolumną. Gdy komórka jest zajęta, bez pustej kolumny przenosisz już tylko pojedyncze karty.",
      },
      {
        q: "Czy FreeCell z 1 komórką to najtrudniejsza odmiana?",
        a: "Z czterech odmian na Zolitaire tak. Najłatwiejszy jest klasyczny FreeCell z czterema komórkami, potem 3, 2 i 1 komórka.",
      },
      {
        q: "Od czego zacząć, jeśli 1 komórka jest za trudna?",
        a: "Zakładkami nad stołem wybierz najpierw FreeCell 2 komórki albo 3 komórki i wróć, gdy zaczniesz tam regularnie wygrywać.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 1 komórka</h1>
        <p className="lead">
          Najtrudniejszy FreeCell: jedna wolna komórka i żadnego innego zapasu. Prawie każdy ruch trzeba zaplanować z
          wyprzedzeniem, wielu rozdań w ogóle nie da się wygrać, a zwycięstwo tutaj to prawdziwe osiągnięcie. Ta odmiana
          jest dla tych, którzy znają klasyczną grę na wylot.
        </p>

        <h2>FreeCell 1 komórka a klasyczny FreeCell</h2>
        <p>
          Rozdanie i zasady są takie jak w klasycznym FreeCell; zmienia się tylko liczba wolnych komórek, z czterech na
          jedną. Nie chodzi już o zarządzanie miejscem, tylko o znalezienie dokładnie takiej kolejności ruchów, która
          utrzyma to jedno miejsce wolne. Pełne zasady znajdziesz na stronie{" "}
          <Link href={p("/freecell")}>FreeCell</Link>.
        </p>

        <h2>Ile kart przeniesiesz z 1 komórką?</h2>
        <p>
          To, czy sekwencję można przenieść w całości, zależy od tego, czy dałoby się ją też przełożyć pojedynczo
          przez puste komórki i kolumny. Z jedną wolną komórką to najwyżej tyle kart na inną kolumnę:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Puste kolumny</th><th>Kart naraz</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>2</td></tr>
            <tr><td>1</td><td>4</td></tr>
            <tr><td>2</td><td>8</td></tr>
            <tr><td>3</td><td>16</td></tr>
          </tbody>
        </table>
        <p>Jeśli w komórce leży już karta, wartości są mniejsze.</p>

        <h2>Strategia z 1 komórką</h2>
        <ol>
          <li><strong>Traktuj komórkę jako przystanek, nie magazyn.</strong> Odkładaj do niej kartę tylko wtedy, gdy od razu umożliwia ruch, i zawczasu zaplanuj, jak ją stamtąd wyjmiesz.</li>
          <li><strong>Puste kolumny decydują o wszystkim.</strong> Przy jednej komórce pusta kolumna to twoje jedyne prawdziwe miejsce pracy. Większość wygranych zaczyna się od wczesnego opróżnienia kolumny i utrzymania jej wolnej.</li>
          <li><strong>Najpierw przeczytaj całe rozdanie.</strong> Sprawdź, gdzie są zakopane asy i dwójki, i policz, ile kart leży nad każdym z nich. Zacznij od kolumny, która odsłoni najwięcej.</li>
          <li><strong>Sprawdzaj warianty z pomocą cofania.</strong> Rozegraj ciąg ruchów do końca, a potem wróć do ostatniej prawdziwej decyzji. Właśnie tak rozwiązuje się rozdania z jedną komórką.</li>
        </ol>

        <h2>Czy FreeCell 1 komórka da się wygrać?</h2>
        <p>
          FreeCell 1 komórka to łamigłówka dla ekspertów. Niektóre rozdania rozgryziesz dokładną grą, ale wielu nie da
          się ułożyć, nieważne, jak dobrze grasz. Jeśli po kilku próbach rozdanie wydaje się beznadziejne, może takie
          właśnie jest: zacznij nowe albo rozgrzej się na 2 lub 3 komórkach.
        </p>

        <h2>Inne gry FreeCell</h2>
        <p>
          Zagraj w <Link href={p("/freecell")}>klasyczny FreeCell</Link> z czterema wolnymi komórkami albo zejdź poziom
          niżej, do <Link href={p("/freecell-3-cells")}>3 komórek</Link> lub{" "}
          <Link href={p("/freecell-2-cells")}>2 komórek</Link>.
        </p>
      </>
    ),
  },

  "/pyramid-solitaire": {
    title: "Pasjans Piramida (Pyramid Solitaire) za darmo",
    description:
      "Graj za darmo w Piramidę (Pyramid Solitaire): łącz w pary karty o sumie 13, żeby rozebrać piramidę, z 1, 3 albo nieograniczoną liczbą przejść przez talię.",
    name: "Pasjans Piramida",
    faq: [
      {
        q: "Które karty dają razem 13?",
        a: "As (1) i dama (12), 2 i walet (11), 3 i 10, 4 i 9, 5 i 8, 6 i 7. Król sam w sobie jest wart 13 i znika bez pary.",
      },
      {
        q: "Ile mam przejść przez talię?",
        a: "Ty decydujesz: 1 przejście, 3 przejścia (zwykła zasada) albo bez limitu, w zakładkach nad stołem.",
      },
      {
        q: "Czy muszę opróżnić talię, żeby wygrać?",
        a: "Nie. Wygrywasz, gdy znikną wszystkie 28 kart piramidy.",
      },
      {
        q: "Czy Piramida jest trudna?",
        a: "To jeden z trudniejszych pasjansów, zwłaszcza z jednym przejściem przez talię. Bez limitu przejść da się wygrać dużo więcej rozdań.",
      },
      {
        q: "Czy każde rozdanie Piramidy da się wygrać?",
        a: "Nie. W niektórych rozdaniach karta zakrywa jedyne karty, z którymi mogłaby utworzyć parę, i nic tego nie zmieni. Cofanie i więcej przejść pomagają wygrywać częściej, ale nie zawsze.",
      },
    ],
    body: (
      <>
        <h1>Pasjans Piramida online za darmo</h1>
        <p className="lead">
          Pasjans Piramida (Pyramid Solitaire) jest szybki, prosty i zaskakująco podstępny: usuwaj pary kart, które
          razem dają 13, aż piramida zniknie. Wybierz 1, 3 albo nieograniczoną liczbę przejść przez talię.
        </p>

        <h2>Jak grać w Piramidę</h2>
        <h3>Cel gry</h3>
        <p>Usuń wszystkie 28 kart piramidy.</p>
        <h3>Rozkład kart</h3>
        <p>
          28 kart leży odkrytych w piramidzie z siedmiu rzędów, a każda karta zachodzi na dwie karty z rzędu powyżej.
          Pozostałe 24 karty tworzą talię.
        </p>
        <GuideFigure name="pyramid-layout" locale="pl" />
        <h3>Zasady</h3>
        <ul>
          <li>Usuń dwie wolne karty, które razem dają 13. As jest wart 1, walet 11, a dama 12.</li>
          <li>Król jest wart 13, więc usuwasz go samego.</li>
          <li>Karta piramidy jest wolna, gdy nie leży na niej już żadna inna karta.</li>
          <li>Kliknij talię, żeby odkryć kartę na stos kart odkrytych. Wierzchnia karta z tego stosu może utworzyć parę z wolną kartą piramidy.</li>
          <li>Gdy talia się skończy, odwróć karty odkryte, jeśli zostały ci jeszcze przejścia.</li>
        </ul>
        <h3>Sterowanie</h3>
        <ul>
          <li>Kliknij dwie karty, żeby usunąć je jako parę, albo przeciągnij jedną na drugą. Kliknij króla, żeby go usunąć.</li>
          <li><strong>Cofnij</strong> działa bez limitu, a <strong>Podpowiedź</strong> wskazuje parę.</li>
        </ul>

        <h2>Krótkie wskazówki</h2>
        <ol>
          <li><strong>Wybieraj pary, które odsłaniają nowe karty.</strong> Para z piramidy jest warta więcej niż para z kartą odkrytą z talii.</li>
          <li><strong>Pracuj po obu stronach.</strong> Każdą kartę blokują dwie karty z rzędu niżej, które na nią zachodzą.</li>
          <li><strong>Zapamiętaj talię.</strong> W każdym przejściu karty wychodzą w tej samej kolejności.</li>
          <li><strong>Zachowaj kartę odkrytą, jeśli możesz.</strong> Jeśli jej para w piramidzie zaraz się uwolni, poczekaj na nią.</li>
        </ol>

        <h2>1 przejście, 3 przejścia czy bez limitu</h2>
        <ul>
          <li><strong>1 przejście:</strong> przechodzisz przez talię tylko raz. Najsurowsza zasada i najtrudniej wygrać.</li>
          <li><strong>3 przejścia:</strong> karty odkryte odwracasz dwa razy, czyli trzy razy przechodzisz przez talię. Zwykła zasada.</li>
          <li><strong>Bez limitu:</strong> odwracasz karty odkryte tyle razy, ile chcesz. Najspokojniejsza gra i najlepsza do nauki.</li>
        </ul>

        <h2>Dlaczego niektórych rozdań nie da się wygrać</h2>
        <p>
          Piramida to gra ukrytych blokad. Karta utyka na dobre, gdy sama zakrywa karty, z którymi mogłaby utworzyć parę:
          na przykład 6 zachodząca na dwie siódemki, gdy pozostałe dwie siódemki już zniknęły. Żadne przejście przez talię jej
          nie uwolni. Dlatego kolejność usuwania par jest tak ważna: zanim usuniesz parę, sprawdź, które karty odsłoni i
          czy ich pary są jeszcze w grze.
        </p>

        <h2>Pary o sumie 13</h2>
        <table className="compare">
          <thead>
            <tr><th>Karta</th><th>Pasuje do</th></tr>
          </thead>
          <tbody>
            <tr><td>As (1)</td><td>Dama (12)</td></tr>
            <tr><td>2</td><td>Walet (11)</td></tr>
            <tr><td>3</td><td>10</td></tr>
            <tr><td>4</td><td>9</td></tr>
            <tr><td>5</td><td>8</td></tr>
            <tr><td>6</td><td>7</td></tr>
            <tr><td>Król (13)</td><td>Usuwany sam</td></tr>
          </tbody>
        </table>
        <p>
          Lubisz łączyć w pary? Spróbuj <Link href={p("/mahjong")}>Mahjonga</Link>. Wolisz coś szybszego? Zagraj w <Link href={p("/tripeaks-solitaire")}>Pasjansa TriPeaks</Link>: odkładaj karty o jeden wyżej lub niżej i rozbierz trzy szczyty.
        </p>
      </>
    ),
  },

  "/spades": {
    title: "Spades (Pik) – gra karciana online za darmo",
    description:
      "Graj za darmo w Spades (Pik) online z komputerowym partnerem przeciwko dwóm rywalom. Deklaruj lewy, weź je i graj do 250 albo 500 punktów. Bez rejestracji.",
    name: "Spades",
    faq: [
      {
        q: "Co znaczy Spades?",
        a: "Spades to po angielsku piki, czyli kolor, który w tej grze jest zawsze atutem. W Polsce gra też jest znana pod angielską nazwą.",
      },
      {
        q: "Co znaczy deklaracja 0?",
        a: "Deklaracja 0 (Nil) to zakład, że nie weźmiesz ani jednej lewy. Jeśli się uda, twoja drużyna dostaje +100; jeśli weźmiesz choć jedną, traci 100.",
      },
      {
        q: "Czym są nadróbki?",
        a: "To lewy, które twoja drużyna bierze ponad swoją deklarację (po angielsku bags). Każda jest warta 1 punkt, ale co 10 nadróbek drużyna traci 100 punktów.",
      },
      {
        q: "Kto jest moim partnerem?",
        a: "Gracz, który siedzi naprzeciwko ciebie. Przyciskiem Postacie wybierzesz, kto siedzi na którym miejscu.",
      },
      {
        q: "Kiedy mogę wyjść pikiem?",
        a: "Dopiero gdy piki zostały otwarte (ktoś zagrał pika do innego koloru) albo gdy masz już tylko piki.",
      },
      {
        q: "Czy mogę grać z innymi ludźmi?",
        a: "Jeszcze nie. Grasz z komputerowym partnerem przeciwko dwóm komputerowym rywalom.",
      },
      {
        q: "Ile punktów potrzeba, żeby wygrać w Spades?",
        a: "Standardowa gra toczy się do 500 punktów, krótsza do 250. Jeśli obie drużyny przekroczą cel w tym samym rozdaniu, wygrywa wyższy wynik; przy remisie gra toczy się dalej.",
      },
      {
        q: "Czy mogę zadeklarować Blind Nil?",
        a: "Nie. Blind Nil (deklaracja Nil przed obejrzeniem swoich kart) to domowa zasada niektórych stolików. Tutaj jest tylko zwykły Nil.",
      },
    ],
    body: (
      <>
        <h1>Spades (Pik) online za darmo</h1>
        <p className="lead">
          Spades (Pik) to klasyczna gra karciana dla par: zadeklaruj, ile lew weźmiecie z partnerem, i wypełnijcie
          deklarację. Piki są zawsze atutem. Grasz z komputerowym partnerem przeciwko dwóm rywalom, do 250 albo 500
          punktów.
        </p>

        <h2>Jak grać w Spades</h2>
        <h3>Cel gry</h3>
        <p>Jako pierwsza drużyna dojdź do 500 punktów (albo 250 w krótkiej grze), wypełniając swoje deklaracje.</p>

        <h3>Karty i atut</h3>
        <p>
          Zwykła talia 52 kart, po 13 dla każdego gracza. As jest najwyższą kartą, 2 najniższą. Piki są zawsze atutem:
          każdy pik bije każdą kartę innego koloru.
        </p>

        <h3>Deklaracja</h3>
        <ul>
          <li>Każdy dostaje 13 kart i deklaruje, ile lew spodziewa się wziąć, od 0 do 13.</li>
          <li>Twoja deklaracja i deklaracja partnera razem tworzą kontrakt drużyny.</li>
          <li>Deklaracja 0 (Nil) to zakład, że nie weźmiesz żadnej lewy: +100, jeśli się uda, −100, jeśli nie.</li>
        </ul>
        <h3>Rozgrywka</h3>
        <ul>
          <li>Dokładaj do koloru wyjścia, jeśli możesz. Jeśli nie, zagraj dowolną kartę, także pika.</li>
          <li>Najwyższy pik bierze lewę; jeśli nikt nie zagrał pika, bierze ją najwyższa karta w kolorze wyjścia.</li>
          <li>Pikiem nie można wyjść, dopóki piki nie zostały otwarte, chyba że masz już tylko piki.</li>
        </ul>
        <h3>Punktacja</h3>
        <ul>
          <li>Wypełniona deklaracja: 10 punktów za każdą zadeklarowaną lewę, +1 za każdą nadróbkę.</li>
          <li>Niewypełniona deklaracja: −10 punktów za każdą zadeklarowaną lewę.</li>
          <li>Co 10 nadróbek: −100.</li>
        </ul>

        <h2>Przykłady punktacji</h2>
        <table className="compare">
          <thead>
            <tr><th>Twoja drużyna</th><th>Punkty</th></tr>
          </thead>
          <tbody>
            <tr><td>Deklaruje 5 (3 + 2) i bierze 7 lew</td><td>+52 i 2 nadróbki</td></tr>
            <tr><td>Deklaruje 6 i bierze 5 lew</td><td>−60</td></tr>
            <tr><td>Deklarujesz Nil i nie bierzesz lewy; partner deklaruje 4 i bierze 4</td><td>+140</td></tr>
            <tr><td>Deklarujesz Nil, ale bierzesz 2; partner deklaruje 4 i bierze 4</td><td>−58 i 2 nadróbki</td></tr>
          </tbody>
        </table>
        <p>Lewy gracza z deklaracją Nil nigdy nie liczą się do deklaracji partnera. Stają się tylko nadróbkami.</p>

        <h2>Jak przebiega rozdanie</h2>
        <p>
          Rozdający zmienia się co rozdanie, przesuwając się o jedno miejsce w lewo. Gracz po lewej stronie rozdającego
          deklaruje pierwszy, potem pozostali po kolei, a ten sam gracz wychodzi do pierwszej lewy.
        </p>

        <h2>Krótkie wskazówki</h2>
        <ol>
          <li><strong>Policz pewne lewy.</strong> Asy, dobrze chronione króle i wysokie piki.</li>
          <li><strong>Pomagaj partnerowi.</strong> Gdy deklaruje wysoko, nie zabieraj mu lew; gdy deklaruje 0, osłaniaj go.</li>
          <li><strong>Po wypełnieniu deklaracji graj nisko.</strong> Dodatkowe lewy zamieniają się w nadróbki.</li>
          <li><strong>Pilnuj liczby nadróbek.</strong> Przy 7 albo 8 lepiej zadeklaruj jedną lewę więcej, niż ryzykować karę.</li>
        </ol>
        <p>
          Wolisz grę każdy na każdego? Zagraj w <Link href={p("/hearts")}>Kierki</Link>.
        </p>
      </>
    ),
  },

  "/hearts": {
    title: "Kierki (Hearts) – gra w karty online za darmo",
    description:
      "Graj za darmo w Kierki (Hearts) z trzema komputerowymi rywalami. Oddaj trzy karty, unikaj kierów i damy pik albo zbierz wszystkie punkty naraz.",
    name: "Kierki (Hearts)",
    faq: [
      {
        q: "Jak wygrać w Kierki?",
        a: "Mieć najmniej punktów, gdy ktoś dojdzie do limitu (100 punktów albo 50 w krótkiej grze). Każdy wzięty kier to 1 punkt, a dama pik 13.",
      },
      {
        q: "Co znaczy zebrać wszystkie punkty?",
        a: "To wziąć wszystkie 13 kierów i damę pik w tym samym rozdaniu (po angielsku shoot the moon). Ty dostajesz 0 punktów, a wszyscy pozostali po 26.",
      },
      {
        q: "W którą stronę oddaje się karty?",
        a: "W lewo, potem w prawo, potem naprzeciwko, potem w ogóle się nie oddaje, i wszystko zaczyna się od nowa.",
      },
      {
        q: "Kto wychodzi pierwszy?",
        a: "Ten, kto po oddaniu kart ma 2 trefl, i musi wyjść właśnie tą kartą.",
      },
      {
        q: "Kiedy mogę wyjść kierem?",
        a: "Gdy ktoś już zagrał kiera do innego koloru (kiery zostały otwarte) albo gdy masz już tylko kiery.",
      },
      {
        q: "Ilu graczy gra w Kierki?",
        a: "Czterech, każdy na własny rachunek. Tutaj grasz przeciwko trzem graczom komputerowym i to ty wybierasz, kim są.",
      },
      {
        q: "Czy to te same Kierki co w Windows?",
        a: "Tak. Gra znana z Windows jako Kierki to po angielsku Hearts, nazywana też Black Lady od damy pik. Tradycyjne polskie kierki to dłuższa gra z kilkoma rozdaniami o różnych zakazach (nie brać lew, kierów, dam i tak dalej), a tutaj grasz w odmianę z Windows.",
      },
    ],
    body: (
      <>
        <h1>Kierki online za darmo</h1>
        <p className="lead">
          Kierki (Hearts) to gra w lewy, w której lewy oznaczają kłopoty. Unikaj kierów i damy pik albo zbierz je
          wszystkie naraz. Grasz przeciwko trzem graczom komputerowym, do 100 albo 50 punktów.
        </p>

        <h2>Jak grać w Kierki</h2>
        <h3>Cel gry</h3>
        <p>Mieć najmniej punktów, gdy ktoś dojdzie do limitu.</p>
        <h3>Oddawanie kart</h3>
        <p>
          W każdym rozdaniu wybierasz trzy karty do oddania: w lewo, potem w prawo, potem naprzeciwko, a potem karty się
          nie oddaje. Oddawaj karty, które mogą ci zaszkodzić, na przykład damę pik albo wysokie kiery.
        </p>
        <h3>Rozgrywka</h3>
        <ul>
          <li>Pierwszą lewę otwiera 2 trefl.</li>
          <li>Dokładaj do koloru, jeśli możesz; jeśli nie, zagraj dowolną kartę.</li>
          <li>Najwyższa karta w kolorze wyjścia bierze lewę. Nie ma atutu.</li>
          <li>W pierwszej lewie nie gra się kart punktowanych, chyba że nie masz innego wyboru.</li>
          <li>Kierem można wyjść dopiero wtedy, gdy kiery zostały otwarte.</li>
        </ul>
        <h3>Punktacja</h3>
        <ul>
          <li>Każdy kier: 1 punkt. Dama pik: 13 punktów.</li>
          <li>Jeśli zbierzesz wszystkie punkty (wszystkie 26), zamiast ciebie każdy z pozostałych dostaje po 26.</li>
        </ul>

        <h2>Strategia oddawania kart</h2>
        <p>Trzy oddane karty wyznaczają przebieg całego rozdania, więc oddawaj je z planem.</p>
        <ul>
          <li><strong>Oddaj asa i króla pik,</strong> jeśli masz mało pików. Każda z tych kart może wziąć lewę, do której spadnie dama pik.</li>
          <li><strong>Zatrzymaj damę pik,</strong> jeśli masz cztery albo więcej niższych pików, za którymi możesz ją schować.</li>
          <li><strong>Pozbądź się jednego koloru.</strong> Gdy oddasz ostatnie dwie albo trzy karty trefl lub karo, wcześniej zaczniesz zrzucać kiery.</li>
          <li><strong>Czytaj, co dostajesz.</strong> Karty oddane tobie są oznaczone: mówią, czego chciał się pozbyć ten gracz.</li>
        </ul>

        <h2>Krótkie wskazówki</h2>
        <ol>
          <li><strong>Licz punkty.</strong> W każdym rozdaniu jest ich 26. Gdy dama pik i większość kierów już zeszły, możesz bezpiecznie brać lewy.</li>
          <li><strong>Wychodź niskimi pikami, żeby wyciągnąć damę pik,</strong> gdy nie masz jej na ręce.</li>
          <li><strong>Nie pozwól nikomu zebrać wszystkich punktów:</strong> weź jednego kiera dla siebie.</li>
        </ol>

        <h2>Kierki, Hearts i klasyk z Windows</h2>
        <p>
          Kierki to jedna z najpopularniejszych gier karcianych na świecie: czterech graczy, zwykła talia 52 kart i brak
          partnerów. Po angielsku gra nazywa się Hearts albo Black Lady, od damy pik, a wiele osób zagrało w nią po raz
          pierwszy w Windows. Obowiązują znane zasady: oddaje się trzy karty, wychodzi 2 trefl, a kierem można wyjść
          dopiero po otwarciu kierów. To nie są wielorozdaniowe kierki z polskiego stołu, tylko jedna gra z jednym celem:
          unikać punktów.
        </p>

        <h2>Twoi rywale</h2>
        <p>
          Przyciskiem Postacie wybierasz, z kim grasz: spośród ośmiu postaci, takich jak Robert, nauczyciel na emeryturze,
          i Margaret, mistrzyni klubu brydżowego. Graj do 100 punktów, żeby rozegrać pełną partię, albo do 50, żeby
          zagrać krótko.
        </p>
        <p>
          Wolisz grać z partnerem? Spróbuj <Link href={p("/spades")}>Spades</Link>.
        </p>
      </>
    ),
  },

  "/mahjong": {
    title: "Mahjong za darmo – Mahjong Solitaire online",
    description:
      "Graj za darmo w Mahjong Solitaire, zwany też Shanghai: łącz w pary wolne, identyczne kamienie, aż oczyścisz planszę. Każde rozdanie da się ułożyć.",
    name: "Mahjong Solitaire",
    faq: [
      {
        q: "Które kamienie mogę zabrać?",
        a: "Wolne kamienie: takie, na których nie leży żaden inny kamień i których lewa albo prawa strona jest wolna.",
      },
      {
        q: "Czy każdą grę da się wygrać?",
        a: "Tak. Każde rozdanie jest ułożone tak, żeby dało się je oczyścić, ale jeśli zabierasz pary w niefortunnej kolejności, i tak możesz utknąć.",
      },
      {
        q: "Co, jeśli nie zostały żadne pary?",
        a: "Cofnij ruch, żeby spróbować innej kolejności, albo kliknij Tasuj, a pozostałe kamienie ułożą się na nowo tak, żeby gra nadal była do wygrania.",
      },
      {
        q: "Ile kamieni ma Mahjong Solitaire?",
        a: "136: po cztery egzemplarze 34 różnych kamieni (27 kamieni z liczbami, 4 wiatry i 3 smoki).",
      },
      {
        q: "Czy jest limit czasu?",
        a: "Nie. Zegar tylko pokazuje, ile trwała gra. Nad każdym ruchem myśl, ile chcesz.",
      },
    ],
    body: (
      <>
        <h1>Mahjong Solitaire online za darmo</h1>
        <p className="lead">
          Mahjong Solitaire (często po prostu Mahjong) to relaksująca gra w łączenie par: znajdź pary identycznych,
          wolnych kamieni i warstwa po warstwie oczyść planszę. Tutaj każde rozdanie da się ułożyć.
        </p>

        <h2>Jak grać w Mahjong</h2>
        <h3>Cel gry</h3>
        <p>Usuń z planszy wszystkie 136 kamieni w identycznych parach.</p>
        <h3>Zasady</h3>
        <ul>
          <li>Kliknij dwa identyczne wolne kamienie, żeby je usunąć.</li>
          <li>Kamień jest wolny, gdy nic na nim nie leży, a jego lewa albo prawa strona jest wolna.</li>
          <li>Kamienie muszą być dokładnie takie same: ta sama liczba i kolor albo ten sam wiatr czy smok.</li>
          <li>Brak ruchów? Cofnij ruch, weź podpowiedź albo przetasuj pozostałe kamienie.</li>
        </ul>
        <h3>Kamienie</h3>
        <p>
          Trzy kolory z liczbami od 1 do 9 (kropki, bambusy i znaki), cztery wiatry i trzy smoki, każdy w czterech
          egzemplarzach: razem 136 kamieni.
        </p>
        <p>Nie ma tu kwiatów ani pór roku, więc każdy kamień pasuje tylko do swojego dokładnego bliźniaka.</p>
        <ul>
          <li><strong>Kropki</strong> (zwane też kołami lub monetami): od jednego do dziewięciu kół.</li>
          <li><strong>Bambusy</strong> (lub pałeczki): od jednej do dziewięciu pałeczek. Bambus 1 jest narysowany jako ptak.</li>
          <li><strong>Znaki</strong>: chińskie liczby od 一 do 九 nad czerwonym znakiem 萬.</li>
          <li><strong>Wiatry</strong>: wschód 東, południe 南, zachód 西 i północ 北.</li>
          <li><strong>Smoki</strong>: czerwony 中, zielony 發 i biały, czyli gładki kamień z niebieską ramką.</li>
        </ul>
        <p>
          <Link href={p("/guides/how-to-play-mahjong")}>Poradnik do Mahjonga</Link> opisuje każdy kamień szczegółowo.
        </p>

        <h2>Plansza: cztery warstwy, jedna Latarnia</h2>
        <p>
          Każda gra używa tego samego układu, Latarni: cztery warstwy kamieni, najszersza na dole, z małą wieżą pośrodku.
          Kształt się nie zmienia, ale kamienie za każdym razem rozkładają się na nowo, więc żadna gra nie jest taka sama
          jak poprzednia.
        </p>
        <p>
          Pod planszą są dwa liczniki. <strong>Kamienie</strong> pokazuje, ile zostało do usunięcia.{" "}
          <strong>Pary</strong> pokazuje, ile pasujących par jest w tej chwili wolnych. Gdy ta liczba spadnie do jednej czy dwóch,
          zwolnij i wybieraj uważnie.
        </p>

        <h2>Mahjong Solitaire, Shanghai i mahjong</h2>
        <p>
          Ta łamigłówka ma wiele nazw: Mahjong Solitaire, Shanghai, mahjong w pary albo po prostu Mahjong. Zawsze chodzi
          o tę grę dla jednej osoby, w której usuwa się pary. Tradycyjny mahjong to co innego: chińska gra dla czterech
          osób, w której dobiera się i odrzuca kamienie, żeby zebrać zwycięską rękę, trochę jak w remiku. Kamienie są
          te same, gry nie.
        </p>

        <h2>Krótkie wskazówki</h2>
        <ol>
          <li><strong>Najpierw rozbieraj wysokie stosy.</strong> Kamienie pod spodem są zablokowane, dopóki górne nie znikną.</li>
          <li><strong>Długie rzędy rozbieraj od obu końców.</strong></li>
          <li><strong>Gdy wolne są trzy identyczne kamienie, chwilę pomyśl.</strong> Wybierz parę, która zostawi czwarty kamień w zasięgu.</li>
          <li><strong>Wybieraj pary, które odsłaniają kamienie.</strong> Jeśli masz wybór, usuń parę, pod którą coś się uwolni.</li>
          <li><strong>Bez pośpiechu.</strong> Nie ma limitu czasu, a spokojna, uważna gra zwykle wygrywa.</li>
        </ol>
        <p>
          Lubisz łączyć w pary? Spróbuj <Link href={p("/pyramid-solitaire")}>Pasjansa Piramidy</Link>, w którym karty
          łączy się w pary o sumie 13.
        </p>
      </>
    ),
  },

  "/all-games": {
    title: "Wszystkie gry – pasjanse i gry karciane",
    description:
      "Darmowe gry Zolitaire: pasjans po 1 i 3 karty, Pająk, FreeCell, Piramida, TriPeaks, Golf, Spades, Kierki i Mahjong. Bez pobierania i rejestracji.",
    h1: "Wszystkie gry",
    lede: "Wszystkie gry są darmowe i działają w przeglądarce, bez pobierania i bez rejestracji.",
  },

  "/about": {
    title: "O nas",
    description:
      "Czym jest Zolitaire, nasze inne serwisy z darmowymi grami, kto je stworzył i jak skontaktować się z nami przez formularz kontaktowy.",
    body: (
      <div className="page page-wide">
        <h1>O nas</h1>
        <div className="about-columns">
          <div>
            <p>
              Zolitaire to serwis z darmowymi pasjansami i grami karcianymi, zbudowany wokół jednej idei: najpierw gra.
              Każda strona od razu otwiera grę, gotową do rozgrywki. Zacznij od <Link href={p("/")}>pasjansa</Link> albo zobacz{" "}
              <Link href={p("/all-games")}>wszystkie gry</Link>.
            </p>
            <p>
              Ma to przypominać prawdziwą grę w karty, a nie grę z automatu. Stół to zielone sukno, a karty to
              tradycyjne karty do gry. Wszystko jest jak najbliżej prawdziwej gry: tylko gra, tak jak przy kuchennym
              stole.
            </p>
            <p>
              Zolitaire powstał z myślą o dorosłych graczach: o tych, którzy dorastali z talią kart na stole, i o
              każdym, kto woli spokojną, realistyczną partię od krzykliwej i przeładowanej. Wyraźne karty, niespieszne
              tempo i nic, co odciąga uwagę od następnego ruchu.
            </p>

            <h2>Nasza wizja</h2>
            <p>
              Rozpoczęcie gry nie powinno wymagać żadnego wysiłku. Otwierasz stronę i już grasz: bez rejestracji, bez
              pobierania, bez menu, przez które trzeba najpierw przejść. Karty zostają rozdane, gdy tylko strona się
              załaduje.
            </p>
            <p>
              Wiele serwisów z grami stawia między tobą a grą kolejne przeszkody: załóż konto, zainstaluj aplikację,
              wybierz tryb, zamknij wyskakujące okienko. My je pomijamy. Wszystko, co nie jest grą, schodzi na bok, więc
              myślisz tylko o kartach i swoim następnym ruchu. Po prostu otwórz i graj.
            </p>

            <p>Jeśli lubisz Zolitaire, mogą ci się spodobać także nasze inne serwisy z darmowymi grami:</p>

            <h2>Serwisy</h2>
            <ul>
              <li><a href={withRef("https://justplaycards.net", "about")}>justplaycards.net</a>: pasjanse, kierki i inne gry karciane w wesołym, kolorowym stylu kreskówek</li>
              <li><a href={withRef("https://justplay2048.com", "about")}>justplay2048.com</a>: 2048 i jego odmiany</li>
              <li><a href={withRef("https://justplaysnake.net", "about")}>justplaysnake.net</a>: klasyczna gra w węża</li>
              <li><a href={withRef("https://playwords.org", "about")}>playwords.org</a>: gry słowne, takie jak wisielec i wykreślanki</li>
            </ul>

            <h2>Informacje o właścicielu i twórcy</h2>
            <p>Dainiel Lim, programista, stworzył kilka serwisów z grami i je prowadzi.</p>

            <h3>Dane kontaktowe właściciela</h3>
            <address>
              Dainiel Lim
              <br />
              Sukuran St, Poblacion
              <br />
              Bongao, Tawi-Tawi
              <br />
              PH 7500
            </address>

            <h2>Podziękowania</h2>
            <p>
              Grafiki kart pochodzą z Vector Playing Cards autorstwa Byrona Knolla i są w domenie publicznej.
            </p>
            <p>Awatary postaci przy stołach do gier karcianych pochodzą z pakietu Spring Avatars z Flaticon.</p>
          </div>

          <div>
            <h2 className="about-contact-title">Kontakt</h2>
            <p>
              Wyślij wiadomość przez <a href="#contact-form">formularz kontaktowy</a> albo napisz na adres podany w
              danych kontaktowych właściciela.
            </p>
            <p>
              Nie ma pola na e-mail, a imię jest opcjonalne, więc możesz napisać, nie mówiąc, kim jesteś. Oznacza to
              jednak, że nie możemy odpowiedzieć ci bezpośrednio.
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
    title: "Polityka prywatności",
    description:
      "Jakie dane zbiera Zolitaire: bez kont i bez e-maili. Dane gry w przeglądarce, logi serwera, Cloudflare, Google Analytics, formularz kontaktowy i AdSense.",
    body: (
      <div className="page">
        <h1>Polityka prywatności</h1>
        <p><em>Ostatnia aktualizacja: listopad 2026</em></p>

        <h2>Czego ten serwis nie robi</h2>
        <p>
          Nie ma kont ani rejestracji, a w całym serwisie nie zbiera się adresów e-mail. Nic z tego, co robisz przy
          stole, nie jest nigdzie wysyłane.
        </p>

        <h2>Twoje dane z gry</h2>
        <p>
          Liczba rozegranych i wygranych gier, to, czy dźwięk jest włączony, twój rewers kart i to, kto siedzi z tobą
          przy stołach Spades i Kierek, są zapisywane w pamięci lokalnej twojej własnej przeglądarki, żeby były dostępne
          przy następnej wizycie. Te dane nigdy nie opuszczają twojego urządzenia, a gdy wyczyścisz dane przeglądarki,
          znikną. Inne ustawienia (na przykład dobieranie po 1 albo 3 karty) i bieżąca gra nie są zapisywane: zostają,
          dopóki poruszasz się po serwisie, a po odświeżeniu strony wszystko zaczyna się od nowa.
        </p>

        <h2>Formularz kontaktowy</h2>
        <p>
          Gdy wysyłasz wiadomość przez <Link href={p("/about") + "#contact-form"}>formularz kontaktowy</Link>, wiadomość
          i imię, jeśli je podasz, trafiają przez usługę Google Apps Script na konto Google właściciela serwisu.
          Formularz nie prosi o adres e-mail, a imię jest opcjonalne, więc to ty decydujesz, czy powiesz, kim jesteś.
          Wiadomości są tylko czytane; nigdy nie są sprzedawane ani udostępniane.
        </p>

        <h2>Informacje zbierane o odwiedzających</h2>
        <p>
          Jak w większości serwisów, dostawca hostingu zapisuje standardowe logi serwera, takie jak adres IP, typ
          przeglądarki, strona odsyłająca i czas wizyty, żeby utrzymywać i chronić serwis.
        </p>
        <p>
          Ten serwis korzysta z{" "}
          <a href="https://www.cloudflare.com/web-analytics/" target="_blank" rel="noopener noreferrer">Cloudflare Web Analytics</a>{" "}
          do zbiorczych statystyk ruchu, na przykład które strony i jak często są odwiedzane. Nie używa plików cookie i
          nikogo nie śledzi w innych serwisach.
        </p>
        <p>
          Ten serwis korzysta też z{" "}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Google Analytics</a>
          , które używa plików cookie do liczenia wizyt i sprawdzania, jak serwis jest używany. Możesz je wyłączyć
          dodatkiem Google{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">do blokowania Google Analytics</a>.
        </p>

        <h2>Reklamy</h2>
        <p>
          Ten serwis wyświetla reklamy Google AdSense. Google jako zewnętrzny dostawca używa plików cookie, żeby
          wyświetlać reklamy na podstawie wcześniejszych wizyt danej osoby w tym i innych serwisach. Reklamy
          spersonalizowane możesz wyłączyć w{" "}
          <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">ustawieniach reklam Google</a>{" "}
          albo ogólnie odrzucić pliki cookie zewnętrznych dostawców na stronie{" "}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">aboutads.info</a>.
        </p>

        <h2>Pliki cookie</h2>
        <p>
          Poza opisanymi wyżej plikami cookie analityki i reklam ten serwis nie ustawia własnych plików cookie. Twoja
          przeglądarka może też przechowywać pliki cookie dostawcy hostingu albo CDN potrzebne do podstawowego działania.
        </p>

        <h2>Zmiany tej polityki</h2>
        <p>Jeśli zmieni się to, co zbiera ten serwis, ta strona zostanie odpowiednio zaktualizowana.</p>
      </div>
    ),
  },

  "/terms": {
    title: "Regulamin",
    description:
      "Zasady korzystania z darmowych pasjansów i gier karcianych Zolitaire: użytek osobisty, reklamy zewnętrznych dostawców i brak gwarancji.",
    body: (
      <div className="page">
        <h1>Regulamin</h1>
        <p><em>Ostatnia aktualizacja: listopad 2026</em></p>
        <p>Korzystając z tego serwisu, akceptujesz ten regulamin. Jeśli się z nim nie zgadzasz, nie korzystaj z serwisu.</p>

        <h2>Korzystanie z serwisu</h2>
        <p>
          W gry w tym serwisie możesz grać za darmo, do osobistego, niekomercyjnego użytku. Nie ma kont. Nie próbuj
          zakłócać działania serwisu, przeciążać go automatycznymi zapytaniami ani utrudniać korzystania z niego innym
          odwiedzającym.
        </p>

        <h2>Gry</h2>
        <p>
          Pasjans, Pająk, FreeCell, Piramida, Spades, Kierki i Mahjong Solitaire to tradycyjne gry, które można znaleźć
          w wielu serwisach i aplikacjach. Kod, grafiki i teksty tego serwisu są oryginalną twórczością, z wyjątkiem
          materiałów wymienionych niżej, i nie można ich kopiować ani publikować ponownie bez zgody.
        </p>

        <h2>Podziękowania</h2>
        <p>
          Grafiki kart pochodzą z Vector Playing Cards autorstwa Byrona Knolla i są w domenie publicznej. Awatary postaci
          przy stołach do gier karcianych pochodzą z pakietu Spring Avatars z Flaticon. Zobacz stronę{" "}
          <Link href={p("/about")}>O nas</Link>.
        </p>

        <h2>Twoje postępy</h2>
        <p>
          Twoje statystyki i ustawienia (na przykład rewers kart) są zapisywane we własnej przeglądarce. Mogą zniknąć,
          gdy wyczyścisz dane przeglądarki albo użyjesz okna prywatnego, a serwis nie może ich odzyskać.
        </p>

        <h2>Treści zewnętrzne</h2>
        <p>
          Ten serwis wyświetla reklamy Google AdSense. Te treści pochodzą od Google i podlegają jego własnym warunkom i
          zasadom. Linki do innych serwisów służą tylko wygodzie; ten serwis nie odpowiada za ich treść.
        </p>

        <h2>Wiadomości, które wysyłasz</h2>
        <p>
          Gdy wysyłasz wiadomość przez <Link href={p("/about") + "#contact-form"}>formularz kontaktowy</Link>, nie wysyłaj
          niczego niezgodnego z prawem ani niczego, czego nie chcesz, żeby ktoś przeczytał. Przesłane sugestie mogą
          zostać wykorzystane do ulepszenia serwisu.
        </p>

        <h2>Brak gwarancji</h2>
        <p>
          Serwis jest udostępniany w stanie, w jakim jest, bez żadnych gwarancji. W zakresie dozwolonym przez prawo
          właściciel serwisu nie odpowiada za straty wynikające z korzystania z niego.
        </p>

        <h2>Zmiany</h2>
        <p>
          Ten regulamin może być od czasu do czasu aktualizowany. Data na górze pokazuje, kiedy zmieniono go ostatnio, a
          dalsze korzystanie z serwisu oznacza akceptację aktualnej wersji. To, jak traktowane są dane odwiedzających,
          opisuje osobno <Link href={p("/privacy")}>polityka prywatności</Link>.
        </p>
      </div>
    ),
  },
};
