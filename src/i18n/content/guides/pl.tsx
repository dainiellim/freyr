import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * Polish how-to-play guides. Same card terms as i18n/ui-pl.ts and the Polish game pages: talia,
 * karty odkryte, stosy końcowe, kolumny, sekwencje, kolory, lewa, deklaracja, nadróbki, kamienie.
 * Informal ty.
 */
const p = (path: string) => localePath("pl", path);

export const plGuides: Content = {
  "/guides": {
    title: "Poradniki: zasady pasjansów i gier karcianych",
    description:
      "Poradniki krok po kroku do pasjansa, Pająka, FreeCell, Piramidy, Spades, Kierek i Mahjonga: rozkład kart, zasady, punktacja i strategia na więcej wygranych.",
    h1: "Jak grać: poradniki",
    lede: "Zasady, rozkład kart, punktacja i strategia dla każdej gry w Zolitaire, od pierwszego rozdania po kolejne wygrane.",
  },

  "/guides/how-to-play-solitaire": {
    title: "Zasady pasjansa: dobieranie po 1 lub 3 karty",
    description:
      "Zasady pasjansa Klondike z dobieraniem po 1 lub 3 karty (Turn 1 / Draw 1 i Turn 3 / Draw 3): rozkład, każda zasada, talia, punktacja i strategia.",
    h1: "Zasady pasjansa z dobieraniem po 1 lub 3 karty: rozkład, gra i strategia",
    faq: [
      {
        q: "Jakie są podstawowe zasady pasjansa?",
        a: "Każdy z czterech stosów końcowych zbiera jeden kolor, od asa do króla. W siedmiu kolumnach układasz karty malejąco i na przemian czerwone i czarne (czerwoną 6 na czarną 7). Na puste kolumny wolno kłaść tylko króle, a gdy brakuje ruchów, dobierasz karty z talii.",
      },
      {
        q: "Ile kart rozkłada się w pasjansie?",
        a: "28 kart trafia do kolumn: jedna do pierwszej, dwie do drugiej, aż do siedmiu w ostatniej, a odkryta jest tylko ostatnia karta każdej kolumny. Pozostałe 24 karty tworzą talię.",
      },
      {
        q: "Czy można zabrać kartę ze stosu końcowego?",
        a: "Tak. Wierzchnia karta stosu końcowego może wrócić do kolumn, jeśli tam pasuje. Czasem to jedyny sposób, żeby zrobić miejsce dla niższej karty.",
      },
      {
        q: "Jaki procent rozdań pasjansa da się wygrać?",
        a: "Szacunki dla Klondike z dobieraniem po 1 karcie i nieograniczoną liczbą przejść mówią, że da się ułożyć około 80% rozdań albo więcej, choć gracze bez cofania wygrywają zwykle wyraźnie mniej. Przy dobieraniu po 3 karty jest trudniej i wygrywa się rzadziej.",
      },
      {
        q: "Czy pasjans to gra umiejętności czy szczęścia?",
        a: "Jedno i drugie. Rozdanie decyduje, czy w ogóle da się je wygrać, ale w rozdaniu do wygrania dobre decyzje robią ogromną różnicę: którą kartę odkryjesz najpierw, kiedy opróżnisz kolumnę i którego króla na nią położysz.",
      },
      {
        q: "Skąd się wzięła nazwa pasjans?",
        a: "Od francuskiego słowa patience, czyli cierpliwość. W Polsce i dużej części Europy tak nazywa się wszystkie gry karciane dla jednej osoby. Klondike jest najbardziej znanym z nich, dlatego wiele osób mówi o nim po prostu pasjans.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Pasjans (po angielsku Solitaire, czyli Klondike) ma dwie odmiany: z dobieraniem po 1 karcie, tę spokojną, i
          po 3 karty, klasyczne wyzwanie. Ten poradnik wyjaśnia rozkład kart, każdą zasadę, to, co zmienia się w talii
          między odmianami, i strategie, które z przegranego rozdania robią wygraną.
        </p>

        <h2>Cel gry</h2>
        <p>
          Przenieś wszystkie 52 karty na cztery <strong>stosy końcowe</strong>. Każdy stos należy do jednego koloru i
          układa się go po kolei, od asa do króla. Gdy wszystkie cztery są pełne, wygrywasz.
        </p>

        <h2>Jak rozłożyć pasjansa</h2>
        <p>Potrzebujesz zwykłej talii 52 kart, bez jokerów. Dobrze potasuj, a potem:</p>
        <ol>
          <li>Połóż siedem kart w rzędzie od lewej do prawej. Pierwszą odkryj, pozostałe sześć zostaw zakryte.</li>
          <li>Od drugiej kolumny połóż na pierwszym rzędzie kolejny rząd sześciu kart: odkrytą na drugą kolumnę, zakryte na pozostałe.</li>
          <li>Kontynuuj, z każdym rzędem o jedną kartę mniej, odkrywając za każdym razem pierwszą kartę rzędu. Na końcu masz siedem kolumn z jedną do siedmiu kart, razem 28, a na dole każdej kolumny leży odkryta karta.</li>
          <li>Pozostałe 24 karty połóż zakryte w lewym górnym rogu. To <strong>talia</strong>.</li>
          <li>Obok talii zostaw miejsce na <strong>karty odkryte</strong>, a w prawym górnym rogu na cztery stosy końcowe.</li>
        </ol>
        <GuideFigure name="solitaire-layout" locale="pl" />

        <h2>Części stołu</h2>
        <ul>
          <li><strong>Kolumny:</strong> siedem kolumn, w których toczy się większość gry.</li>
          <li><strong>Talia:</strong> zakryty stos, z którego dobierasz karty, gdy brakuje ruchów.</li>
          <li><strong>Karty odkryte:</strong> tu trafiają karty z talii. Zagrać można tylko wierzchnią.</li>
          <li><strong>Stosy końcowe:</strong> cztery stosy, po jednym na kolor, układane od asa do króla.</li>
        </ul>

        <h2>Zasady krok po kroku</h2>
        <h3>1. Układaj malejąco, na przemian czerwone i czarne</h3>
        <p>
          W kolumnach kartę możesz położyć na karcie o jeden wyższej i w innym kolorze: czerwoną 9 na czarną 10, potem
          czarną 8 na czerwoną 9. Konkretny kolor (pik, kier, karo, trefl) nie ma tu znaczenia, liczy się tylko czerwony
          albo czarny.
        </p>
        <h3>2. Przenoś sekwencje w całości</h3>
        <p>
          Sekwencję odkrytych kart w dobrej kolejności możesz przenieść w całości, jeśli jej pierwsza karta pasuje tam,
          gdzie ją kładziesz. Możesz też przenieść tylko dolną część sekwencji.
        </p>
        <h3>3. Odkrywaj zakryte karty</h3>
        <p>
          Gdy w kolumnie nie zostaje żadna odkryta karta, odwracasz wierzchnią zakrytą. Odsłanianie tych ukrytych kart
          to sedno gry.
        </p>
        <h3>4. Na puste kolumny tylko króle</h3>
        <p>Na pustą kolumnę możesz położyć króla albo sekwencję zaczynającą się od króla, nic innego.</p>
        <h3>5. Dobieraj z talii</h3>
        <p>
          Gdy utkniesz, odkrywaj karty z talii na stos kart odkrytych. Wierzchnią kartę z tego stosu możesz dołożyć do
          kolumny albo na stos końcowy. Gdy talia się skończy, odwrócony stos kart odkrytych staje się nową talią.
        </p>
        <h3>6. Układaj stosy końcowe według koloru</h3>
        <p>
          Każdy as zaczyna stos końcowy. Potem przychodzi 2 tego samego koloru, 3 i tak dalej aż do króla. Kartę ze
          stosu końcowego możesz też zabrać z powrotem do kolumn, jeśli jej tam potrzebujesz.
        </p>

        <h2>1 karta czy 3 karty</h2>
        <p>
          Zasada, która najbardziej różni obie odmiany, to liczba kart dobieranych z talii. Przy{" "}
          <Link href={p("/")}>1 karcie</Link> dobierasz po jednej i każda karta w talii jest grywalna. Przy{" "}
          <Link href={p("/solitaire-turn-3")}>3 kartach</Link> dobierasz trzy naraz i grywalna jest tylko wierzchnia, więc
          dwie pod nią są poza zasięgiem, dopóki jej nie zagrasz. 3 karty to klasyczne wyzwanie, 1 karta to spokojna gra.
        </p>
        <GuideFigure name="solitaire-turn-3-waste" locale="pl" />

        <h2>Punktacja</h2>
        <p>
          Klondike nie ma jednej oficjalnej punktacji. Większość wersji komputerowych liczy ruchy i czas, a klasyczna
          wersja z Windows dawała punkty za każdą kartę na stosie końcowym. W Zolitaire jest prosto: wygrana to wygrana,
          a twoje ruchy, czas i odsetek wygranych są widoczne, więc możesz pobić własny rekord.
        </p>

        <h2>Strategie na więcej wygranych</h2>
        <h3>Najpierw odsłaniaj zakryte karty</h3>
        <p>
          Każda zakryta karta to informacja, której ci brakuje. Gdy dwa ruchy wyglądają równie dobrze, wybierz ten, który
          odwraca kartę. Najdłuższe kolumny po prawej ukrywają najwięcej kart, więc zajmij się nimi wcześnie.
        </p>
        <h3>Nie opróżniaj kolumny bez króla, który ją zajmie</h3>
        <p>
          Na pustą kolumnę może trafić tylko król. Jeśli zwolnisz ją, nie mając gotowego króla, zużyjesz ruchy na
          miejsce, którego jeszcze nie możesz wykorzystać.
        </p>
        <h3>Wybierz właściwego króla</h3>
        <p>
          Gdy masz do wyboru kilku królów na pustą kolumnę, sprawdź, co czeka. Czerwona dama potrzebuje czarnego króla, a
          czarna dama czerwonego.
        </p>
        <h3>Nie odkładaj kart na stosy końcowe za wcześnie</h3>
        <p>
          Asy i dwójki od razu w górę. Wyższe karty mogą bardziej przydać się w kolumnach, gdzie dają miejsce niższym
          kartom w przeciwnym kolorze. Odkładaj je, gdy żadna karta już ich nie potrzebuje.
        </p>
        <h3>Trzymaj oba kolory w zasięgu</h3>
        <p>
          Długa kolumna na przemian czerwonych i czarnych kart jest świetna, ale nie zakopuj wszystkich kart jednego
          koloru. Jeśli każda czarna 7 utknęła, żadna czerwona 6 się nie ruszy.
        </p>
        <h3>Wiedz, co jest w talii</h3>
        <p>
          Przy 1 karcie przejdź raz przez talię, zanim rozbierzesz kolumnę: będziesz wiedzieć, jakie karty nadejdą. Przy
          3 kartach graj z kart odkrytych ostrożnie, bo każda zagrana karta zmienia to, które karty znajdą się na wierzchu
          następnym razem.
        </p>
        <h3>Sprawdzaj pomysły z pomocą cofania</h3>
        <p>
          Gdy decyzja może pójść w obie strony, spróbuj jednej możliwości i cofnij ją, jeśli prowadzi donikąd. Cofanie
          działa tu bez limitu, a umiejętne korzystanie z niego to część dobrej gry.
        </p>

        <h2>Krótka historia pasjansa</h2>
        <p>
          W Europie w pasjanse grano co najmniej od końca XVIII wieku. Klondike ma podobno nazwę od gorączki złota nad
          Klondike w Kanadzie pod koniec lat 90. XIX wieku, a w XX wieku stał się najbardziej znanym pasjansem w ogóle.
          Ogromną publiczność zdobył w 1990 roku, gdy Microsoft dołączył pasjansa do Windows 3.0, między innymi po to,
          żeby nauczyć ludzi przeciągania i upuszczania myszą.
        </p>

        <h2>Inne pasjanse do wypróbowania</h2>
        <ul>
          <li><Link href={p("/spider-solitaire")}>Pasjans Pająk</Link>: dwie talie, dziesięć kolumn, pełne kolory od króla do asa.</li>
          <li><Link href={p("/freecell")}>FreeCell</Link>: wszystkie karty odkryte, do tego cztery wolne komórki do pracy.</li>
          <li><Link href={p("/pyramid-solitaire")}>Pasjans Piramida</Link>: usuwaj pary kart, które razem dają 13.</li>
        </ul>
      </>
    ),
  },

  "/guides/how-to-play-spider-solitaire": {
    title: "Zasady Pasjansa Pająka (Spider Solitaire)",
    description:
      "Naucz się Pasjansa Pająka: rozkład z dwiema taliami, wszystkie zasady, różnica między 1, 2 i 4 kolorami oraz strategie, które dają więcej wygranych.",
    h1: "Jak grać w Pasjansa Pająka: zasady i strategia",
    faq: [
      {
        q: "Ile kart ma Pasjans Pająk?",
        a: "104: dwie pełne talie. W Pająku z 1 kolorem wszystkie 104 karty to piki, przy 2 kolorach piki i kiery, a przy 4 kolorach to dwie zwykłe talie.",
      },
      {
        q: "Czy mogę rozdać z talii, gdy kolumna jest pusta?",
        a: "Nie. Przed rozdaniem kolejnych dziesięciu kart w każdej kolumnie musi leżeć co najmniej jedna karta. Najpierw zapełnij lukę dowolną kartą albo sekwencją.",
      },
      {
        q: "Czy ukończone sekwencje muszą być w jednym kolorze?",
        a: "Tak. Sekwencja znika tylko wtedy, gdy biegnie od króla do asa w jednym kolorze. Mieszane sekwencje możesz układać, ale nigdy nie opuszczą stołu.",
      },
      {
        q: "Czy mogę przenieść sekwencję w mieszanych kolorach?",
        a: "Nie. Każdą kartę możesz położyć na karcie o jeden wyższej, bez względu na kolor, ale podnieść możesz tylko sekwencję w całości w jednym kolorze.",
      },
      {
        q: "Jakie są szanse na wygraną w Pasjansie Pająku?",
        a: "Większość rozdań z 1 kolorem da się wygrać przy uważnej grze, 2 kolory to prawdziwe wyzwanie, a 4 kolory są trudne nawet dla doświadczonych graczy. Cofanie bez limitu, jak tutaj, wyraźnie zwiększa szanse.",
      },
      {
        q: "Skąd nazwa Pająk?",
        a: "Pająk ma osiem nóg, a wygrywasz, układając osiem pełnych sekwencji.",
      },
    ],
    body: (
      <>
        <p className="lead">
          W Pasjansa Pająka (Spider Solitaire) gra się dwiema taliami w dziesięciu kolumnach. Zamiast odkładać karty na
          stosy końcowe, układasz w kolumnach pełne sekwencje jednego koloru od króla do asa, a każda ukończona sekwencja
          opuszcza stół. Tutaj dowiesz się wszystkiego, od rozdania po wygraną na 4 kolory.
        </p>

        <h2>Cel gry</h2>
        <p>
          Ułóż osiem pełnych sekwencji, każdą od króla do asa w jednym kolorze. Ukończona sekwencja od razu znika. Usuń
          wszystkie osiem, a wygrasz.
        </p>

        <h2>Jak rozłożyć Pasjansa Pająka</h2>
        <ol>
          <li>Potasuj razem dwie talie: 104 karty.</li>
          <li>Rozłóż dziesięć kolumn. Pierwsze cztery dostają po sześć kart, pozostałe sześć po pięć: razem 54 karty.</li>
          <li>Odkryj wierzchnią kartę każdej kolumny. Pozostałe zostają zakryte.</li>
          <li>Pozostałe 50 kart tworzy <strong>talię</strong>: pięć rozdań po dziesięć kart.</li>
        </ol>
        <GuideFigure name="spider-layout" locale="pl" />

        <h2>Zasady</h2>
        <h3>Dokładanie kart</h3>
        <p>
          Każdą kartę możesz położyć na karcie o jeden wyższej, bez względu na kolor: 7 kier na 8 pik jest w porządku. Na
          asa nie można położyć niczego.
        </p>
        <h3>Przenoszenie sekwencji</h3>
        <p>
          Możesz podnieść pojedynczą kartę albo sekwencję, która jest <strong>w całości w jednym kolorze</strong> i
          maleje bez przerw. Sekwencję w mieszanych kolorach trzeba rozebrać karta po karcie. Dlatego tak ważne jest
          układanie w tym samym kolorze.
        </p>
        <h3>Puste kolumny</h3>
        <p>
          Na pustą kolumnę możesz położyć dowolną kartę albo sekwencję, nie tylko króla. Puste kolumny to najcenniejsza
          rzecz w całej grze.
        </p>
        <h3>Odkrywanie kart</h3>
        <p>Gdy z kolumny zejdą odkryte karty, zakryta karta pod nimi się odwraca.</p>
        <h3>Rozdawanie z talii</h3>
        <p>
          Gdy brakuje ruchów, rozdaj z talii: po jednej nowej, odkrytej karcie na każdą z dziesięciu kolumn. Rozdać
          możesz tylko wtedy, gdy w każdej kolumnie leży co najmniej jedna karta.
        </p>
        <h3>Ukończenie sekwencji</h3>
        <p>
          Gdy kolumna kończy się pełną sekwencją od króla do asa w jednym kolorze, sekwencja schodzi ze stołu. W Zolitaire
          sama odlatuje w górę, do ukończonych kolorów.
        </p>

        <h2>1 kolor, 2 kolory i 4 kolory</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 kolor</th><th>2 kolory</th><th>4 kolory</th></tr>
          </thead>
          <tbody>
            <tr><td>Kolory w grze</td><td>Tylko piki</td><td>Piki i kiery</td><td>Wszystkie cztery</td></tr>
            <tr><td>Kart w kolorze</td><td>104</td><td>52</td><td>26</td></tr>
            <tr><td>Trudność</td><td>Łatwy do średniego</td><td>Wymagający</td><td>Trudny</td></tr>
            <tr><td>Dla kogo</td><td>Do nauki gry</td><td>Dla większości stałych graczy</td><td>Dla ekspertów</td></tr>
          </tbody>
        </table>
        <p>
          Zasady we wszystkich trzech są te same. Zmienia się to, jak często karta pasująca wartością ma też właściwy
          kolor. Przy jednym kolorze pasuje zawsze; przy czterech zwykle nie, więc sekwencje się blokują i trzeba je
          porządkować. Zagraj na <Link href={p("/spider-solitaire")}>1 kolor</Link>,{" "}
          <Link href={p("/spider-solitaire-2-suits")}>2 kolory</Link> albo{" "}
          <Link href={p("/spider-solitaire-4-suits")}>4 kolory</Link>.
        </p>

        <h2>Strategie w Pasjansie Pająku</h2>
        <h3>Układaj w tym samym kolorze, kiedy tylko się da</h3>
        <p>
          Jeśli 6 może trafić na dwie różne siódemki, wybierz tę w tym samym kolorze. Sekwencję w jednym kolorze możesz
          potem przenieść w całości; mieszana zostaje tam, gdzie leży.
        </p>
        <h3>Wcześnie odkrywaj zakryte karty</h3>
        <p>
          To 44 zakryte karty sprawiają, że gra jest trudna. Wybieraj ruchy, które odsłaniają kartę, i pracuj nad
          kolumnami z największą liczbą zakrytych kart.
        </p>
        <h3>Opróżnij kolumnę i dobrze ją wykorzystaj</h3>
        <p>
          Pusta kolumna pozwala rozplątać mieszaną sekwencję, zamienić kolejność kart albo odłożyć króla. Nie zapełniaj
          jej pierwszą lepszą kartą: używaj jej jako warsztatu, a potem połóż na niej sekwencję zaczynającą się od króla.
        </p>
        <h3>Ustaw wysokie karty przed kolejnym rozdaniem</h3>
        <p>
          Każde rozdanie kładzie kartę na każdej kolumnie, być może na sekwencji, którą właśnie budujesz. Przed
          rozdaniem wykonaj wszystkie możliwe ruchy, żeby nowe karty spadły tam, gdzie najmniej zaszkodzą.
        </p>
        <h3>Nie bój się rozdać wcześnie</h3>
        <p>
          Gdy skończą ci się sensowne ruchy, rozdanie jest często lepsze niż przekładanie kart tam i z powrotem. Najpierw
          jednak zapełnij każdą pustą kolumnę, bo i tak musisz to zrobić.
        </p>
        <h3>Cofanie to twój sprzymierzeniec</h3>
        <p>
          Zwłaszcza przy 4 kolorach nie da się przewidzieć wystarczająco daleko, czy każdy ruch jest dobry. Wypróbuj jedną
          drogę; jeśli cię zablokuje, cofnij ją i spróbuj innej.
        </p>

        <h2>Krótka historia</h2>
        <p>
          W Pająka gra się co najmniej od lat 40. XX wieku. Lubili go gracze, dla których Klondike za bardzo zależał od
          szczęścia. Ogromną popularność zdobył, gdy Microsoft dodał go do Windows pod koniec lat 90., i dziś należy do
          najczęściej granych pasjansów w internecie.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-freecell": {
    title: "FreeCell zasady: jak grać i wygrywać",
    description:
      "Naucz się FreeCell: rozkład kart, jak działają wolne komórki, jak przenosić sekwencje i strategie, dzięki którym wygrasz prawie każde rozdanie.",
    h1: "Jak grać we FreeCell: zasady, rozkład i strategia na wygraną",
    faq: [
      {
        q: "Czy każde rozdanie FreeCell da się wygrać?",
        a: "Prawie każde. Z pierwszych 32 000 rozdań Microsoftu tylko jednego, rozdania nr 11982, nigdy nie udało się rozwiązać. Z czterema wolnymi komórkami prawie każde losowe rozdanie da się wygrać z dobrym planem.",
      },
      {
        q: "Ile kart można przenieść naraz we FreeCell?",
        a: "Ściśle biorąc, po jednej. Sekwencję można jednak przełożyć krok po kroku przez wolne komórki i puste kolumny, dlatego gry pozwalają przenieść ją jednym ruchem, jeśli by się to udało: do (wolne komórki + 1) × 2 za każdą pustą kolumnę.",
      },
      {
        q: "Czy na pustą kolumnę można położyć dowolną kartę?",
        a: "Tak. We FreeCell pustą kolumnę może zająć dowolna karta albo sekwencja. Inaczej niż w Klondike, nie musi to być król.",
      },
      {
        q: "Czy mogę zabrać kartę ze stosu końcowego?",
        a: "Zasady bywają różne: w niektórych wersjach karta na stosie końcowym zostaje na stałe. W Zolitaire możesz przeciągnąć wierzchnią kartę stosu końcowego z powrotem do kolumny, jeśli jej potrzebujesz. Karty odkładają się automatycznie dopiero wtedy, gdy żadna inna karta nie może ich już potrzebować.",
      },
      {
        q: "Czym FreeCell różni się od zwykłego pasjansa?",
        a: "We FreeCell wszystkie 52 karty leżą odkryte, nie ma talii, a do parkowania kart masz cztery wolne komórki. Prawie wszystko zależy od ciebie, więc to gra planowania, a nie szczęścia.",
      },
    ],
    body: (
      <>
        <p className="lead">
          FreeCell to pasjans, w którym nic nie jest ukryte. Wszystkie karty leżą odkryte, nie ma talii do dobierania, a
          cztery wolne komórki dają ci pole manewru. Prawie każde rozdanie da się wygrać, więc we FreeCell liczy się
          planowanie, a nie szczęście.
        </p>

        <h2>Cel gry</h2>
        <p>
          Przenieś wszystkie 52 karty na cztery <strong>stosy końcowe</strong>, po jednym na kolor, układane od asa do
          króla.
        </p>

        <h2>Jak rozłożyć FreeCell</h2>
        <ol>
          <li>Potasuj talię 52 kart.</li>
          <li>Rozłóż wszystkie karty odkryte w ośmiu kolumnach, od lewej do prawej: pierwsze cztery kolumny dostają po siedem kart, ostatnie cztery po sześć.</li>
          <li>W lewym górnym rogu zostaw miejsce na cztery puste <strong>wolne komórki</strong>, a w prawym górnym na cztery stosy końcowe.</li>
        </ol>
        <GuideFigure name="freecell-layout" locale="pl" />

        <h2>Zasady</h2>
        <h3>Układanie w kolumnach</h3>
        <p>
          Kartę możesz położyć na karcie o jeden wyższej i w innym kolorze: czerwoną 5 na czarną 6. Ruszyć można tylko
          ostatnią kartę kolumny.
        </p>
        <h3>Wolne komórki</h3>
        <p>
          Każda wolna komórka mieści jedną kartę, dowolną. Odłóż tam kartę, żeby dostać się do karty pod nią, i zagraj ją
          później z powrotem do kolumny albo na stos końcowy, gdy tylko się da.
        </p>
        <h3>Puste kolumny</h3>
        <p>Na pustą kolumnę możesz położyć dowolną kartę albo sekwencję.</p>
        <h3>Stosy końcowe</h3>
        <p>Każdy stos końcowy zaczyna się od asa i rośnie w tym samym kolorze aż do króla.</p>
        <h3>Przenoszenie kilku kart</h3>
        <p>
          Oficjalnie przenosisz karty po jednej. Uporządkowaną sekwencję można jednak przełożyć przez puste wolne komórki i
          kolumny, dlatego gry FreeCell pozwalają przenieść całą sekwencję naraz, jeśli jest dość miejsca. Z <em>k</em>{" "}
          pustymi komórkami i <em>p</em> pustymi kolumnami przeniesiesz (<em>k</em> + 1) × 2<sup><em>p</em></sup> kart:
          5 kart z czterema pustymi komórkami, 10 z czterema komórkami i jedną pustą kolumną.
        </p>

        <h2>Strategie we FreeCell</h2>
        <h3>Planuj, zanim ruszysz</h3>
        <p>
          Wszystko leży odkryte, więc najpierw popatrz. Znajdź asy i dwójki i sprawdź, co na nich leży. Pierwsze ruchy
          powinny prowadzić do ich uwolnienia.
        </p>
        <h3>Trzymaj wolne komórki puste</h3>
        <p>
          Każda karta w wolnej komórce to o jedną komórkę mniej do pracy i krótsze sekwencje, które możesz przenieść
          naraz. Używaj komórek na krótko, żeby coś odsłonić, a potem znowu je opróżniaj.
        </p>
        <h3>Opróżnij kolumnę</h3>
        <p>
          Pusta kolumna jest warta więcej niż wolna komórka: mieści całą sekwencję i podwaja długość sekwencji, które
          możesz przenieść. Krótką kolumnę często opłaca się rozebrać wcześnie.
        </p>
        <h3>Nie zapełniaj ostatniej komórki</h3>
        <p>
          Zapełnienie wszystkich czterech komórek bez możliwości ich opróżnienia to najczęstsza przyczyna porażki. Zawsze
          zostawiaj sobie wyjście.
        </p>
        <h3>Buduj długie sekwencje</h3>
        <p>
          Długie sekwencje na przemian czerwonych i czarnych kart da się potem przenieść razem, a przy okazji utrzymują
          karty w porządku dla stosów końcowych.
        </p>
        <h3>Wyprowadzaj niskie karty</h3>
        <p>
          Niskie karty zakopane wysoko w kolumnie blokują wszystko. Zolitaire sam odkłada karty na stosy końcowe, gdy
          żadna inna karta nie może ich już potrzebować, więc możesz się skupić na trudnej części.
        </p>

        <h2>Krótka historia</h2>
        <p>
          FreeCell spopularyzował Paul Alfille, który zaprogramował go w 1978 roku, a sławny stał się, gdy Microsoft
          dołączył go do Windows 95. Jego 32 000 numerowanych rozdań stało się wyzwaniem dla całej społeczności, a gracze
          udowodnili, że da się wygrać wszystkie poza jednym.
        </p>

        <h2>Inne pasjanse</h2>
        <p>
          Lubisz gry, w których widzisz każdą kartę? Spróbuj <Link href={p("/pyramid-solitaire")}>Pasjansa Piramidy</Link>.
          Na dłuższe wyzwanie zagraj w <Link href={p("/spider-solitaire-2-suits")}>Pasjansa Pająka na 2 kolory</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-pyramid-solitaire": {
    title: "Zasady Pasjansa Piramida (Pyramid Solitaire)",
    description:
      "Naucz się Piramidy: piramida z 28 kart, które pary dają razem 13, talia i karty odkryte oraz strategie, dzięki którym rozbierzesz całą piramidę.",
    h1: "Jak grać w Pasjansa Piramidę: zasady i strategia",
    faq: [
      {
        q: "Ile są warte figury w Piramidzie?",
        a: "Walet jest wart 11, dama 12, a król 13. As jest wart 1. Król sam daje 13, więc usuwa się go bez pary.",
      },
      {
        q: "Które pary dają razem 13?",
        a: "As i dama, 2 i walet, 3 i 10, 4 i 9, 5 i 8, 6 i 7. Króle schodzą same.",
      },
      {
        q: "Kiedy karta piramidy jest wolna?",
        a: "Gdy nie ma już żadnej z dwóch kart, które na niej leżą (kart z rzędu niżej, które na nią zachodzą). Najniższy rząd jest wolny od początku.",
      },
      {
        q: "Ile razy mogę przejść przez talię?",
        a: "To zależy od wybranych zasad. Zolitaire oferuje 1 przejście, 3 przejścia (zwykła zasada) i przejścia bez limitu.",
      },
      {
        q: "Czy Piramidę trudno wygrać?",
        a: "Tak, to jeden z trudniejszych pasjansów. Z jednym przejściem przez talię da się ułożyć tylko niewielką część rozdań. Trzy albo nieograniczone przejścia sprawiają, że gra jest dużo łaskawsza.",
      },
      {
        q: "Czy muszę opróżnić talię, żeby wygrać?",
        a: "Nie. Wygrywasz, gdy usuniesz 28 kart piramidy. Karty, które zostały w talii albo na stosie kart odkrytych, nie mają znaczenia.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Pasjans Piramida (Pyramid Solitaire) to szybka gra z prostym liczeniem: usuwaj pary kart, które razem dają 13,
          aż piramida zniknie. Zasad nauczysz się w minutę, ale do wygranej potrzebne jest prawdziwe planowanie.
        </p>

        <h2>Cel gry</h2>
        <p>
          Usuń wszystkie 28 kart piramidy, zdejmując pary, które razem dają 13, i pojedyncze króle.
        </p>

        <h2>Wartości kart</h2>
        <table className="compare">
          <thead>
            <tr><th>Karta</th><th>Wartość</th><th>Pasuje do</th></tr>
          </thead>
          <tbody>
            <tr><td>As</td><td>1</td><td>Dama</td></tr>
            <tr><td>2</td><td>2</td><td>Walet</td></tr>
            <tr><td>3</td><td>3</td><td>10</td></tr>
            <tr><td>4</td><td>4</td><td>9</td></tr>
            <tr><td>5</td><td>5</td><td>8</td></tr>
            <tr><td>6</td><td>6</td><td>7</td></tr>
            <tr><td>Król</td><td>13</td><td>Usuwany sam</td></tr>
          </tbody>
        </table>

        <h2>Jak rozłożyć Piramidę</h2>
        <ol>
          <li>Potasuj talię 52 kart.</li>
          <li>Ułóż odkrytą piramidę z siedmiu rzędów: jedna karta na samej górze, potem dwie i tak dalej, aż do siedmiu w najniższym rzędzie. Każda karta zachodzi na dwie karty nad nią. To razem 28 kart.</li>
          <li>Pozostałe 24 karty połóż zakryte jako <strong>talię</strong>, z miejscem obok na <strong>karty odkryte</strong>.</li>
        </ol>
        <GuideFigure name="pyramid-layout" locale="pl" />

        <h2>Zasady</h2>
        <h3>Wolne karty</h3>
        <p>
          Kartę piramidy można zagrać, gdy znikną obie karty, które ją zakrywają. Na początku wolnych jest tylko siedem
          kart najniższego rzędu.
        </p>
        <h3>Usuwanie par</h3>
        <p>
          Wybierz dwie wolne karty, które razem dają 13, a znikną. Parę mogą tworzyć dwie karty piramidy albo karta
          piramidy i wierzchnia karta odkryta z talii. Króle usuwa się same.
        </p>
        <h3>Talia i karty odkryte</h3>
        <p>
          Kliknij talię, żeby odkryć kartę na stos kart odkrytych. Wierzchnia karta tego stosu może utworzyć parę z każdą
          wolną kartą piramidy. Gdy talia się skończy, możesz odwrócić karty odkryte i przejść przez nie jeszcze raz,
          tyle razy, na ile pozwalają przejścia: 1, 3 albo bez limitu.
        </p>
        <h3>Wygrana i przegrana</h3>
        <p>
          Wygrywasz, gdy piramida zniknie. Przegrywasz, gdy nie da się już utworzyć żadnej pary i nie zostały ci
          przejścia przez talię.
        </p>

        <h2>Strategie w Piramidzie</h2>
        <h3>Popatrz, zanim utworzysz parę</h3>
        <p>
          Często karta pasuje do więcej niż jednego partnera. Wybierz parę, która odsłoni nową kartę w piramidzie, a nie
          taką, która tylko zużywa kartę odkrytą z talii.
        </p>
        <h3>Myśl od góry do dołu</h3>
        <p>
          Szczyt piramidy jest najtrudniej dostępny. Sprawdź, jakich kart potrzebujesz, żeby uwolnić górne rzędy, i
          zachowaj dla nich ich pary.
        </p>
        <h3>Rozbieraj obie strony równo</h3>
        <p>
          Każdą kartę blokują dwie karty z rzędu niżej, które na nią zachodzą. Jeśli pracujesz tylko po jednej stronie, karty pośrodku pozostają
          zablokowane. Rozkładaj pary na całą piramidę.
        </p>
        <h3>Śledź talię</h3>
        <p>
          Talia w każdym przejściu wychodzi w tej samej kolejności. W pierwszym przejściu zapamiętaj, gdzie leżą
          przydatne karty, żeby w następnym zachować dla nich właściwe karty piramidy.
        </p>
        <h3>Pary z piramidy przed parami z kartą odkrytą</h3>
        <p>
          Para z dwóch kart piramidy usuwa z niej dwa razy więcej. Jeśli masz wybór, weź ją, a kartę odkrytą z talii
          zachowaj na później.
        </p>

        <h2>Inne gry do wypróbowania</h2>
        <p>
          Jeśli lubisz liczyć, spodoba ci się pewnie też <Link href={p("/mahjong")}>Mahjong</Link>, kolejna gra w łączenie
          par. Na klasykę zagraj w <Link href={p("/")}>pasjansa</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-spades": {
    title: "Spades (Pik) zasady: deklaracja i punktacja",
    description:
      "Naucz się Spades (Pik): rozdanie, deklaracja z partnerem, deklaracja 0 (Nil), lewy, punktacja i nadróbki oraz strategie, które dają więcej wygranych rozdań.",
    h1: "Jak grać w Spades: zasady, deklaracja, punktacja i strategia",
    faq: [
      {
        q: "Co oznacza deklaracja 0 (Nil) w Spades?",
        a: "Deklaracja 0, nazywana Nil, to zakład, że w rozdaniu nie weźmiesz ani jednej lewy. Jeśli się uda, twoja drużyna dostaje +100; jeśli weźmiesz choćby jedną, drużyna traci 100. Deklarację partnera liczy się osobno.",
      },
      {
        q: "Czym są nadróbki w Spades?",
        a: "Nadróbki (po angielsku bags, overtricks albo sandbags) to lewy, które drużyna bierze ponad swoją deklarację. Każda jest warta 1 punkt, ale za każde 10 zebranych nadróbek drużyna traci 100 punktów.",
      },
      {
        q: "Czy w piki można wychodzić w każdej chwili?",
        a: "Nie. W piki możesz wyjść dopiero, gdy piki zostały otwarte, czyli gdy ktoś zagrał pika do innego koloru, bo nie miał kart w kolorze wyjścia. Wyjątek: na ręce zostały ci same piki.",
      },
      {
        q: "Co się dzieje, gdy drużyna nie ugra deklaracji?",
        a: "Drużyna wpada: traci 10 punktów za każdą zadeklarowaną lewę, a lewy, które wzięła, nie liczą się wcale.",
      },
      {
        q: "Do ilu punktów gra się w Spades?",
        a: "Najczęściej do 500, a 250 daje krótszą partię. W Zolitaire możesz wybrać jedno albo drugie.",
      },
      {
        q: "Kto jest moim partnerem w Spades?",
        a: "Gracz siedzący naprzeciwko ciebie. W Zolitaire grasz z komputerowym partnerem przeciwko dwóm komputerowym rywalom, a przyciskiem Postacie wybierasz, kto gdzie siedzi.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Spades (Pik) to gra w lewy dla czterech osób w dwóch drużynach. Przed każdym rozdaniem ty i twój partner
          deklarujecie, ile lew weźmiecie, a potem próbujecie wziąć dokładnie tyle. Piki są zawsze atutem i stąd nazwa
          gry. Jeśli grasz w brydża albo w tysiąca, lewy i atuty będą ci znajome.
        </p>

        <h2>Cel gry</h2>
        <p>
          Jako pierwsza drużyna dojdź do docelowej liczby punktów (500 albo 250). Punkty zdobywacie, ugrywając
          deklarację drużyny, a tracicie je, gdy jej nie ugracie albo weźmiecie za dużo dodatkowych lew.
        </p>

        <h2>Gracze i rozdanie</h2>
        <ul>
          <li>Czterech graczy: ty i osoba naprzeciwko tworzycie drużynę przeciwko pozostałym dwóm.</li>
          <li>Zwykła talia 52 kart. As jest najwyższy: A, K, D, W, 10 aż do 2.</li>
          <li>Rozdający rozdaje wszystkie karty po jednej w lewo, więc każdy ma 13. Z każdym rozdaniem rozdawanie przechodzi o jedno miejsce w lewo.</li>
        </ul>

        <h2>Deklaracja</h2>
        <p>
          Gdy wszyscy obejrzą karty, każdy gracz po kolei deklaruje, ile lew spodziewa się wziąć, od 0 do 13, zaczynając
          od osoby na lewo od rozdającego. Twoja deklaracja i deklaracja partnera sumują się w kontrakt drużyny.
        </p>
        <h3>Deklaracja 0 (Nil)</h3>
        <p>
          Deklaracja 0, nazywana <strong>Nil</strong>, jest wyjątkowa: to zakład, że nie weźmiesz żadnej lewy. Jeśli się
          uda, jest warta 100 punktów, jeśli nie, kosztuje 100. Deklarację partnera liczy się osobno, a lewy, które
          weźmiesz, się do niej nie wliczają.
        </p>
        <h3>Jak policzyć swoje lewy</h3>
        <p>
          Asy i króle w kolorach bocznych licz jako prawdopodobne lewy, wysokie piki jako lewy, a każdego kolejnego pika z
          długiego koloru jako możliwą dodatkową lewę. Krótki kolor boczny (dwie karty albo żadnej) może dać lewy, bo gdy
          go zabraknie, przebijesz pikiem.
        </p>

        <h2>Rozgrywka</h2>
        <ol>
          <li>Osoba na lewo od rozdającego wychodzi do pierwszej lewy dowolną kartą, byle nie pikiem.</li>
          <li>Każdy musi dołożyć do koloru, jeśli może. Jeśli nie możesz, zagrywasz dowolną kartę, także pika.</li>
          <li>Lewę bierze najwyższy pik albo, jeśli nie ma w niej pików, najwyższa karta w kolorze wyjścia.</li>
          <li>Kto weźmie lewę, wychodzi do następnej.</li>
          <li>W piki nie można wychodzić, dopóki nie zostaną <strong>otwarte</strong> (zagrane do innego koloru), chyba że masz same piki.</li>
        </ol>

        <h2>Punktacja</h2>
        <table className="compare">
          <thead>
            <tr><th>Wynik</th><th>Punkty</th></tr>
          </thead>
          <tbody>
            <tr><td>Drużyna ugrywa deklarację</td><td>+10 za każdą zadeklarowaną lewę</td></tr>
            <tr><td>Każda dodatkowa lewa (nadróbka)</td><td>+1</td></tr>
            <tr><td>Drużyna nie ugrywa deklaracji</td><td>−10 za każdą zadeklarowaną lewę</td></tr>
            <tr><td>Nil ugrany</td><td>+100</td></tr>
            <tr><td>Nil przegrany</td><td>−100</td></tr>
            <tr><td>Każde 10 zebranych nadróbek</td><td>−100</td></tr>
          </tbody>
        </table>
        <p>
          Przykład: jeśli drużyna deklaruje 5 i bierze 7 lew, dostaje 50 + 2 = 52 punkty i zbiera 2 nadróbki. Jeśli
          weźmie tylko 4, traci 50.
        </p>

        <h2>Strategia w Spades</h2>
        <h3>Deklaruj uczciwie i ugrywaj</h3>
        <p>
          Nieugrana deklaracja kosztuje dużo więcej niż nadróbka. W razie wątpliwości deklaruj trochę mniej, ale nie tak
          mało, żeby nadróbki zaczęły się piętrzyć.
        </p>
        <h3>Pamiętaj o deklaracji partnera</h3>
        <p>
          Jeśli partner zadeklarował dużo, pomóż mu i nie zabieraj lew, które może wziąć. Jeśli zadeklarował Nil, chroń go:
          graj wysokie karty, żeby brać lewy, które inaczej musiałby wziąć on.
        </p>
        <h3>Licz piki</h3>
        <p>
          Pików jest 13. Zapamiętuj, ile już wyszło, żeby wiedzieć, kiedy twój niski pik stał się kartą, która bierze.
        </p>
        <h3>Pozbywaj się krótkich kolorów, żeby później przebijać</h3>
        <p>
          Jeśli wcześnie pozbędziesz się krótkiego koloru bocznego, przebijesz go pikiem, gdy ktoś znowu w niego wyjdzie.
        </p>
        <h3>Odpuszczaj, gdy deklaracja jest ugrana</h3>
        <p>
          Gdy drużyna ugra deklarację, graj nisko i nie bierz więcej lew, niż trzeba, zwłaszcza gdy zbliżacie się do 10
          nadróbek.
        </p>
        <h3>Doprowadź rywali do wpadki</h3>
        <p>
          Jeśli druga drużyna zadeklarowała dużo, każda lewa, którą im zabierzesz, może sprawić, że wpadną. Czasem jest to
          warte więcej niż uniknięcie nadróbki.
        </p>

        <h2>Inne gry karciane</h2>
        <p>
          Wolisz grać każdy na siebie? Spróbuj <Link href={p("/hearts")}>Kierek</Link>, kolejnej gry w lewy dla czterech
          osób, w której każdy liczy tylko swoje punkty, albo klasycznego <Link href={p("/")}>pasjansa</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-hearts": {
    title: "Kierki (Hearts): zasady i jak grać",
    description:
      "Naucz się Kierek (Hearts): oddawanie kart, otwarcie kierów, dama pik, zebranie wszystkich punktów i strategie, dzięki którym utrzymasz niski wynik.",
    h1: "Jak grać w Kierki: zasady, oddawanie kart, punktacja i strategia",
    faq: [
      {
        q: "Co znaczy zebrać wszystkie punkty w Kierkach?",
        a: "To wzięcie wszystkich kierów i damy pik w jednym rozdaniu (po angielsku Shooting the Moon). Zamiast dostać 26 punktów, dajesz 26 każdemu z pozostałych graczy, a sam dostajesz 0.",
      },
      {
        q: "Ile jest warta dama pik w Kierkach?",
        a: "13 punktów, tyle co wszystkie kiery razem. Każdy kier jest wart 1 punkt.",
      },
      {
        q: "Kto wychodzi pierwszy w Kierkach?",
        a: "Osoba, która po oddaniu kart ma 2 trefl. Musi nią wyjść.",
      },
      {
        q: "Kiedy można wyjść w kiery?",
        a: "Dopiero gdy kiery zostaną otwarte, czyli gdy ktoś dołożył kiera do lewy w innym kolorze, bo nie miał do koloru. Jeśli zostały ci same kiery, możesz wyjść w kiera mimo to.",
      },
      {
        q: "W którą stronę oddaje się karty w Kierkach?",
        a: "Kierunek się zmienia: w pierwszym rozdaniu w lewo, w drugim w prawo, w trzecim do osoby naprzeciwko, a w czwartym nie oddaje się kart. Potem cykl zaczyna się od nowa.",
      },
      {
        q: "Czym te Kierki różnią się od tradycyjnych polskich kierek?",
        a: "Tradycyjne kierki to seria rozdań z różnymi zakazami (bez lew, bez kierów, bez dam, bez panów, bez króla kier, bez dwóch ostatnich) i często z odgrywką. Tutaj grasz w wariant znany z Windows: jedno rozdanie z oddawaniem kart, w którym kiery i dama pik dają punkty karne.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Kierki (po angielsku Hearts) to gra w lewy, w której chcesz wziąć jak najmniej. Każdy kier, który weźmiesz,
          kosztuje punkt, a dama pik 13, więc celem jest ich unikać albo, jeśli masz odwagę, zebrać wszystkie i w ten
          sposób zgarnąć wszystkie punkty.
        </p>

        <h2>Cel gry</h2>
        <p>
          Miej najmniej punktów, gdy ktoś dojdzie do granicy (100 punktów albo 50 w krótkiej partii). W Kierkach punkty
          są złe.
        </p>

        <h2>Gracze i rozdanie</h2>
        <ul>
          <li>Czterech graczy, każdy gra na siebie.</li>
          <li>Zwykła talia 52 kart. As jest najwyższy. Nie ma atutu.</li>
          <li>Rozdaje się wszystkie karty, więc każdy ma 13.</li>
        </ul>

        <h2>Oddawanie kart</h2>
        <p>
          Przed każdym rozdaniem każdy wybiera trzy karty i oddaje je innemu graczowi. Kierunek zmienia się z każdym
          rozdaniem:
        </p>
        <ol>
          <li>W lewo.</li>
          <li>W prawo.</li>
          <li>Do osoby naprzeciwko.</li>
          <li>Bez oddawania: zatrzymujesz swoje karty.</li>
        </ol>
        <p>Potem cykl zaczyna się od nowa. Oddawaj karty, które by ci zaszkodziły, na przykład wysokie piki albo wysokie kiery.</p>

        <h2>Rozgrywka</h2>
        <ol>
          <li>Osoba z <strong>2 trefl</strong> wychodzi nią do pierwszej lewy.</li>
          <li>Każdy musi dołożyć do koloru, jeśli może. Jeśli nie możesz, zagraj dowolną kartę.</li>
          <li>Lewę bierze najwyższa karta w kolorze wyjścia. Kto ją weźmie, wychodzi do następnej.</li>
          <li>W pierwszej lewie nie wolno zagrywać punktów (żadnego kiera ani damy pik), chyba że nie masz nic innego.</li>
          <li>W kiery nie można wychodzić, dopóki nie zostaną <strong>otwarte</strong>: dopóki ktoś nie dołoży kiera do innego koloru. Jeśli masz same kiery, możesz wyjść w kiera.</li>
        </ol>

        <h2>Punktacja</h2>
        <table className="compare">
          <thead>
            <tr><th>Karta</th><th>Punkty</th></tr>
          </thead>
          <tbody>
            <tr><td>Każdy kier</td><td>1</td></tr>
            <tr><td>Dama pik</td><td>13</td></tr>
            <tr><td>Każda inna karta</td><td>0</td></tr>
          </tbody>
        </table>
        <p>
          W każdym rozdaniu jest 26 punktów. Na koniec rozdania każdy gracz sumuje punkty w lewach, które wziął.
        </p>
        <h3>Zebranie wszystkich punktów</h3>
        <p>
          Jeśli gracz weźmie <strong>wszystkie 13 kierów i damę pik</strong> (po angielsku Shooting the Moon), dostaje 0
          punktów, a każdy z pozostałych 26. To ryzykowne: jeśli zabraknie ci jednego kiera, to ty zbierzesz 25 punktów.
        </p>

        <h2>Strategia w Kierkach</h2>
        <h3>Oddaj niebezpieczne karty</h3>
        <p>
          As i król pik są niebezpieczne: mogą zostać zmuszone do wzięcia damy. Oddaj je, chyba że masz dość niskich
          pików, żeby je osłonić. Oddawanie wysokich kierów też jest dobrym pomysłem.
        </p>
        <h3>Pozbądź się całego koloru</h3>
        <p>
          Jeśli oddasz wszystkie karty z krótkiego koloru, możesz potem zrzucać punkty do lew innych graczy, gdy ktoś
          w ten kolor wyjdzie.
        </p>
        <h3>Zachowaj niskie karty na później</h3>
        <p>
          Niskie karty pozwalają przepuścić lewę pod wyższą kartą. Zatrzymaj kilka w każdym kolorze, żeby pod koniec
          rozdania nie musieć brać lewy pełnej kierów.
        </p>
        <h3>Wyciągnij damę</h3>
        <p>
          Jeśli nie masz damy pik ani kart wyższych od niej, wychodź w niskie piki. Kto trzyma damę, może być zmuszony
          dołożyć ją do cudzej lewy, albo do twojej, jeśli nie uważasz.
        </p>
        <h3>Uważaj na kogoś, kto zbiera wszystko</h3>
        <p>
          Jeśli jeden gracz bierze każdego kiera, weź sobie jednego kiera, żeby go zatrzymać. Jeden punkt jest dużo lepszy
          niż 26.
        </p>

        <h2>Inne gry karciane</h2>
        <p>
          Chcesz grać z partnerem? Spróbuj <Link href={p("/spades")}>Spades</Link>, w którym deklarujecie lewy jako
          drużyna. Na spokojną grę w pojedynkę wybierz <Link href={p("/freecell")}>FreeCell</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-mahjong": {
    title: "Mahjong zasady: kamienie i jak grać",
    description:
      "Naucz się Mahjonga (Mahjong Solitaire): które kamienie są wolne, jak łączyć pary, kolory, wiatry i smoki oraz strategie, dzięki którym oczyścisz planszę.",
    h1: "Jak grać w Mahjong: zasady, kamienie i strategia",
    faq: [
      {
        q: "Czy Mahjong Solitaire to to samo co mahjong?",
        a: "Nie. Tradycyjny mahjong to gra dla czterech osób, trochę jak remik. Mahjong Solitaire używa tych samych kamieni do łamigłówki w łączenie par dla jednej osoby. W internecie słowo mahjong zwykle oznacza właśnie wersję solitaire.",
      },
      {
        q: "Kiedy kamień jest wolny?",
        a: "Gdy nic na nim nie leży, a jego lewa albo prawa strona (albo obie) jest wolna. Kamień z sąsiadami po obu stronach jest zablokowany.",
      },
      {
        q: "Ile kamieni ma Mahjong Solitaire?",
        a: "144 w zestawach z kwiatami i porami roku; tutaj jest ich 136, czyli 34 zwykłe rodzaje po cztery: trzy kolory od 1 do 9, cztery wiatry i trzy smoki.",
      },
      {
        q: "Czy każdą planszę Mahjonga da się ułożyć?",
        a: "Każdą planszę w Zolitaire da się wygrać: kamienie są układane przez rozegranie wygranej partii od końca. Jeśli zdejmiesz pary w złej kolejności, możesz jednak utknąć, a wtedy możesz cofnąć ruch albo przetasować kamienie.",
      },
      {
        q: "Co zrobić, gdy nie ma już par?",
        a: "Możesz cofnąć ruchy i spróbować innej kolejności albo przetasować pozostałe kamienie w nowy układ, który wciąż da się oczyścić.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Mahjong Solitaire (nazywany też Mahjong Connect, Shanghai albo po prostu Mahjong) to łamigłówka dla jednej osoby
          z tradycyjnymi chińskimi kamieniami do mahjonga. Kamienie leżą w kilku warstwach, a ty oczyszczasz planszę,
          znajdując pary wolnych kamieni.
        </p>

        <h2>Cel gry</h2>
        <p>Usuń z planszy wszystkie kamienie, łącząc je w jednakowe pary.</p>

        <h2>Kamienie</h2>
        <p>Gra ma 136 kamieni: 34 różne rodzaje, każdy po cztery sztuki.</p>
        <ul>
          <li><strong>Kropki</strong> (koła), od 1 do 9.</li>
          <li><strong>Bambusy</strong> (patyki), od 1 do 9.</li>
          <li><strong>Znaki</strong> (chińskie cyfry), od 1 do 9.</li>
          <li><strong>Wiatry</strong>: wschodni, południowy, zachodni i północny.</li>
          <li><strong>Smoki</strong>: czerwony, zielony i biały.</li>
        </ul>
        <p>
          Dwa kamienie tworzą parę, gdy są dokładnie tego samego rodzaju: 5 kropek i 5 kropek, wiatr wschodni i wiatr
          wschodni.
        </p>

        <h2>Układ</h2>
        <p>
          Zolitaire używa układu, który nazywamy Latarnią: cztery warstwy kamieni, szerokie u dołu i wznoszące się do
          małego stosu pośrodku. Wyższe kamienie zakrywają części kamieni pod nimi, więc pracujesz od góry i od krawędzi do
          środka.
        </p>

        <h2>Zasady</h2>
        <h3>Wolne kamienie</h3>
        <p>Kamień jest wolny i można go zdjąć, gdy:</p>
        <ul>
          <li>nie leży na nim żaden kamień, nawet częściowo, oraz</li>
          <li>jego lewa albo prawa strona jest wolna (z tej strony, w tej samej warstwie, nie leży tuż obok żaden kamień).</li>
        </ul>
        <h3>Łączenie par</h3>
        <p>Kliknij dwa wolne kamienie tego samego rodzaju, a oba znikną.</p>
        <h3>Gdy utkniesz</h3>
        <p>
          Jeśli nie ma już wolnych par, możesz cofnąć ruch i spróbować innej kolejności albo przetasować pozostałe kamienie w
          nowy układ, który wciąż da się oczyścić.
        </p>

        <h2>Strategie w Mahjongu</h2>
        <h3>Zdejmuj kamienie, które odsłaniają najwięcej</h3>
        <p>
          Gdy masz wybór, usuwaj kamienie, które blokują inne: te na szczycie stosu i te na końcach długich rzędów.
        </p>
        <h3>Otwieraj długie rzędy</h3>
        <p>Najdłuższe rzędy mają najwięcej zablokowanych kamieni. Rozbieraj je z obu końców.</p>
        <h3>Licz czwórki</h3>
        <p>
          Każdego rodzaju są dokładnie cztery kamienie. Jeśli trzy są wolne, zastanów się, które dwa zdjąć: trzeci może być
          potrzebny do ostatniego, zakopanego gdzie indziej.
        </p>
        <h3>Nie zakopuj pary</h3>
        <p>
          Jeśli dwa jednakowe kamienie leżą jeden na drugim, dolnego nie odsłonisz, dopóki nie zdejmiesz innego kamienia
          tego rodzaju. Najpierw zdejmij górny z innym partnerem.
        </p>
        <h3>Gdy utkniesz, użyj podpowiedzi</h3>
        <p>Podpowiedź wskazuje parę, po której zdjęciu zostanie najwięcej otwartych par.</p>

        <h2>Inne gry do wypróbowania</h2>
        <p>
          Lubisz łączyć pary? Spróbuj <Link href={p("/pyramid-solitaire")}>Pasjansa Piramidy</Link>, w którym pary kart
          dają razem 13. Albo odpocznij przy <Link href={p("/")}>klasycznym pasjansie</Link>.
        </p>
      </>
    ),
  },
};
