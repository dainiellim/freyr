import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * Spanish how-to-play guides. Same facts and structure as the English guides, written for how
 * Spanish speakers search: "cómo jugar al …", with the English name alongside where it differs
 * (Carta Blanca / FreeCell, Spades / Picas, Corazones / Hearts). Card terms match i18n/ui.ts.
 */
const p = (path: string) => localePath("es", path);

export const esGuides: Content = {
  "/guides": {
    title: "Cómo Jugar: Guías de Juegos de Cartas",
    description:
      "Guías paso a paso de Solitario, Spider, Carta Blanca (FreeCell), Pirámide, Spades, Corazones y Mahjong: preparación, reglas, puntuación y estrategia.",
    h1: "Cómo jugar: guías",
    lede: "Reglas, preparación, puntuación y estrategia de todos los juegos de Zolitaire, desde tu primera partida hasta ganar más a menudo.",
  },

  "/guides/how-to-play-solitaire": {
    title: "Cómo Jugar al Solitario: Reglas y Estrategias",
    description:
      "Aprende a jugar al Solitario (Klondike) paso a paso: la preparación, todas las reglas, 1 carta o 3 cartas, la puntuación y estrategias para ganar más.",
    h1: "Cómo jugar al Solitario: reglas, preparación y estrategia",
    faq: [
      {
        q: "¿Cuáles son las reglas básicas del Solitario?",
        a: "Construye cuatro bases por palo, del As al Rey. En las siete columnas, apila las cartas en orden descendente y alternando colores (un 6 rojo sobre un 7 negro). Solo un Rey puede ir a una columna vacía, y pasas cartas del mazo cuando te quedas sin jugadas.",
      },
      {
        q: "¿Cuántas cartas se reparten en el Solitario?",
        a: "28 cartas van a las columnas: una en la primera, dos en la segunda y así hasta siete en la última, con solo la carta de abajo de cada columna boca arriba. Las otras 24 cartas forman el mazo.",
      },
      {
        q: "¿Se pueden devolver cartas de las bases?",
        a: "Sí. La carta de encima de una base puede volver a las columnas si encaja allí. A veces es la única forma de darle sitio a una carta más baja.",
      },
      {
        q: "¿Qué porcentaje de partidas de Solitario se puede ganar?",
        a: "Las estimaciones para el Klondike de 1 carta con vueltas ilimitadas sitúan las partidas ganables en torno al 80 % o más, aunque quien juega sin deshacer suele ganar muchas menos. El de 3 cartas es más difícil y se ganan menos partidas.",
      },
      {
        q: "¿El Solitario es un juego de habilidad o de suerte?",
        a: "De las dos cosas. El reparto decide si una partida se puede ganar, pero dentro de una partida ganable las buenas decisiones marcan una gran diferencia: qué carta liberar primero, cuándo vaciar una columna y qué Rey poner en ella.",
      },
      {
        q: "¿Por qué el Solitario también se llama Paciencia?",
        a: "En Gran Bretaña y en buena parte de Europa, los juegos de cartas para una sola persona se llaman juegos de paciencia (patience). El Klondike es el más conocido de todos, así que mucha gente lo llama simplemente Paciencia.",
      },
    ],
    body: (
      <>
        <p className="lead">
          El Solitario (también llamado Klondike o Paciencia) es el juego de cartas para una persona más jugado del
          mundo. Esta guía lo explica todo: cómo colocar las cartas, todas las reglas, la diferencia entre robar 1 carta
          y robar 3, y las estrategias que convierten una partida perdida en una victoria.
        </p>

        <h2>El objetivo</h2>
        <p>
          Lleva las 52 cartas a las cuatro <strong>bases</strong>. Cada base es de un palo y se construye en orden, del
          As al Rey. Cuando las cuatro bases están completas, ganas.
        </p>

        <h2>Cómo preparar el Solitario</h2>
        <p>Necesitas una baraja estándar de 52 cartas, sin comodines. Baraja bien y luego:</p>
        <ol>
          <li>Reparte siete cartas en fila, de izquierda a derecha. Pon la primera boca arriba y deja las otras seis boca abajo.</li>
          <li>Empezando por la segunda columna, reparte otra fila de seis cartas encima de la primera: boca arriba en la segunda columna y boca abajo en las demás.</li>
          <li>Sigue así, con una carta menos en cada fila, poniendo boca arriba la primera carta de cada fila. Terminas con siete columnas de una a siete cartas, 28 cartas en total, cada una con una carta boca arriba abajo del todo.</li>
          <li>Coloca las 24 cartas restantes boca abajo arriba a la izquierda. Es el <strong>mazo</strong>.</li>
          <li>Deja sitio para el <strong>descarte</strong> junto al mazo y para cuatro bases arriba a la derecha.</li>
        </ol>
        <GuideFigure name="solitaire-layout" locale="es" />

        <h2>Las partes de la mesa</h2>
        <ul>
          <li><strong>Columnas:</strong> las siete columnas donde transcurre casi toda la partida.</li>
          <li><strong>Mazo:</strong> la pila boca abajo de la que robas cuando te quedas sin jugadas.</li>
          <li><strong>Descarte:</strong> donde caen las cartas que sacas del mazo. Solo se puede jugar la de encima.</li>
          <li><strong>Bases:</strong> cuatro pilas, una por palo, que suben del As al Rey.</li>
        </ul>

        <h2>Las reglas, paso a paso</h2>
        <h3>1. Baja alternando colores</h3>
        <p>
          En las columnas, una carta puede ir sobre otra de un valor más alto y de color contrario: un 9 rojo sobre un 10
          negro, y luego un 8 negro sobre ese 9 rojo. Aquí los palos no importan, solo el color.
        </p>
        <h3>2. Mueve escaleras enteras</h3>
        <p>
          Una escalera de cartas boca arriba en el orden correcto se puede mover de una vez, siempre que su primera
          carta encaje donde la pones. También puedes mover solo la parte de abajo de una escalera.
        </p>
        <h3>3. Destapa las cartas ocultas</h3>
        <p>
          Cuando quitas la última carta boca arriba de una columna, da la vuelta a la carta boca abajo que había debajo.
          Liberar estas cartas ocultas es la esencia del juego.
        </p>
        <h3>4. Solo un Rey ocupa una columna vacía</h3>
        <p>Una columna vacía admite un Rey, o una escalera que empiece por un Rey, y nada más.</p>
        <h3>5. Roba del mazo</h3>
        <p>
          Cuando te atasques, pasa cartas del mazo al descarte. La carta de encima del descarte se puede jugar en las
          columnas o en una base. Cuando se acaba el mazo, da la vuelta al descarte para formar un mazo nuevo.
        </p>
        <h3>6. Sube las bases por palo</h3>
        <p>
          Cada As empieza una base. Después va el 2 del mismo palo, el 3 y así hasta el Rey. Una carta de una base también
          puede volver a las columnas si la necesitas allí.
        </p>

        <h2>1 carta o 3 cartas</h2>
        <p>
          La regla que más cambia entre versiones es cuántas cartas pasas del mazo cada vez. En el{" "}
          <Link href={p("/")}>Solitario de 1 carta</Link> pasas una cada vez y todas las cartas del mazo se pueden
          jugar. En el <Link href={p("/solitaire-turn-3")}>Solitario de 3 cartas</Link> pasas tres a la vez y solo se
          puede jugar la de encima, así que las dos de debajo quedan fuera de tu alcance hasta que la juegas. El de 3
          cartas es el reto clásico; el de 1 carta, la partida relajada.
        </p>
        <GuideFigure name="solitaire-turn-3-waste" locale="es" />

        <h2>Puntuación</h2>
        <p>
          El Klondike no tiene una puntuación oficial única. La mayoría de las versiones de ordenador cuentan los
          movimientos y el tiempo, y el Solitario clásico de Windows daba puntos por cada carta jugada en una base. En
          Zolitaire lo mantenemos sencillo: ganar es ganar, y te mostramos tus movimientos, tu tiempo y tu porcentaje de
          victorias para que superes tu propia marca.
        </p>

        <h2>Estrategias para ganar más partidas</h2>
        <h3>Libera primero las cartas ocultas</h3>
        <p>
          Cada carta boca abajo es información que no tienes. Si dos jugadas parecen iguales, elige la que destapa una
          carta. Las columnas más largas, a la derecha, esconden más cartas, así que empieza a trabajarlas pronto.
        </p>
        <h3>No vacíes una columna sin un Rey para ocuparla</h3>
        <p>
          Una columna vacía solo admite un Rey. Si la vacías sin tener un Rey preparado, has gastado jugadas en un hueco
          que todavía no puedes usar.
        </p>
        <h3>Elige el Rey adecuado</h3>
        <p>
          Si puedes elegir entre varios Reyes para una columna vacía, fíjate en lo que está esperando. Una Reina roja
          necesita un Rey negro; una Reina negra, uno rojo.
        </p>
        <h3>No subas cartas a las bases con prisa</h3>
        <p>
          Los Ases y los 2 deben subir enseguida. Las cartas más altas pueden ser más útiles en las columnas, donde dan
          sitio a cartas más bajas del otro color. Súbelas cuando ya nada las necesite.
        </p>
        <h3>Ten los dos colores a mano</h3>
        <p>
          Construir una columna larga alternando colores está muy bien, pero evita enterrar todas las cartas de un
          color. Si todos los 7 negros están atascados, ningún 6 rojo se puede mover.
        </p>
        <h3>Conoce el mazo</h3>
        <p>
          Con 1 carta, recorre el mazo una vez antes de deshacer una columna: sabrás qué cartas vienen. Con 3 cartas,
          juega del descarte con cuidado, porque cada carta que juegas cambia qué cartas salen en la siguiente vuelta.
        </p>
        <h3>Usa Deshacer para explorar</h3>
        <p>
          Cuando una decisión pueda salir bien o mal, prueba una opción y deshazla si no lleva a nada. Aquí Deshacer es
          ilimitado, y usarlo bien forma parte de jugar bien.
        </p>

        <h2>Breve historia del Solitario</h2>
        <p>
          Los juegos de paciencia se jugaban en Europa al menos desde finales del siglo XVIII. Se suele decir que el
          Klondike toma su nombre de la fiebre del oro del Klondike, en Canadá, a finales de la década de 1890, y en el
          siglo XX ya era el juego de paciencia más conocido de todos. Llegó a un público enorme en 1990, cuando
          Microsoft incluyó el Solitario en Windows 3.0, en parte para enseñar a la gente a usar el ratón arrastrando y
          soltando cartas.
        </p>

        <h2>Otros solitarios que probar</h2>
        <ul>
          <li><Link href={p("/spider-solitaire")}>Solitario Spider</Link>: dos barajas, diez columnas y palos completos del Rey al As.</li>
          <li><Link href={p("/freecell")}>Carta Blanca (FreeCell)</Link>: todas las cartas boca arriba y cuatro celdas libres para maniobrar.</li>
          <li><Link href={p("/pyramid-solitaire")}>Solitario Pirámide</Link>: retira parejas de cartas que sumen 13.</li>
        </ul>
      </>
    ),
  },

  "/guides/how-to-play-spider-solitaire": {
    title: "Cómo Jugar al Solitario Spider: Reglas y Trucos",
    description:
      "Aprende a jugar al Solitario Spider (Spider Solitaire): el reparto con dos barajas, todas las reglas, en qué se diferencian 1, 2 y 4 palos y cómo ganar.",
    h1: "Cómo jugar al Solitario Spider: reglas y estrategia",
    faq: [
      {
        q: "¿Cuántas cartas tiene el Solitario Spider?",
        a: "104: dos barajas completas. En el Spider de 1 palo las 104 cartas son picas, en el de 2 palos son picas y corazones, y en el de 4 palos son dos barajas normales.",
      },
      {
        q: "¿Se puede repartir del mazo con una columna vacía?",
        a: "No. Todas las columnas necesitan al menos una carta antes de repartir la siguiente fila de diez. Primero llena el hueco con cualquier carta o escalera.",
      },
      {
        q: "¿Las escaleras completas tienen que ser de un solo palo?",
        a: "Sí. Una escalera solo sale de la mesa cuando va del Rey al As en un mismo palo. Puedes formar escaleras de palos mezclados, pero nunca salen de la mesa.",
      },
      {
        q: "¿Se puede mover una escalera de palos mezclados?",
        a: "No. Puedes poner cualquier carta sobre otra de un valor más alto, sea del palo que sea, pero solo puedes coger una escalera que sea toda del mismo palo.",
      },
      {
        q: "¿Qué probabilidades hay de ganar al Solitario Spider?",
        a: "La mayoría de las partidas de 1 palo se pueden ganar jugando con cuidado, el de 2 palos es un verdadero reto y el de 4 palos es difícil incluso para jugadores con experiencia. Deshacer ilimitado, como aquí, aumenta mucho las probabilidades.",
      },
      {
        q: "¿Por qué se llama Solitario Spider?",
        a: "Spider significa «araña» en inglés. Una araña tiene ocho patas, y ganas formando ocho palos completos.",
      },
    ],
    body: (
      <>
        <p className="lead">
          El Solitario Spider se juega con dos barajas y diez columnas. En lugar de ordenar las cartas en bases, formas
          palos completos dentro de las columnas, del Rey al As, y cada palo terminado sale de la mesa. Aquí tienes todo
          lo que necesitas saber, desde el reparto hasta ganar una partida de 4 palos.
        </p>

        <h2>El objetivo</h2>
        <p>
          Forma ocho escaleras completas, cada una del Rey al As de un mismo palo. Una escalera terminada sale de la mesa
          al momento. Retira las ocho y habrás ganado.
        </p>

        <h2>Cómo preparar el Solitario Spider</h2>
        <ol>
          <li>Baraja dos barajas juntas: 104 cartas.</li>
          <li>Reparte diez columnas. Las cuatro primeras reciben seis cartas cada una y las otras seis, cinco cada una: 54 cartas en total.</li>
          <li>Pon boca arriba la carta de encima de cada columna. Las demás se quedan boca abajo.</li>
          <li>Las otras 50 cartas forman el <strong>mazo</strong>: cinco repartos de diez cartas.</li>
        </ol>
        <GuideFigure name="spider-layout" locale="es" />

        <h2>Las reglas</h2>
        <h3>Colocar cartas</h3>
        <p>
          Cualquier carta puede ir sobre otra de un valor más alto, sea del palo que sea: un 7 de corazones sobre un 8
          de picas vale. Solo el As no admite ninguna carta encima.
        </p>
        <h3>Mover escaleras</h3>
        <p>
          Puedes coger una sola carta, o una escalera de cartas que sea <strong>toda del mismo palo</strong> y baje de
          uno en uno. Una escalera de palos mezclados hay que desmontarla carta a carta. Por eso es tan importante
          construir en el mismo palo.
        </p>
        <h3>Columnas vacías</h3>
        <p>
          Cualquier carta o escalera puede ir a una columna vacía, no solo un Rey. Las columnas vacías son lo más valioso
          del juego.
        </p>
        <h3>Destapar cartas</h3>
        <p>Cuando quitas las cartas boca arriba de una columna, la carta boca abajo que hay debajo se da la vuelta.</p>
        <h3>Repartir del mazo</h3>
        <p>
          Cuando te quedes sin jugadas, reparte del mazo: una carta nueva boca arriba en cada una de las diez columnas.
          Solo puedes repartir si todas las columnas tienen al menos una carta.
        </p>
        <h3>Completar un palo</h3>
        <p>
          Cuando una columna termina en una escalera completa del Rey al As de un mismo palo, la escalera sale de la mesa.
          En Zolitaire vuela sola a la fila de palos completos.
        </p>

        <h2>1 palo, 2 palos y 4 palos</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 palo</th><th>2 palos</th><th>4 palos</th></tr>
          </thead>
          <tbody>
            <tr><td>Palos en juego</td><td>Solo picas</td><td>Picas y corazones</td><td>Los cuatro</td></tr>
            <tr><td>Cartas de cada palo</td><td>104</td><td>52</td><td>26</td></tr>
            <tr><td>Dificultad</td><td>De fácil a media</td><td>Exigente</td><td>Difícil</td></tr>
            <tr><td>Ideal para</td><td>Aprender a jugar</td><td>La mayoría de los jugadores habituales</td><td>Expertos</td></tr>
          </tbody>
        </table>
        <p>
          Las reglas son las mismas en los tres. Lo que cambia es la frecuencia con la que una carta que encaja por
          número es además del palo correcto. Con un solo palo, todas las coincidencias son del mismo palo; con cuatro,
          la mayoría no lo son, así que las escaleras se bloquean y hay que ir ordenándolas. Juega al Spider de{" "}
          <Link href={p("/spider-solitaire")}>1 palo</Link>, de <Link href={p("/spider-solitaire-2-suits")}>2 palos</Link>{" "}
          o de <Link href={p("/spider-solitaire-4-suits")}>4 palos</Link>.
        </p>

        <h2>Estrategias para ganar al Solitario Spider</h2>
        <h3>Construye en el mismo palo siempre que puedas</h3>
        <p>
          Si un 6 puede ir sobre dos 7 distintos, elige el del mismo palo. Una escalera de un solo palo se podrá mover
          entera más adelante; una escalera mezclada se queda donde está.
        </p>
        <h3>Destapa pronto las cartas ocultas</h3>
        <p>
          Las 44 cartas boca abajo son lo que hace difícil el juego. Prioriza las jugadas que descubren una carta y
          trabaja las columnas con más cartas ocultas.
        </p>
        <h3>Vacía una columna y aprovéchala bien</h3>
        <p>
          Una columna vacía te permite desmontar una escalera mezclada, cambiar el orden de las cartas o aparcar un Rey.
          No la llenes con la primera carta que pase: úsala como espacio de trabajo y luego coloca ahí una escalera que
          empiece por un Rey.
        </p>
        <h3>Coloca las cartas altas antes del siguiente reparto</h3>
        <p>
          Cada reparto deja caer una carta en todas las columnas, quizá encima de una escalera que estabas formando.
          Antes de repartir, termina las jugadas que puedas, para que las cartas nuevas caigan donde menos daño hagan.
        </p>
        <h3>No le tengas miedo al mazo</h3>
        <p>
          Si te has quedado sin jugadas útiles, repartir suele ser mejor que mover cartas de un lado a otro. Eso sí,
          llena antes todas las columnas vacías, porque tendrás que hacerlo de todos modos.
        </p>
        <h3>Deshacer es tu aliado</h3>
        <p>
          Sobre todo con 4 palos, no puedes ver lo bastante lejos para saber si cada jugada es la correcta. Prueba una
          línea de juego; si te bloquea, deshazla y prueba otra.
        </p>

        <h2>Breve historia</h2>
        <p>
          El Spider se juega al menos desde los años cuarenta y era uno de los favoritos de quienes encontraban el
          Klondike demasiado dependiente de la suerte. Se hizo enormemente popular cuando Microsoft lo añadió a Windows a
          finales de los noventa, y hoy es uno de los solitarios más jugados en internet.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-freecell": {
    title: "Cómo Jugar a Carta Blanca (FreeCell): Reglas",
    description:
      "Aprende a jugar a Carta Blanca (FreeCell): la preparación, cómo funcionan las celdas libres, mover escaleras y estrategias para ganar casi todas las partidas.",
    h1: "Cómo jugar a Carta Blanca (FreeCell): reglas, preparación y estrategia para ganar",
    faq: [
      {
        q: "¿Se pueden ganar todas las partidas de FreeCell?",
        a: "Casi todas. De las 32.000 partidas originales de Microsoft solo una, la n.º 11982, no se ha resuelto nunca. Con cuatro celdas libres, casi cualquier reparto al azar se puede ganar con el plan adecuado.",
      },
      {
        q: "¿Cuántas cartas se pueden mover a la vez en FreeCell?",
        a: "En sentido estricto, una cada vez. Pero una escalera se puede mover paso a paso a través de las celdas libres y las columnas vacías, así que los juegos te dejan moverla de una vez cuando eso funcionaría: hasta (celdas libres + 1) × 2 por cada columna vacía.",
      },
      {
        q: "¿Puede ir cualquier carta a una columna vacía?",
        a: "Sí. En FreeCell cualquier carta, o una escalera de cartas, puede ocupar una columna vacía. A diferencia del Klondike, no tiene que ser un Rey.",
      },
      {
        q: "¿Puedo devolver una carta de una base?",
        a: "Depende de las reglas: algunas versiones dicen que una carta en una base se queda allí. En Zolitaire puedes arrastrar la carta de encima de una base de vuelta a una columna si la necesitas. Las cartas solo suben solas a las bases cuando ya nada puede necesitarlas.",
      },
      {
        q: "¿Qué diferencia hay entre FreeCell y el Solitario?",
        a: "En FreeCell las 52 cartas se reparten boca arriba, no hay mazo y tienes cuatro celdas libres para aparcar cartas. Casi todo depende de ti, así que es un juego de planificación más que de suerte.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Carta Blanca (FreeCell) es un solitario sin nada oculto. Todas las cartas se reparten boca arriba, no hay mazo
          del que robar y cuatro celdas libres te dan margen de maniobra. Casi todas las partidas se pueden ganar, así
          que el FreeCell va de planificar más que de tener suerte.
        </p>

        <h2>El objetivo</h2>
        <p>
          Lleva las 52 cartas a las cuatro <strong>bases</strong>, una por palo, que suben del As al Rey.
        </p>

        <h2>Cómo preparar el FreeCell</h2>
        <ol>
          <li>Baraja una baraja de 52 cartas.</li>
          <li>Reparte todas las cartas boca arriba en ocho columnas, de izquierda a derecha: las cuatro primeras columnas reciben siete cartas y las cuatro últimas, seis.</li>
          <li>Deja cuatro <strong>celdas libres</strong> vacías arriba a la izquierda y sitio para cuatro bases arriba a la derecha.</li>
        </ol>
        <GuideFigure name="freecell-layout" locale="es" />

        <h2>Las reglas</h2>
        <h3>Construir en las columnas</h3>
        <p>
          Una carta puede ir sobre otra de un valor más alto y de color contrario: un 5 rojo sobre un 6 negro. Solo se
          puede mover la última carta de una columna.
        </p>
        <h3>Celdas libres</h3>
        <p>
          Cada celda libre admite una carta, la que sea. Aparca una carta ahí para llegar a la carta de debajo y luego
          devuélvela a una columna o a una base cuando puedas.
        </p>
        <h3>Columnas vacías</h3>
        <p>Cualquier carta o escalera puede ir a una columna vacía.</p>
        <h3>Bases</h3>
        <p>Cada base empieza con un As y sube por palo hasta el Rey.</p>
        <h3>Mover varias cartas</h3>
        <p>
          Oficialmente se mueve una carta cada vez. Pero una escalera de cartas en orden se puede trasladar pasándola por
          las celdas libres y columnas vacías, así que los juegos de FreeCell te dejan mover la escalera entera de una vez
          cuando hay sitio. Con <em>f</em> celdas libres vacías y <em>c</em> columnas vacías, puedes mover (<em>f</em> + 1)
          × 2<sup><em>c</em></sup> cartas: 5 cartas con cuatro celdas vacías, 10 con cuatro celdas y una columna vacía.
        </p>

        <h2>Estrategias para ganar al FreeCell</h2>
        <h3>Planifica antes de mover</h3>
        <p>
          Todo está boca arriba, así que mira primero. Busca los Ases y los 2 y fíjate en qué tienen encima. Tus primeras
          jugadas deberían empezar a desenterrarlos.
        </p>
        <h3>Mantén las celdas libres vacías</h3>
        <p>
          Cada carta en una celda libre es una celda menos para maniobrar, y reduce a la mitad cuántas cartas puedes mover
          de una vez. Usa las celdas un momento para liberar algo y luego vuelve a vaciarlas.
        </p>
        <h3>Vacía una columna</h3>
        <p>
          Una columna vacía vale más que una celda libre: admite una escalera entera y duplica el tamaño de las escaleras
          que puedes mover. A menudo compensa vaciar pronto una columna corta.
        </p>
        <h3>No llenes la última celda</h3>
        <p>
          Llenar las cuatro celdas sin forma de vaciarlas es la manera más habitual de perder. Guárdate siempre una
          salida.
        </p>
        <h3>Forma escaleras largas</h3>
        <p>
          Las escaleras largas alternando colores se pueden mover juntas más adelante, y mantienen las cartas en orden
          para las bases.
        </p>
        <h3>Sube las cartas bajas a las bases</h3>
        <p>
          Las cartas bajas enterradas al fondo de una columna lo bloquean todo. Zolitaire sube las cartas a las bases
          automáticamente cuando ya nada puede necesitarlas, para que te centres en la parte difícil.
        </p>

        <h2>Breve historia</h2>
        <p>
          El FreeCell lo popularizó Paul Alfille, que lo programó en 1978, y se hizo famoso cuando Microsoft lo incluyó
          en Windows 95, donde en español se llamaba Carta Blanca. Sus 32.000 partidas numeradas se convirtieron en un
          reto colectivo, y los jugadores demostraron que todas menos una se podían ganar.
        </p>

        <h2>Otros solitarios</h2>
        <p>
          ¿Te gustan los juegos en los que ves todas las cartas? Prueba el{" "}
          <Link href={p("/pyramid-solitaire")}>Solitario Pirámide</Link>. Para un reto más largo, juega al{" "}
          <Link href={p("/spider-solitaire-2-suits")}>Spider de 2 palos</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-pyramid-solitaire": {
    title: "Cómo Jugar al Solitario Pirámide (Pyramid)",
    description:
      "Aprende a jugar al Solitario Pirámide: la pirámide de 28 cartas, qué parejas suman 13, cómo usar el mazo y el descarte, y estrategias para despejarla.",
    h1: "Cómo jugar al Solitario Pirámide: reglas y estrategia",
    faq: [
      {
        q: "¿Cuánto valen las figuras en el Solitario Pirámide?",
        a: "La Jota vale 11, la Reina 12 y el Rey 13. El As vale 1. El Rey suma 13 por sí solo, así que se retira sin pareja.",
      },
      {
        q: "¿Qué parejas suman 13?",
        a: "As y Reina, 2 y Jota, 3 y 10, 4 y 9, 5 y 8, 6 y 7. Los Reyes se retiran solos.",
      },
      {
        q: "¿Cuándo está libre una carta de la pirámide?",
        a: "Cuando ya no está ninguna de las dos cartas que se apoyan en ella (las que la tapan desde la fila de abajo). La fila de abajo está libre desde el principio.",
      },
      {
        q: "¿Cuántas vueltas puedo dar al mazo?",
        a: "Depende de las reglas que elijas. Zolitaire tiene 1 vuelta, 3 vueltas (la regla más habitual) y vueltas ilimitadas.",
      },
      {
        q: "¿Es difícil ganar al Solitario Pirámide?",
        a: "Sí, es uno de los solitarios más difíciles. Con una sola vuelta solo se puede despejar una pequeña parte de las partidas. Con tres vueltas o vueltas ilimitadas es mucho más amable.",
      },
      {
        q: "¿Tengo que vaciar el mazo para ganar?",
        a: "No. Ganas al retirar las 28 cartas de la pirámide. Las cartas que queden en el mazo o en el descarte no importan.",
      },
    ],
    body: (
      <>
        <p className="lead">
          El Solitario Pirámide es una partida rápida de cálculo sencillo: retira parejas de cartas que sumen 13 hasta
          que desaparezca la pirámide. Las reglas se aprenden en un minuto, pero ganar exige planificar de verdad.
        </p>

        <h2>El objetivo</h2>
        <p>Retira las 28 cartas de la pirámide quitando parejas que sumen 13, y los Reyes solos.</p>

        <h2>Valor de las cartas</h2>
        <table className="compare">
          <thead>
            <tr><th>Carta</th><th>Valor</th><th>Se empareja con</th></tr>
          </thead>
          <tbody>
            <tr><td>As</td><td>1</td><td>Reina</td></tr>
            <tr><td>2</td><td>2</td><td>Jota</td></tr>
            <tr><td>3</td><td>3</td><td>10</td></tr>
            <tr><td>4</td><td>4</td><td>9</td></tr>
            <tr><td>5</td><td>5</td><td>8</td></tr>
            <tr><td>6</td><td>6</td><td>7</td></tr>
            <tr><td>Rey</td><td>13</td><td>Se retira solo</td></tr>
          </tbody>
        </table>

        <h2>Cómo preparar el Solitario Pirámide</h2>
        <ol>
          <li>Baraja una baraja de 52 cartas.</li>
          <li>Reparte una pirámide de siete filas boca arriba: una carta arriba, luego dos, y así hasta siete en la fila de abajo. Cada carta tapa en parte las dos cartas de la fila de arriba. En total, 28 cartas.</li>
          <li>Coloca las otras 24 cartas boca abajo como <strong>mazo</strong>, con sitio para el <strong>descarte</strong> al lado.</li>
        </ol>
        <GuideFigure name="pyramid-layout" locale="es" />

        <h2>Las reglas</h2>
        <h3>Cartas libres</h3>
        <p>
          Una carta de la pirámide se puede jugar cuando ya no están las dos cartas que la tapan. Al principio solo está
          libre la fila de abajo, de siete cartas.
        </p>
        <h3>Retirar parejas</h3>
        <p>
          Elige dos cartas libres que sumen 13 y se retiran. Una pareja pueden ser dos cartas de la pirámide, o una carta
          de la pirámide y la carta de encima del descarte. Los Reyes se retiran solos.
        </p>
        <h3>El mazo y el descarte</h3>
        <p>
          Haz clic en el mazo para pasar una carta al descarte. La carta de encima del descarte puede emparejarse con
          cualquier carta libre de la pirámide. Cuando se acaba el mazo puedes dar la vuelta al descarte para recorrerlo
          otra vez, tantas veces como permitan tus vueltas: 1, 3 o ilimitadas.
        </p>
        <h3>Ganar y perder</h3>
        <p>
          Ganas cuando la pirámide queda despejada. Pierdes cuando no quedan parejas posibles ni vueltas al mazo.
        </p>

        <h2>Estrategias para ganar al Solitario Pirámide</h2>
        <h3>Mira antes de emparejar</h3>
        <p>
          A menudo una carta podría emparejarse con más de una compañera. Elige la pareja que libera una carta nueva de la
          pirámide, en lugar de una que solo gasta el descarte.
        </p>
        <h3>Piensa de arriba abajo</h3>
        <p>
          La cima de la pirámide es la parte más difícil de alcanzar. Comprueba qué cartas hacen falta para liberar las
          filas de arriba y reserva sus parejas para ellas.
        </p>
        <h3>Despeja los dos lados por igual</h3>
        <p>
          Cada carta está sujeta por dos cartas de debajo. Si solo trabajas un lado, las cartas del centro siguen
          bloqueadas. Reparte tus parejas por toda la pirámide.
        </p>
        <h3>Sigue la pista al mazo</h3>
        <p>
          El mazo sale en el mismo orden en cada vuelta. En la primera vuelta, fíjate en dónde están las cartas útiles,
          para que en la siguiente puedas reservar las cartas de la pirámide adecuadas para ellas.
        </p>
        <h3>Usa antes las parejas de la pirámide que las del descarte</h3>
        <p>
          Una pareja de dos cartas de la pirámide despeja el doble. Cuando puedas elegir, prefiérela y guarda la carta del
          descarte para más tarde.
        </p>

        <h2>Otros juegos que probar</h2>
        <p>
          Si te gusta sumar, seguramente disfrutarás del <Link href={p("/mahjong")}>Mahjong Solitario</Link>, otro
          juego de emparejar. Si prefieres un clásico, prueba el <Link href={p("/")}>Solitario</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-spades": {
    title: "Cómo Jugar al Spades (Picas): Reglas y Puntos",
    description:
      "Aprende a jugar al Spades (Picas): el reparto, apostar con tu compañero, apostar 0 (Nil), jugar las bazas, la puntuación y las bazas de más, y estrategia.",
    h1: "Cómo jugar al Spades (Picas): reglas, apuestas, puntuación y estrategia",
    faq: [
      {
        q: "¿Qué significa apostar 0 (Nil) en el Spades?",
        a: "Una apuesta de 0, llamada Nil, es comprometerte a no ganar ninguna baza en toda la mano. Si no ganas ninguna, tu equipo suma 100; si ganas aunque sea una, tu equipo pierde 100. La apuesta de tu compañero se puntúa por separado.",
      },
      {
        q: "¿Qué son las bazas de más en el Spades?",
        a: "Las bazas de más (en inglés, bags, overtricks o sandbags) son las bazas que gana tu equipo por encima de lo apostado. Cada una vale 1 punto, pero cada vez que tu equipo acumula 10, pierde 100 puntos.",
      },
      {
        q: "¿Se puede salir con picas en cualquier momento?",
        a: "No. No puedes salir con una pica hasta que las picas se hayan roto, es decir, hasta que alguien haya jugado una pica sobre otro palo porque no tenía de ese palo. La excepción es cuando solo te quedan picas.",
      },
      {
        q: "¿Qué pasa si tu equipo no cumple su apuesta?",
        a: "Tu equipo se hunde: pierdes 10 puntos por cada baza apostada, y las bazas que sí ganaste no suman nada.",
      },
      {
        q: "¿A cuántos puntos se juega el Spades?",
        a: "Lo más habitual es jugar a 500, y a 250 para una partida más corta. Zolitaire te deja elegir cualquiera de los dos.",
      },
      {
        q: "¿Quién es mi compañero en el Spades?",
        a: "El jugador sentado enfrente de ti. En Zolitaire juegas con un compañero del ordenador contra dos rivales del ordenador, y puedes elegir quién se sienta en cada sitio con el botón Personajes.",
      },
    ],
    body: (
      <>
        <p className="lead">
          El Spades (Picas) es un juego de bazas para cuatro jugadores en dos equipos. Antes de cada mano, tu compañero y
          tú apostáis cuántas bazas vais a ganar, y luego intentáis ganar exactamente esas. Las picas siempre son
          triunfo, y de ahí el nombre del juego: <em>spades</em> significa «picas» en inglés.
        </p>

        <h2>El objetivo</h2>
        <p>
          Ser el primer equipo en llegar a la puntuación objetivo (500 o 250 puntos). Sumas puntos cumpliendo la apuesta
          de tu equipo, y los pierdes si no la cumples o si ganas demasiadas bazas de más.
        </p>

        <h2>Jugadores y preparación</h2>
        <ul>
          <li>Cuatro jugadores: tú y el jugador de enfrente formáis un equipo contra los otros dos.</li>
          <li>Una baraja estándar de 52 cartas. El As es la carta más alta: A, K, Q, J, 10 y así hasta el 2.</li>
          <li>El que reparte da todas las cartas, de una en una y hacia la izquierda, así que cada jugador recibe 13. El reparto pasa un asiento a la izquierda en cada mano.</li>
        </ul>

        <h2>La apuesta</h2>
        <p>
          Después de mirar sus cartas, cada jugador, por turnos, apuesta cuántas bazas cree que va a ganar, de 0 a 13,
          empezando por el jugador a la izquierda del que reparte. Tu apuesta y la de tu compañero se suman y forman el
          contrato de tu equipo.
        </p>
        <h3>Apostar 0 (Nil)</h3>
        <p>
          Una apuesta de 0, conocida como <strong>Nil</strong>, es especial: es comprometerte a no ganar ninguna baza.
          Vale 100 puntos si lo consigues y cuesta 100 si fallas. La apuesta de tu compañero se puntúa aparte, y las bazas
          que ganes tú no cuentan para ella.
        </p>
        <h3>Cómo contar tus bazas</h3>
        <p>
          Cuenta los Ases y los Reyes de los otros palos como bazas probables, las picas altas como bazas y, si tienes muchas
          picas, cada pica de más como una posible baza extra. Un palo corto (dos cartas o ninguna) puede ganar bazas
          fallando con picas cuando te quedes sin cartas de ese palo.
        </p>

        <h2>Cómo se juegan las bazas</h2>
        <ol>
          <li>El jugador a la izquierda del que reparte sale en la primera baza con cualquier carta menos una pica.</li>
          <li>Todos tienen que seguir el palo si pueden. Si no puedes, puedes jugar cualquier carta, incluida una pica.</li>
          <li>Gana la baza la pica más alta que haya en ella o, si no hay ninguna pica, la carta más alta del palo de salida.</li>
          <li>Quien gana una baza sale en la siguiente.</li>
          <li>No se puede salir con picas hasta que se hayan <strong>roto</strong> (jugado sobre otro palo), salvo que solo te queden picas.</li>
        </ol>

        <h2>Puntuación</h2>
        <table className="compare">
          <thead>
            <tr><th>Resultado</th><th>Puntos</th></tr>
          </thead>
          <tbody>
            <tr><td>El equipo cumple su apuesta</td><td>+10 por baza apostada</td></tr>
            <tr><td>Cada baza extra (baza de más)</td><td>+1</td></tr>
            <tr><td>El equipo no cumple su apuesta</td><td>−10 por baza apostada</td></tr>
            <tr><td>Apuesta 0 (Nil) cumplida</td><td>+100</td></tr>
            <tr><td>Apuesta 0 (Nil) fallida</td><td>−100</td></tr>
            <tr><td>Cada 10 bazas de más acumuladas</td><td>−100</td></tr>
          </tbody>
        </table>
        <p>
          Por ejemplo, si tu equipo apuesta 5 y gana 7 bazas, suma 50 + 2 = 52 puntos y acumula 2 bazas de más. Si solo
          gana 4, pierde 50.
        </p>

        <h2>Estrategia para el Spades</h2>
        <h3>Apuesta con honestidad y cúmplelo</h3>
        <p>
          No cumplir la apuesta cuesta mucho más que una baza de más. Si dudas, apuesta un poco por lo bajo, pero no tan
          bajo que acumules bazas de más.
        </p>
        <h3>Fíjate en la apuesta de tu compañero</h3>
        <p>
          Si tu compañero ha apostado alto, ayúdale no llevándote bazas que pueda ganar él. Si ha apostado Nil, protégelo:
          juega cartas altas para ganar las bazas que, si no, se vería obligado a llevarse.
        </p>
        <h3>Cuenta las picas</h3>
        <p>
          Hay 13 picas. Lleva la cuenta de cuántas se han jugado, para saber cuándo tu pica baja se ha convertido en una
          carta ganadora.
        </p>
        <h3>Sal de palos cortos para fallar después</h3>
        <p>
          Deshacerte pronto de un palo corto te permite fallar con una pica cuando alguien vuelva a salir de ese palo.
        </p>
        <h3>Escóndete cuando ya hayas cumplido</h3>
        <p>
          Cuando tu equipo ya ha cumplido su apuesta, juega bajo y evita ganar más bazas de las necesarias, sobre todo si
          estáis cerca de 10 bazas de más.
        </p>
        <h3>Haz que los rivales no cumplan</h3>
        <p>
          Si el otro equipo ha apostado alto, cada baza que les quites puede dejarlos sin cumplir. A veces eso vale más que
          evitar una baza de más.
        </p>

        <h2>Otros juegos de cartas</h2>
        <p>
          ¿Prefieres jugar por tu cuenta? Prueba <Link href={p("/hearts")}>Corazones</Link>, otro juego de bazas para
          cuatro jugadores en el que cada uno va a lo suyo, o el <Link href={p("/")}>Solitario</Link> clásico.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-hearts": {
    title: "Cómo Jugar a Corazones (Hearts): Reglas",
    description:
      "Aprende a jugar a Corazones (Hearts): el pase de cartas, romper corazones, la Reina de picas, llevárselo todo y estrategia para mantener baja tu puntuación.",
    h1: "Cómo jugar a Corazones (Hearts): reglas, pase de cartas, puntuación y estrategia",
    faq: [
      {
        q: "¿Qué es llevárselo todo en Corazones?",
        a: "Ganar todos los corazones y la Reina de picas en una sola mano (en inglés, shoot the moon). En lugar de sumar tú 26 puntos, cada uno de los demás jugadores suma 26 y tú sumas 0.",
      },
      {
        q: "¿Cuánto vale la Reina de picas en Corazones?",
        a: "13 puntos, tanto como todos los corazones juntos. Cada corazón vale 1 punto.",
      },
      {
        q: "¿Quién sale primero en Corazones?",
        a: "Quien tenga el 2 de tréboles, después de pasar las cartas. Tiene que salir con él.",
      },
      {
        q: "¿Cuándo se puede salir con corazones?",
        a: "Solo cuando ya se han roto los corazones, es decir, cuando alguien ha jugado un corazón en una baza de otro palo porque no podía seguir el palo. Si solo te quedan corazones, puedes salir con uno de todos modos.",
      },
      {
        q: "¿Hacia dónde se pasan las cartas en Corazones?",
        a: "La dirección va rotando: a la izquierda en la primera mano, a la derecha en la segunda, enfrente en la tercera y sin pase en la cuarta. Luego vuelve a empezar.",
      },
      {
        q: "¿Cuándo termina una partida de Corazones?",
        a: "Cuando alguien llega a la puntuación límite (100 puntos, o 50 en una partida corta). Gana el jugador con la puntuación más baja.",
      },
    ],
    body: (
      <>
        <p className="lead">
          Corazones (Hearts) es un juego de bazas en el que quieres ganar lo menos posible. Cada corazón que te llevas
          cuesta un punto y la Reina de picas cuesta 13, así que el objetivo es esquivarlos o, si te atreves, llevártelos
          todos de golpe.
        </p>

        <h2>El objetivo</h2>
        <p>
          Tener la puntuación más baja cuando alguien llegue al límite (100 puntos, o 50 en una partida corta). En
          Corazones, los puntos son malos.
        </p>

        <h2>Jugadores y preparación</h2>
        <ul>
          <li>Cuatro jugadores, cada uno por su cuenta.</li>
          <li>Una baraja estándar de 52 cartas. El As es la carta más alta. No hay triunfo.</li>
          <li>Se reparten todas las cartas, así que cada jugador recibe 13.</li>
        </ul>

        <h2>El pase de cartas</h2>
        <p>
          Antes de cada mano, todos eligen tres cartas para pasárselas a otro jugador. La dirección cambia en cada mano:
        </p>
        <ol>
          <li>Pase a la izquierda.</li>
          <li>Pase a la derecha.</li>
          <li>Pase al jugador de enfrente.</li>
          <li>Sin pase: te quedas tus cartas.</li>
        </ol>
        <p>Después, el ciclo se repite. Pasa las cartas que te pueden hacer daño, como las picas altas o los corazones altos.</p>

        <h2>Cómo se juegan las bazas</h2>
        <ol>
          <li>Quien tenga el <strong>2 de tréboles</strong> sale con él para empezar la primera baza.</li>
          <li>Todos tienen que seguir el palo si pueden. Si no puedes, juega cualquier carta.</li>
          <li>La carta más alta del palo de salida gana la baza. Quien la gana sale en la siguiente.</li>
          <li>En la primera baza no se pueden jugar puntos (ni corazones ni la Reina de picas), salvo que no tengas otra cosa.</li>
          <li>No se puede salir con corazones hasta que se hayan <strong>roto</strong>: hasta que alguien haya jugado un corazón sobre otro palo. Si solo te quedan corazones, puedes salir con uno.</li>
        </ol>

        <h2>Puntuación</h2>
        <table className="compare">
          <thead>
            <tr><th>Carta</th><th>Puntos</th></tr>
          </thead>
          <tbody>
            <tr><td>Cada corazón</td><td>1</td></tr>
            <tr><td>Reina de picas</td><td>13</td></tr>
            <tr><td>Cualquier otra carta</td><td>0</td></tr>
          </tbody>
        </table>
        <p>
          En cada mano hay 26 puntos. Al final de la mano, cada jugador suma los puntos de las bazas que ha ganado.
        </p>
        <h3>Llevárselo todo</h3>
        <p>
          Si un jugador se lleva <strong>los 13 corazones y la Reina de picas</strong>, suma 0 y cada uno de los demás
          suma 26. Es arriesgado: si te falta un solo corazón, te habrás llevado 25 puntos tú.
        </p>

        <h2>Estrategia para Corazones</h2>
        <h3>Pasa las cartas peligrosas</h3>
        <p>
          El As y el Rey de picas son peligrosos: pueden verse obligados a cargar con la Reina. Salvo que tengas muchas
          picas bajas para protegerlos, pásalos. También conviene pasar los corazones altos.
        </p>
        <h3>Quédate sin un palo</h3>
        <p>
          Si pasas todas las cartas de un palo corto, podrás soltar puntos en las bazas de los demás cuando salgan de ese
          palo.
        </p>
        <h3>Guarda cartas bajas para el final</h3>
        <p>
          Las cartas bajas te permiten pasar por debajo de la carta ganadora. Guarda unas cuantas de cada palo para que
          no te veas obligado a ganar una baza llena de corazones al final de la mano.
        </p>
        <h3>Haz salir a la Reina</h3>
        <p>
          Si no tienes la Reina de picas ni las cartas que la superan, sal con picas bajas. Quien tenga la Reina puede
          verse obligado a jugarla en la baza de otro, o en la tuya si te descuidas.
        </p>
        <h3>Vigila a quien quiera llevárselo todo</h3>
        <p>
          Si un jugador está ganando todos los corazones, llévate tú uno para frenarlo. Un solo punto es mucho mejor que
          26.
        </p>

        <h2>Otros juegos de cartas</h2>
        <p>
          ¿Quieres jugar con compañero? Prueba el <Link href={p("/spades")}>Spades</Link>, donde apostáis vuestras bazas
          en equipo. Para una partida tranquila a solas, juega a <Link href={p("/freecell")}>Carta Blanca (FreeCell)</Link>.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-mahjong": {
    title: "Cómo Jugar al Mahjong Solitario: Reglas y Fichas",
    description:
      "Aprende a jugar al Mahjong Solitario (Mahjong Solitaire): qué fichas están libres, cómo emparejar, palos, vientos y dragones, y estrategias para ganar.",
    h1: "Cómo jugar al Mahjong Solitario: reglas, fichas y estrategia",
    faq: [
      {
        q: "¿El Mahjong Solitario es lo mismo que el Mahjong?",
        a: "No. El Mahjong tradicional es un juego para cuatro jugadores, parecido al rummy. El Mahjong Solitario usa las mismas fichas para un rompecabezas de parejas para un solo jugador. En internet, «Mahjong» suele referirse a la versión solitario.",
      },
      {
        q: "¿Cuándo está libre una ficha de Mahjong?",
        a: "Cuando no tiene ninguna ficha encima y su lado izquierdo o su lado derecho (o los dos) está despejado. Una ficha con vecinas a ambos lados está bloqueada.",
      },
      {
        q: "¿Cuántas fichas tiene el Mahjong Solitario?",
        a: "144 en los juegos con flores y estaciones; aquí 136, con los 34 tipos estándar cuatro veces cada uno: tres palos del 1 al 9, cuatro vientos y tres dragones.",
      },
      {
        q: "¿Se pueden ganar todas las partidas de Mahjong Solitario?",
        a: "Todas las partidas de Zolitaire se pueden ganar: las fichas se colocan jugando una partida ganadora al revés. Aun así puedes atascarte si quitas las parejas en mal orden, y entonces puedes deshacer o mezclar.",
      },
      {
        q: "¿Qué pasa cuando no quedan parejas?",
        a: "Puedes deshacer movimientos para probar otro orden, o mezclar las fichas que quedan en una nueva disposición que todavía se pueda despejar.",
      },
    ],
    body: (
      <>
        <p className="lead">
          El Mahjong Solitario (también llamado Mahjong Connect, Shanghai o simplemente Mahjong) es un rompecabezas para
          un jugador con las fichas tradicionales del Mahjong chino. Las fichas se apilan en una disposición de varias
          capas, y la despejas emparejando fichas libres.
        </p>

        <h2>El objetivo</h2>
        <p>Retira todas las fichas del tablero emparejando fichas idénticas.</p>

        <h2>Las fichas</h2>
        <p>El juego usa 136 fichas: 34 tipos distintos, cuatro de cada uno.</p>
        <ul>
          <li><strong>Círculos</strong> (puntos), numerados del 1 al 9.</li>
          <li><strong>Bambú</strong> (cañas), numerados del 1 al 9.</li>
          <li><strong>Caracteres</strong> (números chinos), del 1 al 9.</li>
          <li><strong>Vientos</strong>: este, sur, oeste y norte.</li>
          <li><strong>Dragones</strong>: rojo, verde y blanco.</li>
        </ul>
        <p>
          Dos fichas forman pareja cuando son exactamente del mismo tipo: un 5 de Círculos con un 5 de Círculos, el viento
          del este con el viento del este.
        </p>

        <h2>La disposición</h2>
        <p>
          Zolitaire usa una disposición que llamamos la Linterna: cuatro capas de fichas, ancha por abajo y que sube hasta
          una pequeña pila en el centro. Las fichas de arriba tapan en parte las de debajo, así que tendrás que trabajar
          desde arriba y desde los bordes hacia dentro.
        </p>

        <h2>Las reglas</h2>
        <h3>Fichas libres</h3>
        <p>Una ficha está libre, y se puede coger, cuando:</p>
        <ul>
          <li>no tiene ninguna ficha encima, ni siquiera en parte, y</li>
          <li>su lado izquierdo o su lado derecho está despejado (sin ninguna ficha justo al lado por ese lado, en la misma capa).</li>
        </ul>
        <h3>Emparejar</h3>
        <p>Haz clic en dos fichas libres del mismo tipo y se retiran las dos.</p>
        <h3>Si te atascas</h3>
        <p>
          Si no quedan parejas libres, puedes deshacer y probar otro orden, o mezclar las fichas restantes en una nueva
          disposición que todavía se pueda despejar.
        </p>

        <h2>Estrategias para ganar al Mahjong Solitario</h2>
        <h3>Coge las fichas que más liberan</h3>
        <p>
          Cuando puedas elegir, retira las fichas que bloquean a otras: las que están encima de una pila y las del extremo
          de las filas largas.
        </p>
        <h3>Abre las filas largas</h3>
        <p>Las filas más largas tienen más fichas bloqueadas. Trabájalas por los dos extremos.</p>
        <h3>Cuenta de cuatro en cuatro</h3>
        <p>
          Cada tipo tiene exactamente cuatro fichas. Si hay tres libres, elige con cuidado cuáles dos coges: puede que la
          tercera haga falta para la última, enterrada en otro sitio.
        </p>
        <h3>No entierres una pareja</h3>
        <p>
          Si dos fichas iguales están una encima de la otra, la de abajo no se puede liberar hasta que se coja otra de su
          tipo. Primero coge la de arriba con otra compañera.
        </p>
        <h3>Usa la pista cuando te atasques</h3>
        <p>La pista te sugiere una pareja que deja abiertas el mayor número de parejas después.</p>

        <h2>Otros juegos que probar</h2>
        <p>
          ¿Te gusta emparejar? Prueba el <Link href={p("/pyramid-solitaire")}>Solitario Pirámide</Link>, donde las cartas
          se emparejan sumando 13. O relájate con el <Link href={p("/")}>Solitario clásico</Link>.
        </p>
      </>
    ),
  },
};
