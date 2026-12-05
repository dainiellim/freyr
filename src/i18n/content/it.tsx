import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import ContactForm from "@/components/ContactForm";
import { withRef } from "@/lib/ref";
import { localePath } from "../locales";
import type { Content } from "./types";

/**
 * Italian pages. Written for how Italians search, not word for word from English: "Solitario"
 * (also "Klondike") on the home page, "Solitario Spider", "Solitario Piramide", "Mahjong gratis",
 * Hearts as "Cuori" and Spades kept as "Spades" (with "Picche"). Italian with tu, and the card
 * terms used in i18n/ui.ts: mazzo, scarti, fondazioni, colonne, semi, prese, briscola, dichiarazione.
 */
const p = (path: string) => localePath("it", path);

export const it: Content = {
  "/": {
    title: "Solitario 1 carta (Turn 1) – Klondike classico",
    description:
      "Solitario classico pescando 1 carta (Solitaire Turn 1 o Draw 1) su un tappeto verde a schermo intero, senza distrazioni. Annulla illimitato e aiuti, gratis.",
    name: "Solitario 1 carta (Klondike Turn 1)",
    faq: [
      {
        q: "Il Solitario è la stessa cosa del Klondike?",
        a: "Sì. Klondike è il vero nome del gioco che quasi tutti chiamano semplicemente Solitario: sette colonne, un mazzo da cui pescare e quattro fondazioni da completare. Anche Spider, FreeCell e Piramide sono solitari in senso lato, perché si giocano da soli, ma ognuno ha le sue regole.",
      },
      {
        q: "Che cosa vuol dire girare 1 carta?",
        a: "Che dal mazzo passa agli scarti una sola carta alla volta. Così puoi raggiungere tutte le carte del mazzo, ed è il modo più facile e rilassante di giocare. Nel Solitario 3 carte se ne girano tre alla volta e si può giocare solo quella in cima.",
      },
      {
        q: "Si possono vincere tutte le partite di Solitario?",
        a: "No. Alcune partite non si possono vincere per quanto bene tu giochi, perché una carta che ti serve resta sepolta sotto altre che non si possono spostare. Girare una carta alla volta con giri del mazzo illimitati, come qui, ti dà la possibilità migliore.",
      },
      {
        q: "Quante volte posso girare il mazzo?",
        a: "Tutte le volte che vuoi. Esaurito il mazzo, un clic sul suo spazio rimette gli scarti coperti per un altro giro.",
      },
      {
        q: "Una colonna vuota accetta qualsiasi carta?",
        a: "No. Solo un Re, o una scala che inizia con un Re, può andare in una colonna vuota.",
      },
      {
        q: "C'è il tasto Annulla?",
        a: "Sì, ed è illimitato. Puoi annullare tutte le mosse fino all'inizio della partita. Funziona anche Ctrl+Z (o Cmd+Z su Mac).",
      },
      {
        q: "Posso rigiocare la stessa partita?",
        a: "Sì. Ricomincia riparte dall'inizio con la partita attuale e le carte negli stessi posti, così puoi provare un'altra strategia.",
      },
      {
        q: "Devo scaricare qualcosa o registrarmi?",
        a: "No. Il Solitario funziona nel browser di computer, tablet e smartphone, senza installare nulla e senza creare un account.",
      },
    ],
    body: (
      <>
        <h1>Solitario classico pescando 1 carta</h1>
        <p className="lead">
          Il Solitario pescando 1 carta (Solitaire Turn 1 o Draw 1, in inglese) è il Klondike nella sua forma più tranquilla: il mazzo si gira una carta alla volta, quindi ogni carta resta raggiungibile. Molti lo hanno conosciuto sul primo computer di casa; qui lo ritrovi su un tappeto verde che occupa tutto lo schermo, con carte dal disegno tradizionale, giri illimitati e annulla illimitato. Senza fretta e senza limiti di tempo.
        </p>
        <p>
          Trascina una carta per spostarla oppure cliccaci sopra per mandarla nel posto migliore. Quando il mazzo è
          finito e tutte le carte sono scoperte, premi <strong>Completa da solo</strong> e le altre saliranno da sole
          sulle fondazioni. Vuoi una sfida più difficile? Passa al <Link href={p("/solitaire-turn-3")}>Solitario 3 carte</Link>.
        </p>

        <h2>Come giocare al Solitario</h2>
        <h3>Obiettivo</h3>
        <p>
          Porta tutte le 52 carte sulle quattro <strong>fondazioni</strong> in alto a destra. Ogni fondazione è riservata a un seme e va riempita in sequenza, partendo dall'Asso e finendo con il Re. Vinci quando tutte e quattro le fondazioni sono complete.
        </p>
        <h3>Preparazione</h3>
        <p>
          Le carte vengono distribuite in sette <strong>colonne</strong>. La prima ha una carta, la seconda due, e
          così via fino a sette. In ogni colonna si vede solo l'ultima carta; le altre restano coperte. Le 24 carte rimanenti formano il{" "}
          <strong>mazzo</strong>, in alto a sinistra.
        </p>
        <GuideFigure name="solitaire-layout" locale="it" />
        <h3>Regole</h3>
        <ul>
          <li>Nelle colonne si scende in ordine <strong>decrescente</strong> e <strong>alternando i colori</strong>: un 7 rosso su un 8 nero, un 6 nero su quel 7 rosso.</li>
          <li>Puoi spostare una carta scoperta o un'intera scala, purché la sua prima carta si incastri dove la metti.</li>
          <li>Quando togli le carte che coprono una carta coperta, questa si gira.</li>
          <li>Solo un Re (o una scala che inizia con un Re) può occupare una colonna vuota.</li>
          <li>Clicca sul mazzo per girare una carta sugli <strong>scarti</strong>. La carta in cima agli scarti si può giocare nelle colonne o su una fondazione.</li>
          <li>Quando il mazzo è vuoto, cliccaci sopra per rigirare gli scarti. I giri sono illimitati.</li>
          <li>Le fondazioni salgono <strong>per seme</strong>, a partire dall'Asso. Puoi anche riprendere una carta da una fondazione se ti serve nelle colonne.</li>
        </ul>
        <h3>Comandi</h3>
        <ul>
          <li><strong>Nuova partita</strong> distribuisce carte nuove. <strong>Ricomincia</strong> riparte da capo con questa stessa partita.</li>
          <li><strong>Annulla</strong> toglie l'ultima mossa, tutte le volte che vuoi (Ctrl+Z / Cmd+Z).</li>
          <li><strong>Suggerimento</strong> ti indica una mossa utile quando non sai cosa fare.</li>
          <li>L'icona dell'altoparlante attiva e disattiva l'audio.</li>
        </ul>

        <h2>Consigli rapidi</h2>
        <ol>
          <li><strong>Scopri prima le carte coperte.</strong> Se due mosse sembrano uguali, scegli quella che gira una carta.</li>
          <li><strong>Prima di svuotare una colonna, assicurati di avere un Re da metterci.</strong> Solo un Re può riempire quello spazio.</li>
          <li><strong>Non avere fretta di salire sulle fondazioni.</strong> Le carte alte possono essere più utili nelle colonne.</li>
          <li><strong>Usa Annulla per esplorare.</strong> Prova una strada e torna indietro se non porta a nulla.</li>
        </ol>

        <h2>Solitario 1 carta o 3 carte</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 carta</th><th>3 carte</th></tr>
          </thead>
          <tbody>
            <tr><td>Carte girate dal mazzo</td><td>Una alla volta</td><td>Tre alla volta, si gioca solo quella in cima</td></tr>
            <tr><td>Carte del mazzo raggiungibili</td><td>Tutte</td><td>Una ogni tre, finché non ne giochi qualcuna</td></tr>
            <tr><td>Difficoltà</td><td>Più facile e rilassante</td><td>Più difficile, serve pianificare</td></tr>
            <tr><td>Ideale per</td><td>Principianti e partite veloci</td><td>Giocatori esperti e la sfida classica</td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/solitaire-turn-3": {
    title: "Solitario 3 carte (Turn 3) – Gioca gratis",
    description:
      "Gioca gratis al Solitario 3 carte (Solitaire Turn 3 o Draw 3): il modo classico e più difficile di giocare, con annulla illimitato e senza registrazione.",
    name: "Solitario 3 carte (Klondike girando tre carte)",
    faq: [
      {
        q: "Che cos'è il Solitario 3 carte?",
        a: "È il Solitario classico (Klondike) in cui il mazzo passa agli scarti tre carte alla volta. Si può giocare solo la carta in cima, quindi quelle sotto restano fuori portata finché non giochi quella che le copre.",
      },
      {
        q: "È più difficile che girare una carta alla volta?",
        a: "Sì, parecchio. Girando una carta alla volta puoi raggiungere tutte le carte del mazzo. Con 3 carte ne raggiungi solo una ogni tre a ogni giro, a meno che giocare una carta non cambi l'ordine. Per questo più partite si bloccano e bisogna pianificare con più anticipo.",
      },
      {
        q: "Pesca 3 e Solitario 3 carte sono la stessa cosa?",
        a: "Sì. Solitario 3 carte, pesca 3, Klondike a 3 carte e, in inglese, Turn 3 o Draw 3 sono nomi diversi per la stessa regola: si girano tre carte dal mazzo alla volta.",
      },
      {
        q: "Quanti giri del mazzo posso fare?",
        a: "Illimitati. Quando il mazzo è vuoto, clicca sul suo posto per rigirare gli scarti e ripercorrerlo.",
      },
      {
        q: "Perché è cambiato l'ordine delle carte del mazzo?",
        a: "Perché hai giocato una carta dagli scarti. Ogni carta che togli cambia quali carte restano in cima al giro successivo. È questo il segreto del Solitario 3 carte: giocare una carta dagli scarti può mettere alla tua portata una carta diversa la volta dopo.",
      },
      {
        q: "Il Solitario di Windows era a 1 o a 3 carte?",
        a: "Il Solitario originale di Windows girava 3 carte per impostazione predefinita, con l'opzione di girarne 1. Per questo molte persone considerano quello a 3 carte il Solitario «vero».",
      },
      {
        q: "Posso annullare le mosse?",
        a: "Sì. Annulla è illimitato, anche quando giri le carte del mazzo, quindi puoi tornare indietro e provare un'altra strada. Funziona anche Ctrl+Z o Cmd+Z.",
      },
    ],
    body: (
      <>
        <h1>Gioca al Solitario 3 carte online</h1>
        <p className="lead">
          Il Solitario 3 carte (Solitaire Turn 3 o Draw 3, in inglese) è il modo tradizionale di giocare: il mazzo si
          gira tre carte alla volta e si può giocare solo quella in cima. È la versione con cui tante persone sono
          cresciute su Windows, quella che premia la pazienza e la pianificazione.
        </p>
        <p>
          Il tavolo, le regole e i comandi sono gli stessi del{" "}
          <Link href={p("/")}>Solitario 1 carta</Link>. Cambia solo il mazzo, ma la differenza è enorme.
        </p>

        <h2>Come giocare al Solitario 3 carte</h2>
        <h3>Obiettivo</h3>
        <p>Completa le quattro fondazioni per seme, dall'Asso al Re, con tutte le 52 carte.</p>
        <h3>Preparazione</h3>
        <p>
          Sette colonne da una a sette carte, con solo l'ultima di ciascuna scoperta. Le altre 24 carte formano il
          mazzo.
        </p>
        <h3>Regole</h3>
        <ul>
          <li>Clicca sul mazzo per girare <strong>tre carte</strong> sugli scarti. Si aprono a ventaglio così le vedi tutte e tre, ma si può giocare solo quella in cima (quella a destra).</li>
          <li>Quando giochi la carta in cima, diventa disponibile quella sotto, e così via.</li>
          <li>Se nel mazzo restano meno di tre carte, si girano quelle che ci sono.</li>
          <li>Quando il mazzo è vuoto, cliccaci sopra per rigirare gli scarti. I giri sono illimitati.</li>
          <li>Tutto il resto è il Klondike classico: nelle colonne si scende alternando i colori, solo i Re vanno nelle colonne vuote e le fondazioni salgono per seme a partire dall'Asso.</li>
        </ul>
        <GuideFigure name="solitaire-turn-3-waste" locale="it" />

        <h2>Strategia per il Solitario 3 carte</h2>
        <ol>
          <li><strong>Memorizza il mazzo al primo giro.</strong> Osserva quali carte restano in cima a ogni gruppo di tre. Se l'ordine non cambia, usciranno le stesse anche la volta dopo.</li>
          <li><strong>Giocare dagli scarti cambia l'ordine.</strong> Ogni carta che togli dagli scarti sposta i gruppi di tre al giro successivo. Questo può portare in cima una carta sepolta che ti serve, o nasconderne un'altra che ti faceva comodo.</li>
          <li><strong>Conta prima di giocare.</strong> Se la carta che cerchi è la seconda del suo gruppo, giocare prima una carta dagli scarti in quel giro può lasciarla in cima.</li>
          <li><strong>Scopri prima le colonne.</strong> Come nel Solitario 1 carta, girare le carte coperte di solito vale più di qualsiasi altra mossa.</li>
          <li><strong>Lasciati delle opzioni nelle colonne.</strong> Tenere una carta nelle colonne invece di portarla sulla fondazione può fare spazio a una carta degli scarti, e in più riordina il mazzo.</li>
          <li><strong>Annulla è il tuo alleato.</strong> Con 3 carte i piccoli errori si pagano cari. Prova una strada e torna indietro se ti blocchi.</li>
        </ol>

        <h2>Il Solitario 3 carte è molto difficile?</h2>
        <p>
          È un bel salto rispetto a quello a 1 carta. A ogni giro, due carte del mazzo su tre restano nascoste, quindi
          puoi bloccarti anche se la carta che ti serve è nel mazzo. Vincerai meno partite che girando una carta alla
          volta, e ogni vittoria sarà meritata. È lo stesso rompicapo con meno informazioni e più pianificazione.
        </p>

        <h2>3 carte contro 1 carta</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>3 carte</th><th>1 carta</th></tr>
          </thead>
          <tbody>
            <tr><td>Carte girate dal mazzo</td><td>Tre, si gioca quella in cima</td><td>Una</td></tr>
            <tr><td>Carte del mazzo raggiungibili</td><td>Una ogni tre, e cambia quando giochi</td><td>Tutte</td></tr>
            <tr><td>Difficoltà</td><td>Difficile</td><td>Più facile</td></tr>
            <tr><td>Gioca</td><td>Sei qui</td><td><Link href={p("/")}>Solitario 1 carta</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/spider-solitaire": {
    title: "Solitario Spider (Spider Solitaire) gratis",
    description:
      "Gioca gratis al Solitario Spider (Spider Solitaire) online: il classico a 1 seme, e anche a 2 e 4 semi. Scale dal Re all'Asso, annulla e suggerimenti.",
    name: "Solitario Spider",
    faq: [
      {
        q: "Lo Spider a 1 seme è facile?",
        a: "È la versione più facile dello Spider. Tutte le 104 carte sono di picche, quindi ogni carta che si incastra per numero è anche del seme giusto, e la maggior parte delle partite si può vincere giocando con attenzione.",
      },
      {
        q: "Come si vince al Solitario Spider?",
        a: "Formando nelle colonne otto scale complete, dal Re all'Asso. Ogni scala completata esce dal tavolo, e quando sono uscite tutte e otto hai vinto.",
      },
      {
        q: "Perché non posso distribuire altre carte?",
        a: "Ogni colonna deve avere almeno una carta prima di distribuire dal mazzo. Sposta una carta o una scala nella colonna vuota e poi distribuisci.",
      },
      {
        q: "Qualsiasi carta può andare in una colonna vuota?",
        a: "Sì. A differenza del Solitario classico, nello Spider puoi mettere qualsiasi carta o scala in una colonna vuota, non solo un Re.",
      },
      {
        q: "Si può annullare senza limiti?",
        a: "Sì. Annulla toglie tutte le mosse che vuoi, comprese le distribuzioni dal mazzo. Funziona anche Ctrl+Z (o Cmd+Z).",
      },
    ],
    body: (
      <>
        <h1>Gioca al Solitario Spider gratis online</h1>
        <p className="lead">
          Il Solitario Spider (Spider Solitaire) si gioca con due mazzi e dieci colonne. Forma scale dal Re all'Asso e
          ogni scala completa vola via dal tavolo. Questa è la versione a 1 seme, la migliore per cominciare. Vuoi di
          più? Prova con <Link href={p("/spider-solitaire-2-suits")}>2 semi</Link> o{" "}
          <Link href={p("/spider-solitaire-4-suits")}>4 semi</Link>.
        </p>

        <h2>Come giocare al Solitario Spider</h2>
        <h3>Obiettivo</h3>
        <p>Forma otto scale complete, dal Re all'Asso dello stesso seme. Eliminale tutte e otto e hai vinto.</p>
        <h3>Preparazione</h3>
        <p>
          Si distribuiscono 104 carte in dieci colonne: sei carte in ciascuna delle prime quattro e cinque nelle altre,
          con solo quella in cima scoperta. Le altre 50 carte aspettano nel mazzo, in cinque distribuzioni da dieci.
        </p>
        <GuideFigure name="spider-layout" locale="it" />
        <h3>Regole</h3>
        <ul>
          <li>Metti qualsiasi carta su un'altra di valore immediatamente superiore: un 6 su un 7.</li>
          <li>Una scala si sposta intera solo se è tutta dello stesso seme e in ordine. Nello Spider a 1 seme lo sono tutte.</li>
          <li>Qualsiasi carta o scala può andare in una colonna vuota.</li>
          <li>Quando una carta coperta resta scoperta, si gira.</li>
          <li>Nessuna mossa? Clicca sul mazzo per distribuire una carta su ogni colonna. Prima, ogni colonna deve avere una carta.</li>
          <li>Una scala completa dal Re all'Asso esce dal tavolo automaticamente.</li>
        </ul>
        <h3>Comandi</h3>
        <ul>
          <li>Trascina una carta o una scala, oppure cliccaci sopra per mandarla nel posto migliore.</li>
          <li><strong>Annulla</strong> è illimitato, <strong>Suggerimento</strong> ti mostra una buona mossa e <strong>Ricomincia</strong> ripete la stessa partita.</li>
        </ul>

        <h2>Consigli rapidi</h2>
        <ol>
          <li><strong>Scopri prima le carte nascoste.</strong> Sono quelle che ti bloccano.</li>
          <li><strong>Svuota presto una colonna.</strong> È lo spazio più prezioso del gioco.</li>
          <li><strong>Metti in ordine prima di ogni distribuzione.</strong> Le carte nuove cadono su tutte le colonne, quindi finisci prima le tue mosse.</li>
        </ol>

        <h2>1 seme, 2 semi o 4 semi?</h2>
        <p>
          Le regole non cambiano; cambia solo il numero di semi. Con 1 seme, ogni carta che si incastra è anche del
          seme giusto. Con 2 o 4 semi puoi ancora mettere una carta su qualsiasi carta più alta di uno, ma solo le scale
          dello stesso seme si spostano insieme ed escono dal tavolo, quindi devi tenere separati i semi.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 seme</th><th>2 semi</th><th>4 semi</th></tr>
          </thead>
          <tbody>
            <tr><td>Difficoltà</td><td>Da facile a media</td><td>Impegnativa</td><td>Difficile</td></tr>
            <tr><td>Gioca</td><td>Questa pagina</td><td><Link href={p("/spider-solitaire-2-suits")}>Spider 2 semi</Link></td><td><Link href={p("/spider-solitaire-4-suits")}>Spider 4 semi</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/spider-solitaire-2-suits": {
    title: "Spider 2 semi (2 Suits) – Solitario gratis",
    description:
      "Gioca gratis al Solitario Spider a 2 semi (Spider Solitaire 2 Suits): picche e cuori, due mazzi e scale dal Re all'Asso. Annulla illimitato e suggerimenti.",
    name: "Solitario Spider 2 semi",
    faq: [
      {
        q: "Che cos'è lo Spider a 2 semi?",
        a: "È lo Spider giocato solo con picche e cuori: 52 carte per ciascun seme. Le regole sono quelle dello Spider a 1 seme, ma solo le scale dello stesso seme si spostano insieme ed escono dal tavolo.",
      },
      {
        q: "È molto più difficile di quello a 1 seme?",
        a: "Sì. Metà delle volte la carta che si incastra per numero è del seme sbagliato, quindi le scale si mescolano e bisogna riordinarle. Per molti giocatori i 2 semi sono il livello più appagante: difficile, ma con tante partite vincibili.",
      },
      {
        q: "Posso mettere un cuori su una picche?",
        a: "Sì, qualsiasi carta può andare su un'altra di valore immediatamente superiore. Però una scala mista non si può spostare intera, ed esce dal tavolo solo una scala dal Re all'Asso di un unico seme.",
      },
      {
        q: "Quante scale servono per vincere?",
        a: "Otto: quattro scale complete di picche e quattro di cuori.",
      },
    ],
    body: (
      <>
        <h1>Solitario Spider a 2 semi</h1>
        <p className="lead">
          Lo Spider a 2 semi (Spider Solitaire 2 Suits) è il passo successivo dopo quello a 1 seme: picche e cuori, due
          mazzi e dieci colonne. Puoi ancora mettere qualsiasi carta su un'altra di valore immediatamente superiore, ma
          solo le scale dello stesso seme si spostano insieme, quindi il gioco sta nel tenere in ordine i semi.
        </p>

        <h2>Come giocare allo Spider a 2 semi</h2>
        <h3>Obiettivo</h3>
        <p>Forma otto scale dal Re all'Asso, ognuna tutta di picche o tutta di cuori. Ogni scala completa esce dal tavolo.</p>
        <h3>Preparazione</h3>
        <p>
          Si distribuiscono 104 carte (52 di picche e 52 di cuori) in dieci colonne: 54 sul tavolo, con la carta in
          cima a ogni colonna scoperta, e 50 nel mazzo per cinque distribuzioni da dieci.
        </p>
        <h3>Regole</h3>
        <ul>
          <li>Metti qualsiasi carta su un'altra di valore immediatamente superiore, di qualunque seme.</li>
          <li>Puoi spostare una scala solo se è dello stesso seme e in ordine.</li>
          <li>Qualsiasi carta o scala può andare in una colonna vuota.</li>
          <li>Distribuisci dal mazzo quando sei bloccato; prima, ogni colonna deve avere una carta.</li>
          <li>Una scala completa dal Re all'Asso di un unico seme esce dal tavolo automaticamente.</li>
        </ul>

        <h2>Consigli per i 2 semi</h2>
        <ol>
          <li><strong>Costruisci nello stesso seme ogni volta che puoi.</strong> Un cuori su un cuori si potrà spostare di nuovo; un cuori su una picche non si sposta come parte di una scala.</li>
          <li><strong>Usa le colonne vuote per riordinare.</strong> Parcheggia le carte in una colonna vuota per sciogliere una scala mista.</li>
          <li><strong>Accetta una mossa mista se scopre una carta.</strong> Girare le carte nascoste di solito vale una scala in disordine.</li>
          <li><strong>Annulla senza paura.</strong> Esplora una mossa e torna indietro se non funziona.</li>
        </ol>


        <h2>Quando distribuire dal mazzo</h2>
        <p>
          Il mazzo contiene cinque distribuzioni da dieci carte, una per colonna, e il contatore Distribuzioni indica
          quante ne restano. Una distribuzione può seppellire una scala che stavi costruendo, quindi fai prima tutte le
          mosse utili: scopri le carte nascoste, unisci le scale dello stesso seme e riempi ogni colonna vuota, perché
          non si può distribuire finché ce n'è una.
        </p>

        <h2>Altri Spider</h2>
        <p>
          Lo Spider a 2 semi è la via di mezzo dei tre: un passo deciso oltre quello a 1 seme, senza i continui scontri di semi di quello a 4.
          Sei nuovo dello Spider? Inizia con <Link href={p("/spider-solitaire")}>1 seme</Link>. Vuoi la versione più
          difficile? Prova il <Link href={p("/spider-solitaire-4-suits")}>Solitario Spider a 4 semi</Link>.
        </p>
      </>
    ),
  },

  "/spider-solitaire-4-suits": {
    title: "Spider 4 semi (4 Suits) – Solitario gratis",
    description:
      "Gioca gratis al Solitario Spider a 4 semi (Spider Solitaire 4 Suits), il più difficile: tutti e quattro i semi e due mazzi. Annulla illimitato e aiuti.",
    name: "Solitario Spider 4 semi",
    faq: [
      {
        q: "Quanto è difficile lo Spider a 4 semi?",
        a: "È il più difficile dei tre Spider: più di quello a 2 semi e molto più di quello a 1. Quasi sempre la carta che va bene per valore è del seme sbagliato, quindi le scale si bloccano. I giocatori esperti vincono una buona parte delle partite, ma tutt'altro che tutte.",
      },
      {
        q: "Si possono vincere tutte le partite di Spider a 4 semi?",
        a: "No. Alcune partite non hanno soluzione, ma con l'annulla illimitato se ne possono vincere molte più di quante immagini.",
      },
      {
        q: "In cosa si differenzia dallo Spider a 1 seme?",
        a: "Solo nelle carte. Lo Spider a 4 semi usa due mazzi normali; quello a 1 seme usa 104 carte di picche. Le regole sono le stesse, ma solo le scale dello stesso seme si spostano insieme ed escono dal tavolo.",
      },
      {
        q: "Quante scale servono per vincere?",
        a: "Otto scale complete, due per ciascun seme.",
      },
    ],
    body: (
      <>
        <h1>Solitario Spider a 4 semi</h1>
        <p className="lead">
          Lo Spider a 4 semi (Spider Solitaire 4 Suits) è la sfida completa: due mazzi normali, tutti e quattro i semi
          e dieci colonne. Ogni mossa conta, e vincere una partita di Spider a 4 semi è qualcosa di cui andare fieri.
        </p>

        <h2>Come giocare allo Spider a 4 semi</h2>
        <h3>Obiettivo</h3>
        <p>Forma otto scale dal Re all'Asso, ognuna di un unico seme. Ogni scala completa esce dal tavolo.</p>
        <h3>Preparazione</h3>
        <p>
          Due mazzi mescolati: 54 carte in dieci colonne con quella in cima scoperta, e 50 nel mazzo per cinque
          distribuzioni da dieci.
        </p>
        <h3>Cosa cambia con quattro semi</h3>
        <p>
          Le regole sono quelle dello <Link href={p("/spider-solitaire-2-suits")}>Spider a 2 semi</Link>: qualsiasi carta va su una di valore immediatamente superiore e qualsiasi carta o scala può occupare una colonna vuota. Cambia il mazzo. Con due mazzi normali, tre carte su quattro che vanno bene per valore sono del seme sbagliato, quindi le scale miste si accumulano in fretta. Non si possono spostare in blocco, e lascia il tavolo solo una scala dal Re all&apos;Asso di un unico seme.
        </p>

        <h2>Consigli per i 4 semi</h2>
        <ol>
          <li><strong>Le colonne vuote sono tutto.</strong> Con quattro semi ti serviranno per sciogliere le scale miste. Liberane una presto e usala come spazio di lavoro.</li>
          <li><strong>Dai la priorità allo stesso seme.</strong> Se due carte si incastrano, scegli sempre quella dello stesso seme.</li>
          <li><strong>Non distribuire troppo presto.</strong> Ogni distribuzione seppellisce le colonne sotto dieci carte nuove. Fai prima tutte le mosse utili.</li>
          <li><strong>Pensa a più mosse in anticipo e annulla.</strong> Con l'annulla illimitato, lo Spider a 4 semi smette di essere una questione di fortuna e diventa un rompicapo.</li>
        </ol>


        <h2>Un piano per vincere allo Spider a 4 semi</h2>
        <ol>
          <li><strong>Apertura:</strong> scopri più carte nascoste che puoi e punta a liberare una colonna prima della prima distribuzione.</li>
          <li><strong>Mediogioco:</strong> usa le colonne vuote per sciogliere le scale miste e ricostruirle per seme.</li>
          <li><strong>Prima di ogni distribuzione:</strong> lascia le scale miste dove danno meno fastidio, perché stanno per cadere dieci carte nuove.</li>
          <li><strong>Finale:</strong> quando il mazzo è finito, ogni scala completata libera spazio. Chiudi prima i semi più vicini al completamento.</li>
        </ol>

        <h2>Altri Spider</h2>
        <p>
          Cerchi qualcosa di più tranquillo? Gioca con <Link href={p("/spider-solitaire-2-suits")}>2 semi</Link> o al
          classico <Link href={p("/spider-solitaire")}>Spider a 1 seme</Link>.
        </p>
      </>
    ),
  },

  "/freecell": {
    title: "FreeCell gratis – Solitario FreeCell online",
    description:
      "Gioca gratis a FreeCell online, il solitario di Windows: 52 carte scoperte, quattro celle libere e quasi ogni partita vincibile. Senza download né account.",
    name: "FreeCell",
    faq: [
      {
        q: "FreeCell è lo stesso solitario di Windows?",
        a: "Sì. È il FreeCell che molti hanno conosciuto su Windows, con esattamente le stesse regole: tutte le carte scoperte, quattro celle libere e quattro fondazioni.",
      },
      {
        q: "Si possono vincere tutte le partite di FreeCell?",
        a: "Quasi tutte. Praticamente ogni partita si può vincere con il piano giusto; delle 32.000 partite originali di Microsoft, solo una non è mai stata risolta.",
      },
      {
        q: "Quante carte posso spostare insieme?",
        a: "Tante quante potresti spostarne una alla volta usando celle libere e colonne vuote: (celle libere + 1) × 2 per ogni colonna vuota. Zolitaire ti lascia trascinare l'intera scala quando ci sta.",
      },
      {
        q: "Cosa va in una cella libera?",
        a: "Qualsiasi carta singola. Le celle libere sono parcheggi temporanei: usane una per raggiungere la carta sotto, poi gioca la carta parcheggiata.",
      },
      {
        q: "Perché le carte salgono da sole sulle fondazioni?",
        a: "Le carte salgono automaticamente quando non possono più servire nelle colonne. Ti risparmia clic senza mai costarti una mossa.",
      },
      {
        q: "Posso giocare a FreeCell con meno celle libere?",
        a: "Sì. Con le schede sopra il tavolo scegli 4, 3, 2 o 1 cella libera. Le regole restano le stesse, ma ogni cella che togli rende la partita più difficile.",
      },
      {
        q: "FreeCell è la stessa cosa del Solitario?",
        a: "È un solitario, ma diverso dal Klondike: tutte le carte sono scoperte, non c'è il mazzo e hai quattro celle libere. Dipende quasi interamente dall'abilità.",
      },
    ],
    body: (
      <>
        <h1>Gioca a FreeCell gratis online</h1>
        <p className="lead">
          FreeCell, il solitario con le celle libere che tanti hanno conosciuto su Windows, è il solitario in cui non c'è
          niente di nascosto. Le 52 carte vengono distribuite scoperte e quattro celle libere ti danno margine di
          manovra. Quasi ogni partita si può vincere, quindi ognuna è un rompicapo con una soluzione.
        </p>

        <h2>Come giocare a FreeCell</h2>
        <h3>Obiettivo</h3>
        <p>Porta tutte le 52 carte sulle quattro fondazioni, per seme e dall'Asso al Re.</p>
        <h3>Preparazione</h3>
        <p>
          Tutte le carte vengono distribuite scoperte in otto colonne, sette nelle prime quattro e sei nelle altre. Le
          quattro celle libere e le quattro fondazioni partono vuote.
        </p>
        <GuideFigure name="freecell-layout" locale="it" />
        <h3>Regole</h3>
        <ul>
          <li>Nelle colonne si scende alternando i colori: un 8 rosso su un 9 nero.</li>
          <li>Qualsiasi carta singola può andare in una cella libera vuota.</li>
          <li>Qualsiasi carta o scala può andare in una colonna vuota.</li>
          <li>Le fondazioni salgono per seme, dall'Asso al Re.</li>
          <li>Puoi spostare una scala in un colpo solo se hai abbastanza celle libere e colonne vuote per spostarla carta per carta.</li>
        </ul>
        <h3>Comandi</h3>
        <ul>
          <li>Trascina le carte o cliccane una per mandarla nel posto migliore.</li>
          <li><strong>Annulla</strong> è illimitato, <strong>Suggerimento</strong> propone una mossa e <strong>Ricomincia</strong> ripete la partita.</li>
        </ul>

        <h2>Consigli rapidi</h2>
        <ol>
          <li><strong>Guarda prima di muovere.</strong> Individua gli Assi e pianifica come liberarli.</li>
          <li><strong>Tieni vuote le celle libere.</strong> Ogni cella occupata dimezza le scale che puoi spostare.</li>
          <li><strong>Svuota una colonna.</strong> Vale più di due celle libere.</li>
        </ol>

        <h2>FreeCell è difficile?</h2>
        <p>
          FreeCell si impara subito e ha tra le migliori probabilità di vittoria di tutti i solitari: quasi ogni partita
          si può vincere. La difficoltà sta nel pianificare. Una mossa distratta all'inizio può riempirti le celle e
          lasciarti senza via d'uscita. Se ti piace questo tipo di sfida, prova poi lo{" "}
          <Link href={p("/spider-solitaire-2-suits")}>Spider a 2 semi</Link>.
        </p>

        <h2>4, 3, 2 o 1 cella libera?</h2>
        <p>
          Il FreeCell classico ha quattro celle libere. Togline qualcuna e la stessa distribuzione diventa molto più
          dura: si spostano meno carte alla volta e resta meno spazio per riordinare le colonne. Per cambiare versione
          usa le schede sopra il tavolo.
        </p>
        <table className="compare">
          <thead>
            <tr><th>Celle libere</th><th>Difficoltà</th><th>Gioca</th></tr>
          </thead>
          <tbody>
            <tr><td>4</td><td>Classico: quasi ogni partita è vincibile</td><td>Questa pagina</td></tr>
            <tr><td>3</td><td>Un po' più difficile, la maggior parte delle partite è vincibile</td><td><Link href={p("/freecell-3-cells")}>FreeCell 3 celle</Link></td></tr>
            <tr><td>2</td><td>Difficile: molte partite vincibili, non tutte</td><td><Link href={p("/freecell-2-cells")}>FreeCell 2 celle</Link></td></tr>
            <tr><td>1</td><td>Per esperti: molte partite non si possono vincere</td><td><Link href={p("/freecell-1-cell")}>FreeCell 1 cella</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/freecell-3-cells": {
    title: "FreeCell 3 celle (3 Cells) – Gioca gratis",
    description:
      "FreeCell con 3 celle libere (3 Cells), gratis online: una cella in meno del classico e ogni mossa pesa di più. Annulla e aiuti illimitati, senza account.",
    name: "FreeCell 3 celle",
    faq: [
      {
        q: "Quanto è difficile FreeCell con 3 celle libere?",
        a: "Solo un po' più del FreeCell classico. Quasi tutte le partite restano vincibili, ma hai meno margine di manovra e gli errori nelle prime mosse si pagano di più.",
      },
      {
        q: "Perché posso spostare meno carte insieme?",
        a: "Perché una scala passa dalle celle libere una carta alla volta. Con tre celle e nessuna colonna vuota muovi fino a quattro carte; ogni carta parcheggiata in una cella abbassa il limite.",
      },
      {
        q: "Le partite a 3 celle vengono contate a parte?",
        a: "Sì. Ogni versione di FreeCell tiene il conto delle proprie partite giocate e vinte, quindi il tuo record al FreeCell classico resta intatto.",
      },
      {
        q: "Posso tornare alle 4 celle?",
        a: "Certo: in qualsiasi momento cambi il numero di celle dalle schede sopra il tavolo e torni al classico con quattro.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 3 celle</h1>
        <p className="lead">
          È il FreeCell classico con una cella libera in meno, e il passo più dolce oltre l'originale. Quasi ogni partita
          si può ancora vincere, ma sparisce il margine per le mosse distratte: verso metà partita quella cella mancante
          si fa sentire.
        </p>

        <h2>In cosa FreeCell 3 celle è diverso da FreeCell</h2>
        <p>
          Distribuzione, otto colonne e regole sono identiche a quelle del FreeCell classico; cambia solo il numero di
          celle libere, tre invece di quattro. Quella cella pesa più di quanto sembri, perché accorcia le scale che puoi
          spostare in un colpo solo. Non conosci ancora il gioco? Trovi le regole nella pagina{" "}
          <Link href={p("/freecell")}>FreeCell</Link>.
        </p>

        <h2>Quante carte puoi spostare con 3 celle?</h2>
        <p>
          Una scala si sposta tutta insieme solo se potresti spostarla carta per carta attraverso le celle libere e le
          colonne vuote. Con 3 celle libere, ecco il massimo che puoi portare su un'altra colonna:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Colonne vuote</th><th>Carte spostabili</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>4</td></tr>
            <tr><td>1</td><td>8</td></tr>
            <tr><td>2</td><td>16</td></tr>
            <tr><td>3</td><td>32</td></tr>
          </tbody>
        </table>
        <p>Ogni carta parcheggiata in una cella libera abbassa questi numeri.</p>

        <h2>Strategia con 3 celle</h2>
        <ol>
          <li><strong>Conta le celle prima di ogni spostamento lungo.</strong> Senza colonne vuote, una scala di quattro carte richiede tutte e tre le celle libere: basta una carta parcheggiata e la mossa salta.</li>
          <li><strong>Non parcheggiare carte che non potrai liberare presto.</strong> Nel FreeCell classico una carta ferma in una cella è un fastidio; con tre celle ti costa un terzo dello spazio.</li>
          <li><strong>Punta presto a una colonna vuota.</strong> Raddoppia ogni scala che puoi spostare e ripaga ampiamente la cella che manca.</li>
          <li><strong>Libera per primi Assi e 2.</strong> Sono le carte basse sepolte nelle colonne lunghe a riempirti le celle: tirale fuori prima di tutto il resto.</li>
        </ol>

        <h2>Si può vincere a FreeCell 3 celle?</h2>
        <p>
          Sì, nella maggior parte delle partite. La differenza col classico emerge a metà gioco, quando bisogna spostare
          scale lunghe e, con una cella in meno, tocca spezzarle in mosse più piccole. Se il FreeCell classico ormai lo
          vinci senza fatica, questa è la sfida naturale successiva.
        </p>

        <h2>Altri giochi FreeCell</h2>
        <p>
          Gioca al <Link href={p("/freecell")}>FreeCell classico</Link> con quattro celle libere, oppure prova la
          versione con <Link href={p("/freecell-2-cells")}>2 celle</Link> o con{" "}
          <Link href={p("/freecell-1-cell")}>1 cella</Link>.
        </p>
      </>
    ),
  },

  "/freecell-2-cells": {
    title: "FreeCell 2 celle (2 Cells) – Solitario gratis",
    description:
      "FreeCell 2 Cells gratis online: solo 2 celle libere, la metà del classico, una vera prova di strategia. Annulla illimitato, suggerimenti, nessuna registrazione.",
    name: "FreeCell 2 celle",
    faq: [
      {
        q: "Tutte le partite di FreeCell 2 celle si possono vincere?",
        a: "No. La maggior parte richiede un piano chiaro fin dalla prima mossa, e in alcune le carte basse sono sepolte così in fondo che con due celle non si raggiungono, qualunque cosa tu faccia.",
      },
      {
        q: "Qual è l'apertura migliore con 2 celle?",
        a: "Cerca la colonna che puoi svuotare con meno mosse, soprattutto se nasconde Assi o 2. Una colonna vuota a inizio partita vale più di entrambe le celle libere.",
      },
      {
        q: "Quante carte posso spostare insieme con 2 celle?",
        a: "Fino a tre senza colonne vuote, sei con una colonna vuota e dodici con due.",
      },
      {
        q: "2 celle è più difficile di 3?",
        a: "Sì, e si nota. Con tre celle quasi tutte le partite sono vincibili; con due devi ragionare con molto più anticipo.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 2 celle</h1>
        <p className="lead">
          FreeCell con metà dei soliti parcheggi. Con due sole celle libere non rimedi a un'apertura sbagliata spostando
          carte qua e là: devi leggere la distribuzione, decidere quale colonna liberare per prima e seguire il piano
          fino in fondo. Molte partite restano vincibili, ma non tutte.
        </p>

        <h2>Cosa cambia rispetto al FreeCell classico</h2>
        <p>
          A parte le celle libere, è tutto FreeCell classico: stessa distribuzione, stesse otto colonne, stesse regole.
          Passare da quattro celle a due dimezza lo spazio per riordinare le colonne e riduce le scale che puoi muovere.
          Prima partita? Le regole complete sono nella pagina <Link href={p("/freecell")}>FreeCell</Link>.
        </p>

        <h2>Quante carte si spostano con 2 celle?</h2>
        <p>
          Lo spostamento di una scala intera è permesso solo quando, con le celle e le colonne vuote a disposizione,
          potresti farlo anche una carta alla volta. Con 2 celle libere i limiti sono questi:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Colonne vuote</th><th>Carte spostabili</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>3</td></tr>
            <tr><td>1</td><td>6</td></tr>
            <tr><td>2</td><td>12</td></tr>
            <tr><td>3</td><td>24</td></tr>
          </tbody>
        </table>
        <p>Se una delle due celle è occupata, i numeri scendono.</p>

        <h2>Strategia con 2 celle</h2>
        <ol>
          <li><strong>Scegli una colonna da svuotare, e svuotala.</strong> Con due celle la colonna vuota è il vero piano di lavoro: rende più delle due celle messe insieme. Punta sulla più corta, o su quella che nasconde più carte basse.</li>
          <li><strong>Tieni una cella libera finché puoi.</strong> Con tutte e due piene muovi solo carte singole, e in poche mosse la partita può bloccarsi.</li>
          <li><strong>Costruisci scale lunghe solo dove possono restare.</strong> Per spostarne una da cinque carte con due celle serve una colonna vuota: monta le scale sulle colonne che non dovrai toccare.</li>
          <li><strong>Annulla presto, non tardi.</strong> Quando entrambe le celle sono piene e nessuna carta può salire in fondazione, torna alla mossa che ha riempito la seconda cella e prova un'altra strada.</li>
        </ol>

        <h2>Si vince a FreeCell 2 celle?</h2>
        <p>
          FreeCell 2 celle è un gioco a sé rispetto al classico: con attenzione si vincono molte partite, ma alcune
          restano impossibili, perché lo spazio per scavare fino alle carte giuste non basta. Premia chi ama pianificare
          l'intera partita fin dal primo sguardo al tavolo.
        </p>

        <h2>Gli altri FreeCell</h2>
        <p>
          Torna al <Link href={p("/freecell")}>FreeCell classico</Link> con quattro celle, oppure passa a{" "}
          <Link href={p("/freecell-3-cells")}>3 celle</Link> o a <Link href={p("/freecell-1-cell")}>1 cella</Link>.
        </p>
      </>
    ),
  },

  "/freecell-1-cell": {
    title: "FreeCell 1 cella (1 Cell) – Gioca online",
    description:
      "Gioca gratis a FreeCell 1 Cell con una sola cella libera: il FreeCell più difficile, per esperti. Stesse regole del classico, annulla e aiuti illimitati.",
    name: "FreeCell 1 cella",
    faq: [
      {
        q: "Si può vincere a FreeCell con 1 cella?",
        a: "Alcune partite sì, giocando con grande precisione, ma molte non hanno soluzione. È una sfida per giocatori esperti più che un passatempo rilassante.",
      },
      {
        q: "Quante carte posso spostare insieme con 1 cella?",
        a: "Due senza colonne vuote, quattro con una colonna vuota. Quando la cella è occupata si muovono solo carte singole, a meno di avere una colonna vuota.",
      },
      {
        q: "FreeCell a 1 cella è la versione più difficile?",
        a: "Delle quattro presenti su Zolitaire, sì. Il FreeCell classico a quattro celle è il più facile, poi vengono 3, 2 e infine 1 cella.",
      },
      {
        q: "Da dove comincio se 1 cella è troppo difficile?",
        a: "Prova prima FreeCell 2 celle o 3 celle, dalle schede sopra il tavolo, e torna qui quando le vinci con regolarità.",
      },
    ],
    body: (
      <>
        <h1>FreeCell 1 cella</h1>
        <p className="lead">
          Il FreeCell più difficile: una sola cella libera e nient'altro di riserva. Quasi ogni mossa va pensata in
          anticipo, molte partite non si possono vincere affatto e chiuderne una è una vera impresa. È FreeCell per chi
          conosce il classico a memoria.
        </p>

        <h2>FreeCell 1 cella e FreeCell classico: le differenze</h2>
        <p>
          Distribuzione e regole sono quelle del FreeCell classico; cambiano solo le celle libere, che da quattro
          diventano una. Con una cella il gioco non riguarda più la gestione dello spazio, ma la ricerca dell'ordine
          esatto di mosse che tiene libero quello spazio. Se non hai mai giocato, parti dalle regole nella pagina{" "}
          <Link href={p("/freecell")}>FreeCell</Link>.
        </p>

        <h2>Quante carte muovi con 1 cella?</h2>
        <p>
          Puoi trascinare più carte insieme solo se lo stesso spostamento sarebbe possibile anche carta per carta,
          appoggiandole nella cella e nelle colonne vuote. Con la cella libera, il massimo è questo:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Colonne vuote</th><th>Carte spostabili</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>2</td></tr>
            <tr><td>1</td><td>4</td></tr>
            <tr><td>2</td><td>8</td></tr>
            <tr><td>3</td><td>16</td></tr>
          </tbody>
        </table>
        <p>Con la cella occupata questi valori calano.</p>

        <h2>Strategia con una sola cella</h2>
        <ol>
          <li><strong>La cella è un passaggio, non un magazzino.</strong> Mettici una carta solo se sblocca subito una mossa, e sappi già come la farai uscire.</li>
          <li><strong>Le colonne vuote sono tutto.</strong> Con una cella sola, una colonna vuota è l'unico vero spazio di lavoro. Quasi tutte le vittorie nascono dallo svuotarne una presto e tenersela stretta.</li>
          <li><strong>Studia tutta la distribuzione prima di iniziare.</strong> Trova dove sono sepolti Assi e 2 e conta quante carte hanno sopra. Comincia dalla colonna che ne libera di più.</li>
          <li><strong>Usa Annulla per esplorare.</strong> Segui una linea di gioco fino in fondo, poi torna all'ultima vera scelta. Con una cella, è così che si risolvono le partite.</li>
        </ol>

        <h2>FreeCell 1 cella è vincibile?</h2>
        <p>
          FreeCell 1 cella è un rompicapo per esperti. Alcune partite si risolvono con un gioco perfetto, ma molte sono
          perse in partenza, per quanto bene tu giochi. Se dopo qualche tentativo una partita ti sembra impossibile,
          probabilmente lo è: iniziane un'altra, o scaldati prima con 2 o 3 celle.
        </p>

        <h2>Altre versioni di FreeCell</h2>
        <p>
          Per qualcosa di meno estremo c'è il <Link href={p("/freecell")}>FreeCell classico</Link> a quattro celle,
          oppure le versioni con <Link href={p("/freecell-3-cells")}>3 celle</Link> e{" "}
          <Link href={p("/freecell-2-cells")}>2 celle</Link>.
        </p>
      </>
    ),
  },

  "/pyramid-solitaire": {
    title: "Solitario Piramide (Pyramid) – Gioca gratis",
    description:
      "Gioca gratis al Solitario Piramide (Pyramid Solitaire): forma coppie che sommano 13 per eliminare la piramide, con 1, 3 o infiniti giri del mazzo.",
    name: "Solitario Piramide",
    faq: [
      {
        q: "Quali carte sommano 13?",
        a: "Asso (1) e Donna (12), 2 e Fante (11), 3 e 10, 4 e 9, 5 e 8, 6 e 7. Il Re vale 13 da solo e si toglie senza coppia.",
      },
      {
        q: "Quanti giri del mazzo posso fare?",
        a: "Scegli tu: 1 giro, 3 giri (la regola più comune) o illimitati, con le schede sopra il tavolo.",
      },
      {
        q: "Devo svuotare il mazzo per vincere?",
        a: "No. Vinci appena spariscono le 28 carte della piramide.",
      },
      {
        q: "Il Solitario Piramide è difficile?",
        a: "È uno dei solitari più duri, soprattutto con un solo giro. Con i giri illimitati si possono vincere molte più partite.",
      },
      {
        q: "Si possono vincere tutte le partite di Solitario Piramide?",
        a: "No. In alcune partite una carta finisce sopra proprio le carte di cui ha bisogno, comunque tu giochi. L'annulla e più giri del mazzo ti aiutano a vincere più spesso, ma non sempre.",
      },
    ],
    body: (
      <>
        <h1>Gioca al Solitario Piramide gratis online</h1>
        <p className="lead">
          Il Solitario Piramide (Pyramid Solitaire) è veloce, semplice e sorprendentemente insidioso: togli coppie di
          carte che sommano 13 finché la piramide non sparisce. Scegli 1, 3 o infiniti giri del mazzo.
        </p>

        <h2>Come giocare al Solitario Piramide</h2>
        <h3>Obiettivo</h3>
        <p>Togli tutte le 28 carte della piramide.</p>
        <h3>Preparazione</h3>
        <p>
          Si distribuiscono 28 carte scoperte in una piramide di sette file, ognuna appoggiata su due carte della fila
          sotto. Le altre 24 carte formano il mazzo.
        </p>
        <GuideFigure name="pyramid-layout" locale="it" />
        <h3>Regole</h3>
        <ul>
          <li>Togli due carte libere che sommano 13. L'Asso vale 1, il Fante 11 e la Donna 12.</li>
          <li>Il Re vale 13, quindi si toglie da solo.</li>
          <li>Una carta della piramide è libera quando non ha più nessuna carta sopra.</li>
          <li>Clicca sul mazzo per girare una carta sugli scarti. La carta in cima agli scarti si può abbinare a una carta libera della piramide.</li>
          <li>Quando il mazzo finisce, rigira gli scarti se ti restano dei giri.</li>
        </ul>
        <h3>Comandi</h3>
        <ul>
          <li>Clicca su due carte per abbinarle, oppure trascinane una sull'altra. Clicca su un Re per toglierlo.</li>
          <li><strong>Annulla</strong> è illimitato e <strong>Suggerimento</strong> ti mostra una coppia.</li>
        </ul>

        <h2>Consigli rapidi</h2>
        <ol>
          <li><strong>Scegli le coppie che liberano carte nuove.</strong> Una coppia dalla piramide vale più di una dagli scarti.</li>
          <li><strong>Lavora su entrambi i lati.</strong> Ogni carta è tenuta ferma da due carte sotto.</li>
          <li><strong>Ricorda il mazzo.</strong> Esce nello stesso ordine a ogni giro.</li>
          <li><strong>Tieni da parte una carta degli scarti, se puoi.</strong> Se la carta della piramide con cui si abbina sta per liberarsi, aspettala.</li>
        </ol>


        <h2>1 giro, 3 giri o illimitati</h2>
        <ul>
          <li><strong>1 giro:</strong> passi il mazzo una sola volta. La regola più severa e la più difficile da vincere.</li>
          <li><strong>3 giri:</strong> gli scarti si rigirano due volte, per tre passaggi nel mazzo. La regola più comune.</li>
          <li><strong>Illimitati:</strong> rigira gli scarti tutte le volte che vuoi. La partita più rilassata, e la migliore per imparare.</li>
        </ul>

        <h2>Perché alcune partite non si possono vincere</h2>
        <p>
          La Piramide è un gioco di blocchi nascosti. Una carta resta bloccata per sempre quando le carte con cui si
          abbina sono sotto di lei: per esempio un 6 appoggiato su due 7, quando gli altri due 7 sono già usciti.
          Nessun giro del mazzo può liberarlo. Per questo l'ordine in cui togli le coppie conta così tanto: prima di
          togliere una coppia, guarda quali carte scopre e se le loro compagne sono ancora in gioco.
        </p>

        <h2>Coppie che sommano 13</h2>
        <table className="compare">
          <thead>
            <tr><th>Carta</th><th>Si abbina con</th></tr>
          </thead>
          <tbody>
            <tr><td>Asso (1)</td><td>Donna (12)</td></tr>
            <tr><td>2</td><td>Fante (11)</td></tr>
            <tr><td>3</td><td>10</td></tr>
            <tr><td>4</td><td>9</td></tr>
            <tr><td>5</td><td>8</td></tr>
            <tr><td>6</td><td>7</td></tr>
            <tr><td>Re (13)</td><td>Si toglie da solo</td></tr>
          </tbody>
        </table>
        <p>
          Ti piace abbinare? Prova il <Link href={p("/mahjong")}>Mahjong Solitario</Link>. Preferisci qualcosa di più veloce con picchi di carte? Gioca al <Link href={p("/tripeaks-solitaire")}>Solitario TriPeaks</Link>, dove liberi tre picchi con carte di un punto superiore o inferiore.
        </p>
      </>
    ),
  },

  "/spades": {
    title: "Spades (Picche) – Gioco di carte gratis",
    description:
      "Gioca gratis a Spades (Picche) online con un compagno contro due avversari del computer. Dichiara, fai le tue prese e gioca a 250 o 500 punti. Senza account.",
    name: "Spades (Picche)",
    faq: [
      {
        q: "Che cosa vuol dire Spades?",
        a: "Spades è il nome inglese del gioco e significa «picche», il seme che è sempre briscola. In italiano lo si trova con entrambi i nomi, ma il più usato resta Spades.",
      },
      {
        q: "Che cosa vuol dire dichiarare 0?",
        a: "Dichiarare 0 (chiamato Nil) significa impegnarsi a non fare nessuna presa. Se ci riesci, la tua squadra guadagna 100 punti; se ne fai anche solo una, ne perde 100.",
      },
      {
        q: "Che cosa sono le prese in più?",
        a: "Le prese che la tua squadra fa oltre a quelle dichiarate (in inglese, bags). Ognuna vale 1 punto, ma ogni 10 prese in più costano alla tua squadra 100 punti.",
      },
      {
        q: "Chi è il mio compagno?",
        a: "Il giocatore seduto di fronte a te. Con il pulsante Personaggi puoi scegliere chi siede a ogni posto.",
      },
      {
        q: "Posso aprire con una picche?",
        a: "Solo dopo che le picche sono state rotte (qualcuno ha giocato una picche su un altro seme), oppure quando ti restano solo picche.",
      },
      {
        q: "Posso giocare contro altre persone?",
        a: "Non ancora. Giochi con un compagno controllato dal computer contro due avversari del computer.",
      },
      {
        q: "Quanti punti servono per vincere a Spades?",
        a: "500 è la partita standard; scegli 250 per una più breve. Se entrambe le squadre superano l'obiettivo nella stessa mano, vince il punteggio più alto, e in caso di parità si continua a giocare.",
      },
      {
        q: "Si può dichiarare Blind Nil?",
        a: "No. Il Blind Nil (dichiarare Nil prima di guardare le carte) è una regola della casa di alcuni tavoli. Qui si gioca solo il Nil normale.",
      },
    ],
    body: (
      <>
        <h1>Gioca a Spades (Picche) gratis online</h1>
        <p className="lead">
          Spades (Picche) è il classico gioco di carte a coppie: dichiara quante prese farete tu e il tuo compagno, e
          rispetta la dichiarazione. Le picche sono sempre briscola. Gioca con un compagno del computer contro due
          avversari, a 250 o 500 punti.
        </p>

        <h2>Come giocare a Spades</h2>
        <h3>Obiettivo</h3>
        <p>Essere la prima squadra ad arrivare a 500 punti (o 250 in una partita veloce) rispettando le vostre dichiarazioni.</p>

        <h3>Carte e briscola</h3>
        <p>
          Un mazzo francese da 52 carte, 13 per giocatore. L'Asso è la carta più alta e il 2 la più bassa. Le picche
          sono sempre briscola: qualsiasi picche batte qualsiasi carta di un altro seme.
        </p>

        <h3>La dichiarazione</h3>
        <ul>
          <li>Ogni giocatore riceve 13 carte e dichiara quante prese pensa di fare, da 0 a 13.</li>
          <li>La tua dichiarazione e quella del tuo compagno si sommano e formano il contratto della squadra.</li>
          <li>Dichiarare 0 (Nil) significa impegnarsi a non fare nessuna presa: +100 se ci riesci, −100 se no.</li>
        </ul>
        <h3>Il gioco</h3>
        <ul>
          <li>Rispondi al seme di apertura se puoi. Se non puoi, gioca qualsiasi carta, anche una picche.</li>
          <li>La picche più alta vince la presa; se non è stata giocata nessuna picche, la vince la carta più alta del seme di apertura.</li>
          <li>Non si può aprire a picche finché non sono state rotte, a meno che tu non abbia solo picche.</li>
        </ul>
        <h3>Punteggio</h3>
        <ul>
          <li>Se rispetti la dichiarazione: 10 punti per ogni presa dichiarata, +1 per ogni presa in più.</li>
          <li>Se non la rispetti: −10 punti per ogni presa dichiarata.</li>
          <li>Ogni 10 prese in più: −100.</li>
        </ul>


        <h2>Esempi di punteggio</h2>
        <table className="compare">
          <thead>
            <tr><th>La tua squadra</th><th>Punti</th></tr>
          </thead>
          <tbody>
            <tr><td>Dichiara 5 (3 + 2) e fa 7 prese</td><td>+52, e 2 prese in più</td></tr>
            <tr><td>Dichiara 6 e fa 5 prese</td><td>−60</td></tr>
            <tr><td>Dichiari Nil e non fai prese; il tuo compagno dichiara 4 e ne fa 4</td><td>+140</td></tr>
            <tr><td>Dichiari Nil ma fai 2 prese; il tuo compagno dichiara 4 e ne fa 4</td><td>−58, e 2 prese in più</td></tr>
          </tbody>
        </table>
        <p>Le prese di chi ha dichiarato Nil non contano mai per la dichiarazione del compagno: diventano solo prese in più.</p>

        <h2>Come si svolge una mano</h2>
        <p>
          A ogni mano il mazziere cambia, spostandosi di un posto a sinistra. Dichiara per primo il giocatore alla
          sinistra del mazziere, poi gli altri a turno, e lo stesso giocatore apre la prima presa.
        </p>

        <h2>Consigli rapidi</h2>
        <ol>
          <li><strong>Conta le tue prese sicure.</strong> Assi, Re ben protetti e picche alte.</li>
          <li><strong>Aiuta il tuo compagno.</strong> Se dichiara alto, non rubargli le prese; se dichiara 0, coprilo.</li>
          <li><strong>Stai basso quando hai già fatto la tua dichiarazione.</strong> Le prese extra diventano prese in più.</li>
          <li><strong>Tieni d'occhio le prese in più.</strong> Con 7 o 8 accumulate, dichiara una presa in più piuttosto che rischiare la penalità.</li>
        </ol>
        <p>
          Preferisci che ognuno giochi per conto suo? Gioca a <Link href={p("/hearts")}>Cuori</Link>.
        </p>
      </>
    ),
  },

  "/hearts": {
    title: "Cuori (Hearts) – Gioco di carte gratis",
    description:
      "Gioca gratis a Cuori (Hearts) online contro tre giocatori del computer. Passa tre carte, evita i cuori e la Donna di picche, oppure prendili tutti.",
    name: "Cuori (Hearts)",
    faq: [
      {
        q: "Come si vince a Cuori?",
        a: "Avendo il punteggio più basso quando qualcuno raggiunge il limite (100 punti, o 50 in una partita breve). Ogni cuori che prendi vale 1 punto e la Donna di picche 13.",
      },
      {
        q: "Che cosa vuol dire fare cappotto?",
        a: "Prendere tutti i 13 cuori e la Donna di picche nella stessa mano (in inglese, shoot the moon). Tu prendi 0 punti e tutti gli altri ne prendono 26.",
      },
      {
        q: "A chi passo le carte?",
        a: "A sinistra, poi a destra, poi di fronte, poi non si passa, e si ricomincia.",
      },
      {
        q: "Chi apre per primo?",
        a: "Chi ha il 2 di fiori dopo il passaggio, e deve aprire con quella carta.",
      },
      {
        q: "Quando si può aprire a cuori?",
        a: "Quando è già stato giocato un cuori su un altro seme, oppure quando ti restano solo cuori.",
      },
      {
        q: "In quanti si gioca a Cuori?",
        a: "In quattro, ognuno per sé. Qui giochi contro tre giocatori del computer e scegli tu chi sono.",
      },
      {
        q: "Cuori è lo stesso gioco di Black Lady?",
        a: "Sì. Black Lady è un altro nome inglese di Cuori (Hearts), dalla Donna di picche. Black Maria è una variante britannica con altre carte di penalità.",
      },
    ],
    body: (
      <>
        <h1>Gioca a Cuori gratis online</h1>
        <p className="lead">
          Cuori (Hearts) è il gioco di prese in cui fare prese è una cattiva notizia. Evita i cuori e la Donna di
          picche, oppure prendili tutti in un colpo. Gioca contro tre giocatori del computer, a 100 o 50 punti.
        </p>

        <h2>Come giocare a Cuori</h2>
        <h3>Obiettivo</h3>
        <p>Avere il punteggio più basso quando qualcuno raggiunge il limite.</p>
        <h3>Il passaggio delle carte</h3>
        <p>
          A ogni mano scegli tre carte da passare: a sinistra, poi a destra, poi di fronte, e poi non si passa. Passa
          le carte che possono farti male, come la Donna di picche o i cuori alti.
        </p>
        <h3>Il gioco</h3>
        <ul>
          <li>Il 2 di fiori apre la prima presa.</li>
          <li>Rispondi al seme se puoi; se no, gioca qualsiasi carta.</li>
          <li>La carta più alta del seme di apertura vince la presa. Non c'è briscola.</li>
          <li>Nella prima presa non si giocano carte che valgono punti, a meno che tu non abbia altra scelta.</li>
          <li>Non si può aprire a cuori finché i cuori non sono stati rotti.</li>
        </ul>
        <h3>Punteggio</h3>
        <ul>
          <li>Ogni cuori: 1 punto. La Donna di picche: 13 punti.</li>
          <li>Se fai cappotto (tutti i 26 punti), gli altri prendono 26 punti ciascuno al posto tuo.</li>
        </ul>

        <h2>Strategia per il passaggio</h2>
        <p>Le tre carte che passi decidono tutta la mano, quindi passale con un piano.</p>
        <ul>
          <li><strong>Passa l'Asso e il Re di picche</strong> se hai poche picche. Ognuno dei due può vincere la presa in cui cade la Donna.</li>
          <li><strong>Tieni la Donna di picche</strong> se hai quattro o più picche più basse dietro cui nasconderla.</li>
          <li><strong>Liberati di un seme.</strong> Passare le tue ultime due o tre carte di fiori o di quadri ti permette di scartare cuori prima.</li>
          <li><strong>Leggi quello che ricevi.</strong> Le carte che ti passano sono segnalate: ti dicono di cosa voleva liberarsi quel giocatore.</li>
        </ul>

        <h2>Consigli rapidi</h2>
        <ol>
          <li><strong>Conta i punti.</strong> Ogni mano ne contiene 26. Quando la Donna e quasi tutti i cuori sono usciti, fare prese è sicuro.</li>
          <li><strong>Apri con picche basse per far cadere la Donna</strong> quando non ce l'hai tu.</li>
          <li><strong>Ferma chi vuole fare cappotto</strong> prendendo tu un cuori.</li>
        </ol>

        <h2>Cuori, Hearts e Black Lady</h2>
        <p>
          Cuori è uno dei giochi di carte più amati al mondo: quattro giocatori, un mazzo francese da 52 carte e
          nessuna coppia. In inglese si chiama Hearts, e anche Black Lady, per via della Donna di picche; molti ci hanno
          giocato per la prima volta su Windows. Le regole sono quelle di sempre: si passano tre carte, apre il 2 di
          fiori e i cuori vanno rotti prima di poter aprire a cuori.
        </p>

        <h2>I tuoi avversari</h2>
        <p>
          Scegli contro chi giocare con il pulsante Personaggi, tra otto giocatori come Robert, insegnante in pensione,
          e Margaret, campionessa del circolo di bridge. Gioca a 100 punti per una partita completa o a 50 per una
          veloce.
        </p>
        <p>
          Vuoi giocare in coppia? Prova <Link href={p("/spades")}>Spades</Link>.
        </p>
      </>
    ),
  },

  "/mahjong": {
    title: "Mahjong gratis online (Mahjong Solitaire)",
    description:
      "Gioca gratis online al Mahjong Solitario, detto anche Shanghai: abbina le tessere libere uguali fino a svuotare il tavolo. Ogni partita ha una soluzione.",
    name: "Mahjong Solitario",
    faq: [
      {
        q: "Quali tessere posso prendere?",
        a: "Le tessere libere: quelle che non hanno un'altra tessera sopra e hanno libero il lato sinistro o quello destro.",
      },
      {
        q: "Si possono vincere tutte le partite?",
        a: "Sì. Ogni partita è preparata in modo da poter essere completata, anche se togliendo le coppie nell'ordine sbagliato puoi comunque bloccarti.",
      },
      {
        q: "E se non ci sono più coppie?",
        a: "Annulla per provare un altro ordine, oppure premi Mescola per ridisporre le tessere rimaste in uno schema ancora risolvibile.",
      },
      {
        q: "Quante tessere ha il Mahjong Solitario?",
        a: "136: quattro copie di ciascuna delle 34 tessere diverse (27 dei semi, 4 venti e 3 draghi).",
      },
      {
        q: "C'è un limite di tempo?",
        a: "No. L'orologio registra solo quanto è durata la partita. Prenditi tutto il tempo che vuoi per ogni mossa.",
      },
    ],
    body: (
      <>
        <h1>Gioca al Mahjong Solitario gratis online</h1>
        <p className="lead">
          Il Mahjong Solitario (Mahjong Solitaire, o Mahjong delle coppie) è un rilassante gioco di abbinamento: trova
          coppie di tessere libere uguali e svuota il tavolo strato dopo strato. Qui ogni partita ha una soluzione.
        </p>

        <h2>Come giocare al Mahjong Solitario</h2>
        <h3>Obiettivo</h3>
        <p>Togli dal tavolo tutte le 136 tessere a coppie uguali.</p>
        <h3>Regole</h3>
        <ul>
          <li>Clicca su due tessere libere identiche per toglierle.</li>
          <li>Una tessera è libera quando non ha niente sopra e il suo lato sinistro o destro è sgombro.</li>
          <li>Le tessere devono essere esattamente uguali: stesso numero e seme, oppure stesso vento o drago.</li>
          <li>Bloccato? Annulla, chiedi un suggerimento o mescola le tessere rimaste.</li>
        </ul>
        <h3>Le tessere</h3>
        <p>
          Tre semi numerati da 1 a 9 (cerchi, bambù e caratteri), quattro venti e tre draghi, quattro di ciascuna: 136
          tessere in tutto.
        </p>


        <p>Non ci sono tessere dei fiori né delle stagioni, quindi ogni tessera si abbina solo alla sua gemella esatta.</p>
        <ul>
          <li><strong>Cerchi</strong> (detti anche palle o monete): da uno a nove cerchi.</li>
          <li><strong>Bambù</strong> (o canne): da una a nove canne. L'1 di bambù è disegnato come un uccello.</li>
          <li><strong>Caratteri</strong>: i numeri cinesi da 一 a 九 sopra il segno rosso 萬.</li>
          <li><strong>Venti</strong>: Est 東, Sud 南, Ovest 西 e Nord 北.</li>
          <li><strong>Draghi</strong>: rosso 中, verde 發 e bianco, una tessera liscia con una cornice blu.</li>
        </ul>
        <p>
          La <Link href={p("/guides/how-to-play-mahjong")}>guida al Mahjong Solitario</Link> spiega ogni tessera nel dettaglio.
        </p>

        <h2>Il tavolo: quattro strati, una Lanterna</h2>
        <p>
          Tutte le partite usano lo stesso schema, la Lanterna: quattro strati di tessere, più largo in basso, con una
          piccola torre al centro. La forma resta la stessa, ma le tessere vengono disposte di nuovo a ogni partita,
          quindi non ce n'è una uguale all'altra.
        </p>
        <p>
          Due contatori sotto il tavolo ti guidano. <strong>Tessere</strong> indica quante ne restano da togliere.{" "}
          <strong>Coppie</strong> indica quante coppie uguali sono libere in questo momento. Quando scende a una o due,
          rallenta e scegli con attenzione.
        </p>

        <h2>Mahjong Solitario, Shanghai e Mahjong</h2>
        <p>
          Questo rompicapo ha diversi nomi: Mahjong Solitario, Shanghai, Mahjong delle coppie o semplicemente Mahjong.
          Indicano tutti questo gioco di coppie per un solo giocatore. Il Mahjong tradizionale è un'altra cosa: un gioco
          cinese per quattro persone in cui si pescano e si scartano tessere per comporre una mano vincente, un po' come
          a ramino. Le tessere sono le stesse; i giochi no.
        </p>

        <h2>Consigli rapidi</h2>
        <ol>
          <li><strong>Libera prima le pile alte.</strong> Le tessere sotto restano bloccate finché quelle sopra non spariscono.</li>
          <li><strong>Attacca le file lunghe da entrambe le estremità.</strong></li>
          <li><strong>Se ci sono tre tessere uguali libere, rifletti.</strong> Scegli la coppia che lascia la quarta alla tua portata.</li>
          <li><strong>Preferisci le coppie che scoprono tessere.</strong> Se puoi scegliere, togli la coppia che libera qualcosa sotto.</li>
          <li><strong>Niente fretta.</strong> Non c'è limite di tempo, e di solito vince la partita lenta e attenta.</li>
        </ol>
        <p>
          Ti piace abbinare? Prova il <Link href={p("/pyramid-solitaire")}>Solitario Piramide</Link>, dove le carte si
          abbinano sommando 13.
        </p>
      </>
    ),
  },

  "/all-games": {
    title: "Tutti i giochi – Solitari e carte gratis",
    description:
      "Tutti i giochi gratis di Zolitaire: Solitario 1 e 3 carte, Spider, FreeCell, Piramide, TriPeaks, Golf, Spades, Cuori e Mahjong. Senza download.",
    h1: "Tutti i giochi",
    lede: "Tutti i giochi sono gratis e si giocano nel browser, senza download e senza registrazione.",
  },

  "/about": {
    title: "Chi siamo",
    description:
      "Che cos'è Zolitaire, i nostri altri siti di giochi gratis, chi li ha creati e come contattarci tramite il modulo di contatto.",
    body: (
      <div className="page page-wide">
        <h1>Chi siamo</h1>
        <div className="about-columns">
          <div>
            <p>
              Zolitaire è un sito di solitari e giochi di carte gratis costruito attorno a un'idea: prima di tutto il
              gioco. Ogni pagina si apre direttamente sul gioco, pronto per giocare. Inizia dal <Link href={p("/")}>Solitario</Link> o guarda{" "}
              <Link href={p("/all-games")}>tutti i giochi</Link>.
            </p>
            <p>
              Vogliamo che sembri di giocare con un vero mazzo di carte, non con un videogioco da sala giochi. Il
              tavolo è di panno verde e le carte sono quelle tradizionali. Tutto resta il più vicino possibile al
              gioco reale: solo il gioco, come lo faresti sul tavolo della cucina.
            </p>
            <p>
              Zolitaire è pensato per giocatori adulti: chi è cresciuto con un mazzo di carte sul tavolo e chiunque
              preferisca una partita tranquilla e realistica a una vistosa e piena di effetti. Carte chiare, un ritmo
              calmo e niente che ti distragga dalla prossima mossa.
            </p>

            <h2>La nostra visione</h2>
            <p>
              Iniziare una partita non dovrebbe costare alcuna fatica. Apri il sito e stai già giocando: niente
              registrazione, niente download, nessun menu da superare prima. Le carte vengono distribuite appena la
              pagina si carica.
            </p>
            <p>
              Molti siti di giochi mettono dei passaggi tra te e il gioco: creare un account, installare un'app,
              scegliere una modalità, chiudere un pop-up. Noi li lasciamo fuori. Tutto ciò che non è il gioco resta in
              disparte, così devi pensare solo alle carte e alla tua prossima mossa. Basta aprire e giocare.
            </p>

            <p>Se ti piace Zolitaire, potrebbero piacerti anche i nostri altri siti di giochi gratis:</p>

            <h2>I siti</h2>
            <ul>
              <li><a href={withRef("https://justplaycards.net", "about")}>justplaycards.net</a>: solitari, Cuori e altri giochi di carte in uno stile cartone animato allegro e colorato</li>
              <li><a href={withRef("https://justplay2048.com", "about")}>justplay2048.com</a>: il 2048 e le sue varianti</li>
              <li><a href={withRef("https://justplaysnake.net", "about")}>justplaysnake.net</a>: il classico gioco del serpente</li>
              <li><a href={withRef("https://playwords.org", "about")}>playwords.org</a>: giochi di parole come l'impiccato e il crucipuzzle</li>
            </ul>

            <h2>Informazioni sul proprietario e sviluppatore</h2>
            <p>Dainiel Lim, ingegnere del software, ha creato e gestisce diversi siti di giochi.</p>

            <h3>Recapiti del proprietario</h3>
            <address>
              Dainiel Lim
              <br />
              Sukuran St, Poblacion
              <br />
              Bongao, Tawi-Tawi
              <br />
              PH 7500
            </address>

            <h2>Crediti</h2>
            <p>
              Le facce delle carte provengono da Vector Playing Cards di Byron Knoll, rilasciate nel pubblico dominio.
            </p>
            <p>Gli avatar dei personaggi ai tavoli da gioco provengono dal pacchetto Spring Avatars di Flaticon.</p>
          </div>

          <div>
            <h2 className="about-contact-title">Contatti</h2>
            <p>
              Invia un messaggio con il <a href="#contact-form">modulo di contatto</a> oppure scrivi all'indirizzo
              indicato nei recapiti del proprietario.
            </p>
            <p>
              Non c'è un campo per l'email e il nome è facoltativo, quindi puoi scrivere senza dire chi sei. Questo
              significa anche che non c'è modo di risponderti direttamente.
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
    title: "Informativa sulla privacy",
    description:
      "Quali dati raccoglie Zolitaire: niente account né email. Dati di gioco nel tuo browser, log del server, Cloudflare, Google Analytics, contatti e AdSense.",
    body: (
      <div className="page">
        <h1>Informativa sulla privacy</h1>
        <p><em>Ultimo aggiornamento: novembre 2026</em></p>

        <h2>Cosa non fa questo sito</h2>
        <p>
          Non ci sono account né registrazione, e in nessuna parte del sito vengono raccolti indirizzi email. Niente di
          quello che fai al tavolo da gioco viene inviato da qualche parte.
        </p>

        <h2>I tuoi dati di gioco</h2>
        <p>
          Quante partite hai giocato e vinto, se l'audio è attivo, il dorso delle tue carte e chi siede con te ai
          tavoli di Spades e Cuori vengono salvati nella memoria locale del tuo browser, così li ritrovi la prossima
          volta che torni. Non lasciano mai il tuo dispositivo e vengono eliminati quando cancelli i dati del browser.
          Altre impostazioni (come girare 1 o 3 carte) e la partita in corso non vengono salvate: durano mentre navighi
          nel sito e, quando ricarichi la pagina, si ricomincia da capo.
        </p>

        <h2>Il modulo di contatto</h2>
        <p>
          Se invii un messaggio con il <Link href={p("/about") + "#contact-form"}>modulo di contatto</Link>, il
          messaggio e il nome che scrivi, se ne scrivi uno, vengono recapitati tramite un servizio Google Apps Script
          all'account Google del proprietario del sito. Il modulo non chiede un indirizzo email e il nome è facoltativo,
          quindi sei tu a decidere se dire chi sei. I messaggi vengono solo letti; non vengono mai venduti né condivisi.
        </p>

        <h2>Informazioni raccolte dai visitatori</h2>
        <p>
          Come la maggior parte dei siti web, il fornitore di hosting conserva i normali log del server, come
          l'indirizzo IP, il tipo di browser, la pagina di provenienza e l'ora della visita, per far funzionare il sito
          e proteggerlo.
        </p>
        <p>
          Questo sito usa{" "}
          <a href="https://www.cloudflare.com/web-analytics/" target="_blank" rel="noopener noreferrer">Cloudflare Web Analytics</a>{" "}
          per vedere il traffico aggregato, ad esempio quali pagine vengono visitate e con quale frequenza. Non usa
          cookie e non segue le persone su altri siti.
        </p>
        <p>
          Questo sito usa anche{" "}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Google Analytics</a>
          , che usa i cookie per contare le visite e capire come viene usato il sito. Puoi disattivarlo con il{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">componente aggiuntivo per la disattivazione</a> di Google.
        </p>

        <h2>Pubblicità</h2>
        <p>
          Questo sito mostra annunci di Google AdSense. Google, in qualità di fornitore terzo, usa i cookie per mostrare
          annunci basati sulle visite precedenti di ciascuna persona a questo e ad altri siti web. Puoi disattivare la
          pubblicità personalizzata nelle{" "}
          <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">impostazioni degli annunci di Google</a>, oppure
          disattivare in generale i cookie di fornitori terzi su{" "}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">aboutads.info</a>.
        </p>

        <h2>Cookie</h2>
        <p>
          Oltre ai cookie di analisi e pubblicità descritti sopra, questo sito non crea cookie propri. Il tuo browser
          può anche salvare cookie del fornitore di hosting o della CDN per le funzioni di base.
        </p>

        <h2>Modifiche a questa informativa</h2>
        <p>Se cambierà ciò che questo sito raccoglie, questa pagina verrà aggiornata di conseguenza.</p>
      </div>
    ),
  },

  "/terms": {
    title: "Termini di utilizzo",
    description:
      "Le condizioni per usare i solitari e i giochi di carte gratis di Zolitaire: uso personale, annunci di terze parti ed esclusione di garanzie.",
    body: (
      <div className="page">
        <h1>Termini di utilizzo</h1>
        <p><em>Ultimo aggiornamento: novembre 2026</em></p>
        <p>Usando questo sito accetti questi termini. Se non sei d'accordo, ti chiediamo di non usarlo.</p>

        <h2>Uso del sito</h2>
        <p>
          I giochi di questo sito si possono usare gratis per giocare a titolo personale e non commerciale. Non ci sono
          account. Ti chiediamo di non tentare di interrompere il sito, sovraccaricarlo con richieste automatiche o
          interferire con il suo funzionamento per gli altri visitatori.
        </p>

        <h2>I giochi</h2>
        <p>
          Il Solitario, lo Spider, FreeCell, la Piramide, Spades, Cuori e il Mahjong Solitario sono giochi tradizionali
          presenti in molti siti e app. Il codice, la grafica e i testi di questo sito sono opere originali, tranne il
          materiale indicato nei crediti qui sotto, e non possono essere copiati né ripubblicati senza autorizzazione.
        </p>

        <h2>Crediti</h2>
        <p>
          Le facce delle carte provengono da Vector Playing Cards di Byron Knoll, rilasciate nel pubblico dominio. Gli
          avatar dei personaggi ai tavoli da gioco provengono dal pacchetto Spring Avatars di Flaticon. Vedi la pagina{" "}
          <Link href={p("/about")}>Chi siamo</Link>.
        </p>

        <h2>I tuoi progressi</h2>
        <p>
          Le tue statistiche e preferenze (come il dorso delle carte) vengono salvate nel tuo browser. Possono andare
          perse se cancelli i dati del browser o usi una finestra in incognito, e il sito non può recuperarle.
        </p>

        <h2>Contenuti di terze parti</h2>
        <p>
          Questo sito mostra annunci di Google AdSense. Quei contenuti provengono da Google e sono soggetti ai suoi
          termini e alle sue norme. I link ad altri siti sono forniti per comodità; questo sito non è responsabile del
          loro contenuto.
        </p>

        <h2>Messaggi che invii</h2>
        <p>
          Se invii un messaggio con il <Link href={p("/about") + "#contact-form"}>modulo di contatto</Link>, non
          includere nulla di illegale né nulla che non vuoi che venga letto. I suggerimenti che invii possono essere
          usati per migliorare il sito.
        </p>

        <h2>Nessuna garanzia</h2>
        <p>
          Il sito è fornito così com'è, senza garanzie di alcun tipo. Nei limiti consentiti dalla legge, il
          proprietario del sito non è responsabile di eventuali perdite derivanti dal suo utilizzo.
        </p>

        <h2>Modifiche</h2>
        <p>
          Questi termini possono essere aggiornati di tanto in tanto. La data in alto indica quando sono cambiati
          l'ultima volta, e continuare a usare il sito significa accettare la versione in vigore. Il trattamento dei
          dati dei visitatori è spiegato a parte nell'<Link href={p("/privacy")}>informativa sulla privacy</Link>.
        </p>
      </div>
    ),
  },
};
