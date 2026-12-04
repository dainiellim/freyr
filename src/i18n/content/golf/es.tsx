import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import { localePath } from "../../locales";
import type { Content } from "../types";

/**
 * Spanish Golf: the classic game page, the Putt Putt page and the guide. Spanish sites say
 * "Solitario Golf" and often keep the English "Golf Solitaire", so both lead; Putt Putt keeps its
 * name, with "Golf fácil" beside it. Same tú and card terms as es.tsx and the TriPeaks pages: mazo,
 * descarte, escalera, As, Jota, Reina, Rey.
 */
const p = (path: string) => localePath("es", path);

export const esGolf: Content = {
  "/golf-solitaire": {
    title: "Solitario Golf (Golf Solitaire) – Juega gratis",
    description:
      "Juega gratis al Solitario Golf: despeja siete columnas pasando al descarte cartas una más alta o más baja. Reglas clásicas, deshacer y pistas, sin registro.",
    name: "Solitario Golf",
    faq: [
      {
        q: "¿Cómo se juega al Solitario Golf?",
        a: "Pasa al descarte la última carta de cualquier columna si es una más alta o más baja que la carta del descarte, sea del palo que sea. Cuando no puedas jugar nada, saca la siguiente carta del mazo. Ganas al despejar las 35 cartas de las siete columnas.",
      },
      {
        q: "¿Se puede poner un Rey sobre un As en el Solitario Golf?",
        a: "En el Golf clásico no: la escalera se corta en el Rey y en el As. Sobre un Rey sí puedes poner una Reina, y sobre un As un 2. Si quieres que el Rey y el As se enlacen, juega al Solitario Putt Putt, la versión más fácil.",
      },
      {
        q: "¿Por qué se llama Golf?",
        a: "Porque, como en el golf, gana la puntuación más baja. Cada carta que queda en la mesa cuando te quedas sin jugadas cuenta como un golpe, y lo tradicional es jugar nueve partidas, o nueve hoyos, y sumar los golpes.",
      },
      {
        q: "¿Es difícil el Solitario Golf?",
        a: "El Golf clásico es de los solitarios sencillos más difíciles: el mazo se usa una sola vez y el Rey y el As cortan las escaleras, así que muchas partidas no se pueden despejar del todo. Aun así, quedarte con pocas cartas es una buena partida.",
      },
      {
        q: "¿Es el mismo juego de cartas Golf que se juega con amigos?",
        a: "No. Ese es otro juego, para dos o más jugadores, en el que cada uno tiene una cuadrícula de cuatro o seis cartas y busca cambiarlas por cartas bajas. El Solitario Golf es un solitario para una persona con siete columnas.",
      },
      {
        q: "¿El Solitario Golf es gratis?",
        a: "Sí. Juega todas las partidas que quieras en el navegador, en el móvil, la tableta o el ordenador, sin descargas y sin crear una cuenta.",
      },
    ],
    body: (
      <>
        <h1>Juega al Solitario Golf gratis online</h1>
        <p className="lead">
          El Solitario Golf, también llamado solitario de golf, es un juego rápido y de pura planificación: todas las cartas están boca arriba desde el
          principio. Pasa al descarte cartas una más alta o más baja, despeja las siete columnas y mantén baja tu
          puntuación, igual que en una vuelta de golf.
        </p>

        <h2>Cómo jugar al Solitario Golf</h2>
        <h3>Objetivo</h3>
        <p>Despejar las 35 cartas de las siete columnas, o dejar las menos posibles.</p>
        <h3>Preparación</h3>
        <p>
          Se reparten 35 cartas boca arriba en siete columnas de cinco. La siguiente carta se da la vuelta como primera
          carta del descarte, y quedan 16 cartas boca abajo en el mazo.
        </p>
        <GuideFigure name="golf-layout" locale="es" />
        <h3>Reglas</h3>
        <ul>
          <li>Solo se puede jugar la última carta de cada columna, la que no tiene nada encima.</li>
          <li>Va al descarte si su valor es justo uno más o uno menos que el de la carta del descarte: un 9 puede seguir a cualquier 8 o a cualquier 10.</li>
          <li>Los palos y los colores no cuentan, y en la misma escalera puedes subir y bajar: 4, 5, 6, 5, 4.</li>
          <li>El Rey y el As no se enlazan: sobre un Rey solo puedes poner una Reina, y sobre un As solo un 2.</li>
          <li>¿Sin jugadas? Da la vuelta a la primera carta del mazo sobre el descarte y sigue desde ella. El mazo no se vuelve a recorrer.</li>
        </ul>
        <h3>Controles</h3>
        <ul>
          <li>Toca o haz clic en la última carta de una columna para mandarla al descarte, o arrástrala. Toca el mazo para sacar carta.</li>
          <li><strong>Deshacer</strong> no tiene límite, y <strong>Pista</strong> te señala una carta jugable, o el mazo cuando no encaja ninguna.</li>
          <li>El contador <strong>Quedan</strong> indica las cartas que siguen en la mesa: es tu puntuación, y cuanto más baja, mejor.</li>
        </ul>

        <h2>Consejos rápidos</h2>
        <ol>
          <li>
            <strong>Lee toda la mesa antes de empezar.</strong> Todas las cartas están a la vista, así que puedes planear
            una escalera antes de mover ninguna. El Golf premia mirar hacia delante más que cualquier otro solitario
            sencillo.
          </li>
          <li>
            <strong>Busca la escalera más larga.</strong> Si en el descarte hay un 7 y ves un 8, un 9 y un 10 al pie de tres
            columnas, sube. Cada carta de la escalera te ahorra sacar una del mazo.
          </li>
          <li>
            <strong>Ataca las columnas que esconden lo que necesitas.</strong> Si te valen dos cartas, juega la de la
            columna que tapa las cartas que buscas. La carta de arriba de una columna solo queda libre cuando se van las
            cuatro de debajo.
          </li>
          <li>
            <strong>Quita pronto los Reyes y los Ases.</strong> En el Golf clásico son callejones sin salida: tras un Rey
            solo va una Reina, y tras un As solo un 2. Juégalos mientras sus vecinas sigan en la mesa.
          </li>
          <li>
            <strong>No gastes el mazo con prisas.</strong> Con 16 cartas y una sola pasada, saca carta solo cuando no
            puedas jugar nada de la mesa.
          </li>
        </ol>

        <h2>¿Golf clásico o Putt Putt?</h2>
        <p>
          Cambia de regla con las pestañas de encima de la mesa. En esta página se juega el Golf clásico, el estricto.
          En el <Link href={p("/putt-putt-solitaire")}>Solitario Putt Putt</Link> el Rey y el As se enlazan, así que una
          escalera puede ir Reina, Rey, As, 2, y se pueden ganar muchas más partidas. Algunas webs llaman a las dos
          versiones Golf difícil y Golf fácil.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Golf clásico</th><th>Putt Putt</th></tr>
          </thead>
          <tbody>
            <tr><td>Sobre un Rey</td><td>Solo una Reina</td><td>Reina o As</td></tr>
            <tr><td>Sobre un As</td><td>Solo un 2</td><td>2 o Rey</td></tr>
            <tr><td>Dificultad</td><td>Más difícil, la regla clásica</td><td>Más fácil</td></tr>
          </tbody>
        </table>
        <p>
          Hay una versión todavía más estricta, el Golf de Rey muerto (Dead King Golf), en la que no se puede poner nada
          sobre un Rey, ni siquiera una Reina. Aquí una Reina siempre puede seguir a un Rey.
        </p>

        <h2>Se puntúa como en el golf</h2>
        <p>
          El Solitario Golf debe su nombre a la puntuación. Cuando el mazo se acaba y no puedes jugar, cada carta que
          queda en las columnas es un golpe en tu contra. Si despejas la mesa, quedas bajo par: en las reglas
          tradicionales, cada carta que sigue en el mazo te resta un golpe. Mucha gente juega nueve partidas como nueve
          hoyos y suma el total, para que una mala partida no arruine la vuelta. Nuestra{" "}
          <Link href={p("/guides/how-to-play-golf-solitaire")}>guía para jugar al Solitario Golf</Link> explica la
          puntuación con ejemplos.
        </p>

        <h2>El Golf y su familia</h2>
        <p>
          El Golf es un solitario tradicional, que se jugaba con cartas de verdad mucho antes de los ordenadores. Otros
          juegos usan la misma regla de una carta arriba o abajo: el{" "}
          <Link href={p("/tripeaks-solitaire")}>Solitario TriPeaks</Link> la aplica a tres picos con casi todas las cartas
          boca abajo, y el Agujero Negro (Black Hole) lleva todas las cartas a un único montón central. Si te gusta la
          mesa abierta del Golf y planificar, prueba el <Link href={p("/pyramid-solitaire")}>Solitario Pirámide</Link> o{" "}
          <Link href={p("/freecell")}>Carta Blanca (FreeCell)</Link>, donde también ves todas las cartas desde el
          principio.
        </p>
      </>
    ),
  },

  "/putt-putt-solitaire": {
    title: "Solitario Putt Putt – Golf fácil y gratis",
    description:
      "Juega gratis al Solitario Putt Putt: el Solitario Golf en el que el Rey y el As se enlazan y las escaleras dan la vuelta. El Golf fácil, con deshacer y pistas.",
    name: "Solitario Putt Putt",
    faq: [
      {
        q: "¿Qué es el Solitario Putt Putt?",
        a: "Es el Solitario Golf con una regla distinta: el Rey y el As cuentan como consecutivos. Puedes poner un Rey sobre un As y un As sobre un Rey, así que las escaleras nunca se cortan en los extremos de la baraja.",
      },
      {
        q: "¿El Putt Putt es más fácil que el Solitario Golf?",
        a: "Sí. En el Golf clásico, los Reyes y los Ases son callejones sin salida que cortan las escaleras. En el Putt Putt son cartas normales, así que haces escaleras más largas, gastas menos mazo y despejas la mesa muchas más veces.",
      },
      {
        q: "¿El Putt Putt es lo mismo que el Golf fácil?",
        a: "Normalmente, sí. Muchas webs llaman Golf fácil a la regla en la que el Rey y el As se enlazan, y Golf difícil a la estricta. La mesa, el mazo y la puntuación son iguales en las dos.",
      },
      {
        q: "¿Importan los palos en el Solitario Putt Putt?",
        a: "No. Solo cuenta el valor: sobre un 5 puedes jugar cualquier 4 o cualquier 6, y sobre un Rey cualquier Reina o cualquier As.",
      },
      {
        q: "¿Cómo se puntúa el Putt Putt?",
        a: "Como en el golf: las cartas que quedan en la mesa son tus golpes, así que cuantas menos, mejor. Si despejas la mesa, las cartas que siguen en el mazo te restan golpes y quedas bajo par.",
      },
      {
        q: "¿El Solitario Putt Putt es gratis?",
        a: "Sí. Es gratis en cualquier navegador, en el móvil, la tableta o el ordenador, sin descargas y sin crear una cuenta.",
      },
    ],
    body: (
      <>
        <h1>Solitario Putt Putt: el Golf fácil, gratis online</h1>
        <p className="lead">
          El Solitario Putt Putt es la forma más amable de jugar al Solitario Golf. La mesa, el mazo y la puntuación son
          los mismos, pero el Rey y el As se enlazan, así que una escalera puede pasar de la Reina al Rey, al As y al 2 sin
          detenerse.
        </p>

        <h2>Cómo funciona el Putt Putt</h2>
        <p>
          Se reparten siete columnas de cinco cartas boca arriba, con una carta en el descarte y 16 en el mazo. La última
          carta de cualquier columna puede ir al descarte si está a un valor de distancia de la carta de arriba; los palos
          no importan. Cuando no encaja nada, sacas una carta del mazo, que se recorre una sola vez. La única diferencia
          con el <Link href={p("/golf-solitaire")}>Solitario Golf</Link> es que los extremos se unen:
        </p>
        <ul>
          <li>Sobre un Rey puedes poner una Reina <strong>o un As</strong>.</li>
          <li>Sobre un As puedes poner un 2 <strong>o un Rey</strong>.</li>
          <li>Así que valen escaleras como Jota, Reina, Rey, As, 2, 3 o 3, 2, As, Rey, Reina.</li>
        </ul>
        <p>
          Toca la última carta de una columna para jugarla, o arrástrala al descarte, y toca el mazo para sacar carta.{" "}
          Puedes deshacer tantas jugadas como quieras con <strong>Deshacer</strong>; si te atascas, <strong>Pista</strong> marca qué jugar, y el contador <strong>Quedan</strong> lleva tu puntuación.
        </p>

        <h2>Por qué importa tanto que el Rey y el As se unan</h2>
        <p>
          La baraja tiene ocho Reyes y Ases. En el Golf clásico cada uno es un muro: cuando un Rey cae en el descarte, solo
          puede seguirle una Reina, y tras un As solo un 2. Un solo Rey inoportuno del mazo puede acabar con una escalera
          larga. En el Putt Putt esos muros desaparecen, por eso se despejan muchas más partidas y por eso es la versión que
          más gente disfruta para relajarse.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>Putt Putt</th><th>Golf clásico</th></tr>
          </thead>
          <tbody>
            <tr><td>Rey y As</td><td>Se enlazan</td><td>No se enlazan</td></tr>
            <tr><td>Escalera de ejemplo</td><td>Reina, Rey, As, 2</td><td>Reina, Rey y solo otra Reina</td></tr>
            <tr><td>Ideal para</td><td>Relajarse y ganar más</td><td>Un reto de verdad</td></tr>
          </tbody>
        </table>
        <p>Las pestañas sobre la mesa te llevan de una versión a otra, y cada una guarda sus propias estadísticas.</p>

        <h2>Una escalera de Putt Putt, paso a paso</h2>
        <p>
          Imagina que en el descarte hay una Jota y que las últimas cartas de las siete columnas son Q♠, 5♥, K♦, 9♣, A♥, 2♣
          y 7♦. Mira hasta dónde llega una sola escalera:
        </p>
        <ol>
          <li>Q♠ sobre la Jota.</li>
          <li>K♦ sobre la Reina.</li>
          <li>A♥ sobre el Rey. Esta jugada solo se permite en el Putt Putt.</li>
          <li>2♣ sobre el As.</li>
        </ol>
        <p>
          Son cuatro cartas a partir de una sola carta del descarte, y cada jugada destapa una carta nueva en su columna
          que puede alargar la escalera. En el Golf clásico, la misma mesa se detiene en el Rey salvo que aparezca otra
          Reina, y lo siguiente es ir al mazo.
        </p>

        <h2>¿Putt Putt o Golf clásico? Cuál te conviene</h2>
        <p>
          Elige el Putt Putt si buscas una partida tranquila y despejar la mesa más a menudo. También es la mejor forma de
          aprender Golf, porque las escaleras largas te enseñan cuánto importa planificar. Elige el Golf clásico si quieres
          que cada decisión cuente: con el Rey y el As cortando escaleras, el orden de tus jugadas decide muchas más
          partidas. Como en los dos todas las cartas están boca arriba, lo que aprendes sirve para ambos, y nuestra{" "}
          <Link href={p("/guides/how-to-play-golf-solitaire")}>guía del Solitario Golf</Link> explica la estrategia de
          cada uno.
        </p>

        <h2>Consejos para el Putt Putt</h2>
        <ol>
          <li>
            <strong>Piensa en círculo.</strong> Con los extremos unidos, los valores forman un bucle. Un Rey en el descarte
            ahora es una buena carta: busca Reinas y Ases al pie de las columnas.
          </li>
          <li>
            <strong>Planea la escalera entera.</strong> Todas las cartas están a la vista, así que sigue la cadena antes de
            empezar. Elige la dirección, hacia arriba o hacia abajo, que use más cartas.
          </li>
          <li>
            <strong>Libera las columnas altas.</strong> Ante dos opciones iguales, quédate con la que destapa cartas que te harán falta pronto.
          </li>
          <li>
            <strong>Guarda el mazo para cuando te atasques.</strong> 16 cartas se van rápido. Saca carta solo cuando no
            puedas jugar ninguna de la mesa.
          </li>
          <li>
            <strong>Usa Deshacer para encontrar otro camino.</strong> Si una partida acaba con pocas cartas en la mesa,
            vuelve a la última elección y prueba la otra dirección.
          </li>
        </ol>

        <h2>De dónde viene el nombre</h2>
        <p>
          El Solitario Golf debe su nombre a la puntuación: las cartas que quedan en la mesa son golpes y gana la
          puntuación más baja. Putt Putt es otro nombre del minigolf, el recorrido más amable. Si te gusta jugar una carta
          arriba o abajo, prueba el <Link href={p("/tripeaks-solitaire")}>Solitario TriPeaks</Link>, que usa la misma regla,
          con el Rey y el As enlazados, en tres picos de cartas.
        </p>
      </>
    ),
  },

  "/guides/how-to-play-golf-solitaire": {
    published: "2026-12-04",
    title: "Cómo jugar al Solitario Golf: reglas y trucos",
    description:
      "Aprende a jugar al Solitario Golf: las siete columnas, cómo jugar una carta arriba o abajo, el mazo, las reglas del Putt Putt, la puntuación y cómo ganar.",
    h1: "Cómo jugar al Solitario Golf: reglas y estrategia",
    faq: [
      {
        q: "¿Qué cartas se pueden jugar en el Solitario Golf?",
        a: "Solo la última carta de cada columna, y solo si su valor está justo un punto por encima o por debajo de la carta de arriba del descarte. El palo y el color dan igual.",
      },
      {
        q: "¿Qué pasa con el Rey en el Solitario Golf?",
        a: "En el Golf clásico, tras un Rey solo puede ir una Reina, así que los Reyes suelen cortar las escaleras. En el Putt Putt también puede ir un As. En la variante estricta de Rey muerto no se puede jugar nada sobre un Rey.",
      },
      {
        q: "¿Cuántas cartas tiene el mazo?",
        a: "Dieciséis, después de las 35 de la mesa y la primera carta del descarte. Se sacan de una en una y no hay segunda pasada.",
      },
      {
        q: "¿Cómo se puntúa el Solitario Golf?",
        a: "Cada carta que queda en las columnas es un golpe. Si despejas la mesa, cada carta que queda en el mazo es un golpe bajo par. Gana el total más bajo en nueve o dieciocho partidas.",
      },
      {
        q: "¿En qué se diferencian el Golf y el Solitario Putt Putt?",
        a: "Solo en la regla del Rey y el As. En el Putt Putt se enlazan, así que las escaleras pueden dar la vuelta; en el Golf clásico, no. El Putt Putt es el más fácil de los dos.",
      },
      {
        q: "¿El Solitario Golf es lo mismo que el TriPeaks?",
        a: "No, aunque los dos forman un montón subiendo o bajando de uno en uno. En el Golf todas las cartas empiezan boca arriba en siete columnas de cinco; en el TriPeaks, 18 de las 28 cartas de la mesa empiezan boca abajo en tres picos.",
      },
    ],
    body: (
      <>
        <p className="lead">
          El Solitario Golf es un juego de cartas para una persona en el que despejas siete columnas abiertas formando un
          único montón, una carta arriba o abajo. Se aprende enseguida, todas las cartas están a la vista y, como en el
          golf de verdad, el objetivo es la puntuación más baja.
        </p>

        <h2>El objetivo</h2>
        <p>
          Pasar al descarte las 35 cartas de la mesa. Si no lo consigues, terminar con las menos cartas posibles: cada una
          es un golpe en tu tarjeta.
        </p>

        <h2>Cómo preparar el Solitario Golf</h2>
        <ol>
          <li>Mezcla bien una baraja francesa de 52 cartas.</li>
          <li>Reparte siete columnas de cinco cartas, todas boca arriba y montadas de forma que se vea cada carta. Son 35 cartas.</li>
          <li>Da la vuelta a la siguiente carta junto a la baraja. Con ella empieza el <strong>descarte</strong> (algunos libros lo llaman fundación).</li>
          <li>Las 16 cartas restantes, boca abajo, forman el <strong>mazo</strong>.</li>
        </ol>
        <GuideFigure name="golf-layout" locale="es" />

        <h2>Las reglas</h2>
        <h3>Qué carta puedes jugar</h3>
        <p>
          En cada momento hay siete cartas disponibles: la que queda al descubierto al pie de cada columna. Una de ellas
          puede ir al descarte cuando su valor está justo uno por encima o uno por debajo de la carta del descarte. Sobre un
          6 vale cualquier 5 o cualquier 7, sea del palo que sea. Al jugar una carta, queda libre la de encima en esa
          columna.
        </p>
        <h3>Formar una escalera</h3>
        <p>
          La carta que juegas pasa a ser la nueva carta del descarte, así que puedes seguir y cambiar de dirección cuando
          quieras. Con un 4 en el descarte, una escalera 5, 6, 5, 4, 3 es perfectamente válida.
        </p>
        <h3>Sacar del mazo</h3>
        <p>
          Cuando ninguna de las siete cartas disponibles encaja, pon boca arriba la primera carta del mazo sobre el
          descarte y sigue desde ahí. El mazo se usa una sola vez.
        </p>
        <h3>El Rey y el As</h3>
        <table className="compare">
          <thead>
            <tr><th></th><th>Golf clásico</th><th>Putt Putt</th><th>Golf de Rey muerto</th></tr>
          </thead>
          <tbody>
            <tr><td>Sobre un Rey</td><td>Reina</td><td>Reina o As</td><td>Nada</td></tr>
            <tr><td>Sobre un As</td><td>2</td><td>2 o Rey</td><td>2</td></tr>
            <tr><td>Dificultad</td><td>Difícil</td><td>Más fácil</td><td>La más difícil</td></tr>
          </tbody>
        </table>
        <p>
          En Zolitaire puedes jugar al <Link href={p("/golf-solitaire")}>Golf clásico</Link> o al{" "}
          <Link href={p("/putt-putt-solitaire")}>Solitario Putt Putt</Link>, y cambiar entre ellos con las pestañas de
          encima de la mesa.
        </p>
        <h3>Fin de la partida</h3>
        <p>
          La partida termina cuando la mesa queda vacía, y has ganado, o cuando el mazo se ha acabado y ninguna carta
          disponible encaja en el descarte. Entonces cuentas lo que queda.
        </p>

        <h2>Cómo se puntúa el Solitario Golf</h2>
        <p>
          El Golf se puntúa como el deporte. Cada partida es un hoyo, y una vuelta suele ser de nueve hoyos, aunque hay
          quien juega los dieciocho.
        </p>
        <ul>
          <li><strong>Cartas que quedan en la mesa:</strong> un golpe cada una. Si terminas con 4 cartas, sumas 4.</li>
          <li><strong>Mesa despejada:</strong> cada carta que sigue en el mazo es un golpe bajo par. Despejarla con 3 cartas de sobra en el mazo da −3.</li>
          <li><strong>La vuelta:</strong> suma los hoyos. Gana el total más bajo, así que una buena vuelta de nueve puede quedar cerca de cero o por debajo.</li>
        </ul>
        <p>
          Contar así hace que una partida difícil no sea una derrota, solo un bogey, y eso es parte de lo que hace del Golf
          un juego tan relajante.
        </p>

        <h2>Estrategia para el Solitario Golf</h2>
        <h3>Dibuja las escaleras antes de mover</h3>
        <p>
          Con todas las cartas boca arriba, el Golf se parece más a un rompecabezas que la mayoría de los solitarios. Antes
          de jugar, sigue las cadenas posibles desde la carta del descarte por las siete cartas disponibles y las que están
          justo encima. La mejor primera jugada es el inicio de la cadena más larga que encuentres.
        </p>
        <h3>Elige la columna, no solo la carta</h3>
        <p>
          A menudo dos columnas ofrecen una carta del mismo valor. Coge la de la columna con más cartas, o la que tapa un
          valor que te falta. Las columnas cortas pueden esperar, porque sus cartas quedan libres pronto de todos modos.
        </p>
        <h3>Trata al Rey y al As como muros</h3>
        <p>
          En el Golf clásico, un Rey en el descarte solo deja pasar a una Reina. Intenta jugar los Reyes cuando haya una
          Reina lista para seguir, o al final de una escalera, cuando ibas a sacar del mazo de todos modos. Lo mismo con los
          Ases y los 2.
        </p>
        <h3>Cuenta los valores</h3>
        <p>
          Cada valor tiene solo cuatro cartas. Si ya han salido tres 9, a los últimos 8 y 10 de la mesa les quedan menos
          caminos para enlazarse. Fíjate en qué valores escasean y úsalos mientras todavía conecten.
        </p>
        <h3>Saca del mazo solo cuando no quede otra</h3>
        <p>
          El mazo de 16 cartas es tu salvavidas. Cada carta que ahorras es un golpe menos si despejas la mesa, así que saca
          solo cuando ninguna de las siete cartas disponibles se pueda jugar.
        </p>
        <h3>Vuelve a jugar con Deshacer</h3>
        <p>
          Cuando una partida acaba con cartas en la mesa, deshaz hasta una elección anterior y prueba el otro camino. En un
          juego abierto como el Golf, es la forma más rápida de aprender cuánto hay que mirar hacia delante.
        </p>

        <h2>El Golf, el juego de cartas y sus parientes</h2>
        <p>
          El Solitario Golf no es el mismo juego que el Golf de cartas para varios jugadores, en el que cada uno tiene una
          cuadrícula de cuatro o seis cartas y las cambia por otras bajas. El solitario es un clásico de una sola persona, y
          comparte su regla de una carta arriba o abajo con el{" "}
          <Link href={p("/tripeaks-solitaire")}>Solitario TriPeaks</Link>, que esconde casi todas sus cartas boca abajo en
          tres picos, y con el Agujero Negro, en el que las cartas de abanicos de tres se juegan sobre un único montón
          central.
        </p>

        <h2>Otros juegos para probar</h2>
        <p>
          Para otro juego abierto en el que planificar da frutos, prueba <Link href={p("/freecell")}>Carta Blanca
          (FreeCell)</Link>, o despeja una pirámide de cartas por parejas que suman 13 en el{" "}
          <Link href={p("/pyramid-solitaire")}>Solitario Pirámide</Link>.
        </p>
      </>
    ),
  },
};
