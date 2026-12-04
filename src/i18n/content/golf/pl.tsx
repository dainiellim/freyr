import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * Polish Golf: the classic game page, the Putt Putt page and the guide. Polish sites (CrazyGames,
 * Playgama) say "Pasjans Golf" and keep "Golf Solitaire", so both lead, matching the site's
 * Pasjans Piramida; Putt Putt keeps its name, with "łatwy Golf" beside it. Same ty and card terms
 * as pl.tsx and the TriPeaks pages: talia, karty odkryte (the waste), as, walet, dama, król.
 */
const p = (path: string) => localePath("pl", path);

export const plGolf: Content = {
  "/golf-solitaire": {
    title: "Pasjans Golf (Golf Solitaire) – graj za darmo",
    description:
      "Graj za darmo w Pasjansa Golf: oczyść siedem kolumn, odkładając karty o jeden wyższe lub niższe. Klasyczne zasady, cofanie i podpowiedzi, bez rejestracji.",
    name: "Pasjans Golf",
    faq: [
      {
        q: "Jak grać w Pasjansa Golf?",
        a: "Ostatnią kartę dowolnej kolumny odkładasz na stos kart odkrytych, jeśli jest o jeden wyższa albo niższa od wierzchniej, bez względu na kolor. Gdy nic nie pasuje, odwracasz kartę z talii. Wygrywasz, gdy zdejmiesz wszystkie 35 kart z siedmiu kolumn.",
      },
      {
        q: "Czy w Pasjansie Golf można położyć króla na asie?",
        a: "W klasycznym Golfie nie: sekwencja kończy się na królu i asie. Na króla możesz jednak położyć damę, a na asa dwójkę. Jeśli chcesz, żeby król i as się łączyły, zagraj w Pasjansa Putt Putt, łatwiejszą wersję.",
      },
      {
        q: "Skąd nazwa Golf?",
        a: "Jak w golfie wygrywa najniższy wynik. Każda karta, która zostaje na stole, gdy nie masz już ruchów, to jedno uderzenie. Tradycyjnie gra się dziewięć rozdań jak dziewięć dołków i sumuje uderzenia.",
      },
      {
        q: "Czy Pasjans Golf jest trudny?",
        a: "Klasyczny Golf to jeden z trudniejszych prostych pasjansów: przez talię przechodzisz raz, a król i as przerywają sekwencje, więc wielu rozdań nie da się oczyścić do końca. Skończyć z kilkoma kartami to i tak dobra partia.",
      },
      {
        q: "Czy to ta sama gra co karciany Golf ze znajomymi?",
        a: "Nie. Tamten Golf to inna gra dla dwóch i więcej osób, w której każdy ma przed sobą cztery lub sześć kart i wymienia je na niskie. Pasjans Golf to gra dla jednej osoby z siedmioma kolumnami.",
      },
      {
        q: "Czy Pasjans Golf jest za darmo?",
        a: "Tak. Graj, ile chcesz, w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez rejestracji.",
      },
    ],
    body: (
      <>
        <h1>Pasjans Golf – graj za darmo online</h1>
        <p className="lead">
          Pasjans Golf to szybka gra, w której liczy się planowanie: wszystkie karty widać od pierwszego ruchu. Odkładaj
          karty o jeden wyższe lub niższe, oczyść siedem kolumn i trzymaj wynik nisko, jak na rundzie golfa.
        </p>

        <h2>Jak grać w Pasjansa Golf</h2>
        <h3>Cel gry</h3>
        <p>Zdjąć wszystkie 35 kart z siedmiu kolumn, a jeśli się nie da, zostawić ich jak najmniej.</p>
        <h3>Rozkład kart</h3>
        <p>
          35 kart rozkłada się odkrytych w siedmiu kolumnach po pięć. Następna karta zostaje odwrócona jako pierwsza karta
          stosu odkrytego, a pozostałe 16 kart leży zakrytych w talii.
        </p>
        <GuideFigure name="golf-layout" locale="pl" />
        <h3>Zasady</h3>
        <ul>
          <li>Zagrać możesz tylko ostatnią kartę każdej kolumny – tę, na której nic nie leży.</li>
          <li>Idzie na stos, jeśli jest o jeden wyższa lub niższa od wierzchniej karty: dziewiątka pasuje na każdą ósemkę i każdą dziesiątkę.</li>
          <li>Kolor nie gra roli, a w jednej sekwencji możesz iść w górę i w dół: 4, 5, 6, 5, 4.</li>
          <li>Król i as się nie łączą: na króla pasuje tylko dama, na asa tylko dwójka.</li>
          <li>Brak ruchu? Odwróć wierzchnią kartę talii na stos i graj od niej. Drugiego przejścia przez talię nie ma.</li>
        </ul>
        <h3>Sterowanie</h3>
        <ul>
          <li>Kliknij lub dotknij ostatnią kartę kolumny, żeby odłożyć ją na stos, albo ją przeciągnij. Dotknij talii, żeby dobrać kartę.</li>
          <li><strong>Cofnij</strong> działa bez limitu, a <strong>Podpowiedź</strong> wskazuje kartę do zagrania albo talię, gdy nic nie pasuje.</li>
          <li>Licznik <strong>Zostało</strong> pokazuje karty wciąż leżące na stole: to twój wynik, im niższy, tym lepiej.</li>
        </ul>

        <h2>Szybkie porady</h2>
        <ol>
          <li>
            <strong>Przed startem obejrzyj cały stół.</strong> Wszystkie karty są widoczne, więc sekwencję możesz zaplanować,
            zanim ruszysz pierwszą kartę. Golf nagradza myślenie naprzód bardziej niż jakikolwiek inny prosty pasjans.
          </li>
          <li>
            <strong>Szukaj najdłuższej sekwencji.</strong> Jeśli na stosie leży siódemka, a na dole trzech kolumn widzisz 8,
            9 i 10, idź w górę. Im dłuższa seria, tym mniej kart musisz brać z talii.
          </li>
          <li>
            <strong>Kop w stronę potrzebnych kart.</strong> Gdy pasują dwie karty, weź tę z kolumny, która przykrywa karty,
            których szukasz. Górna karta kolumny uwalnia się dopiero, gdy znikną cztery pod nią.
          </li>
          <li>
            <strong>Zdejmuj króle i asy wcześnie.</strong> W klasycznym Golfie to ślepe uliczki: po królu tylko dama, po asie
            tylko dwójka. Zagraj je, póki sąsiednie karty są na stole.
          </li>
          <li>
            <strong>Nie marnuj talii.</strong> 16 kart i jedno przejście – dobieraj tylko wtedy, gdy na stole naprawdę nic
            nie pasuje.
          </li>
        </ol>

        <h2>Klasyczny Golf czy Putt Putt?</h2>
        <p>
          Zakładkami nad stołem zmieniasz zasady. Na tej stronie grasz w klasyczny, surowy Golf. W{" "}
          <Link href={p("/putt-putt-solitaire")}>Pasjansie Putt Putt</Link> król i as się łączą, więc sekwencja może iść
          dama, król, as, 2, a wygranych rozdań jest znacznie więcej. Niektóre serwisy nazywają te wersje trudnym i łatwym
          Golfem.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Klasyczny Golf</th><th>Putt Putt</th></tr>
          </thead>
          <tbody>
            <tr><td>Na króla</td><td>Tylko dama</td><td>Dama lub as</td></tr>
            <tr><td>Na asa</td><td>Tylko dwójka</td><td>Dwójka lub król</td></tr>
            <tr><td>Trudność</td><td>Trudniej, zasada klasyczna</td><td>Łatwiej</td></tr>
          </tbody>
        </table>
        <p>
          Istnieje jeszcze surowsza wersja, Golf z martwym królem (Dead King Golf), w której na króla nie można położyć
          niczego, nawet damy. Tutaj dama zawsze może pójść na króla.
        </p>

        <h2>Punktacja jak w golfie</h2>
        <p>
          Pasjans Golf zawdzięcza nazwę punktacji. Gdy talia się skończy, a ty utkniesz, każda karta w kolumnach to jedno
          uderzenie przeciwko tobie. Jeśli oczyścisz stół, schodzisz poniżej par: według tradycyjnych zasad każda karta,
          która została w talii, odejmuje jedno uderzenie. Wielu graczy rozgrywa dziewięć partii jak dziewięć dołków i
          sumuje wynik, więc jedna nieudana partia nie psuje całej rundy. Nasz{" "}
          <Link href={p("/guides/how-to-play-golf-solitaire")}>poradnik, jak grać w Pasjansa Golf</Link>, pokazuje
          punktację na przykładach.
        </p>

        <h2>Golf i jego rodzina</h2>
        <p>
          Golf to tradycyjny pasjans, w który grano prawdziwymi kartami na długo przed komputerami. Tę samą zasadę „o jeden
          wyżej lub niżej” mają inne gry: <Link href={p("/tripeaks-solitaire")}>Pasjans TriPeaks</Link> stosuje ją do trzech
          szczytów kart w większości zakrytych, a Czarna dziura (Black Hole) zbiera wszystkie karty na jeden środkowy stos.
          Jeśli lubisz otwarty stół i planowanie, spróbuj też <Link href={p("/pyramid-solitaire")}>Pasjansa Piramida</Link>{" "}
          albo <Link href={p("/freecell")}>FreeCell</Link>, gdzie także widzisz wszystkie karty od początku.
        </p>
      </>
    ),
  },

  "/putt-putt-solitaire": {
    title: "Pasjans Putt Putt – łatwy Golf za darmo",
    description:
      "Graj za darmo w Pasjansa Putt Putt: Pasjans Golf, w którym król i as się łączą, więc sekwencje idą w kółko. Łatwiejszy Golf, bez pobierania i rejestracji.",
    name: "Pasjans Putt Putt",
    faq: [
      {
        q: "Co to jest Pasjans Putt Putt?",
        a: "To Pasjans Golf z jedną zmianą: król i as liczą się jako sąsiednie. Możesz położyć króla na asa i asa na króla, więc sekwencja nie zatrzymuje się na końcach talii. Po angielsku nazywa się Putt Putt Solitaire.",
      },
      {
        q: "Czy Putt Putt jest łatwiejszy od Pasjansa Golf?",
        a: "Tak. W klasycznym Golfie króle i asy to ślepe uliczki, które przerywają sekwencje. W Putt Putt to zwykłe karty, więc budujesz dłuższe serie, zużywasz mniej talii i znacznie częściej czyścisz stół.",
      },
      {
        q: "Czy Putt Putt to łatwy tryb Golfa?",
        a: "Zwykle tak. Wiele aplikacji i stron nazywa zasadę z połączonym królem i asem łatwym Golfem, a tę bez połączenia trudnym. Stół, talia i punktacja są w obu takie same.",
      },
      {
        q: "Czy w Pasjansie Putt Putt liczy się kolor?",
        a: "Nie. Liczy się tylko wartość: na piątkę pasuje każda czwórka i każda szóstka, a na króla każda dama i każdy as.",
      },
      {
        q: "Jak liczy się punkty w Putt Putt?",
        a: "Jak w golfie: karty, które zostały na stole, to uderzenia, więc im mniej, tym lepiej. Jeśli oczyścisz stół, karty pozostałe w talii odejmują uderzenia i schodzisz poniżej par.",
      },
      {
        q: "Czy Pasjans Putt Putt jest za darmo?",
        a: "Tak. Działa za darmo w każdej przeglądarce, na telefonie, tablecie i komputerze, bez pobierania i bez rejestracji.",
      },
    ],
    body: (
      <>
        <h1>Pasjans Putt Putt – łatwy Golf za darmo online</h1>
        <p className="lead">
          Pasjans Putt Putt to spokojniejszy sposób gry w Pasjansa Golf. Stół, talia i punktacja zostają te same, ale król i
          as się łączą, więc sekwencja może przejść od damy przez króla i asa do dwójki bez zatrzymania.
        </p>

        <h2>Jak działa Putt Putt</h2>
        <p>
          Rozkładasz siedem kolumn po pięć odkrytych kart, jedną kartę na stos odkryty i 16 do talii. Ostatnią kartę każdej
          kolumny możesz odłożyć, jeśli jej wartość sąsiaduje z wierzchnią kartą stosu; kolor się nie liczy. Gdy nic nie
          pasuje, odwracasz kartę z talii, przez którą przechodzisz raz. Jedyna różnica względem{" "}
          <Link href={p("/golf-solitaire")}>Pasjansa Golf</Link> polega na tym, że końce się łączą:
        </p>
        <ul>
          <li>Na króla możesz położyć damę <strong>albo asa</strong>.</li>
          <li>Na asa możesz położyć dwójkę <strong>albo króla</strong>.</li>
          <li>Dozwolone są więc sekwencje walet, dama, król, as, 2, 3 albo 3, 2, as, król, dama.</li>
        </ul>
        <p>
          Dotknij ostatniej karty kolumny, żeby ją zagrać, albo przeciągnij ją na stos; dotknięcie talii dobiera kartę. Ruchy
          cofasz <strong>Cofnij</strong> ile razy chcesz; gdy utkniesz, <strong>Podpowiedź</strong> zdradzi następny ruch, a
          licznik <strong>Zostało</strong> pokazuje twój wynik.
        </p>

        <h2>Dlaczego połączenie króla z asem tyle zmienia</h2>
        <p>
          W talii jest osiem królów i asów. W klasycznym Golfie każdy z nich to ściana: gdy król trafi na stos, pójdzie na
          niego tylko dama, a po asie tylko dwójka. Jeden pechowy król z talii potrafi zakończyć długą sekwencję. Putt Putt
          usuwa te ściany. Dlatego wygrywa się tu znacznie więcej rozdań i wielu graczy wybiera tę wersję, gdy chce się
          zrelaksować.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Putt Putt</th><th>Klasyczny Golf</th></tr>
          </thead>
          <tbody>
            <tr><td>Król i as</td><td>Połączone</td><td>Niepołączone</td></tr>
            <tr><td>Przykładowa sekwencja</td><td>Dama, król, as, 2</td><td>Dama, król, potem tylko inna dama</td></tr>
            <tr><td>Najlepszy, gdy chcesz</td><td>Odpocząć i częściej wygrywać</td><td>Prawdziwego wyzwania</td></tr>
          </tbody>
        </table>
        <p>Zakładki nad stołem przenoszą cię z jednej wersji do drugiej, a każda prowadzi własne statystyki.</p>

        <h2>Sekwencja Putt Putt krok po kroku</h2>
        <p>
          Załóżmy, że na stosie leży walet, a na dole siedmiu kolumn są: dama pik, piątka kier, król karo, dziewiątka trefl,
          as kier, dwójka trefl i siódemka karo. Zobacz, jak daleko zajdzie jedna sekwencja:
        </p>
        <ol>
          <li>Dama pik na waleta.</li>
          <li>Król karo na damę.</li>
          <li>As kier na króla. Ten ruch jest dozwolony tylko w Putt Putt.</li>
          <li>Dwójka trefl na asa.</li>
        </ol>
        <p>
          To cztery karty z jednej karty stosu, a każdy ruch odsłania w swojej kolumnie nową kartę, która może przedłużyć
          serię. W klasycznym Golfie ten sam stół zatrzymałby się na królu, chyba że pojawiłaby się kolejna dama, i
          następnym ruchem byłoby dobranie z talii.
        </p>

        <h2>Putt Putt czy klasyczny Golf – co wybrać?</h2>
        <p>
          Wybierz Putt Putt, gdy chcesz spokojnej gry i częstszego czyszczenia stołu. To też najlepszy sposób, żeby nauczyć
          się Golfa, bo długie sekwencje pokazują, jak ważne jest planowanie. Wybierz klasyczny Golf, gdy każda decyzja ma
          ważyć: król i as przerywają serie, więc kolejność ruchów rozstrzyga o wiele więcej partii. W obu wersjach wszystkie
          karty są odkryte, więc to, czego się nauczysz, działa w obu, a nasz{" "}
          <Link href={p("/guides/how-to-play-golf-solitaire")}>poradnik do Pasjansa Golf</Link> omawia strategię każdej z nich.
        </p>

        <h2>Porady do Putt Putt</h2>
        <ol>
          <li>
            <strong>Myśl w kółko.</strong> Gdy końce się łączą, wartości tworzą pierścień. Król na stosie to już nie zła
            karta: szukaj dam i asów na dole kolumn.
          </li>
          <li>
            <strong>Zaplanuj całą sekwencję.</strong> Wszystkie karty widać, więc prześledź łańcuch przed startem. Wybierz
            kierunek, w górę lub w dół, który zużyje więcej kart.
          </li>
          <li>
            <strong>Rozbieraj wysokie kolumny.</strong> Przy dwóch równych wyborach weź ten, który odsłoni karty potrzebne ci
            wkrótce.
          </li>
          <li>
            <strong>Talię zostaw na chwile zastoju.</strong> 16 kart kończy się szybko. Dobieraj tylko wtedy, gdy żadna karta
            ze stołu nie pasuje.
          </li>
          <li>
            <strong>Szukaj lepszej drogi z Cofnij.</strong> Jeśli partia kończy się z kilkoma kartami na stole, wróć do
            ostatniego rozwidlenia i spróbuj przeciwnego kierunku.
          </li>
        </ol>

        <h2>Skąd ta nazwa</h2>
        <p>
          Pasjans Golf zawdzięcza nazwę punktacji: karty na stole to uderzenia, a wygrywa najniższy wynik. Putt Putt to po
          angielsku minigolf, łatwiejsze pole. Jeśli lubisz grać kartą o jeden wyżej lub niżej, spróbuj też{" "}
          <Link href={p("/tripeaks-solitaire")}>Pasjansa TriPeaks</Link>, który stosuje tę samą zasadę, z połączonym królem i
          asem, na trzech szczytach kart.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-golf-solitaire": {
    published: "2026-12-04",
    title: "Pasjans Golf: zasady i jak grać",
    description:
      "Naucz się grać w Pasjansa Golf: siedem kolumn, karty o jeden wyżej lub niżej, talia, zasada Putt Putt, punktacja jak w golfie i strategie na więcej wygranych.",
    h1: "Jak grać w Pasjansa Golf: zasady i strategia",
    faq: [
      {
        q: "Jakie karty można zagrać w Pasjansie Golf?",
        a: "Tylko ostatnią kartę każdej kolumny i tylko wtedy, gdy jej wartość jest dokładnie o jeden wyższa lub niższa od wierzchniej karty stosu. Kolor nie ma znaczenia.",
      },
      {
        q: "Co z królem w Pasjansie Golf?",
        a: "W klasycznym Golfie po królu może iść tylko dama, więc król często kończy sekwencję. W Putt Putt może też iść as. W surowej wersji z martwym królem na króla nie można zagrać niczego.",
      },
      {
        q: "Ile kart ma talia?",
        a: "Szesnaście – tyle zostaje po 35 kartach na stole i pierwszej karcie stosu. Odwracasz je po jednej i nie ma drugiego przejścia.",
      },
      {
        q: "Jak liczy się punkty w Pasjansie Golf?",
        a: "Każda karta pozostała w kolumnach to jedno uderzenie. Jeśli oczyścisz stół, każda karta w talii to uderzenie poniżej par. Wygrywa najniższa suma z dziewięciu lub osiemnastu partii.",
      },
      {
        q: "Czym różni się Golf od Pasjansa Putt Putt?",
        a: "Tylko zasadą króla i asa. W Putt Putt się łączą, więc sekwencje mogą iść w kółko; w klasycznym Golfie nie. Putt Putt jest łatwiejszy.",
      },
      {
        q: "Czy Pasjans Golf to to samo co TriPeaks?",
        a: "Nie, choć w obu buduje się stos kartami o jeden wyżej lub niżej. Golf zaczyna się od siedmiu kolumn po pięć kart, wszystkie odkryte; TriPeaks od trzech szczytów, w których 18 z 28 kart jest zakrytych.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Pasjans Golf to gra karciana dla jednej osoby: oczyszczasz siedem odkrytych kolumn, budując jeden stos kartami o
          jeden wyżej lub niżej. Zasady poznasz od razu, wszystkie karty widać, a cel jest jak w prawdziwym golfie: jak
          najniższy wynik.
        </p>

        <h2>Cel gry</h2>
        <p>
          Przenieść wszystkie 35 kart ze stołu na stos kart odkrytych. Jeśli się nie da, zostawić ich jak najmniej, bo każda
          pozostała karta to uderzenie na twojej karcie wyników.
        </p>

        <h2>Jak rozłożyć Pasjansa Golf</h2>
        <ol>
          <li>Dokładnie potasuj talię 52 kart.</li>
          <li>Rozłóż siedem kolumn po pięć kart, wszystkie odkryte i lekko przesunięte, żeby każda była widoczna. To 35 kart.</li>
          <li>Odwróć następną kartę obok talii. Od niej zaczyna się <strong>stos kart odkrytych</strong> (niektóre książki nazywają go stosem końcowym).</li>
          <li>Pozostałe 16 kart, zakrytych, to <strong>talia</strong>.</li>
        </ol>
        <GuideFigure name="golf-layout" locale="pl" />

        <h2>Zasady</h2>
        <h3>Którą kartę możesz zagrać</h3>
        <p>
          W każdej chwili masz siedem dostępnych kart: odkrytą kartę na dole każdej kolumny. Każda z nich może pójść na stos,
          gdy jej wartość jest dokładnie o jeden wyższa lub niższa od wierzchniej karty. Na szóstkę pasuje każda piątka i
          każda siódemka, w dowolnym kolorze. Zagranie karty uwalnia tę nad nią w tej samej kolumnie.
        </p>
        <h3>Budowanie sekwencji</h3>
        <p>
          Zagrana karta staje się nową wierzchnią kartą stosu, więc możesz grać dalej i zmieniać kierunek, kiedy chcesz. Przy
          czwórce na stosie seria 5, 6, 5, 4, 3 jest w pełni poprawna.
        </p>
        <h3>Dobieranie z talii</h3>
        <p>
          Gdy żadna z siedmiu dostępnych kart nie pasuje, odwróć wierzchnią kartę talii na stos i graj od niej. Talia służy
          tylko jeden raz – po jej wyczerpaniu nie zaczyna się od nowa.
        </p>
        <h3>Król i as</h3>
        <table className="compare">
          <thead>
            <tr><th></th><th>Klasyczny Golf</th><th>Putt Putt</th><th>Martwy król</th></tr>
          </thead>
          <tbody>
            <tr><td>Na króla</td><td>Dama</td><td>Dama lub as</td><td>Nic</td></tr>
            <tr><td>Na asa</td><td>2</td><td>2 lub król</td><td>2</td></tr>
            <tr><td>Trudność</td><td>Trudna</td><td>Łatwiejsza</td><td>Najtrudniejsza</td></tr>
          </tbody>
        </table>
        <p>
          W Zolitaire zagrasz w <Link href={p("/golf-solitaire")}>klasyczny Golf</Link> i w{" "}
          <Link href={p("/putt-putt-solitaire")}>Pasjansa Putt Putt</Link>, a zakładki nad stołem przełączają między nimi.
        </p>
        <h3>Koniec partii</h3>
        <p>
          Partia kończy się, gdy stół jest pusty – wtedy wygrywasz – albo gdy talia się skończyła i żadna dostępna karta nie
          pasuje na stos. Wtedy liczysz, co zostało.
        </p>

        <h2>Punktacja w Pasjansie Golf</h2>
        <p>
          Golf liczy się jak sport. Każda partia to dołek, a runda to zwykle dziewięć dołków, choć niektórzy grają wszystkie
          osiemnaście.
        </p>
        <ul>
          <li><strong>Karty pozostałe na stole:</strong> po jednym uderzeniu. Koniec z 4 kartami to wynik 4.</li>
          <li><strong>Oczyszczony stół:</strong> każda karta w talii to uderzenie poniżej par. Czysty stół z 3 kartami w talii to −3.</li>
          <li><strong>Runda:</strong> zsumuj dołki. Wygrywa najniższa suma, więc dobra dziewiątka może skończyć się blisko zera albo poniżej.</li>
        </ul>
        <p>
          Dzięki takiej punktacji trudna partia nie jest porażką, tylko bogeyem – to jeden z powodów, dla których Golf tak
          dobrze relaksuje.
        </p>

        <h2>Strategia w Pasjansie Golf</h2>
        <h3>Prześledź sekwencje przed pierwszym ruchem</h3>
        <p>
          Wszystkie karty są odkryte, więc Golf bardziej niż większość pasjansów przypomina łamigłówkę. Zanim zagrasz, prześledź
          możliwe łańcuchy od karty na stosie przez siedem dostępnych kart i te tuż nad nimi. Najlepszy pierwszy ruch to
          początek najdłuższego łańcucha, jaki znajdziesz.
        </p>
        <h3>Wybieraj kolumnę, nie tylko kartę</h3>
        <p>
          Często dwie kolumny pokazują kartę tej samej wartości. Weź tę z kolumny z większą liczbą kart albo z tej, która
          przykrywa brakującą ci wartość. Krótkie kolumny mogą poczekać – ich karty i tak szybko się uwolnią.
        </p>
        <h3>Traktuj króle i asy jak ściany</h3>
        <p>
          W klasycznym Golfie na króla na stosie pójdzie tylko dama. Zagrywaj króla, gdy masz gotową damę do kontynuacji,
          albo na końcu serii, kiedy i tak sięgnąłbyś do talii. To samo dotyczy asów i dwójek.
        </p>
        <h3>Licz wartości</h3>
        <p>
          Z każdej wartości są tylko cztery karty. Jeśli trzy dziewiątki już poszły, ostatnie ósemki i dziesiątki na stole
          mają mniej sposobów na połączenie. Zauważ, które wartości się kończą, i wykorzystaj je, póki jeszcze się łączą.
        </p>
        <h3>Dobieraj tylko wtedy, gdy musisz</h3>
        <p>
          16 kart talii to twoja rezerwa. Każda oszczędzona karta to uderzenie mniej, jeśli oczyścisz stół, więc odwracaj
          kartę dopiero, gdy żadna z siedmiu dostępnych nie pasuje.
        </p>
        <h3>Graj ponownie z Cofnij</h3>
        <p>
          Gdy partia kończy się z kartami na stole, cofnij się do wcześniejszego wyboru i spróbuj innej drogi. W otwartej grze
          jak Golf to najszybszy sposób, żeby nauczyć się, jak daleko patrzeć naprzód.
        </p>

        <h2>Golf, gra karciana i jej krewni</h2>
        <p>
          Pasjans Golf to nie towarzyska gra w Golfa, w której każdy ma przed sobą cztery lub sześć kart i wymienia je na
          niskie. To klasyczny pasjans dla jednej osoby, który dzieli zasadę „o jeden wyżej lub niżej” z{" "}
          <Link href={p("/tripeaks-solitaire")}>Pasjansem TriPeaks</Link>, ukrywającym większość kart zakrytych w trzech
          szczytach, oraz z Czarną dziurą, w której karty z wachlarzy po trzy trafiają na jeden środkowy stos.
        </p>

        <h2>Inne gry do wypróbowania</h2>
        <p>
          Jeśli szukasz kolejnej otwartej gry, w której planowanie się opłaca, spróbuj <Link href={p("/freecell")}>FreeCell</Link>,
          albo rozbierz piramidę kart parami dającymi 13 w <Link href={p("/pyramid-solitaire")}>Pasjansie Piramida</Link>.
        </p>
      </>
    ),
  },
};
