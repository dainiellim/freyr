import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * Polish TriPeaks: the game page and its guide. Polish sites (FRVR, Playgama, CrazyGames) keep the
 * English name, so "Pasjans TriPeaks" leads, matching the site's Pasjans Piramida and Pasjans Pająk,
 * with Tri Peaks, Three Peaks and Tri Towers alongside. Same ty and card terms as pl.tsx: talia,
 * karty odkryte (the waste), as, walet, dama, król.
 */
const p = (path: string) => localePath("pl", path);

export const plTriPeaks: Content = {
  "/tripeaks-solitaire": {
    title: "Pasjans TriPeaks (Tri Peaks) – graj za darmo",
    description:
      "Graj za darmo w Pasjansa TriPeaks (Tri Peaks, Three Peaks): rozbierz trzy szczyty, odkładając karty o jeden wyżej lub niżej. Bez pobierania i rejestracji.",
    name: "Pasjans TriPeaks",
    faq: [
      {
        q: "Czy Tri Peaks i TriPeaks to ta sama gra?",
        a: "Tak. TriPeaks, Tri Peaks, Three Peaks, Triple Peaks i Tri Towers to nazwy tego samego pasjansa: rozbierasz trzy szczyty kart, odkładając na stos kart odkrytych kartę o jeden wyższą albo niższą od wierzchniej.",
      },
      {
        q: "Czy w TriPeaks można położyć króla na asie?",
        a: "Przy ustawieniu „Król–as: tak” (domyślnym tutaj i w większości wersji) można: król i as liczą się jako sąsiednie, więc król idzie na asa, a as na króla. Przy „nie” obowiązuje surowsza zasada klasyczna i sekwencja kończy się na asie i królu.",
      },
      {
        q: "Czy kolor karty ma znaczenie?",
        a: "Nie. Liczy się tylko wartość. Na siódemkę możesz położyć dowolną szóstkę albo dowolną ósemkę, bez względu na kolor.",
      },
      {
        q: "Ile razy można przejść przez talię?",
        a: "Raz. Gdy talia się skończy, a na szczytach nie ma karty o jeden wyższej ani niższej od wierzchniej karty odkrytej, gra się kończy. Przyciskiem Cofnij wrócisz i spróbujesz innej kolejności.",
      },
      {
        q: "Czy Pasjans TriPeaks jest trudny?",
        a: "Zasady poznasz w minutę, a partie są krótkie, ale wielu rozdań nie da się wygrać, zwłaszcza przy „Król–as: nie”. Najwięcej daje dobry wybór, gdy pasują dwie karty, i oszczędzanie talii.",
      },
      {
        q: "Czy TriPeaks jest za darmo?",
        a: "Tak. Graj, ile chcesz, w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez zakładania konta.",
      },
    ],
    body: (
      <>
        <h1>Pasjans TriPeaks (Tri Peaks) – graj za darmo online</h1>
        <p className="lead">
          Pasjans TriPeaks jest szybki i łatwy do nauczenia: rozbierasz trzy szczyty kart, odkładając jedną po drugiej karty
          o jeden wyższe albo niższe od wierzchniej karty odkrytej. Buduj długie sekwencje, oszczędzaj talię i zdejmij
          wszystkie 28 kart, żeby wygrać.
        </p>

        <h2>Jak grać w Pasjansa TriPeaks</h2>
        <h3>Cel gry</h3>
        <p>Zdjąć wszystkie 28 kart z trzech szczytów.</p>
        <h3>Rozkład kart</h3>
        <p>
          28 kart układa się w trzy stykające się szczyty: trzy rzędy zakrytych kart, zwężające się ku górze w każdym
          szczycie, a pod nimi dolny rząd dziesięciu kart odkrytych. Jedna karta zostaje odwrócona i zaczyna stos kart
          odkrytych, a pozostałe 23 tworzą talię.
        </p>
        <GuideFigure name="tripeaks-layout" locale="pl" />
        <h3>Zasady</h3>
        <ul>
          <li>Odkrytą kartę ze szczytów możesz odłożyć na stos kart odkrytych, jeśli jest o jeden wyższa albo niższa od wierzchniej.</li>
          <li>Kolory nie mają znaczenia. Dziewiątka pasuje na każdą ósemkę i każdą dziesiątkę.</li>
          <li>Zakryta karta odwraca się, gdy znikną obie karty, które ją przykrywają.</li>
          <li>W jednej sekwencji możesz iść w górę i w dół: 6, 7, 8, 7, 6 jest w porządku.</li>
          <li>Gdy nic nie pasuje, odwróć kolejną kartę z talii na stos. Przez talię przechodzisz tylko raz.</li>
          <li>Przy „Król–as: tak” król i as sąsiadują, więc sekwencja może iść: dama, król, as, 2.</li>
        </ul>
        <h3>Sterowanie</h3>
        <ul>
          <li>Kliknij kartę, żeby odłożyć ją na stos, albo ją przeciągnij. Kliknij talię, żeby odwrócić nową kartę.</li>
          <li><strong>Cofnij</strong> działa bez limitu, a <strong>Podpowiedź</strong> pokazuje kartę, którą możesz zagrać.</li>
        </ul>

        <h2>Szybkie porady</h2>
        <ol>
          <li>
            <strong>Buduj jak najdłuższe sekwencje.</strong> Każda zagrana karta to o jedną kartę mniej z talii. Zanim
            zaczniesz, poszukaj najdłuższego łańcucha, a nie tylko pierwszej pasującej karty.
          </li>
          <li>
            <strong>Najpierw odsłaniaj zakryte karty.</strong> Gdy pasują dwie karty, zagraj tę, która odwróci zakrytą.
            Każda nowa karta to kolejna szansa na przedłużenie sekwencji.
          </li>
          <li>
            <strong>Rozbieraj wszystkie trzy szczyty.</strong> Jeśli oczyścisz jeden, a dwa pozostałe zostaną zakryte,
            później zabraknie ci wyboru.
          </li>
          <li>
            <strong>Myśl o następnej karcie.</strong> Jeśli na szóstkę pasuje i piątka, i siódemka, wybierz tę, po której
            zostanie ci karta do dalszej gry.
          </li>
          <li>
            <strong>Licz talię.</strong> 23 karty i jedno przejście – każda odwrócona karta się liczy. Sięgaj do talii
            dopiero wtedy, gdy na szczytach nic nie pasuje.
          </li>
        </ol>

        <h2>TriPeaks, Tri Peaks, Three Peaks czy Tri Towers?</h2>
        <p>
          To ta sama gra. TriPeaks wymyślił Robert Hogue w 1989 roku; dzięki Windows trafił do milionów graczy i dziś
          należy do zestawu pasjansów Microsoftu. Spotkasz też zapis Tri Peaks lub Tri-Peaks oraz nazwy Three Peaks,
          Triple Peaks i Tri Towers, od trzech wież kart. Nazwa nie zmienia zasad: karty o jeden wyżej lub niżej i trzy
          szczyty do rozebrania.
        </p>
        <p>
          Najbliższym krewnym jest <Link href={p("/golf-solitaire")}>Pasjans Golf</Link> z tą samą zasadą „o jeden wyżej
          lub niżej”, tylko z siedmioma kolumnami zamiast szczytów. Podobny układ ma też{" "}
          <Link href={p("/pyramid-solitaire")}>Pasjans Piramida</Link>, ale tam zdejmuje się pary kart, które razem dają 13.
        </p>

        <h2>Król–as: tak czy nie</h2>
        <p>Przyciskami nad stołem wybierasz, czy król i as się łączą. Zmiana ustawienia zaczyna nową partię.</p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Król–as: tak</th><th>Król–as: nie</th></tr>
          </thead>
          <tbody>
            <tr><td>Król na asa, as na króla</td><td>Dozwolone</td><td>Niedozwolone</td></tr>
            <tr><td>Przykładowa sekwencja</td><td>Walet, dama, król, as, 2</td><td>Walet, dama, król i koniec</td></tr>
            <tr><td>Trudność</td><td>Łatwiej, najczęstsza zasada</td><td>Trudniej, surowa zasada klasyczna</td></tr>
          </tbody>
        </table>
        <p>
          Przy „tak” król i as nigdy nie przerywają sekwencji, dlatego czasem mówi się o łatwym TriPeaks. Przy „nie” są
          ślepymi uliczkami, więc warto zdejmować je wcześnie, póki sąsiednie wartości są jeszcze w grze.
        </p>

        <h2>Dlaczego niektórych rozdań nie da się wygrać</h2>
        <p>
          TriPeaks ukrywa 18 z 28 kart, a przez talię przechodzisz tylko raz. Czasem potrzebna karta leży pod kartą, która
          jej potrzebuje, albo wszystkie cztery karty jednej wartości znikną, zanim szczyty będą wolne. Żadna kolejność tego
          nie naprawi, więc niektóre rozdania są przegrane od początku. Cofnij to najlepszy nauczyciel: zagraj rozdanie
          jeszcze raz, wybierz drugą kartę tam, gdzie miałeś wybór, i zobacz, dokąd zaprowadzi cię inna sekwencja.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-tripeaks-solitaire": {
    published: "2026-12-04",
    title: "Jak grać w Pasjansa TriPeaks: zasady i porady",
    description:
      "Jak grać w Pasjansa TriPeaks (Tri Peaks): rozkład trzech szczytów, karty o jeden wyżej lub niżej, król i as, talia oraz strategie na więcej wygranych.",
    h1: "Jak grać w Pasjansa TriPeaks: zasady i strategia",
    faq: [
      {
        q: "Jakie karty można odłożyć na stos kart odkrytych?",
        a: "Każdą odkrytą kartę ze szczytów, która jest dokładnie o jeden wyższa lub niższa od wierzchniej, bez względu na kolor. Na siódemkę pasuje na przykład kierowa szóstka i pikowa ósemka.",
      },
      {
        q: "Czy król i as się łączą?",
        a: "Tylko przy ustawieniu „Król–as: tak”, które jest domyślne w Zolitaire i w większości wersji. Przy „nie” sekwencja kończy się na królu i asie.",
      },
      {
        q: "Kiedy odwracają się zakryte karty?",
        a: "Gdy obie karty, które ją przykrywają, zostaną zagrane. Dolny rząd dziesięciu kart jest odkryty od początku.",
      },
      {
        q: "Czy można drugi raz przejść przez talię?",
        a: "Nie. 23 karty talii odwracasz po jednej i tylko raz. Gdy się skończą, nie można zacząć od nowa.",
      },
      {
        q: "Czy Tri Towers i Three Peaks to ten sam pasjans?",
        a: "Tak, to tylko inne nazwy. Three Peaks, Triple Peaks i Tri Towers mają te same zasady co TriPeaks.",
      },
      {
        q: "Czy TriPeaks to to samo co Pasjans Golf?",
        a: "Nie, ale to krewni. W obu odkładasz karty o jeden wyżej lub niżej. Golf rozkłada siedem kolumn po pięć kart, wszystkie odkryte; TriPeaks układa trzy szczyty, w większości zakryte.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Pasjans TriPeaks (Tri Peaks, znany też jako Three Peaks i Tri Towers) to szybki pasjans o prostych zasadach:
          odkładasz karty o jeden wyższe lub niższe od wierzchniej karty odkrytej i rozbierasz trzy szczyty. Partia trwa
          kilka minut, a różnica między początkującym a wprawnym graczem leży w tym, którą kartę zagrać.
        </p>

        <h2>Cel gry</h2>
        <p>Odłożyć wszystkie 28 kart ze stołu na stos kart odkrytych i oczyścić trzy szczyty. Karty, które zostały w talii, się nie liczą.</p>

        <h2>Jak rozłożyć Pasjansa TriPeaks</h2>
        <ol>
          <li>Potasuj talię 52 kart.</li>
          <li>
            Ułóż obok siebie trzy szczyty z kart zakrytych: jedna karta na czubku każdego, pod nią rzędy coraz szersze,
            najpierw 6, potem 9 kart. Razem 18 zakrytych kart.
          </li>
          <li>Pod spodem połóż rząd 10 kart odkrytych, który przykrywa dolny rząd szczytów.</li>
          <li>Odwróć jedną kartę – to początek <strong>stosu kart odkrytych</strong>. Pozostałe 23 karty to <strong>talia</strong>.</li>
        </ol>
        <GuideFigure name="tripeaks-layout" locale="pl" />

        <h2>Zasady</h2>
        <h3>Jak zagrać kartę</h3>
        <p>
          Każdą odkrytą kartę ze szczytów, różniącą się o jeden od wierzchniej, możesz odłożyć: na ósemkę pasuje siódemka
          albo dziewiątka. Kolor się nie liczy. Zagrana karta staje się nową wierzchnią, więc grasz dalej: 5, 6, 7, 6, 5
          jest w pełni poprawne.
        </p>
        <h3>Odsłanianie kart</h3>
        <p>
          Każda karta w szczycie leży na dwóch kartach z rzędu niżej. Gdy obie znikną, odwraca się i można ją zagrać. Karta
          na czubku szczytu odsłania się na samym końcu.
        </p>
        <h3>Talia</h3>
        <p>
          Gdy na szczytach nic nie pasuje, odwracasz kolejną kartę z talii na stos i od niej grasz dalej. Talię przechodzisz
          tylko raz.
        </p>
        <h3>Król i as</h3>
        <table className="compare">
          <thead>
            <tr><th></th><th>Król–as: tak</th><th>Król–as: nie</th></tr>
          </thead>
          <tbody>
            <tr><td>Na króla możesz zagrać</td><td>Damę lub asa</td><td>Tylko damę</td></tr>
            <tr><td>Na asa możesz zagrać</td><td>Dwójkę lub króla</td><td>Tylko dwójkę</td></tr>
            <tr><td>Trudność</td><td>Łatwiej, najczęstsza zasada</td><td>Trudniej, surowa zasada klasyczna</td></tr>
          </tbody>
        </table>
        <h3>Wygrana i przegrana</h3>
        <p>
          Wygrywasz, gdy oczyścisz wszystkie trzy szczyty. Przegrywasz, gdy talia się skończy, a na szczytach nie ma już
          karty, która pasuje.
        </p>

        <h2>Strategia w Pasjansie TriPeaks</h2>
        <h3>Planuj najdłuższą sekwencję, nie tylko pierwszy ruch</h3>
        <p>
          Zanim zagrasz, obejrzyj wszystkie odkryte karty i prześledź łańcuchy. Jeśli na stosie leży szóstka, a z jednej
          strony masz 7, 8, 9, a z drugiej tylko jedną piątkę, idź w górę. Każda karta w sekwencji to karta oszczędzona w
          talii.
        </p>
        <h3>Wybieraj kartę, która odsłania nową</h3>
        <p>
          Gdy masz dwie możliwości, zagraj tę, która odwróci zakrytą kartę. Nowa karta to nowa szansa na dalszą grę; karta z
          już odkrytego rzędu nic nowego nie wnosi.
        </p>
        <h3>Rozbieraj szczyty równo</h3>
        <p>
          Jeśli skupisz się na jednym szczycie, a dwa pozostałe zostaną nietknięte, wybór szybko się skurczy. Rozkładaj ruchy
          na wszystkie trzy, żeby jednocześnie mieć więcej odkrytych kart.
        </p>
        <h3>Oszczędzaj talię</h3>
        <p>
          23 karty i jedno przejście to twój zegar. Sięgaj po kartę z talii tylko wtedy, gdy na szczytach nic nie pasuje, i
          przed każdym odwróceniem jeszcze raz obejrzyj cały stół.
        </p>
        <h3>Uważaj na kończące się wartości</h3>
        <p>
          Z każdej wartości są tylko cztery karty. Jeśli trzy ósemki już poszły, siódemki i dziewiątki na szczytach mogą nie
          mieć się z czym połączyć. Zagraj je, póki sąsiednie wartości są jeszcze w grze, zwłaszcza przy „Król–as: nie”,
          gdzie król i as są ślepymi uliczkami.
        </p>
        <h3>Ucz się z Cofnij</h3>
        <p>
          Gdy partia pójdzie źle, cofnij się do ostatniego wyboru i zagraj drugą kartę. Szybko zobaczysz, że jeden ruch
          potrafi zmienić całą sekwencję.
        </p>

        <h2>Skąd się wziął TriPeaks</h2>
        <p>
          Pasjansa TriPeaks wymyślił Robert Hogue w 1989 roku, a sławę zdobył dzięki Windows. Dziś jest w zestawie pasjansów
          Microsoftu obok Klondike, Pająka, FreeCell i Piramidy. Należy do tej samej rodziny co{" "}
          <Link href={p("/golf-solitaire")}>Pasjans Golf</Link>, który też gra kartami o jeden wyżej lub niżej, ale z
          siedmioma odkrytymi kolumnami.
        </p>

        <h2>Inne gry do wypróbowania</h2>
        <p>
          Lubisz rozbierać piramidę kart? Spróbuj <Link href={p("/pyramid-solitaire")}>Pasjansa Piramida</Link>, w którym
          zdejmujesz pary dające 13. Masz ochotę na klasykę? Zagraj w <Link href={p("/")}>pasjansa</Link>.
        </p>
      </>
    ),
  },
};
