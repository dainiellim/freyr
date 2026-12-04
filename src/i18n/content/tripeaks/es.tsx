import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * Spanish TriPeaks: the game page and its guide. Spanish sites call it "Solitario TriPeaks" or
 * "Tri Peaks" (Poki, FRVR), so both lead; "Tres Picos" (the literal name) and "Tri Towers" are in
 * the description and FAQ. Same tú and card terms as es.tsx: mazo, descarte, As, Jota, Reina, Rey.
 */
const p = (path: string) => localePath("es", path);

export const esTriPeaks: Content = {
  "/tripeaks-solitaire": {
    title: "Solitario TriPeaks (Tri Peaks) – Juega gratis",
    description:
      "Juega gratis al Solitario TriPeaks, también llamado Tri Peaks, Tres Picos o Tri Towers: despeja los tres picos con cartas una más alta o más baja.",
    name: "Solitario TriPeaks",
    faq: [
      {
        q: "¿Tri Peaks y TriPeaks son el mismo juego?",
        a: "Sí. TriPeaks, Tri Peaks, Tres Picos, Triple Peaks y Tri Towers son nombres del mismo solitario: tres picos de cartas que despejas jugando una carta más alta o más baja que la del descarte.",
      },
      {
        q: "¿Se puede poner un Rey sobre un As en TriPeaks?",
        a: "Con la opción Rey–As en «sí» (la predeterminada aquí y la que usan la mayoría de las versiones), sí: el Rey y el As cuentan como seguidos, así que el Rey va sobre el As y el As sobre el Rey. Con «no» se juega la regla clásica más estricta, en la que la escalera se corta en el As y en el Rey.",
      },
      {
        q: "¿Importan los palos o los colores?",
        a: "No. Solo cuenta el valor. Un 7 va sobre cualquier 6 o cualquier 8, sea del palo o del color que sea.",
      },
      {
        q: "¿Cuántas vueltas puedo dar al mazo?",
        a: "Una. Cuando se acaba el mazo y ninguna carta de los picos es una más alta o más baja que la del descarte, la partida termina. Con Deshacer puedes volver atrás y probar otro orden.",
      },
      {
        q: "¿Es difícil el Solitario TriPeaks?",
        a: "Se aprende en un minuto y las partidas son rápidas, pero muchas no se pueden ganar, sobre todo con Rey–As en «no». Lo que más ayuda es elegir bien cuando hay dos cartas posibles y no gastar el mazo antes de tiempo.",
      },
      {
        q: "¿El TriPeaks es gratis?",
        a: "Sí. Juega todas las partidas que quieras en el navegador, en el móvil, la tableta o el ordenador, sin descargas y sin cuenta.",
      },
    ],
    body: (
      <>
        <h1>Juega al Solitario TriPeaks (Tri Peaks) gratis online</h1>
        <p className="lead">
          El Solitario TriPeaks es rápido y fácil de aprender: despeja tres picos de cartas jugándolas una más alta o una
          más baja que la carta del descarte. Encadena escaleras largas, administra bien el mazo y retira las 28 cartas
          para ganar.
        </p>

        <h2>Cómo jugar al Solitario TriPeaks</h2>
        <h3>Objetivo</h3>
        <p>Retira las 28 cartas de los tres picos.</p>
        <h3>Preparación</h3>
        <p>
          Se reparten 28 cartas en tres picos que se tocan: tres filas boca abajo que terminan en punta en cada pico, sobre
          una fila inferior de diez cartas boca arriba. Se pone una carta boca arriba para empezar el descarte, y las otras
          23 forman el mazo.
        </p>
        <GuideFigure name="tripeaks-layout" locale="es" />
        <h3>Reglas</h3>
        <ul>
          <li>Pasa al descarte una carta boca arriba de los picos si es una más alta o una más baja que la carta de encima del descarte.</li>
          <li>Los palos y los colores no importan. Un 9 va sobre cualquier 8 o cualquier 10.</li>
          <li>Una carta boca abajo se da la vuelta cuando ya no queda ninguna de las dos cartas que la tapan.</li>
          <li>En una misma escalera puedes subir y bajar: 6, 7, 8, 7, 6 vale.</li>
          <li>Cuando no puedes jugar nada, pasa la siguiente carta del mazo al descarte. El mazo se recorre una sola vez.</li>
          <li>Con Rey–As en «sí», el Rey y el As van seguidos, así que una escalera puede ir Reina, Rey, As, 2.</li>
        </ul>
        <h3>Controles</h3>
        <ul>
          <li>Haz clic en una carta para pasarla al descarte, o arrástrala hasta él. Haz clic en el mazo para sacar una carta nueva.</li>
          <li><strong>Deshacer</strong> es ilimitado y <strong>Pista</strong> te muestra una carta que puedes jugar.</li>
        </ul>

        <h2>Consejos rápidos</h2>
        <ol>
          <li>
            <strong>Haz la escalera lo más larga posible.</strong> Cada carta que juegas es una carta que no tienes que
            sacar del mazo. Antes de empezar, busca la cadena más larga, no solo la primera carta que encaja.
          </li>
          <li>
            <strong>Destapa primero.</strong> Si hay dos cartas posibles, juega la que deja al descubierto una carta boca
            abajo. Cada carta nueva es otra oportunidad de seguir la escalera.
          </li>
          <li>
            <strong>Trabaja los tres picos.</strong> Si despejas uno y dejas los otros enterrados, más adelante tendrás
            pocas opciones.
          </li>
          <li>
            <strong>Piensa en la carta siguiente.</strong> Si sobre un 6 puedes poner un 5 o un 7, mira cuál te deja otra
            carta para continuar.
          </li>
          <li>
            <strong>Cuenta el mazo.</strong> Con 23 cartas y una sola vuelta, cada carta que sacas cuenta. Saca solo cuando
            no puedas jugar nada de los picos.
          </li>
        </ol>

        <h2>¿TriPeaks, Tri Peaks, Tres Picos o Tri Towers?</h2>
        <p>
          Es el mismo juego. Robert Hogue creó el TriPeaks en 1989, llegó a millones de jugadores a través de Windows y
          hoy es uno de los juegos de la colección de solitarios de Microsoft. También lo verás escrito Tri Peaks o
          Tri-Peaks, y con los nombres Tres Picos, Triple Peaks o Tri Towers, por sus tres torres de cartas. Las reglas no
          cambian con el nombre: una carta arriba o abajo y tres picos que despejar.
        </p>
        <p>
          Es pariente cercano del <Link href={p("/golf-solitaire")}>Solitario Golf</Link>, que usa la misma regla de una carta arriba o abajo con siete columnas en
          lugar de picos, y del <Link href={p("/pyramid-solitaire")}>Solitario Pirámide</Link>, que también tiene una
          pirámide de cartas pero se juega retirando parejas que suman 13.
        </p>

        <h2>Rey–As: sí o no</h2>
        <p>Elige con los botones de encima de la mesa cómo funcionan el Rey y el As. Al cambiarlo empieza una partida nueva.</p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Rey–As: sí</th><th>Rey–As: no</th></tr>
          </thead>
          <tbody>
            <tr><td>Rey sobre As, As sobre Rey</td><td>Se puede</td><td>No se puede</td></tr>
            <tr><td>Escalera de ejemplo</td><td>Jota, Reina, Rey, As, 2</td><td>Jota, Reina, Rey y se corta</td></tr>
            <tr><td>Dificultad</td><td>Más fácil, la regla habitual</td><td>Más difícil, la regla clásica estricta</td></tr>
          </tbody>
        </table>
        <p>
          Con «sí» el Rey y el As nunca cortan una escalera, por eso a veces se le llama TriPeaks fácil. Con «no» son
          callejones sin salida, así que conviene quitarlos pronto, mientras sus vecinos siguen en juego.
        </p>

        <h2>Por qué algunas partidas no se pueden ganar</h2>
        <p>
          El TriPeaks esconde boca abajo 18 de sus 28 cartas, y el mazo solo se recorre una vez. A veces la carta que
          necesitas está enterrada debajo de la carta que la necesita, o los cuatro de un mismo valor se han ido antes de
          despejar los picos. Ningún orden de juego lo arregla, y por eso algunas partidas están perdidas desde el
          principio. Deshacer es la mejor forma de aprender: repite la partida, juega la otra carta cuando tuviste que
          elegir y mira hasta dónde llegas con otra escalera.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-tripeaks-solitaire": {
    published: "2026-12-03",
    title: "Cómo jugar al Solitario TriPeaks (Tri Peaks)",
    description:
      "Aprende a jugar al Solitario TriPeaks (Tri Peaks): los tres picos, cartas una más alta o más baja, el Rey y el As, el mazo y estrategias para ganar.",
    h1: "Cómo jugar al Solitario TriPeaks: reglas y estrategia",
    faq: [
      {
        q: "¿Qué cartas puedo poner sobre la carta del descarte?",
        a: "Cualquier carta boca arriba de los picos que sea una más alta o una más baja, sin importar el palo ni el color. Sobre un 7 puedes jugar cualquier 6 o cualquier 8.",
      },
      {
        q: "¿Se puede poner un Rey sobre un As?",
        a: "Solo con la opción Rey–As en «sí», que es la predeterminada en Zolitaire y la que usan la mayoría de las versiones. Con «no», la escalera se corta en el Rey y en el As.",
      },
      {
        q: "¿Cuándo se da la vuelta una carta boca abajo?",
        a: "En cuanto desaparecen las dos cartas que la tapan. La fila inferior de diez cartas está boca arriba desde el principio.",
      },
      {
        q: "¿Cuántas vueltas puedo dar al mazo?",
        a: "Una. Las 23 cartas del mazo se sacan de una en una, y cuando se acaba no hay segunda vuelta.",
      },
      {
        q: "¿El TriPeaks es lo mismo que Tres Picos o Tri Towers?",
        a: "Sí. TriPeaks, Tri Peaks, Tres Picos, Triple Peaks y Tri Towers son nombres del mismo juego, con las mismas reglas.",
      },
      {
        q: "¿El TriPeaks es lo mismo que el Solitario Golf?",
        a: "No, pero son parientes. En los dos se juega una carta más alta o más baja sobre el descarte. El Golf reparte siete columnas de cinco cartas, todas boca arriba; el TriPeaks reparte tres picos con la mayoría de las cartas boca abajo.",
      },
    ],
    body: (
      <>
        <p className="lead">
          El Solitario TriPeaks, también escrito Tri Peaks y conocido como Tres Picos o Tri Towers, es un juego rápido y
          sencillo: despeja tres picos de cartas jugándolas una más alta o una más baja que la carta del descarte. Una
          partida dura pocos minutos, y la habilidad está en elegir qué carta jugar.
        </p>

        <h2>El objetivo</h2>
        <p>Retira las 28 cartas de los tres picos. Las cartas que queden en el mazo no cuentan.</p>

        <h2>Cómo preparar el Solitario TriPeaks</h2>
        <ol>
          <li>Baraja una sola baraja de 52 cartas.</li>
          <li>
            Reparte tres picos uno al lado de otro, boca abajo: una carta en la punta de cada pico y, debajo, dos filas que
            se van ensanchando, de 6 y luego de 9 cartas. Son 18 cartas boca abajo.
          </li>
          <li>Reparte una fila inferior de 10 cartas boca arriba, montada sobre la fila más baja de los picos.</li>
          <li>Pon una carta boca arriba para empezar el <strong>descarte</strong>. Las otras 23 cartas son el <strong>mazo</strong>.</li>
        </ol>
        <GuideFigure name="tripeaks-layout" locale="es" />

        <h2>Las reglas</h2>
        <h3>Jugar una carta</h3>
        <p>
          Pasa al descarte una carta boca arriba de los picos si es una más alta o una más baja que la carta de encima del
          descarte. Los palos y los colores no importan. La carta que juegas pasa a ser la nueva carta del descarte, así
          que puedes seguir: 5, 6, 7, 6, 5 es una escalera perfectamente válida.
        </p>
        <h3>Destapar cartas</h3>
        <p>
          Cada carta de los picos se apoya en dos cartas de debajo. Cuando las dos desaparecen, se da la vuelta y ya se
          puede jugar. La carta de la punta de cada pico es la última en quedar libre.
        </p>
        <h3>El mazo</h3>
        <p>
          Cuando no puedes jugar ninguna carta de los picos, pasa la siguiente carta del mazo al descarte. Esa es ahora la
          carta sobre la que juegas. El mazo se recorre una sola vez.
        </p>
        <h3>El Rey y el As</h3>
        <table className="compare">
          <thead>
            <tr><th></th><th>Rey–As: sí</th><th>Rey–As: no</th></tr>
          </thead>
          <tbody>
            <tr><td>Sobre un Rey</td><td>Reina o As</td><td>Solo Reina</td></tr>
            <tr><td>Sobre un As</td><td>2 o Rey</td><td>Solo 2</td></tr>
            <tr><td>Dificultad</td><td>Más fácil, la regla habitual</td><td>Más difícil, la regla clásica estricta</td></tr>
          </tbody>
        </table>
        <h3>Ganar y perder</h3>
        <p>
          Ganas cuando los tres picos quedan vacíos. Pierdes cuando el mazo se ha acabado y ninguna carta de los picos es
          una más alta o más baja que la carta del descarte.
        </p>

        <h2>Estrategias para ganar al TriPeaks</h2>
        <h3>Planea la escalera más larga, no la primera jugada</h3>
        <p>
          Antes de jugar, mira todas las cartas boca arriba y sigue la cadena. Si el descarte es un 6 y ves 7, 8, 9 en un
          lado y un único 5 en el otro, sube primero. Cada carta de la escalera es una carta del mazo que no has tenido que
          gastar.
        </p>
        <h3>Elige la carta que destapa algo</h3>
        <p>
          Cuando encajan dos cartas, juega la que da la vuelta a una carta boca abajo. Una carta nueva boca arriba es otra
          oportunidad de mantener viva la escalera; una carta de una fila ya abierta no te da nada nuevo.
        </p>
        <h3>Mantén los picos igualados</h3>
        <p>
          Si despejas un pico entero mientras los otros dos siguen enterrados, te quedan menos cartas entre las que elegir.
          Reparte tus jugadas entre los tres para tener más cartas boca arriba a la vez.
        </p>
        <h3>Ahorra mazo</h3>
        <p>
          Con 23 cartas y una sola vuelta, el mazo es tu reloj. Saca solo cuando no puedas jugar nada de los picos y,
          cuando saques, vuelve a mirar toda la mesa antes de sacar la siguiente.
        </p>
        <h3>Vigila los valores que se agotan</h3>
        <p>
          De cada valor solo hay cuatro cartas. Si ya hay tres 8 en el descarte, un 7 o un 9 que quede en los picos puede
          ser difícil de seguir. Juega esas cartas mientras sus vecinas siguen en juego, sobre todo con Rey–As en «no»,
          donde el Rey y el As son callejones sin salida.
        </p>
        <h3>Aprende con Deshacer</h3>
        <p>
          Cuando una partida se tuerce, deshaz hasta la última vez que tuviste que elegir y juega la otra carta. Verás
          enseguida cómo una sola jugada distinta cambia toda la escalera.
        </p>

        <h2>De dónde viene el TriPeaks</h2>
        <p>
          Robert Hogue creó el TriPeaks en 1989, y el juego llegó a muchísima gente a través de Windows. Hoy forma parte de
          la colección de solitarios de Microsoft, junto al Klondike, el Spider, el Carta Blanca (FreeCell) y la Pirámide. Pertenece a la
          misma familia que el <Link href={p("/golf-solitaire")}>Solitario Golf</Link>, que usa la misma regla de una carta arriba o abajo con siete columnas
          descubiertas.
        </p>

        <h2>Otros juegos para probar</h2>
        <p>
          Si te gusta despejar una pirámide de cartas, prueba el <Link href={p("/pyramid-solitaire")}>Solitario
          Pirámide</Link>, donde retiras parejas que suman 13. Para un clásico, juega al <Link href={p("/")}>Solitario</Link>.
        </p>
      </>
    ),
  },
};
