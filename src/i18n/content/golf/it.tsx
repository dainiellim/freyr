import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * Italian Golf: the classic game page, the Putt Putt page and the guide. Italian sites say
 * "Solitario Golf" and keep the English "Golf Solitaire", so both lead; Putt Putt keeps its name,
 * with "Golf facile" beside it. Same tu and card terms as it.tsx and the TriPeaks pages: mazzo,
 * scarti, sequenza, Asso, Fante, Donna, Re, and "di valore immediatamente superiore o inferiore".
 */
const p = (path: string) => localePath("it", path);

export const itGolf: Content = {
  "/golf-solitaire": {
    title: "Solitario Golf (Golf Solitaire) – Gioca gratis",
    description:
      "Gioca gratis al Solitario Golf: svuota sette colonne giocando sugli scarti carte di un punto superiore o inferiore. Regole classiche, senza registrazione.",
    name: "Solitario Golf",
    faq: [
      {
        q: "Come si gioca al Solitario Golf?",
        a: "Sposta sugli scarti l'ultima carta di una colonna qualsiasi se è di valore immediatamente superiore o inferiore alla carta degli scarti, di qualunque seme. Quando non puoi giocare nulla, gira la carta successiva del mazzo. Vinci quando hai tolto tutte le 35 carte delle sette colonne.",
      },
      {
        q: "Si può mettere un Re su un Asso nel Solitario Golf?",
        a: "Nel Golf classico no: la sequenza si ferma al Re e all'Asso. Su un Re puoi comunque mettere una Donna, e su un Asso un 2. Se vuoi che Re e Asso siano collegati, gioca al Solitario Putt Putt, la versione più facile.",
      },
      {
        q: "Perché si chiama Golf?",
        a: "Perché, come nel golf, vince il punteggio più basso. Ogni carta che resta sul tavolo quando non hai più mosse conta come un colpo, e per tradizione si giocano nove partite, cioè nove buche, sommando i colpi.",
      },
      {
        q: "Il Solitario Golf è difficile?",
        a: "Il Golf classico è uno dei solitari semplici più difficili: il mazzo passa una sola volta e Re e Asso interrompono le sequenze, quindi molte partite non si possono svuotare del tutto. Finire con poche carte è comunque una buona partita.",
      },
      {
        q: "È lo stesso gioco di carte Golf che si fa con gli amici?",
        a: "No. Quello è un altro gioco, per due o più persone, in cui ognuno ha una griglia di quattro o sei carte e cerca di sostituirle con carte basse. Il Solitario Golf si gioca da soli, con sette colonne.",
      },
      {
        q: "Il Solitario Golf è gratis?",
        a: "Sì. Gioca tutte le partite che vuoi nel browser, su telefono, tablet o computer, senza download e senza registrazione.",
      },
    ],
    body: (
      <>
        <h1>Gioca al Solitario Golf gratis online</h1>
        <p className="lead">
          Il Solitario Golf è un gioco veloce in cui conta soprattutto la pianificazione: tutte le carte sono scoperte fin
          dall'inizio. Gioca sugli scarti carte di un punto superiore o inferiore, svuota le sette colonne e tieni basso il
          punteggio, proprio come in un giro di golf.
        </p>

        <h2>Come giocare al Solitario Golf</h2>
        <h3>Obiettivo</h3>
        <p>Togliere tutte le 35 carte dalle sette colonne, o lasciarne il meno possibile.</p>
        <h3>Preparazione</h3>
        <p>
          Si distribuiscono 35 carte scoperte in sette colonne da cinque. La carta successiva viene girata come prima carta
          degli scarti, e nel mazzo restano 16 carte coperte.
        </p>
        <GuideFigure name="golf-layout" locale="it" />
        <h3>Regole</h3>
        <ul>
          <li>Si può giocare solo l'ultima carta di ogni colonna, quella su cui non c'è niente.</li>
          <li>Va sugli scarti se è di valore immediatamente superiore o inferiore alla carta degli scarti: un 9 può seguire qualsiasi 8 o qualsiasi 10.</li>
          <li>Semi e colori non contano, e nella stessa sequenza puoi salire e scendere: 4, 5, 6, 5, 4.</li>
          <li>Re e Asso non sono collegati: su un Re va solo una Donna, e su un Asso solo un 2.</li>
          <li>Nessuna mossa? Gira la prima carta del mazzo sugli scarti e riparti da lì. Il mazzo non si ripassa una seconda volta.</li>
        </ul>
        <h3>Comandi</h3>
        <ul>
          <li>Tocca o fai clic sull'ultima carta di una colonna per mandarla sugli scarti, oppure trascinala. Tocca il mazzo per pescare.</li>
          <li><strong>Annulla</strong> non ha limiti, e <strong>Suggerimento</strong> indica una carta giocabile, o il mazzo quando non va bene nulla.</li>
          <li>Il contatore <strong>Rimaste</strong> mostra le carte ancora sul tavolo: è il tuo punteggio, e più è basso meglio è.</li>
        </ul>

        <h2>Consigli veloci</h2>
        <ol>
          <li>
            <strong>Leggi tutto il tavolo prima di iniziare.</strong> Tutte le carte sono visibili, quindi puoi pianificare
            una sequenza prima di muovere una sola carta. Il Golf premia chi guarda avanti più di qualsiasi altro solitario
            semplice.
          </li>
          <li>
            <strong>Cerca la sequenza più lunga.</strong> Se sugli scarti c'è un 7 e vedi 8, 9 e 10 in fondo a tre colonne,
            sali. Ogni carta della sequenza ti risparmia una carta del mazzo.
          </li>
          <li>
            <strong>Scava verso le carte che ti servono.</strong> Se vanno bene due carte, gioca quella della colonna che
            copre le carte che cerchi. La carta in cima a una colonna si libera solo quando le quattro sotto sono andate.
          </li>
          <li>
            <strong>Togli presto Re e Assi.</strong> Nel Golf classico sono vicoli ciechi: dopo un Re viene solo una Donna,
            dopo un Asso solo un 2. Giocali finché le carte vicine sono ancora sul tavolo.
          </li>
          <li>
            <strong>Non sprecare il mazzo.</strong> Con 16 carte e un solo passaggio, pesca solo quando sul tavolo non c'è
            niente da giocare.
          </li>
        </ol>

        <h2>Golf classico o Putt Putt?</h2>
        <p>
          Cambia regola con le schede sopra il tavolo. In questa pagina giochi il Golf classico, la versione rigida. Nel{" "}
          <Link href={p("/putt-putt-solitaire")}>Solitario Putt Putt</Link> Re e Asso sono collegati, quindi una sequenza
          può andare Donna, Re, Asso, 2, e si vincono molte più partite. Alcuni siti chiamano le due versioni Golf difficile
          e Golf facile.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Golf classico</th><th>Putt Putt</th></tr>
          </thead>
          <tbody>
            <tr><td>Su un Re</td><td>Solo una Donna</td><td>Donna o Asso</td></tr>
            <tr><td>Su un Asso</td><td>Solo un 2</td><td>2 o Re</td></tr>
            <tr><td>Difficoltà</td><td>Più difficile, la regola classica</td><td>Più facile</td></tr>
          </tbody>
        </table>
        <p>
          Esiste una versione ancora più rigida, il Golf del Re morto (Dead King Golf), in cui su un Re non si può mettere
          niente, nemmeno una Donna. Qui una Donna può sempre seguire un Re.
        </p>

        <h2>Il punteggio come nel golf</h2>
        <p>
          Il Solitario Golf prende il nome dal punteggio. Quando il mazzo è finito e sei bloccato, ogni carta ancora nelle
          colonne è un colpo contro di te. Se svuoti il tavolo vai sotto par: secondo le regole tradizionali, ogni carta
          rimasta nel mazzo toglie un colpo. Molti giocano nove partite come nove buche e sommano tutto, così una partita
          andata male non rovina il giro. La nostra{" "}
          <Link href={p("/guides/how-to-play-golf-solitaire")}>guida su come giocare al Solitario Golf</Link> spiega il
          punteggio con degli esempi.
        </p>

        <h2>Il Golf e la sua famiglia</h2>
        <p>
          Il Golf è un solitario tradizionale, giocato con carte vere molto prima dei computer. Altri giochi usano la stessa
          regola «uno sopra o uno sotto»: il <Link href={p("/tripeaks-solitaire")}>Solitario TriPeaks</Link> la applica a
          tre picchi di carte quasi tutte coperte, e il Buco nero (Black Hole) porta tutte le carte su un unico mucchio
          centrale. Se ti piacciono il tavolo aperto e la pianificazione del Golf, prova il{" "}
          <Link href={p("/pyramid-solitaire")}>Solitario Piramide</Link> o <Link href={p("/freecell")}>FreeCell</Link>,
          dove anche lì vedi tutte le carte fin dall'inizio.
        </p>
      </>
    ),
  },

  "/putt-putt-solitaire": {
    title: "Solitario Putt Putt – Golf facile e gratis",
    description:
      "Gioca gratis al Solitario Putt Putt: il Solitario Golf in cui Re e Asso sono collegati, così le sequenze girano intorno. Il Golf facile, senza registrazione.",
    name: "Solitario Putt Putt",
    faq: [
      {
        q: "Che cos'è il Solitario Putt Putt?",
        a: "È il Solitario Golf con una regola diversa: Re e Asso contano come consecutivi. Puoi mettere un Re su un Asso e un Asso su un Re, quindi le sequenze non si fermano mai agli estremi del mazzo.",
      },
      {
        q: "Il Putt Putt è più facile del Solitario Golf?",
        a: "Sì. Nel Golf classico Re e Assi sono vicoli ciechi che interrompono le sequenze. Nel Putt Putt sono carte normali: fai sequenze più lunghe, usi meno mazzo e svuoti il tavolo molto più spesso.",
      },
      {
        q: "Il Putt Putt è lo stesso del Golf facile?",
        a: "Di solito sì. Molti siti chiamano Golf facile la regola con Re e Asso collegati, e Golf difficile quella rigida. Tavolo, mazzo e punteggio sono uguali in entrambi.",
      },
      {
        q: "I semi contano nel Solitario Putt Putt?",
        a: "No. Conta solo il valore: su un 5 puoi giocare qualsiasi 4 o qualsiasi 6, e su un Re qualsiasi Donna o qualsiasi Asso.",
      },
      {
        q: "Come si calcola il punteggio nel Putt Putt?",
        a: "Come nel golf: le carte rimaste sul tavolo sono i tuoi colpi, quindi meno sono, meglio è. Se svuoti il tavolo, le carte ancora nel mazzo ti tolgono colpi e vai sotto par.",
      },
      {
        q: "Il Solitario Putt Putt è gratis?",
        a: "Sì. È gratis in qualsiasi browser, su telefono, tablet o computer, senza download e senza registrazione.",
      },
    ],
    body: (
      <>
        <h1>Solitario Putt Putt: il Golf facile, gratis online</h1>
        <p className="lead">
          Il Solitario Putt Putt è il modo più rilassato di giocare al Solitario Golf. Tavolo, mazzo e punteggio restano
          gli stessi, ma Re e Asso sono collegati, quindi una sequenza può passare dalla Donna al Re, all'Asso e al 2 senza
          fermarsi.
        </p>

        <h2>Come funziona il Putt Putt</h2>
        <p>
          Si distribuiscono sette colonne da cinque carte scoperte, con una carta sugli scarti e 16 nel mazzo. L'ultima
          carta di qualsiasi colonna può andare sugli scarti se il suo valore è accanto a quello della carta in cima; i semi
          non contano. Quando non va bene niente, giri una carta del mazzo, che passa una volta sola. L'unica differenza
          rispetto al <Link href={p("/golf-solitaire")}>Solitario Golf</Link> è che le due estremità si uniscono:
        </p>
        <ul>
          <li>Su un Re puoi mettere una Donna <strong>o un Asso</strong>.</li>
          <li>Su un Asso puoi mettere un 2 <strong>o un Re</strong>.</li>
          <li>Quindi sono valide sequenze come Fante, Donna, Re, Asso, 2, 3 oppure 3, 2, Asso, Re, Donna.</li>
        </ul>
        <p>
          Tocca l'ultima carta di una colonna per giocarla, oppure trascinala sugli scarti, e tocca il mazzo per pescare.
          Con <strong>Annulla</strong> torni indietro di quante mosse vuoi; se sei bloccato, <strong>Suggerimento</strong>{" "}
          ti dice cosa giocare, e il contatore <strong>Rimaste</strong> tiene il punteggio.
        </p>

        <h2>Perché collegare Re e Asso cambia tanto</h2>
        <p>
          Nel mazzo ci sono otto tra Re e Assi. Nel Golf classico ognuno è un muro: quando un Re arriva sugli scarti può
          seguirlo solo una Donna, e dopo un Asso solo un 2. Un solo Re sfortunato pescato dal mazzo può chiudere una lunga
          sequenza. Nel Putt Putt quei muri spariscono: per questo si svuotano molte più partite, ed è la versione che tanti
          preferiscono per rilassarsi.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Putt Putt</th><th>Golf classico</th></tr>
          </thead>
          <tbody>
            <tr><td>Re e Asso</td><td>Collegati</td><td>Non collegati</td></tr>
            <tr><td>Sequenza di esempio</td><td>Donna, Re, Asso, 2</td><td>Donna, Re, poi solo un'altra Donna</td></tr>
            <tr><td>Ideale per</td><td>Rilassarsi e vincere di più</td><td>Una vera sfida</td></tr>
          </tbody>
        </table>
        <p>Le schede sopra il tavolo portano da una versione all'altra, e ognuna tiene le proprie statistiche.</p>

        <h2>Una sequenza di Putt Putt, passo dopo passo</h2>
        <p>
          Immagina che sugli scarti ci sia un Fante e che le ultime carte delle sette colonne siano Q♠, 5♥, K♦, 9♣, A♥, 2♣
          e 7♦. Ecco fin dove arriva una sola sequenza:
        </p>
        <ol>
          <li>Q♠ (Donna) sul Fante.</li>
          <li>K♦ (Re) sulla Donna.</li>
          <li>A♥ sul Re. Questa mossa è permessa solo nel Putt Putt.</li>
          <li>2♣ sull'Asso.</li>
        </ol>
        <p>
          Sono quattro carte a partire da un'unica carta degli scarti, e ogni mossa scopre una nuova carta nella sua colonna
          che può allungare la sequenza. Nel Golf classico lo stesso tavolo si ferma al Re, a meno che non spunti un'altra
          Donna, e la mossa successiva è pescare dal mazzo.
        </p>

        <h2>Putt Putt o Golf classico: quale scegliere?</h2>
        <p>
          Scegli il Putt Putt quando vuoi una partita tranquilla e svuotare il tavolo più spesso. È anche il modo migliore
          per imparare il Golf, perché le sequenze lunghe mostrano quanto conta pianificare. Scegli il Golf classico quando
          vuoi che ogni decisione pesi: con Re e Asso che interrompono le sequenze, l'ordine delle mosse decide molte più
          partite. Dato che in entrambi tutte le carte sono scoperte, ciò che impari vale per tutti e due, e la nostra{" "}
          <Link href={p("/guides/how-to-play-golf-solitaire")}>guida al Solitario Golf</Link> spiega la strategia di
          ciascuno.
        </p>

        <h2>Consigli per il Putt Putt</h2>
        <ol>
          <li>
            <strong>Ragiona in cerchio.</strong> Con le estremità unite, i valori formano un anello. Un Re sugli scarti ora
            è una buona carta: cerca Donne e Assi in fondo alle colonne.
          </li>
          <li>
            <strong>Pianifica tutta la sequenza.</strong> Tutte le carte sono visibili, quindi segui la catena prima di
            iniziare. Scegli la direzione, in su o in giù, che usa più carte.
          </li>
          <li>
            <strong>Libera le colonne alte.</strong> Davanti a due scelte equivalenti, prendi quella che scopre carte che ti
            serviranno presto.
          </li>
          <li>
            <strong>Tieni il mazzo per quando sei bloccato.</strong> 16 carte finiscono in fretta. Pesca solo quando nessuna
            carta del tavolo si può giocare.
          </li>
          <li>
            <strong>Usa Annulla per trovare una strada migliore.</strong> Se una partita finisce con qualche carta sul
            tavolo, torna all'ultima scelta e prova la direzione opposta.
          </li>
        </ol>

        <h2>Da dove viene il nome</h2>
        <p>
          Il Solitario Golf prende il nome dal punteggio: le carte rimaste sul tavolo sono colpi, e vince il punteggio più
          basso. Putt Putt è un altro nome inglese del minigolf, il percorso più facile. Se ti piace giocare una carta sopra
          o sotto, prova il <Link href={p("/tripeaks-solitaire")}>Solitario TriPeaks</Link>, che usa la stessa regola, con
          Re e Asso collegati, su tre picchi di carte.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-golf-solitaire": {
    published: "2026-12-04",
    title: "Solitario Golf: regole e come si gioca",
    description:
      "Impara a giocare al Solitario Golf: le sette colonne, carte di un punto superiore o inferiore, il mazzo, le regole del Putt Putt, il punteggio e le strategie.",
    h1: "Come giocare al Solitario Golf: regole e strategia",
    faq: [
      {
        q: "Quali carte si possono giocare nel Solitario Golf?",
        a: "Solo l'ultima carta di ogni colonna, e solo se il suo valore è esattamente uno sopra o uno sotto quello della carta in cima agli scarti. Seme e colore non contano.",
      },
      {
        q: "Cosa succede con il Re nel Solitario Golf?",
        a: "Nel Golf classico dopo un Re può venire solo una Donna, quindi i Re chiudono spesso una sequenza. Nel Putt Putt può seguire anche un Asso. Nella variante rigida del Re morto su un Re non si può giocare niente.",
      },
      {
        q: "Quante carte ha il mazzo?",
        a: "Sedici, dopo le 35 del tavolo e la prima carta degli scarti. Si girano una alla volta e non c'è un secondo passaggio.",
      },
      {
        q: "Come si calcola il punteggio del Solitario Golf?",
        a: "Ogni carta rimasta nelle colonne è un colpo. Se svuoti il tavolo, ogni carta ancora nel mazzo è un colpo sotto par. Vince il totale più basso su nove o diciotto partite.",
      },
      {
        q: "Che differenza c'è tra il Golf e il Solitario Putt Putt?",
        a: "Solo la regola di Re e Asso. Nel Putt Putt sono collegati, quindi le sequenze possono girare intorno; nel Golf classico no. Il Putt Putt è il più facile dei due.",
      },
      {
        q: "Il Solitario Golf è lo stesso del TriPeaks?",
        a: "No, anche se in entrambi si costruisce un mucchio salendo o scendendo di un punto. Nel Golf tutte le carte partono scoperte in sette colonne da cinque; nel TriPeaks 18 delle 28 carte del tavolo partono coperte in tre picchi.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Il Solitario Golf è un gioco di carte per una persona in cui svuoti sette colonne aperte costruendo un unico
          mucchio, una carta sopra o sotto. Si impara in fretta, tutte le carte sono visibili e, come nel golf vero,
          l'obiettivo è il punteggio più basso.
        </p>

        <h2>L'obiettivo</h2>
        <p>
          Portare sugli scarti tutte le 35 carte del tavolo. Se non ci riesci, finire con meno carte possibile: ognuna è un
          colpo sul tuo cartellino.
        </p>

        <h2>Come preparare il Solitario Golf</h2>
        <ol>
          <li>Mescola bene un mazzo francese da 52 carte.</li>
          <li>Distribuisci sette colonne da cinque carte, tutte scoperte e sovrapposte in modo che si veda ogni carta. Sono 35 carte.</li>
          <li>Gira la carta successiva accanto al mazzo. Con lei iniziano gli <strong>scarti</strong> (alcuni libri la chiamano fondazione).</li>
          <li>Le 16 carte rimaste, coperte, formano il <strong>mazzo</strong>.</li>
        </ol>
        <GuideFigure name="golf-layout" locale="it" />

        <h2>Le regole</h2>
        <h3>Quale carta puoi giocare</h3>
        <p>
          In ogni momento hai sette carte disponibili: quella scoperta in fondo a ogni colonna. Una di queste può andare
          sugli scarti quando il suo valore è esattamente uno sopra o uno sotto la carta degli scarti. Su un 6 va bene
          qualsiasi 5 o qualsiasi 7, di qualunque seme. Giocando una carta, si libera quella sopra nella stessa colonna.
        </p>
        <h3>Costruire una sequenza</h3>
        <p>
          La carta che giochi diventa la nuova carta degli scarti, quindi puoi continuare e cambiare direzione quando vuoi.
          Con un 4 sugli scarti, la sequenza 5, 6, 5, 4, 3 è del tutto valida.
        </p>
        <h3>Pescare dal mazzo</h3>
        <p>
          Quando nessuna delle sette carte disponibili va bene, gira la prima carta del mazzo sugli scarti e continua da lì.
          Non c'è un secondo giro di mazzo.
        </p>
        <h3>Re e Asso</h3>
        <table className="compare">
          <thead>
            <tr><th></th><th>Golf classico</th><th>Putt Putt</th><th>Golf del Re morto</th></tr>
          </thead>
          <tbody>
            <tr><td>Su un Re</td><td>Donna</td><td>Donna o Asso</td><td>Niente</td></tr>
            <tr><td>Su un Asso</td><td>2</td><td>2 o Re</td><td>2</td></tr>
            <tr><td>Difficoltà</td><td>Difficile</td><td>Più facile</td><td>La più difficile</td></tr>
          </tbody>
        </table>
        <p>
          Su Zolitaire puoi giocare al <Link href={p("/golf-solitaire")}>Golf classico</Link> o al{" "}
          <Link href={p("/putt-putt-solitaire")}>Solitario Putt Putt</Link>, e passare dall'uno all'altro con le schede
          sopra il tavolo.
        </p>
        <h3>Fine della partita</h3>
        <p>
          La partita finisce quando il tavolo è vuoto, e hai vinto, oppure quando il mazzo è esaurito e nessuna carta
          disponibile va sugli scarti. A quel punto conti quello che resta.
        </p>

        <h2>Il punteggio del Solitario Golf</h2>
        <p>
          Il Golf si conta come lo sport. Ogni partita è una buca, e un giro è di solito di nove buche, anche se c'è chi le
          gioca tutte e diciotto.
        </p>
        <ul>
          <li><strong>Carte rimaste sul tavolo:</strong> un colpo ciascuna. Finire con 4 carte vale 4.</li>
          <li><strong>Tavolo svuotato:</strong> ogni carta ancora nel mazzo è un colpo sotto par. Svuotarlo con 3 carte di mazzo avanzate vale −3.</li>
          <li><strong>Il giro:</strong> somma le buche. Vince il totale più basso, quindi un buon giro da nove può chiudere vicino allo zero o sotto.</li>
        </ul>
        <p>
          Contare così fa sì che una partita difficile non sia una sconfitta, solo un bogey, ed è anche per questo che il
          Golf è un gioco così rilassante.
        </p>

        <h2>Strategia per il Solitario Golf</h2>
        <h3>Traccia le sequenze prima della prima mossa</h3>
        <p>
          Con tutte le carte scoperte, il Golf somiglia più a un rompicapo della maggior parte dei solitari. Prima di
          giocare, segui le catene possibili dalla carta degli scarti attraverso le sette carte disponibili e quelle subito
          sopra. La prima mossa migliore è l'inizio della catena più lunga che trovi.
        </p>
        <h3>Scegli la colonna, non solo la carta</h3>
        <p>
          Spesso due colonne offrono una carta dello stesso valore. Prendi quella dalla colonna con più carte, o da quella
          che copre un valore che ti manca. Le colonne corte possono aspettare, tanto le loro carte si liberano presto.
        </p>
        <h3>Tratta Re e Asso come muri</h3>
        <p>
          Nel Golf classico un Re sugli scarti lascia passare solo una Donna. Cerca di giocare i Re quando c'è una Donna
          pronta a seguire, o alla fine di una sequenza, quando avresti pescato comunque. Lo stesso vale per Assi e 2.
        </p>
        <h3>Conta i valori</h3>
        <p>
          Ci sono appena quattro carte per valore. Se tre 9 sono già usciti, gli ultimi 8 e 10 sul tavolo hanno meno modi per
          collegarsi. Nota quali valori stanno finendo e usali finché si collegano ancora.
        </p>
        <h3>Pesca solo quando serve</h3>
        <p>
          Il mazzo da 16 carte è la tua riserva. Ogni carta risparmiata è un colpo in meno se svuoti il tavolo, quindi pesca
          solo quando nessuna delle sette carte disponibili si può giocare.
        </p>
        <h3>Rigioca con Annulla</h3>
        <p>
          Quando una partita finisce con carte sul tavolo, annulla fino a una scelta precedente e prova l'altra strada. In
          un gioco aperto come il Golf è il modo più rapido per capire quanto avanti bisogna guardare.
        </p>

        <h2>Il Golf, il gioco di carte e i suoi parenti</h2>
        <p>
          Il Solitario Golf non è il gioco di carte Golf per più persone, in cui ognuno ha una griglia di quattro o sei carte
          e le scambia con carte basse. Il solitario è un classico per una persona, e condivide la regola «uno sopra o uno
          sotto» con il <Link href={p("/tripeaks-solitaire")}>Solitario TriPeaks</Link>, che nasconde quasi tutte le carte
          coperte in tre picchi, e con il Buco nero, in cui le carte di ventagli da tre finiscono su un unico mucchio
          centrale.
        </p>

        <h2>Altri giochi da provare</h2>
        <p>
          Per un altro gioco aperto in cui pianificare ripaga, prova <Link href={p("/freecell")}>FreeCell</Link>, oppure
          smonta una piramide di carte in coppie che fanno 13 nel{" "}
          <Link href={p("/pyramid-solitaire")}>Solitario Piramide</Link>.
        </p>
      </>
    ),
  },
};
