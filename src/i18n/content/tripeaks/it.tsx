import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * Italian TriPeaks: the game page and its guide. Italian sites call it "Solitario TriPeaks" or
 * "Solitario Tri Peaks" (FRVR, Playgama, Poki), so both lead, with Three Peaks and Tri Towers
 * alongside ("tre picchi" only explains the name). Same tu and card terms as it.tsx: mazzo,
 * scarti, Asso, Fante, Donna, Re.
 */
const p = (path: string) => localePath("it", path);

export const itTriPeaks: Content = {
  "/tripeaks-solitaire": {
    title: "Solitario TriPeaks (Tri Peaks) – Gioca gratis",
    description:
      "Gioca gratis al Solitario TriPeaks (Tri Peaks, Three Peaks o Tri Towers): libera i tre picchi con carte di valore immediatamente superiore o inferiore.",
    name: "Solitario TriPeaks",
    faq: [
      {
        q: "Tri Peaks e TriPeaks sono lo stesso gioco?",
        a: "Sì. TriPeaks, Tri Peaks, Three Peaks, Triple Peaks e Tri Towers sono nomi dello stesso solitario: tre picchi di carte da liberare giocando carte di valore immediatamente superiore o inferiore a quella sugli scarti.",
      },
      {
        q: "Si può mettere un Re su un Asso nel TriPeaks?",
        a: "Con l'opzione «Re–Asso: sì» (quella predefinita qui e la regola della maggior parte delle versioni) sì: Re e Asso contano come consecutivi, quindi il Re va sull'Asso e l'Asso sul Re. Con «no» vale la regola classica più rigida, in cui la sequenza si ferma all'Asso e al Re.",
      },
      {
        q: "Contano i semi o i colori?",
        a: "No. Conta solo il valore. Un 7 va su qualsiasi 6 o qualsiasi 8, di qualunque seme o colore.",
      },
      {
        q: "Quante volte posso girare il mazzo?",
        a: "Una. Quando il mazzo è finito e nessuna carta dei picchi è di valore immediatamente superiore o inferiore a quella sugli scarti, la partita è finita. Con Annulla puoi tornare indietro e provare un altro ordine.",
      },
      {
        q: "Il Solitario TriPeaks è difficile?",
        a: "Le regole si imparano in un minuto e le partite sono veloci, ma molte non si possono vincere, soprattutto con «Re–Asso: no». Aiuta soprattutto scegliere bene quando due carte vanno bene e non consumare il mazzo troppo presto.",
      },
      {
        q: "Il TriPeaks è gratis?",
        a: "Sì. Gioca tutte le partite che vuoi nel browser, su telefono, tablet o computer, senza download e senza registrazione.",
      },
    ],
    body: (
      <>
        <h1>Gioca al Solitario TriPeaks (Tri Peaks) gratis online</h1>
        <p className="lead">
          Il Solitario TriPeaks è veloce e facile da imparare: libera tre picchi di carte giocando, una dopo l'altra, carte di valore immediatamente superiore o inferiore a quella sugli scarti. Crea sequenze lunghe, usa bene il mazzo e togli tutte le 28 carte per
          vincere.
        </p>

        <h2>Come giocare al Solitario TriPeaks</h2>
        <h3>Obiettivo</h3>
        <p>Togliere tutte le 28 carte dei tre picchi.</p>
        <h3>Preparazione</h3>
        <p>
          Si distribuiscono 28 carte in tre picchi che si toccano: tre file coperte, che finiscono a punta in ogni picco,
          sopra una fila in basso di dieci carte scoperte. Una carta viene girata per iniziare gli scarti, e le altre 23
          formano il mazzo.
        </p>
        <GuideFigure name="tripeaks-layout" locale="it" />
        <h3>Regole</h3>
        <ul>
          <li>Sposta sugli scarti una carta scoperta dei picchi se è di valore immediatamente superiore o inferiore alla carta in cima agli scarti.</li>
          <li>Semi e colori non contano. Un 9 va su qualsiasi 8 o qualsiasi 10.</li>
          <li>Una carta coperta si gira quando le due carte che la coprono non ci sono più.</li>
          <li>Nella stessa sequenza puoi salire e scendere: 6, 7, 8, 7, 6 va benissimo.</li>
          <li>Quando non puoi giocare nulla, gira la carta successiva del mazzo sugli scarti. Il mazzo si gira una volta sola.</li>
          <li>Con «Re–Asso: sì», Re e Asso sono consecutivi, quindi una sequenza può essere Donna, Re, Asso, 2.</li>
        </ul>
        <h3>Comandi</h3>
        <ul>
          <li>Fai clic su una carta per metterla sugli scarti, oppure trascinala lì. Fai clic sul mazzo per girare una nuova carta.</li>
          <li><strong>Annulla</strong> è illimitato e <strong>Suggerimento</strong> ti mostra una carta che puoi giocare.</li>
        </ul>

        <h2>Consigli veloci</h2>
        <ol>
          <li>
            <strong>Fai la sequenza più lunga possibile.</strong> Ogni carta giocata è una carta in meno da prendere dal
            mazzo. Prima di iniziare, cerca la catena più lunga, non solo la prima carta che va bene.
          </li>
          <li>
            <strong>Scopri prima le carte coperte.</strong> Se vanno bene due carte, gioca quella che libera una carta
            coperta. Ogni nuova carta è un'occasione in più per continuare la sequenza.
          </li>
          <li>
            <strong>Lavora su tutti e tre i picchi.</strong> Se liberi un picco e lasci gli altri coperti, più avanti avrai
            poche scelte.
          </li>
          <li>
            <strong>Pensa alla carta successiva.</strong> Se su un 6 puoi mettere un 5 o un 7, guarda quale ti lascia
            un'altra carta per continuare.
          </li>
          <li>
            <strong>Conta il mazzo.</strong> Con 23 carte e un solo giro, ogni carta girata conta. Gira solo quando sui
            picchi non c'è niente da giocare.
          </li>
        </ol>

        <h2>TriPeaks, Tri Peaks, Three Peaks o Tri Towers?</h2>
        <p>
          È lo stesso gioco. Robert Hogue ha inventato il TriPeaks nel 1989; grazie a Windows è arrivato a milioni di
          giocatori e oggi fa parte della raccolta di solitari di Microsoft. Lo trovi scritto anche Tri Peaks o Tri-Peaks, e
          con i nomi Three Peaks, Triple Peaks o Tri Towers, per le sue tre torri di carte, i «tre picchi». Le regole non
          cambiano con il nome: carte di un punto superiore o inferiore e tre picchi da liberare.
        </p>
        <p>
          È parente stretto del <Link href={p("/golf-solitaire")}>Solitario Golf</Link>, che usa la stessa regola «uno sopra o uno sotto» con sette colonne invece
          dei picchi, e del <Link href={p("/pyramid-solitaire")}>Solitario Piramide</Link>, che ha anche lui una piramide
          di carte ma si gioca togliendo coppie che sommano 13.
        </p>

        <h2>Re–Asso: sì o no</h2>
        <p>Scegli con i pulsanti sopra il tavolo come funzionano Re e Asso. Cambiare impostazione avvia una nuova partita.</p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Re–Asso: sì</th><th>Re–Asso: no</th></tr>
          </thead>
          <tbody>
            <tr><td>Re su Asso, Asso su Re</td><td>Permesso</td><td>Non permesso</td></tr>
            <tr><td>Sequenza di esempio</td><td>Fante, Donna, Re, Asso, 2</td><td>Fante, Donna, Re e basta</td></tr>
            <tr><td>Difficoltà</td><td>Più facile, la regola più comune</td><td>Più difficile, la regola classica rigida</td></tr>
          </tbody>
        </table>
        <p>
          Con «sì» Re e Asso non interrompono mai una sequenza, per questo a volte si parla di TriPeaks facile. Con «no»
          diventano vicoli ciechi, quindi conviene toglierli presto, finché le carte vicine sono ancora in gioco.
        </p>

        <h2>Perché alcune partite non si possono vincere</h2>
        <p>
          Il TriPeaks nasconde coperte 18 delle sue 28 carte, e il mazzo si gira una volta sola. A volte la carta che ti
          serve è sepolta sotto la carta che ne ha bisogno, oppure le quattro carte di uno stesso valore sono finite prima
          che i picchi siano liberi. Nessun ordine di gioco può rimediare, ed è per questo che alcune partite sono perse in
          partenza. Annulla è il modo migliore per imparare: rigioca la partita, prendi l'altra carta quando avevi una
          scelta e guarda fin dove ti porta un'altra sequenza.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-tripeaks-solitaire": {
    published: "2026-12-03",
    title: "Come giocare al Solitario TriPeaks (Tri Peaks)",
    description:
      "Impara a giocare al Solitario TriPeaks (Tri Peaks): i tre picchi, le carte di un punto superiore o inferiore, Re e Asso, il mazzo e le strategie per vincere.",
    h1: "Come giocare al Solitario TriPeaks: regole e strategia",
    faq: [
      {
        q: "Quali carte posso mettere sulla carta degli scarti?",
        a: "Qualsiasi carta scoperta dei picchi di valore immediatamente superiore o inferiore, di qualunque seme o colore. Su un 7 puoi giocare qualsiasi 6 o qualsiasi 8.",
      },
      {
        q: "Re e Asso sono consecutivi?",
        a: "Sì, ma solo con «Re–Asso: sì», l'impostazione predefinita su Zolitaire e la regola della maggior parte delle versioni. Con «no» la sequenza si ferma al Re e all'Asso.",
      },
      {
        q: "Quando si gira una carta coperta?",
        a: "Appena le due carte che la coprono non ci sono più. La fila in basso, di dieci carte, è scoperta fin dall'inizio.",
      },
      {
        q: "Posso ripassare il mazzo una seconda volta?",
        a: "No. Le 23 carte del mazzo si girano una alla volta e, quando sono finite, non si ricomincia.",
      },
      {
        q: "Il TriPeaks è lo stesso gioco di Three Peaks o Tri Towers?",
        a: "Sì. TriPeaks, Tri Peaks, Three Peaks, Triple Peaks e Tri Towers sono nomi dello stesso gioco, con le stesse regole.",
      },
      {
        q: "Il TriPeaks è lo stesso gioco del Solitario Golf?",
        a: "No, ma sono parenti. In entrambi si mette sugli scarti una carta di un punto superiore o inferiore. Il Golf distribuisce sette colonne di cinque carte, tutte scoperte; il TriPeaks distribuisce tre picchi con la maggior parte delle carte coperte.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Il Solitario TriPeaks, scritto anche Tri Peaks e conosciuto come Three Peaks o Tri Towers, è un gioco veloce e semplice: ogni carta che giochi deve valere un punto in più o in meno di quella in cima agli scarti, finché i tre picchi non sono vuoti. Una
          partita dura pochi minuti, e l'abilità sta nello scegliere quale carta giocare.
        </p>

        <h2>L'obiettivo</h2>
        <p>Svuotare i tre picchi, cioè portare sugli scarti tutte le 28 carte del tavolo. Le carte rimaste nel mazzo non contano.</p>

        <h2>Come preparare il Solitario TriPeaks</h2>
        <ol>
          <li>Mescola un mazzo da 52 carte.</li>
          <li>
            Distribuisci tre picchi uno accanto all'altro, coperti: una carta in cima a ciascuno e, sotto, due file che si
            allargano, prima di 6 e poi di 9 carte. Sono 18 carte coperte.
          </li>
          <li>Distribuisci una fila in basso di 10 carte scoperte, sovrapposta alla fila più bassa dei picchi.</li>
          <li>Gira una carta per iniziare gli <strong>scarti</strong>. Le altre 23 carte sono il <strong>mazzo</strong>.</li>
        </ol>
        <GuideFigure name="tripeaks-layout" locale="it" />

        <h2>Le regole</h2>
        <h3>Giocare una carta</h3>
        <p>
          Una carta scoperta dei picchi può andare sugli scarti solo se vale esattamente un punto in più o in meno della carta in cima: su un 8 va un 7 o un 9. Il seme e il colore non hanno importanza. La carta giocata diventa la nuova carta degli scarti, quindi puoi
          continuare: 5, 6, 7, 6, 5 è una sequenza perfettamente valida.
        </p>
        <h3>Scoprire le carte</h3>
        <p>
          Ogni carta dei picchi poggia su due carte sotto di lei. Quando non ci sono più entrambe, si gira e si può giocare.
          La carta in cima a ogni picco è l'ultima a liberarsi.
        </p>
        <h3>Il mazzo</h3>
        <p>
          Se sui picchi non c'è nessuna mossa, prendi la prima carta del mazzo e mettila scoperta sugli scarti: da quel momento giochi su quella. Non c'è un secondo giro, le 23 carte del mazzo passano una volta sola.
        </p>
        <h3>Re e Asso</h3>
        <table className="compare">
          <thead>
            <tr><th></th><th>Re–Asso: sì</th><th>Re–Asso: no</th></tr>
          </thead>
          <tbody>
            <tr><td>Su un Re</td><td>Donna o Asso</td><td>Solo Donna</td></tr>
            <tr><td>Su un Asso</td><td>2 o Re</td><td>Solo 2</td></tr>
            <tr><td>Difficoltà</td><td>Più facile, la regola più comune</td><td>Più difficile, la regola classica rigida</td></tr>
          </tbody>
        </table>
        <h3>Vincere e perdere</h3>
        <p>
          Vinci quando i tre picchi sono vuoti. Perdi se il mazzo è esaurito e sui picchi non resta nessuna carta di un punto superiore o inferiore a quella sugli scarti.
        </p>

        <h2>Strategie per vincere a TriPeaks</h2>
        <h3>Pianifica la sequenza più lunga, non la prima mossa</h3>
        <p>
          Prima di giocare, guarda tutte le carte scoperte e segui la catena. Se sugli scarti c'è un 6 e vedi 7, 8, 9 da una
          parte e un solo 5 dall'altra, sali prima. Ogni carta della sequenza è una carta del mazzo che non hai dovuto
          usare.
        </p>
        <h3>Scegli la carta che scopre qualcosa</h3>
        <p>
          Se puoi scegliere tra due carte, preferisci quella che libera una carta coperta. Una nuova carta scoperta è un'occasione in
          più per tenere viva la sequenza; una carta di una fila già aperta non ti dà niente di nuovo.
        </p>
        <h3>Tieni i picchi in equilibrio</h3>
        <p>
          Se liberi un picco intero mentre gli altri due restano coperti, avrai meno carte tra cui scegliere. Distribuisci le
          mosse sui tre picchi per avere più carte scoperte allo stesso tempo.
        </p>
        <h3>Risparmia il mazzo</h3>
        <p>
          Con 23 carte e un solo giro, il mazzo è il tuo orologio. Gira una carta solo quando sui picchi non c'è niente da
          giocare e, ogni volta che lo fai, riguarda tutto il tavolo prima di girare la successiva.
        </p>
        <h3>Tieni d'occhio i valori che finiscono</h3>
        <p>
          Di ogni valore ci sono solo quattro carte. Se tre 8 sono già sugli scarti, un 7 o un 9 rimasto sui picchi può
          diventare difficile da collegare. Gioca quelle carte finché le vicine sono ancora in gioco, soprattutto con
          «Re–Asso: no», dove Re e Asso sono vicoli ciechi.
        </p>
        <h3>Impara con Annulla</h3>
        <p>
          Quando una partita va storta, torna indietro fino all'ultima volta in cui avevi una scelta e gioca l'altra carta.
          Vedrai subito come una sola mossa diversa cambia tutta la sequenza.
        </p>

        <h2>Da dove viene il TriPeaks</h2>
        <p>
          Robert Hogue ha inventato il TriPeaks nel 1989, e grazie a Windows il gioco è arrivato a un pubblico enorme. Oggi
          fa parte della raccolta di solitari di Microsoft, insieme a Klondike, Spider, FreeCell e Piramide. Appartiene alla
          stessa famiglia del <Link href={p("/golf-solitaire")}>Solitario Golf</Link>, che usa la stessa regola «uno sopra o uno sotto» con sette colonne scoperte.
        </p>

        <h2>Altri giochi da provare</h2>
        <p>
          Se ti piace liberare una piramide di carte, prova il <Link href={p("/pyramid-solitaire")}>Solitario
          Piramide</Link>, dove togli coppie che sommano 13. Per un classico, gioca al <Link href={p("/")}>Solitario</Link>.
        </p>
      </>
    ),
  },
};
