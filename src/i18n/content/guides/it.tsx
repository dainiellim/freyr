import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * Italian how-to-play guides. Same facts and structure as the English guides, with the card and
 * game terms of i18n/ui.ts and content/it.tsx: mazzo, scarti, fondazioni, colonne, scala, celle
 * libere, prese, dichiarazione, briscola, prese in più, fare cappotto. Italian with tu.
 */
const p = (path: string) => localePath("it", path);

export const itGuides: Content = {
  "/guides": {
    title: "Come giocare: guide ai giochi di carte",
    description:
      "Guide passo passo a Solitario, Spider, FreeCell, Piramide, Spades, Cuori e Mahjong: preparazione, regole, punteggio e strategia per vincere.",
    h1: "Come si gioca: le guide",
    lede: "Regole, preparazione, punteggio e strategia per ogni gioco di Zolitaire, dalla prima distribuzione alle partite vinte più spesso.",
  },

  "/guides/how-to-play-solitaire": {
    title: "Regole del Solitario: pesca 1 carta o 3 carte",
    description:
      "Le regole del Solitario (Klondike) pescando 1 carta o 3 carte: la distribuzione, ogni regola, come cambia il mazzo in ciascuna modalità, punteggio e strategia.",
    h1: "Regole del Solitario pescando 1 o 3 carte: preparazione, gioco e strategia",
    faq: [
      {
        q: "Quali sono le regole base del Solitario?",
        a: "Costruisci quattro fondazioni per seme, dall'Asso al Re. Nelle sette colonne scendi alternando i colori (un 6 rosso su un 7 nero). Solo i Re vanno nelle colonne vuote, e quando non hai più mosse giri le carte del mazzo.",
      },
      {
        q: "Quante carte si distribuiscono nel Solitario?",
        a: "Nelle colonne vanno 28 carte: una nella prima, due nella seconda, fino a sette nell'ultima, e in ogni colonna è scoperta solo l'ultima carta. Le altre 24 formano il mazzo.",
      },
      {
        q: "Si possono riprendere le carte dalle fondazioni?",
        a: "Sì. La carta in cima a una fondazione può tornare nelle colonne, se lì ci sta. A volte è l'unico modo per dare un posto a una carta più bassa.",
      },
      {
        q: "Che percentuale di partite di Solitario si può vincere?",
        a: "Le stime per il Klondike a 1 carta con giri del mazzo illimitati dicono che circa l'80% delle partite o più si può vincere, anche se chi gioca senza annullare ne vince di solito molte meno. Con 3 carte è più difficile e si vincono meno partite.",
      },
      {
        q: "Il Solitario è un gioco di abilità o di fortuna?",
        a: "Tutte e due. La distribuzione decide se una partita si può vincere, ma in una partita vincibile le buone scelte fanno una grande differenza: quale carta liberare per prima, quando svuotare una colonna e quale Re metterci.",
      },
      {
        q: "Perché il Solitario si chiama anche Patience?",
        a: "In Gran Bretagna e in buona parte d'Europa i giochi di carte per una persona si chiamano patience, cioè «pazienza». Il Klondike è il più famoso di tutti, per questo molti lo chiamano semplicemente Patience.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Il Solitario (chiamato anche Klondike o Patience, in inglese Solitaire) si gioca in due modi: pescando 1 carta, il più rilassato, o pescando 3 carte, la sfida classica. Questa guida spiega la distribuzione, ogni regola, cosa cambia nel mazzo da un modo all'altro e le strategie che trasformano una partita persa in una vittoria.
        </p>

        <h2>L'obiettivo</h2>
        <p>
          Porta tutte le 52 carte sulle quattro <strong>fondazioni</strong>. Ogni fondazione è di un solo seme e si
          costruisce in ordine, dall'Asso al Re. Quando tutte e quattro le fondazioni sono complete, hai vinto.
        </p>

        <h2>Come preparare il Solitario</h2>
        <p>Ti serve un normale mazzo da 52 carte senza jolly. Mescola bene, poi:</p>
        <ol>
          <li>Distribuisci sette carte in fila da sinistra a destra. Gira la prima a faccia in su e lascia coperte le altre sei.</li>
          <li>Partendo dalla seconda colonna, distribuisci sopra la prima fila un'altra fila di sei carte: scoperta sulla seconda colonna, coperte sulle altre.</li>
          <li>Continua così, con una carta in meno a ogni fila, scoprendo la prima carta di ogni fila. Alla fine hai sette colonne da una a sette carte, 28 carte in tutto, ognuna con una carta scoperta in fondo.</li>
          <li>Metti le 24 carte rimaste coperte in alto a sinistra. Questo è il <strong>mazzo</strong>.</li>
          <li>Lascia spazio per la pila degli <strong>scarti</strong> accanto al mazzo e per le quattro fondazioni in alto a destra.</li>
        </ol>
        <GuideFigure name="solitaire-layout" locale="it" />

        <h2>Le parti del tavolo</h2>
        <ul>
          <li><strong>Colonne:</strong> le sette colonne dove si svolge quasi tutto il gioco.</li>
          <li><strong>Mazzo:</strong> la pila di carte coperte da cui peschi quando non hai più mosse.</li>
          <li><strong>Scarti:</strong> dove finiscono le carte girate dal mazzo. Si può giocare solo quella in cima.</li>
          <li><strong>Fondazioni:</strong> quattro pile, una per seme, che salgono dall'Asso al Re.</li>
        </ul>

        <h2>Le regole, passo dopo passo</h2>
        <h3>1. Scendi alternando i colori</h3>
        <p>
          Nelle colonne una carta può andare su una carta di valore immediatamente superiore e di colore opposto: un 9
          rosso su un 10 nero, poi un 8 nero sul 9 rosso. Qui il seme non conta, conta solo il colore.
        </p>
        <h3>2. Sposta le scale insieme</h3>
        <p>
          Una scala di carte scoperte in ordine può spostarsi tutta insieme, purché la sua prima carta stia bene dove
          arriva. Puoi anche spostare solo la parte finale di una scala.
        </p>
        <h3>3. Scopri le carte nascoste</h3>
        <p>
          Quando togli l'ultima carta scoperta da una colonna, gira la carta coperta che c'è sotto. Liberare queste
          carte nascoste è il cuore del gioco.
        </p>
        <h3>4. Solo i Re riempiono le colonne vuote</h3>
        <p>Una colonna vuota può ricevere un Re, o una scala che inizia con un Re, e nient'altro.</p>
        <h3>5. Pesca dal mazzo</h3>
        <p>
          Quando sei bloccato, gira le carte del mazzo sugli scarti. La carta in cima agli scarti si può giocare sulle
          colonne o su una fondazione. Quando il mazzo finisce, rigira gli scarti per formare un nuovo mazzo.
        </p>
        <h3>6. Costruisci le fondazioni per seme</h3>
        <p>
          Ogni Asso apre una fondazione. Poi viene il 2 dello stesso seme, il 3 e così via fino al Re. Una carta delle
          fondazioni può anche tornare nelle colonne, se ti serve lì.
        </p>

        <h2>1 carta o 3 carte</h2>
        <p>
          La regola che cambia di più da una versione all'altra è quante carte giri dal mazzo. Nel{" "}
          <Link href={p("/")}>Solitario 1 carta</Link> giri una carta alla volta e puoi giocare ogni carta del mazzo.
          Nel <Link href={p("/solitaire-turn-3")}>Solitario 3 carte</Link> ne giri tre alla volta e si può giocare solo
          quella in cima, quindi le due sotto restano irraggiungibili finché non la giochi. Il 3 carte è la sfida
          classica; l'1 carta è la partita rilassante.
        </p>
        <GuideFigure name="solitaire-turn-3-waste" locale="it" />

        <h2>Il punteggio</h2>
        <p>
          Il Klondike non ha un punteggio ufficiale unico. Quasi tutte le versioni per computer contano mosse e tempo, e
          la classica versione di Windows dava punti per ogni carta portata su una fondazione. Su Zolitaire la teniamo
          semplice: una vittoria è una vittoria, e vedi le tue mosse, il tempo e la percentuale di vittorie per battere
          il tuo record.
        </p>

        <h2>Strategie per vincere più partite</h2>
        <h3>Libera prima le carte nascoste</h3>
        <p>
          Ogni carta coperta è un'informazione che non hai. Quando due mosse sembrano equivalenti, scegli quella che
          scopre una carta. Le colonne più lunghe, a destra, nascondono più carte, quindi comincia a lavorarci presto.
        </p>
        <h3>Non svuotare una colonna se non hai un Re da metterci</h3>
        <p>
          Una colonna vuota accetta solo un Re. Se ne liberi una senza un Re pronto, hai speso mosse per uno spazio che
          ancora non puoi usare.
        </p>
        <h3>Scegli il Re giusto</h3>
        <p>
          Se puoi scegliere quale Re mettere in una colonna vuota, guarda cosa aspetta. Una Donna rossa ha bisogno di un
          Re nero; una Donna nera, di uno rosso.
        </p>
        <h3>Non avere fretta di portare le carte sulle fondazioni</h3>
        <p>
          Assi e 2 vanno su subito. Le carte più alte possono essere più utili nelle colonne, dove danno un posto alle
          carte più basse dell'altro colore. Portale su quando non servono più a niente.
        </p>
        <h3>Tieni a portata di mano entrambi i colori</h3>
        <p>
          Costruire una lunga colonna a colori alterni è ottimo, ma evita di seppellire tutte le carte di un colore. Se
          ogni 7 nero è bloccato, nessun 6 rosso può muoversi.
        </p>
        <h3>Sappi cosa c'è nel mazzo</h3>
        <p>
          Con 1 carta, scorri il mazzo una volta prima di smontare una colonna: saprai quali carte stanno arrivando. Con
          3 carte, gioca dagli scarti con attenzione, perché ogni carta che giochi cambia le carte che usciranno al giro
          successivo.
        </p>
        <h3>Usa Annulla per esplorare</h3>
        <p>
          Quando una scelta potrebbe andare in entrambi i modi, provane una e annulla se non porta da nessuna parte. Qui
          Annulla è illimitato, e usarlo bene fa parte del giocare bene.
        </p>

        <h2>Breve storia del Solitario</h2>
        <p>
          In Europa i solitari con le carte si giocavano almeno dalla fine del Settecento. Si dice di solito che il
          Klondike prenda il nome dalla corsa all'oro del Klondike, in Canada, alla fine dell'Ottocento, e nel Novecento
          era ormai il solitario più famoso di tutti. Ha raggiunto un pubblico enorme nel 1990, quando Microsoft ha
          incluso il Solitario in Windows 3.0, anche per insegnare alle persone a usare il mouse trascinando le carte.
        </p>

        <h2>Altri solitari da provare</h2>
        <ul>
          <li><Link href={p("/spider-solitaire")}>Solitario Spider</Link>: due mazzi, dieci colonne, completa i semi dal Re all'Asso.</li>
          <li><Link href={p("/freecell")}>FreeCell</Link>: tutte le carte scoperte, con quattro celle libere a disposizione.</li>
          <li><Link href={p("/pyramid-solitaire")}>Solitario Piramide</Link>: togli le coppie che sommano 13.</li>
        </ul>
      </>
    ),
  },

  "/guides/how-to-play-spider-solitaire": {
    title: "Come giocare al Solitario Spider: regole",
    description:
      "Impara a giocare al Solitario Spider (Spider Solitaire): due mazzi, tutte le regole, cosa cambia tra 1, 2 e 4 semi e strategie per svuotare il tavolo.",
    h1: "Come giocare al Solitario Spider: regole e strategia",
    faq: [
      {
        q: "Quante carte ci sono nel Solitario Spider?",
        a: "104: due mazzi completi. Nello Spider a 1 seme tutte le 104 carte sono picche, a 2 semi sono picche e cuori, e a 4 semi sono due mazzi normali.",
      },
      {
        q: "Si può distribuire dal mazzo con una colonna vuota?",
        a: "No. Ogni colonna deve avere almeno una carta prima di distribuire la fila successiva di dieci. Prima riempi il buco con una carta o una scala qualsiasi.",
      },
      {
        q: "I semi completati devono essere di un solo seme?",
        a: "Sì. Una scala viene tolta solo quando va dal Re all'Asso tutta dello stesso seme. Le scale di semi misti si possono costruire, ma non lasciano mai il tavolo.",
      },
      {
        q: "Si può spostare una scala di semi misti?",
        a: "No. Puoi mettere qualsiasi carta su una carta di valore immediatamente superiore, di qualunque seme, ma puoi prendere solo una scala tutta dello stesso seme.",
      },
      {
        q: "Quante probabilità ci sono di vincere a Solitario Spider?",
        a: "La maggior parte delle partite a 1 seme si vince giocando con attenzione, a 2 semi è una vera sfida e a 4 semi è difficile anche per i giocatori esperti. Annulla illimitato, come qui, alza molto le probabilità.",
      },
      {
        q: "Perché si chiama Solitario Spider?",
        a: "Spider in inglese vuol dire «ragno»: un ragno ha otto zampe, e si vince completando otto semi.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Il Solitario Spider (Spider Solitaire) si gioca con due mazzi e dieci colonne. Invece di mettere le carte in
          ordine sulle fondazioni, completi i semi dentro le colonne, dal Re all'Asso, e ogni seme completato lascia il
          tavolo. Ecco tutto quello che ti serve sapere, dalla distribuzione alla vittoria in una partita a 4 semi.
        </p>

        <h2>L'obiettivo</h2>
        <p>
          Costruisci otto scale complete, ognuna dal Re all'Asso dello stesso seme. Una scala completata viene tolta
          subito. Togline otto e hai vinto.
        </p>

        <h2>Come preparare il Solitario Spider</h2>
        <ol>
          <li>Mescola insieme due mazzi: 104 carte.</li>
          <li>Distribuisci dieci colonne. Le prime quattro ricevono sei carte ciascuna e le altre sei cinque ciascuna: 54 carte in tutto.</li>
          <li>Scopri l'ultima carta di ogni colonna. Le altre restano coperte.</li>
          <li>Le altre 50 carte formano il <strong>mazzo</strong>: cinque distribuzioni da dieci carte.</li>
        </ol>
        <GuideFigure name="spider-layout" locale="it" />

        <h2>Le regole</h2>
        <h3>Mettere le carte</h3>
        <p>
          Qualsiasi carta può andare su una carta di valore immediatamente superiore, di qualunque seme: un 7 di cuori
          su un 8 di picche va benissimo. Solo sull'Asso non si può mettere niente.
        </p>
        <h3>Spostare le scale</h3>
        <p>
          Puoi prendere una carta singola, oppure una scala di carte <strong>tutta dello stesso seme</strong> che scende
          di uno alla volta. Una scala di semi misti va smontata carta per carta. Ecco perché costruire per seme conta
          così tanto.
        </p>
        <h3>Colonne vuote</h3>
        <p>
          In una colonna vuota può andare qualsiasi carta o scala, non solo un Re. Le colonne vuote sono la cosa più
          preziosa del gioco.
        </p>
        <h3>Scoprire le carte</h3>
        <p>Quando le carte scoperte vengono tolte da una colonna, la carta coperta sotto si gira.</p>
        <h3>Distribuire dal mazzo</h3>
        <p>
          Quando non hai più mosse, distribuisci dal mazzo: una nuova carta scoperta su ognuna delle dieci colonne. Puoi
          distribuire solo quando ogni colonna ha almeno una carta.
        </p>
        <h3>Completare un seme</h3>
        <p>
          Quando una colonna finisce con una scala completa dal Re all'Asso dello stesso seme, la scala viene tolta dal
          tavolo. Su Zolitaire vola da sola nella fila dei semi completati.
        </p>

        <h2>1 seme, 2 semi e 4 semi</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 seme</th><th>2 semi</th><th>4 semi</th></tr>
          </thead>
          <tbody>
            <tr><td>Semi in gioco</td><td>Solo picche</td><td>Picche e cuori</td><td>Tutti e quattro</td></tr>
            <tr><td>Carte per seme</td><td>104</td><td>52</td><td>26</td></tr>
            <tr><td>Difficoltà</td><td>Da facile a media</td><td>Impegnativa</td><td>Difficile</td></tr>
            <tr><td>Ideale per</td><td>Imparare il gioco</td><td>La maggior parte dei giocatori abituali</td><td>Gli esperti</td></tr>
          </tbody>
        </table>
        <p>
          Le regole sono le stesse in tutte e tre. Cambia quanto spesso una carta che va bene per valore è anche del seme
          giusto. Con un seme ogni abbinamento è dello stesso seme; con quattro, quasi nessuno lo è, quindi le scale si
          bloccano e vanno riordinate.{" "}
          Gioca con <Link href={p("/spider-solitaire")}>1 seme</Link>,{" "}
          <Link href={p("/spider-solitaire-2-suits")}>2 semi</Link> o{" "}
          <Link href={p("/spider-solitaire-4-suits")}>4 semi</Link>.
        </p>

        <h2>Strategie per vincere a Solitario Spider</h2>
        <h3>Costruisci per seme ogni volta che puoi</h3>
        <p>
          Se un 6 potesse andare su due 7 diversi, scegli quello dello stesso seme. Una scala dello stesso seme potrà
          spostarsi tutta insieme; una scala mista resta bloccata dov'è.
        </p>
        <h3>Scopri presto le carte nascoste</h3>
        <p>
          Le 44 carte coperte sono ciò che rende il gioco difficile. Preferisci le mosse che scoprono una carta, e
          lavora sulle colonne con più carte nascoste.
        </p>
        <h3>Svuota una colonna, poi usala bene</h3>
        <p>
          Una colonna vuota ti permette di smontare una scala mista, cambiare l'ordine delle carte o parcheggiare un Re.
          Non riempirla con la prima carta che capita: usala come spazio di lavoro, poi mettici una scala che inizia con
          un Re.
        </p>
        <h3>Sistema le carte alte prima della distribuzione</h3>
        <p>
          Ogni distribuzione fa cadere una carta su ogni colonna, magari sopra una scala che stavi costruendo. Prima di
          distribuire, fai le mosse che puoi, così le nuove carte cadono dove fanno meno danni.
        </p>
        <h3>Non avere paura di distribuire presto</h3>
        <p>
          Se hai finito le mosse utili, distribuire è spesso meglio che spostare carte avanti e indietro. Ma prima
          riempi tutte le colonne vuote, perché dovrai farlo comunque.
        </p>
        <h3>Annulla è tuo amico</h3>
        <p>
          Soprattutto con 4 semi, non puoi vedere abbastanza avanti per sapere se ogni mossa è giusta. Prova una linea
          di gioco; se ti blocca, annulla e provane un'altra.
        </p>

        <h2>Breve storia</h2>
        <p>
          Lo Spider si gioca almeno dagli anni Quaranta, ed era il preferito di chi trovava il Klondike troppo legato
          alla fortuna. È diventato popolarissimo quando Microsoft lo ha aggiunto a Windows alla fine degli anni
          Novanta, e oggi è uno dei solitari più giocati online.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-freecell": {
    title: "Come giocare a FreeCell: regole e strategia",
    description:
      "Impara a giocare a FreeCell: la preparazione, come funzionano le celle libere, come spostare le scale e le strategie per vincere quasi ogni partita.",
    h1: "Come giocare a FreeCell: regole, preparazione e strategia",
    faq: [
      {
        q: "Si possono vincere tutte le partite di FreeCell?",
        a: "Quasi. Delle 32.000 partite originali di Microsoft solo una, la numero 11982, non è mai stata risolta. Con quattro celle libere quasi ogni distribuzione casuale si può vincere con il piano giusto.",
      },
      {
        q: "Quante carte si possono spostare insieme a FreeCell?",
        a: "A rigore, una alla volta. Ma una scala si può spostare passo passo attraverso le celle libere e le colonne vuote, quindi i giochi ti lasciano spostarla in un colpo solo quando funzionerebbe: fino a (celle libere + 1) × 2 per ogni colonna vuota.",
      },
      {
        q: "Qualsiasi carta può andare in una colonna vuota?",
        a: "Sì. A FreeCell qualsiasi carta, o scala di carte, può riempire una colonna vuota. A differenza del Klondike, non deve essere per forza un Re.",
      },
      {
        q: "Posso riprendere una carta dalle fondazioni?",
        a: "Le regole cambiano: secondo alcune versioni una carta sulle fondazioni ci resta. Su Zolitaire puoi trascinare la carta in cima a una fondazione di nuovo su una colonna, se ti serve. Le carte salgono da sole sulle fondazioni solo quando non possono più servire a niente.",
      },
      {
        q: "Che differenza c'è tra FreeCell e Solitario?",
        a: "A FreeCell tutte le 52 carte sono distribuite scoperte, non c'è il mazzo e hai quattro celle libere dove parcheggiare le carte. Quasi tutto dipende da te, quindi è un gioco di pianificazione più che di fortuna.",
      },
    ],
    body: (
      <>
        <p className="lead">
          FreeCell è il solitario senza niente di nascosto. Tutte le carte vengono distribuite scoperte, non c'è un mazzo
          da cui pescare e quattro celle libere ti danno margine di manovra. Quasi ogni partita si può vincere, quindi
          FreeCell è questione di pianificazione più che di fortuna.
        </p>

        <h2>L'obiettivo</h2>
        <p>
          Porta tutte le 52 carte sulle quattro <strong>fondazioni</strong>, una per seme, dall'Asso al Re.
        </p>

        <h2>Come preparare FreeCell</h2>
        <ol>
          <li>Mescola un mazzo da 52 carte.</li>
          <li>Distribuisci tutte le carte scoperte in otto colonne, da sinistra a destra: le prime quattro colonne ricevono sette carte, le ultime quattro sei.</li>
          <li>Lascia quattro <strong>celle libere</strong> vuote in alto a sinistra e lo spazio per quattro fondazioni in alto a destra.</li>
        </ol>
        <GuideFigure name="freecell-layout" locale="it" />

        <h2>Le regole</h2>
        <h3>Costruire nelle colonne</h3>
        <p>
          Una carta può andare su una carta di valore immediatamente superiore e di colore opposto: un 5 rosso su un 6
          nero. Si può spostare solo l'ultima carta di una colonna.
        </p>
        <h3>Celle libere</h3>
        <p>
          Ogni cella libera contiene una carta, qualsiasi carta. Parcheggiane una lì per raggiungere la carta sotto, poi
          rimettila su una colonna o su una fondazione appena puoi.
        </p>
        <h3>Colonne vuote</h3>
        <p>In una colonna vuota può andare qualsiasi carta o scala.</p>
        <h3>Fondazioni</h3>
        <p>Ogni fondazione inizia con un Asso e sale per seme fino al Re.</p>
        <h3>Spostare più carte</h3>
        <p>
          Ufficialmente si sposta una carta alla volta. Ma una scala di carte in ordine si può spostare facendola
          passare per le celle libere e le colonne vuote, quindi i giochi di FreeCell ti lasciano spostare tutta la scala
          in un colpo solo quando c'è spazio. Con <em>f</em> celle libere vuote e <em>c</em> colonne vuote puoi
          spostare (<em>f</em> + 1) × 2<sup><em>c</em></sup>{" "}
          carte: 5 carte con quattro celle vuote, 10 con quattro celle e una colonna vuota.
        </p>

        <h2>Strategie per vincere a FreeCell</h2>
        <h3>Pianifica prima di muovere</h3>
        <p>
          È tutto scoperto, quindi prima guarda. Trova gli Assi e i 2 e capisci cosa c'è sopra. Le prime mosse devono
          cominciare a liberarli.
        </p>
        <h3>Tieni libere le celle libere</h3>
        <p>
          Ogni carta in una cella è una cella in meno per lavorare, e dimezza le carte che puoi spostare insieme. Usa le
          celle per poco tempo, per liberare qualcosa, poi svuotale di nuovo.
        </p>
        <h3>Svuota una colonna</h3>
        <p>
          Una colonna vuota vale più di una cella libera: contiene un'intera scala e raddoppia la lunghezza delle scale
          che puoi spostare. Spesso conviene liberare presto una colonna corta.
        </p>
        <h3>Non riempire l'ultima cella</h3>
        <p>
          Riempire tutte e quattro le celle senza modo di svuotarle è il modo più comune di perdere. Tieniti sempre una
          via d'uscita.
        </p>
        <h3>Costruisci scale lunghe</h3>
        <p>
          Le scale lunghe a colori alterni si possono spostare insieme più tardi, e tengono le carte in ordine per le
          fondazioni.
        </p>
        <h3>Porta a casa le carte basse</h3>
        <p>
          Le carte basse sepolte in cima a una colonna bloccano tutto. Zolitaire porta le carte sulle fondazioni da solo
          quando non possono più servire, così puoi concentrarti sulla parte difficile.
        </p>

        <h2>Breve storia</h2>
        <p>
          FreeCell è stato reso popolare da Paul Alfille, che lo programmò nel 1978, ed è diventato famoso quando
          Microsoft lo ha incluso in Windows 95. Le sue 32.000 partite numerate sono diventate una sfida collettiva, e i
          giocatori hanno dimostrato che si potevano vincere tutte tranne una.
        </p>

        <h2>Altri solitari</h2>
        <p>
          Ti piacciono i giochi in cui vedi tutte le carte? Prova il{" "}
          <Link href={p("/pyramid-solitaire")}>Solitario Piramide</Link>. Per una sfida più lunga, gioca allo{" "}
          <Link href={p("/spider-solitaire-2-suits")}>Spider a 2 semi</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-pyramid-solitaire": {
    title: "Come giocare al Solitario Piramide (Pyramid)",
    description:
      "Impara a giocare al Solitario Piramide (Pyramid Solitaire): la piramide di 28 carte, le coppie che fanno 13, mazzo e scarti, e come liberare la cima.",
    h1: "Come giocare al Solitario Piramide: regole e strategia",
    faq: [
      {
        q: "Quanto valgono le figure nel Solitario Piramide?",
        a: "Il Fante vale 11, la Donna 12 e il Re 13. L'Asso vale 1. Il Re fa 13 da solo, quindi si toglie senza coppia.",
      },
      {
        q: "Quali coppie fanno 13?",
        a: "Asso e Donna, 2 e Fante, 3 e 10, 4 e 9, 5 e 8, 6 e 7. I Re si tolgono da soli.",
      },
      {
        q: "Quando una carta della piramide è libera?",
        a: "Quando nessuna delle due carte appoggiate sopra (quelle della fila sotto che la coprono in parte) è ancora lì. L'ultima fila è libera fin dall'inizio.",
      },
      {
        q: "Quante volte posso girare il mazzo?",
        a: "Dipende dalle regole che scegli. Zolitaire ha 1 giro, 3 giri (la regola più comune) e giri illimitati.",
      },
      {
        q: "È difficile vincere al Solitario Piramide?",
        a: "Sì, è uno dei solitari più difficili. Con un solo giro si può liberare solo una piccola parte delle partite. Con tre giri o giri illimitati diventa molto più amichevole.",
      },
      {
        q: "Devo svuotare il mazzo per vincere?",
        a: "No. Vinci togliendo le 28 carte della piramide. Le carte rimaste nel mazzo o negli scarti non contano.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Il Solitario Piramide (Pyramid Solitaire) è un gioco veloce di semplice aritmetica: togli coppie di carte che
          sommano 13 finché la piramide non sparisce. Le regole si imparano in un minuto, ma per vincere serve una vera
          pianificazione.
        </p>

        <h2>L'obiettivo</h2>
        <p>Togli tutte le 28 carte della piramide eliminando le coppie che sommano 13, e i Re da soli.</p>

        <h2>Il valore delle carte</h2>
        <table className="compare">
          <thead>
            <tr><th>Carta</th><th>Valore</th><th>In coppia con</th></tr>
          </thead>
          <tbody>
            <tr><td>Asso</td><td>1</td><td>Donna</td></tr>
            <tr><td>2</td><td>2</td><td>Fante</td></tr>
            <tr><td>3</td><td>3</td><td>10</td></tr>
            <tr><td>4</td><td>4</td><td>9</td></tr>
            <tr><td>5</td><td>5</td><td>8</td></tr>
            <tr><td>6</td><td>6</td><td>7</td></tr>
            <tr><td>Re</td><td>13</td><td>Si toglie da solo</td></tr>
          </tbody>
        </table>

        <h2>Come preparare il Solitario Piramide</h2>
        <ol>
          <li>Mescola un mazzo da 52 carte.</li>
          <li>Distribuisci una piramide di sette file, a faccia in su: una carta in cima, poi due, e così via fino a sette nell'ultima fila. Ogni carta copre in parte le due carte sopra. In tutto sono 28 carte.</li>
          <li>Metti le altre 24 carte coperte come <strong>mazzo</strong>, con lo spazio per la pila degli <strong>scarti</strong> accanto.</li>
        </ol>
        <GuideFigure name="pyramid-layout" locale="it" />

        <h2>Le regole</h2>
        <h3>Carte libere</h3>
        <p>
          Una carta della piramide si può giocare quando sono sparite entrambe le carte che la coprono. All'inizio è
          libera solo l'ultima fila di sette.
        </p>
        <h3>Togliere le coppie</h3>
        <p>
          Scegli due carte libere che sommano 13 e vengono tolte. Una coppia può essere formata da due carte della
          piramide, oppure da una carta della piramide e dalla carta in cima agli scarti. I Re si tolgono da soli.
        </p>
        <h3>Il mazzo e gli scarti</h3>
        <p>
          Clicca sul mazzo per girare una carta sugli scarti. La carta in cima agli scarti può fare coppia con qualsiasi
          carta libera della piramide. Quando il mazzo finisce puoi rigirare gli scarti per ripassarli, tante volte
          quante te ne concedono i giri: 1, 3 o illimitati.
        </p>
        <h3>Vincere e perdere</h3>
        <p>
          Vinci quando la piramide è vuota. Perdi quando non ci sono più coppie da formare e non hai più giri del mazzo.
        </p>

        <h2>Strategie per vincere al Solitario Piramide</h2>
        <h3>Guarda prima di abbinare</h3>
        <p>
          Spesso una carta può fare coppia con più di una compagna. Scegli la coppia che libera una nuova carta della
          piramide, piuttosto che una che consuma solo gli scarti.
        </p>
        <h3>Ragiona dall'alto verso il basso</h3>
        <p>
          La cima della piramide è la parte più difficile da raggiungere. Controlla quali carte servono per liberare le
          file in alto, e tieni da parte le loro compagne.
        </p>
        <h3>Libera i due lati in modo uniforme</h3>
        <p>
          Ogni carta è trattenuta da due carte sotto. Se lavori solo su un lato, le carte al centro restano bloccate.
          Distribuisci le coppie su tutta la piramide.
        </p>
        <h3>Tieni d'occhio il mazzo</h3>
        <p>
          Il mazzo torna sempre nello stesso ordine a ogni giro. Al primo giro nota dove sono le carte utili, così al
          giro successivo potrai tenere da parte le carte giuste della piramide.
        </p>
        <h3>Usa le coppie della piramide prima di quelle con gli scarti</h3>
        <p>
          Una coppia di due carte della piramide libera il doppio della piramide. Quando puoi scegliere, preferiscila, e
          tieni la carta degli scarti per dopo.
        </p>

        <h2>Altri giochi da provare</h2>
        <p>
          Se ti piace fare le somme, probabilmente ti piacerà il{" "}
          <Link href={p("/mahjong")}>Mahjong Solitario</Link>, un altro gioco di coppie. Per un classico, prova il{" "}
          <Link href={p("/")}>Solitario</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-spades": {
    title: "Come giocare a Spades (Picche): regole e punti",
    description:
      "Impara a giocare a Spades (Picche): distribuzione, dichiarazione con il compagno, dichiarare 0 (Nil), prese, punteggio e prese in più, con strategia.",
    h1: "Come giocare a Spades: regole, dichiarazione, punteggio e strategia",
    faq: [
      {
        q: "Che cosa vuol dire dichiarare 0 (Nil) a Spades?",
        a: "Dichiarare 0, chiamato Nil, significa scommettere di non fare nessuna presa in tutta la mano. Se non ne fai nessuna la tua squadra guadagna 100 punti; se ne fai anche solo una ne perde 100. La dichiarazione del tuo compagno si conta a parte.",
      },
      {
        q: "Che cosa sono le prese in più a Spades?",
        a: "Le prese in più (in inglese bags, overtricks o sandbags) sono le prese che la tua squadra fa oltre la propria dichiarazione. Ognuna vale 1 punto, ma ogni volta che la tua squadra ne accumula 10 perde 100 punti.",
      },
      {
        q: "Si può aprire a picche in qualsiasi momento?",
        a: "No. Non puoi aprire con una picche finché le picche non sono state rotte, cioè finché qualcuno non ha giocato una picche su un altro seme perché non ne aveva. L'eccezione è quando hai in mano solo picche.",
      },
      {
        q: "Cosa succede se la squadra non rispetta la dichiarazione?",
        a: "La tua squadra va sotto: perdi 10 punti per ogni presa dichiarata, e le prese che hai fatto non valgono niente.",
      },
      {
        q: "A quanti punti si gioca a Spades?",
        a: "500 è il traguardo più comune, e 250 fa una partita più breve. Zolitaire ti lascia scegliere tra i due.",
      },
      {
        q: "Chi è il mio compagno a Spades?",
        a: "Il giocatore seduto di fronte a te. Su Zolitaire giochi con un compagno del computer contro due avversari del computer, e con il pulsante Personaggi puoi scegliere chi siede dove.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Spades (Picche) è un gioco di prese per quattro giocatori divisi in due squadre. Prima di ogni mano tu e il tuo
          compagno dichiarate quante prese farete, poi cercate di farne esattamente quelle. Le picche sono sempre
          briscola, ed è da loro che il gioco prende il nome.
        </p>

        <h2>L'obiettivo</h2>
        <p>
          Essere la prima squadra a raggiungere il punteggio stabilito (500 o 250 punti). Fai punti rispettando la
          dichiarazione della tua squadra, e ne perdi se non la rispetti o se fai troppe prese in più.
        </p>

        <h2>Giocatori e preparazione</h2>
        <ul>
          <li>Quattro giocatori: tu e il giocatore di fronte a te siete una squadra contro gli altri due.</li>
          <li>Un normale mazzo da 52 carte. L'Asso è la carta più alta: Asso, Re, Donna, Fante, 10 e giù fino al 2.</li>
          <li>Il mazziere distribuisce tutte le carte, una alla volta verso sinistra, così ognuno ne ha 13. A ogni mano il mazziere si sposta di un posto a sinistra.</li>
        </ul>

        <h2>La dichiarazione</h2>
        <p>
          Dopo aver guardato le carte, ogni giocatore a turno dichiara quante prese pensa di fare, da 0 a 13, a partire
          dal giocatore alla sinistra del mazziere. La tua dichiarazione e quella del tuo compagno si sommano e formano
          il contratto della squadra.
        </p>
        <h3>Dichiarare 0 (Nil)</h3>
        <p>
          Dichiarare 0, chiamato <strong>Nil</strong>, è una dichiarazione speciale: scommetti di non fare nessuna presa.
          Vale 100 punti se ci riesci e ne costa 100 se fallisci. La dichiarazione del tuo compagno si conta per conto
          suo, e le prese che fai tu non valgono per quella.
        </p>
        <h3>Come contare le prese</h3>
        <p>
          Conta Assi e Re degli altri semi come prese probabili, le picche alte come prese, e, se hai tante picche,
          ognuna di quelle in più come possibile presa extra. Un seme corto (due carte o nessuna) può fare prese tagliando con le
          picche una volta che lo hai finito.
        </p>

        <h2>Il gioco delle prese</h2>
        <ol>
          <li>Il giocatore alla sinistra del mazziere apre la prima presa con qualsiasi carta tranne una picche.</li>
          <li>Tutti devono rispondere al seme se possono. Se non puoi, puoi giocare qualsiasi carta, anche una picche.</li>
          <li>La presa la vince la picche più alta, oppure, se non ci sono picche, la carta più alta del seme di apertura.</li>
          <li>Chi vince una presa apre la successiva.</li>
          <li>Non si può aprire a picche finché le picche non sono state <strong>rotte</strong> (giocate su un altro seme), a meno che non ti restino solo picche.</li>
        </ol>

        <h2>Il punteggio</h2>
        <table className="compare">
          <thead>
            <tr><th>Risultato</th><th>Punti</th></tr>
          </thead>
          <tbody>
            <tr><td>La squadra rispetta la dichiarazione</td><td>+10 per presa dichiarata</td></tr>
            <tr><td>Ogni presa extra (una presa in più)</td><td>+1</td></tr>
            <tr><td>La squadra non rispetta la dichiarazione (va sotto)</td><td>−10 per presa dichiarata</td></tr>
            <tr><td>Dichiarazione 0 (Nil) riuscita</td><td>+100</td></tr>
            <tr><td>Dichiarazione 0 (Nil) fallita</td><td>−100</td></tr>
            <tr><td>Ogni 10 prese in più accumulate</td><td>−100</td></tr>
          </tbody>
        </table>
        <p>
          Per esempio, se la tua squadra dichiara 5 e fa 7 prese, guadagnate 50 + 2 = 52 punti e accumulate 2 prese in
          più. Se ne fate solo 4, perdete 50 punti.
        </p>

        <h2>Strategia a Spades</h2>
        <h3>Dichiara con onestà, poi rispetta la dichiarazione</h3>
        <p>
          Andare sotto costa molto più di una presa in più. Nel dubbio dichiara un po' basso, ma non così basso da
          accumulare prese in più.
        </p>
        <h3>Guarda la dichiarazione del tuo compagno</h3>
        <p>
          Se il tuo compagno ha dichiarato alto, aiutalo non prendendo le prese che può vincere lui. Se ha dichiarato 0,
          proteggilo: gioca carte alte per vincere le prese che altrimenti sarebbe costretto a prendere lui.
        </p>
        <h3>Conta le picche</h3>
        <p>
          Le picche sono 13. Tieni il conto di quante ne sono uscite, così saprai quando la tua picche bassa è diventata
          vincente.
        </p>
        <h3>Gioca i semi corti per tagliare dopo</h3>
        <p>
          Liberarti presto di un seme corto significa che potrai tagliare quel seme con una picche quando verrà giocato
          di nuovo.
        </p>
        <h3>Stai sotto quando hai fatto la tua dichiarazione</h3>
        <p>
          Quando la tua squadra ha raggiunto la dichiarazione, gioca basso ed evita di vincere più prese del necessario,
          soprattutto quando sei vicino alle 10 prese in più.
        </p>
        <h3>Manda sotto gli avversari</h3>
        <p>
          Se l'altra squadra ha dichiarato alto, ogni presa che le togli può mandarla sotto. A volte vale più che
          evitare una presa in più.
        </p>

        <h2>Altri giochi di carte</h2>
        <p>
          Preferisci giocare per conto tuo? Prova <Link href={p("/hearts")}>Cuori</Link>, un altro gioco di prese a
          quattro in cui ognuno gioca per sé, oppure il classico <Link href={p("/")}>Solitario</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-hearts": {
    title: "Come giocare a Cuori (Hearts): regole e consigli",
    description:
      "Impara a giocare a Cuori (Hearts): il passaggio delle carte, rompere i cuori, la Donna di picche, fare cappotto e la strategia per tenere basso il punteggio.",
    h1: "Come giocare a Cuori: regole, passaggio delle carte, punteggio e strategia",
    faq: [
      {
        q: "Che cosa vuol dire fare cappotto a Cuori?",
        a: "Prendere tutti i cuori e la Donna di picche nella stessa mano (in inglese, shoot the moon). Invece di prendere tu 26 punti, li prendono tutti gli altri giocatori e tu ne prendi 0.",
      },
      {
        q: "Quanto vale la Donna di picche a Cuori?",
        a: "13 punti, quanto tutti i cuori messi insieme. Ogni cuori vale 1 punto.",
      },
      {
        q: "Chi apre per primo a Cuori?",
        a: "Chi ha il 2 di fiori, dopo il passaggio delle carte. Deve aprire con quella carta.",
      },
      {
        q: "Quando si può aprire a cuori?",
        a: "Solo dopo che i cuori sono stati rotti, cioè dopo che qualcuno ha giocato un cuori sulla presa di un altro seme perché non poteva rispondere. Se hai in mano solo cuori, puoi aprire con uno comunque.",
      },
      {
        q: "In che direzione si passano le carte a Cuori?",
        a: "La direzione cambia: a sinistra nella prima mano, a destra nella seconda, di fronte nella terza, e nella quarta non si passa. Poi si ricomincia.",
      },
      {
        q: "Come finisce una partita a Cuori?",
        a: "Quando qualcuno raggiunge il punteggio stabilito (100 punti, o 50 in una partita breve). Vince chi ha il punteggio più basso.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Cuori (Hearts) è un gioco di prese in cui vuoi vincere il meno possibile. Ogni cuori che prendi costa un punto
          e la Donna di picche ne costa 13, quindi lo scopo è evitarli, oppure, se hai coraggio, prenderli tutti e fare
          cappotto.
        </p>

        <h2>L'obiettivo</h2>
        <p>
          Avere il punteggio più basso quando qualcuno raggiunge il traguardo (100 punti, o 50 in una partita breve). A
          Cuori i punti sono una cosa negativa.
        </p>

        <h2>Giocatori e preparazione</h2>
        <ul>
          <li>Quattro giocatori, ognuno per conto suo.</li>
          <li>Un normale mazzo da 52 carte. L'Asso è la carta più alta. Non c'è briscola.</li>
          <li>Si distribuiscono tutte le carte, così ognuno ne ha 13.</li>
        </ul>

        <h2>Il passaggio delle carte</h2>
        <p>
          Prima di ogni mano, ognuno sceglie tre carte da passare a un altro giocatore. La direzione cambia a ogni mano:
        </p>
        <ol>
          <li>Passa a sinistra.</li>
          <li>Passa a destra.</li>
          <li>Passa al giocatore di fronte.</li>
          <li>Non si passa: tieni le tue carte.</li>
        </ol>
        <p>Poi il giro ricomincia. Passa le carte che potrebbero farti male, come le picche alte o i cuori alti.</p>

        <h2>Il gioco delle prese</h2>
        <ol>
          <li>Chi ha il <strong>2 di fiori</strong> lo gioca per aprire la prima presa.</li>
          <li>Tutti devono rispondere al seme se possono. Se non puoi, gioca qualsiasi carta.</li>
          <li>La carta più alta del seme di apertura vince la presa. Chi la vince apre la successiva.</li>
          <li>Nella prima presa non si possono giocare carte che valgono punti (né cuori né la Donna di picche), a meno che tu non abbia altro.</li>
          <li>Non si può aprire a cuori finché i cuori non sono stati <strong>rotti</strong>, cioè finché qualcuno non ha giocato un cuori su un altro seme. Se hai solo cuori, puoi aprire con uno.</li>
        </ol>

        <h2>Il punteggio</h2>
        <table className="compare">
          <thead>
            <tr><th>Carta</th><th>Punti</th></tr>
          </thead>
          <tbody>
            <tr><td>Ogni cuori</td><td>1</td></tr>
            <tr><td>Donna di picche</td><td>13</td></tr>
            <tr><td>Tutte le altre carte</td><td>0</td></tr>
          </tbody>
        </table>
        <p>
          In ogni mano ci sono 26 punti. Alla fine della mano, ogni giocatore somma i punti delle prese che ha vinto.
        </p>
        <h3>Fare cappotto</h3>
        <p>
          Se un giocatore prende <strong>tutti i 13 cuori e la Donna di picche</strong>, prende 0 punti e tutti gli altri
          ne prendono 26. È rischioso: se ti sfugge un solo cuori, ti sei preso 25 punti.
        </p>

        <h2>Strategia a Cuori</h2>
        <h3>Passa le carte pericolose</h3>
        <p>
          L'Asso e il Re di picche sono pericolosi: possono essere costretti a prendere la Donna. A meno che tu non abbia
          tante picche basse per proteggerli, passali. Anche i cuori alti sono buoni da passare.
        </p>
        <h3>Resta senza un seme</h3>
        <p>
          Passare tutte le carte di un seme corto ti permette di scaricare punti sulle prese degli altri quando viene
          giocato quel seme.
        </p>
        <h3>Tieni le carte basse per dopo</h3>
        <p>
          Le carte basse ti permettono di stare sotto una carta vincente. Tienine qualcuna in ogni seme, così non sarai
          costretto a vincere una presa piena di cuori alla fine della mano.
        </p>
        <h3>Stana la Donna</h3>
        <p>
          Se non hai la Donna di picche né le carte sopra di lei, apri con picche basse. Chi ha la Donna potrebbe essere
          costretto a giocarla sulla presa di qualcun altro, o sulla tua se non stai attento.
        </p>
        <h3>Occhio a chi vuole fare cappotto</h3>
        <p>
          Se un giocatore sta vincendo tutti i cuori, prendine uno tu per fermarlo. Un punto solo è molto meglio di 26.
        </p>

        <h2>Altri giochi di carte</h2>
        <p>
          Vuoi un compagno? Prova <Link href={p("/spades")}>Spades</Link>, in cui dichiari le prese in squadra. Per una
          partita tranquilla da solo, gioca a <Link href={p("/freecell")}>FreeCell</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-mahjong": {
    title: "Come giocare al Mahjong Solitario: regole",
    description:
      "Impara a giocare al Mahjong Solitario (Mahjong Solitaire): quali tessere sono libere, come abbinarle, semi, venti e draghi, e strategie per svuotare il tavolo.",
    h1: "Come giocare al Mahjong Solitario: regole, tessere e strategia",
    faq: [
      {
        q: "Il Mahjong Solitario è lo stesso del Mahjong?",
        a: "No. Il Mahjong tradizionale è un gioco per quattro giocatori, un po' come il ramino. Il Mahjong Solitario usa le stesse tessere per un rompicapo di coppie per un solo giocatore. Online, \"Mahjong\" di solito vuol dire la versione solitario.",
      },
      {
        q: "Quando una tessera del Mahjong è libera?",
        a: "Quando non ha nessuna tessera sopra e il suo lato sinistro o destro (o tutti e due) è libero. Una tessera con tessere accanto su entrambi i lati è bloccata.",
      },
      {
        q: "Quante tessere ci sono nel Mahjong Solitario?",
        a: "144 nei set con fiori e stagioni; qui 136, con i 34 tipi standard ripetuti quattro volte ciascuno: tre semi da 1 a 9, quattro venti e tre draghi.",
      },
      {
        q: "Si possono vincere tutte le partite di Mahjong Solitario?",
        a: "Su Zolitaire ogni partita si può vincere: le tessere vengono disposte giocando una partita vinta al contrario. Puoi comunque bloccarti togliendo le coppie nell'ordine sbagliato, e allora puoi annullare o mescolare.",
      },
      {
        q: "Cosa succede quando non ci sono più coppie?",
        a: "Puoi annullare le mosse per provare un altro ordine, oppure mescolare le tessere rimaste in un nuovo schema che si può ancora completare.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Il Mahjong Solitario (Mahjong Solitaire, chiamato anche Mahjong Connect, Shanghai o semplicemente Mahjong) è un
          rompicapo per un giocatore che usa le tessere tradizionali del Mahjong cinese. Le tessere sono impilate in uno
          schema a più strati, e lo svuoti abbinando coppie di tessere libere.
        </p>

        <h2>L'obiettivo</h2>
        <p>Togli tutte le tessere dal tavolo abbinando coppie identiche.</p>

        <h2>Le tessere</h2>
        <p>Il gioco usa 136 tessere: 34 tipi diversi, quattro per tipo.</p>
        <ul>
          <li><strong>Cerchi</strong> (pallini), numerati da 1 a 9.</li>
          <li><strong>Bambù</strong> (bastoncini), numerati da 1 a 9.</li>
          <li><strong>Caratteri</strong> (numeri cinesi), da 1 a 9.</li>
          <li><strong>Venti</strong>: est, sud, ovest e nord.</li>
          <li><strong>Draghi</strong>: rosso, verde e bianco.</li>
        </ul>
        <p>
          Due tessere fanno coppia quando sono esattamente dello stesso tipo: un 5 di Cerchi con un 5 di Cerchi, il
          vento dell'est con il vento dell'est.
        </p>

        <h2>Lo schema</h2>
        <p>
          Zolitaire usa uno schema che chiamiamo la Lanterna: quattro strati di tessere, largo alla base e che sale fino
          a una piccola pila al centro. Le tessere più alte coprono in parte quelle sotto, quindi dovrai lavorare
          dall'alto e dai bordi verso l'interno.
        </p>

        <h2>Le regole</h2>
        <h3>Tessere libere</h3>
        <p>Una tessera è libera, e si può prendere, quando:</p>
        <ul>
          <li>non ha nessuna tessera sopra, nemmeno in parte, e</li>
          <li>il suo lato sinistro o destro è libero (nessuna tessera subito accanto da quel lato, nello stesso strato).</li>
        </ul>
        <h3>Abbinare</h3>
        <p>Clicca su due tessere libere dello stesso tipo ed entrambe vengono tolte.</p>
        <h3>Quando sei bloccato</h3>
        <p>
          Se non ci sono più coppie libere, puoi annullare e provare un altro ordine, oppure mescolare le tessere
          rimaste in un nuovo schema che si può ancora completare.
        </p>

        <h2>Strategie per vincere al Mahjong Solitario</h2>
        <h3>Prendi le tessere che ne liberano di più</h3>
        <p>
          Quando puoi scegliere, togli le tessere che ne bloccano altre: quelle in cima a una pila e quelle alla fine
          delle file lunghe.
        </p>
        <h3>Apri le file lunghe</h3>
        <p>Le file più lunghe hanno più tessere bloccate. Lavorale da entrambe le estremità.</p>
        <h3>Conta le quattro</h3>
        <p>
          Ogni tipo ha esattamente quattro tessere. Se tre sono libere, scegli con cura quali due prendere: la terza
          potrebbe servire per l'ultima, sepolta da qualche altra parte.
        </p>
        <h3>Non seppellire una coppia</h3>
        <p>
          Se due tessere uguali sono una sopra l'altra, quella sotto non si può liberare finché non ne prendi un'altra
          dello stesso tipo. Prima togli quella sopra con un'altra compagna.
        </p>
        <h3>Usa il suggerimento quando sei bloccato</h3>
        <p>Il suggerimento propone una coppia che lascia aperte più coppie possibili dopo.</p>

        <h2>Altri giochi da provare</h2>
        <p>
          Ti piace abbinare le coppie? Prova il <Link href={p("/pyramid-solitaire")}>Solitario Piramide</Link>, dove le
          carte fanno coppia per arrivare a 13. Oppure rilassati con il{" "}
          <Link href={p("/")}>Solitario classico</Link>.
        </p>
      </>
    ),
  },
};
