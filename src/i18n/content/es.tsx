import Link from "next/link";
import GuideFigure from "@/components/GuideFigure";
import ContactForm from "@/components/ContactForm";
import { withRef } from "@/lib/ref";
import { localePath } from "../locales";
import type { Content } from "./types";

/**
 * Spanish pages. Written for how Spanish speakers search, not word for word from English:
 * "solitario" (not "Klondike") on the home page, "Solitario Spider", FreeCell with its old
 * Windows name "Carta Blanca", Spades as "Picas" and Hearts as "Corazones". Neutral Spanish
 * with tú, and the card terms used in i18n/ui.ts: mazo, descarte, bases, columnas, palos, bazas.
 */
const p = (path: string) => localePath("es", path);

export const es: Content = {
  "/": {
    title: "Solitario 1 carta (Turn 1) – Klondike clásico",
    description:
      "Solitario clásico robando 1 carta (Solitaire Turn 1 o Draw 1) sobre un tapete verde a pantalla completa, sin distracciones. Deshacer ilimitado y pistas, gratis.",
    name: "Solitario 1 carta (Klondike Turn 1)",
    faq: [
      {
        q: "¿El Solitario es lo mismo que el Klondike?",
        a: "Sí. Klondike es el nombre propio del juego que casi todo el mundo llama simplemente Solitario: siete columnas, un mazo del que robar y cuatro bases que completar. El Spider, el FreeCell y la Pirámide también son solitarios en sentido amplio, porque se juegan sin compañía, pero cada uno tiene sus propias reglas.",
      },
      {
        q: "¿Qué significa robar de 1 en 1?",
        a: "Que del mazo se pasa una sola carta cada vez al descarte. Así puedes alcanzar todas las cartas del mazo, por lo que es la forma más fácil y relajada de jugar. En el Solitario de 3 cartas se pasan tres a la vez y solo se puede jugar la de encima.",
      },
      {
        q: "¿Tiene solución cualquier partida de Solitario?",
        a: "No. Algunas partidas no se pueden ganar por bien que juegues, porque una carta que necesitas queda enterrada bajo otras que no se pueden mover. Robar de una en una con vueltas ilimitadas al mazo, como aquí, te da la mejor oportunidad.",
      },
      {
        q: "¿Cuántas veces puedo pasar por el mazo?",
        a: "Todas las que quieras. Al agotarse el mazo, un clic en su hueco devuelve el descarte boca abajo para otra vuelta.",
      },
      {
        q: "¿Vale cualquier carta para llenar una columna vacía?",
        a: "No. Únicamente un Rey, suelto o al frente de una escalera.",
      },
      {
        q: "¿Hay botón de deshacer?",
        a: "Sí, y es ilimitado. Puedes deshacer todos los movimientos hasta el principio de la partida. También funciona Ctrl+Z (o Cmd+Z en Mac).",
      },
      {
        q: "¿Puedo repetir la misma partida?",
        a: "Sí. Reiniciar vuelve a empezar la partida actual con las cartas en los mismos sitios, para que pruebes otra estrategia.",
      },
      {
        q: "¿Tengo que descargar algo o registrarme?",
        a: "No. El Solitario funciona en el navegador del ordenador, la tablet o el móvil, sin instalar nada y sin crear una cuenta.",
      },
    ],
    body: (
      <>
        <h1>Solitario clásico robando 1 carta</h1>
        <p className="lead">
          El Solitario robando 1 carta (Solitaire Turn 1 o Draw 1, en inglés) es el Klondike en su versión más tranquila: el mazo se pasa de una en una, así que todas las cartas quedan a tu alcance. Es el juego que muchos aprendimos en el primer ordenador de casa, aquí sobre un tapete verde que ocupa toda la pantalla, con cartas de diseño tradicional, vueltas ilimitadas y deshacer ilimitado. Sin prisas ni límite de tiempo.
        </p>
        <p>
          Arrastra una carta para moverla o haz clic en ella para mandarla al mejor sitio posible. Cuando el mazo se
          acabe y todas las cartas estén boca arriba, pulsa <strong>Terminar solo</strong> y el resto subirán solas a
          las bases. ¿Quieres más dificultad? Pásate al <Link href={p("/solitaire-turn-3")}>Solitario de 3 cartas</Link>.
        </p>

        <h2>Cómo jugar al Solitario</h2>
        <h3>Objetivo</h3>
        <p>
          Lleva las 52 cartas a las cuatro <strong>bases</strong> de arriba a la derecha. Cada base es de un palo y se
          construye en orden, del As al Rey. Ganas cuando las cuatro bases están completas.
        </p>
        <h3>Preparación</h3>
        <p>
          Las cartas se reparten en siete <strong>columnas</strong>. La primera tiene una carta, la segunda dos, y así
          hasta siete. En cada columna solo se ve la última carta; las demás esperan boca abajo. Las 24 cartas restantes forman el{" "}
          <strong>mazo</strong>, arriba a la izquierda.
        </p>
        <GuideFigure name="solitaire-layout" locale="es" />
        <h3>Reglas</h3>
        <ul>
          <li>En las columnas, se baja en orden <strong>descendente</strong> y <strong>alternando colores</strong>: un 7 rojo sobre un 8 negro, un 6 negro sobre ese 7 rojo.</li>
          <li>Puedes mover una carta boca arriba o una escalera entera, siempre que su primera carta encaje donde la pones.</li>
          <li>Al quitar las cartas que tapan una carta boca abajo, esta se da la vuelta.</li>
          <li>Una columna vacía solo admite un Rey, suelto o encabezando una escalera.</li>
          <li>Haz clic en el mazo para pasar una carta al <strong>descarte</strong>. La carta de encima del descarte se puede jugar en las columnas o en una base.</li>
          <li>Cuando el mazo se vacía, haz clic en él para dar la vuelta al descarte. Las vueltas son ilimitadas.</li>
          <li>Las bases suben <strong>por palo</strong>, empezando por el As. También puedes recuperar una carta de una base si la necesitas en las columnas.</li>
        </ul>
        <h3>Controles</h3>
        <ul>
          <li><strong>Nueva partida</strong> reparte cartas nuevas. <strong>Reiniciar</strong> vuelve a empezar esta misma partida.</li>
          <li><strong>Deshacer</strong> anula el último movimiento, tantas veces como quieras (Ctrl+Z / Cmd+Z).</li>
          <li><strong>Pista</strong> te señala un movimiento útil cuando no sabes qué hacer.</li>
          <li>El icono del altavoz activa y desactiva el sonido.</li>
        </ul>

        <h2>Consejos rápidos</h2>
        <ol>
          <li><strong>Destapa primero las cartas boca abajo.</strong> Si dos jugadas parecen iguales, elige la que descubre una carta.</li>
          <li><strong>Antes de vaciar una columna, ten un Rey a mano.</strong> Solo un Rey puede llenar ese hueco.</li>
          <li><strong>No subas cartas a las bases con prisa.</strong> Las cartas altas pueden ser más útiles en las columnas.</li>
          <li><strong>Usa Deshacer para explorar.</strong> Prueba una opción y deshazla si no lleva a nada.</li>
        </ol>

        <h2>Solitario de 1 carta o de 3 cartas</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 carta</th><th>3 cartas</th></tr>
          </thead>
          <tbody>
            <tr><td>Cartas que se pasan del mazo</td><td>Una cada vez</td><td>Tres a la vez, solo se juega la de encima</td></tr>
            <tr><td>Cartas del mazo a tu alcance</td><td>Todas</td><td>Una de cada tres, hasta que juegas alguna</td></tr>
            <tr><td>Dificultad</td><td>Más fácil y relajado</td><td>Más difícil, exige planificar</td></tr>
            <tr><td>Ideal para</td><td>Principiantes y partidas rápidas</td><td>Jugadores con experiencia y el reto clásico</td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/solitaire-turn-3": {
    title: "Solitario 3 cartas (Turn 3) – Juega gratis",
    description:
      "Juega gratis al Solitario de 3 cartas (Solitaire Turn 3 o Draw 3): la forma clásica y más difícil de jugar, con deshacer ilimitado y sin registro.",
    name: "Solitario 3 cartas (Klondike robando tres)",
    faq: [
      {
        q: "¿Qué es el Solitario de 3 cartas?",
        a: "Es el Solitario clásico (Klondike) en el que el mazo se pasa al descarte de tres en tres. Solo se puede jugar la carta de encima, así que las de debajo quedan fuera de tu alcance hasta que juegas la que las tapa.",
      },
      {
        q: "¿Es más difícil que robar de una en una?",
        a: "Sí, bastante. Robando de una en una puedes alcanzar todas las cartas del mazo. Con 3 cartas solo alcanzas una de cada tres en cada vuelta, salvo que al jugar una carta cambie el orden. Por eso más partidas se atascan y hay que planificar con más antelación.",
      },
      {
        q: "¿Robar 3 es lo mismo que Solitario de 3 cartas?",
        a: "Sí. Solitario de 3 cartas, robar 3, Klondike de 3 y, en inglés, Turn 3 o Draw 3 son nombres distintos para la misma regla: se pasan tres cartas del mazo cada vez.",
      },
      {
        q: "¿Cuántas vueltas al mazo puedo dar?",
        a: "Ilimitadas. Cuando el mazo se vacía, haz clic en su hueco para dar la vuelta al descarte y volver a recorrerlo.",
      },
      {
        q: "¿Por qué ha cambiado el orden de las cartas del mazo?",
        a: "Porque has jugado una carta del descarte. Cada carta que sacas cambia qué cartas quedan arriba en la siguiente vuelta. Esa es la clave del Solitario de 3 cartas: jugar una carta del descarte puede poner a tu alcance otra distinta la próxima vez.",
      },
      {
        q: "¿El Solitario de Windows era de 1 o de 3 cartas?",
        a: "El Solitario original de Windows robaba 3 cartas por defecto, con la opción de robar 1. Por eso mucha gente considera el de 3 cartas el Solitario «de verdad».",
      },
      {
        q: "¿Puedo deshacer movimientos?",
        a: "Sí. Deshacer es ilimitado, también al pasar cartas del mazo, así que puedes volver atrás y probar otro camino. También funciona Ctrl+Z o Cmd+Z.",
      },
    ],
    body: (
      <>
        <h1>Juega al Solitario de 3 cartas online</h1>
        <p className="lead">
          El Solitario de 3 cartas (Solitaire Turn 3 o Draw 3, en inglés) es la forma tradicional de jugar: el mazo se pasa de tres en tres y solo se puede
          jugar la carta de encima. Es la versión con la que mucha gente creció en Windows, y la que premia la
          paciencia y la planificación.
        </p>
        <p>
          La mesa, las reglas y los controles son los mismos que en el{" "}
          <Link href={p("/")}>Solitario de 1 carta</Link>. Solo cambia el mazo, pero la diferencia es enorme.
        </p>

        <h2>Cómo jugar al Solitario de 3 cartas</h2>
        <h3>Objetivo</h3>
        <p>Completa las cuatro bases por palo, del As al Rey, con las 52 cartas.</p>
        <h3>Preparación</h3>
        <p>
          Siete columnas de una a siete cartas, con solo la última de cada una boca arriba. Las otras 24 cartas forman
          el mazo.
        </p>
        <h3>Reglas</h3>
        <ul>
          <li>Haz clic en el mazo para pasar <strong>tres cartas</strong> al descarte. Se abren en abanico para que veas las tres, pero solo se puede jugar la de encima (la de la derecha).</li>
          <li>Al jugar la carta de encima, la de debajo pasa a estar disponible, y así sucesivamente.</li>
          <li>Si quedan menos de tres cartas en el mazo, se pasan las que haya.</li>
          <li>Cuando el mazo se vacía, haz clic en él para dar la vuelta al descarte. Las vueltas son ilimitadas.</li>
          <li>Todo lo demás es el Klondike clásico: en las columnas se baja alternando colores, solo los Reyes van a columnas vacías y las bases suben por palo desde el As.</li>
        </ul>
        <GuideFigure name="solitaire-turn-3-waste" locale="es" />

        <h2>Estrategia para el Solitario de 3 cartas</h2>
        <ol>
          <li><strong>Memoriza el mazo en la primera vuelta.</strong> Fíjate en qué cartas quedan arriba de cada grupo de tres. Si el orden no cambia, saldrán las mismas la próxima vez.</li>
          <li><strong>Jugar del descarte cambia el orden.</strong> Cada carta que sacas del descarte desplaza los grupos de tres en la siguiente vuelta. Eso puede subir una carta enterrada que necesitas, o esconder otra que te hacía falta.</li>
          <li><strong>Cuenta antes de jugar.</strong> Si la carta que buscas es la segunda de su grupo, jugar una carta del descarte antes en esa vuelta puede dejarla arriba.</li>
          <li><strong>Destapa primero las columnas.</strong> Como en el de 1 carta, descubrir cartas boca abajo suele valer más que cualquier otra jugada.</li>
          <li><strong>Deja opciones en las columnas.</strong> Guardar una carta en las columnas en lugar de subirla a la base puede dar sitio a una carta del descarte, lo que además reordena el mazo.</li>
          <li><strong>Deshacer es tu aliado.</strong> Con 3 cartas, los pequeños errores se pagan caros. Prueba un camino y vuelve atrás si te atascas.</li>
        </ol>

        <h2>¿Es muy difícil el Solitario de 3 cartas?</h2>
        <p>
          Es un salto claro respecto al de 1 carta. En cada vuelta, dos de cada tres cartas del mazo quedan ocultas, así
          que puedes atascarte aunque la carta que necesitas esté en el mazo. Ganarás menos partidas que robando de una
          en una, y cada victoria se sentirá merecida. Es el mismo rompecabezas con menos información y más
          planificación.
        </p>

        <h2>3 cartas frente a 1 carta</h2>
        <table className="compare">
          <thead>
            <tr><th></th><th>3 cartas</th><th>1 carta</th></tr>
          </thead>
          <tbody>
            <tr><td>Cartas que se pasan del mazo</td><td>Tres, se juega la de encima</td><td>Una</td></tr>
            <tr><td>Cartas del mazo a tu alcance</td><td>Una de cada tres, y cambia al jugar</td><td>Todas</td></tr>
            <tr><td>Dificultad</td><td>Difícil</td><td>Más fácil</td></tr>
            <tr><td>Jugar</td><td>Estás aquí</td><td><Link href={p("/")}>Solitario de 1 carta</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/spider-solitaire": {
    title: "Solitario Spider (Spider Solitaire) gratis",
    description:
      "Juega gratis al Solitario Spider (Spider Solitaire) online: el clásico de 1 palo, y también 2 y 4 palos. Escaleras del Rey al As, deshacer y pistas.",
    name: "Solitario Spider",
    faq: [
      {
        q: "¿Es fácil el Spider de 1 palo?",
        a: "Es la versión más fácil del Spider. Las 104 cartas son de picas, así que toda carta que encaja por número es también del palo correcto, y la mayoría de las partidas se pueden ganar jugando con cuidado.",
      },
      {
        q: "¿Cómo se gana al Solitario Spider?",
        a: "Formando en las columnas ocho escaleras completas, del Rey al As. Cada escalera terminada sale de la mesa, y cuando han salido las ocho, ganas.",
      },
      {
        q: "¿Por qué no puedo repartir más cartas?",
        a: "Todas las columnas necesitan al menos una carta antes de repartir del mazo. Mueve una carta o una escalera a la columna vacía y luego reparte.",
      },
      {
        q: "¿Puede ir cualquier carta a una columna vacía?",
        a: "Sí. A diferencia del Solitario clásico, en el Spider puedes poner cualquier carta o escalera en una columna vacía, no solo un Rey.",
      },
      {
        q: "¿Se puede deshacer sin límite?",
        a: "Sí. Deshacer anula tantos movimientos como quieras, también los repartos del mazo. Ctrl+Z (o Cmd+Z) también funciona.",
      },
    ],
    body: (
      <>
        <h1>Juega al Solitario Spider gratis online</h1>
        <p className="lead">
          El Solitario Spider (Spider Solitaire) se juega con dos barajas y diez columnas. Forma escaleras del Rey al As y cada escalera
          completa sale volando de la mesa. Esta es la versión de 1 palo, la mejor para empezar. ¿Quieres más? Prueba
          con <Link href={p("/spider-solitaire-2-suits")}>2 palos</Link> o{" "}
          <Link href={p("/spider-solitaire-4-suits")}>4 palos</Link>.
        </p>

        <h2>Cómo jugar al Solitario Spider</h2>
        <h3>Objetivo</h3>
        <p>Forma ocho escaleras completas, del Rey al As de un mismo palo. Despeja las ocho y ganas.</p>
        <h3>Preparación</h3>
        <p>
          Se reparten 104 cartas en diez columnas: seis cartas en cada una de las cuatro primeras y cinco en las demás,
          con solo la de arriba boca arriba. Las otras 50 cartas esperan en el mazo, en cinco repartos de diez.
        </p>
        <GuideFigure name="spider-layout" locale="es" />
        <h3>Reglas</h3>
        <ul>
          <li>Pon cualquier carta sobre otra de un valor más alto: un 6 sobre un 7.</li>
          <li>Una escalera solo se mueve entera si es toda del mismo palo y está en orden. En el Spider de 1 palo, todas lo cumplen.</li>
          <li>Cualquier carta o escalera puede ir a una columna vacía.</li>
          <li>Cuando una carta boca abajo queda al descubierto, se da la vuelta.</li>
          <li>¿Sin movimientos? Haz clic en el mazo para repartir una carta en cada columna. Antes, todas las columnas necesitan una carta.</li>
          <li>Una escalera completa del Rey al As sale de la mesa automáticamente.</li>
        </ul>
        <h3>Controles</h3>
        <ul>
          <li>Arrastra una carta o una escalera, o haz clic en ella para mandarla al mejor sitio.</li>
          <li><strong>Deshacer</strong> es ilimitado, <strong>Pista</strong> te muestra una buena jugada y <strong>Reiniciar</strong> repite la misma partida.</li>
        </ul>

        <h2>Consejos rápidos</h2>
        <ol>
          <li><strong>Destapa primero las cartas ocultas.</strong> Son las que te bloquean.</li>
          <li><strong>Vacía una columna pronto.</strong> Es el espacio más valioso del juego.</li>
          <li><strong>Ordena antes de cada reparto.</strong> Las cartas nuevas caen sobre todas las columnas, así que termina antes tus jugadas.</li>
        </ol>

        <h2>¿1 palo, 2 palos o 4 palos?</h2>
        <p>
          Las reglas no cambian; solo cambia el número de palos. Con 1 palo, toda carta que encaja es también del palo
          correcto. Con 2 o 4 palos puedes seguir poniendo una carta sobre cualquier otra más alta, pero solo las
          escaleras de un mismo palo se mueven juntas y salen de la mesa, así que tienes que ir separando los palos.
        </p>
        <table className="compare">
          <thead>
            <tr><th></th><th>1 palo</th><th>2 palos</th><th>4 palos</th></tr>
          </thead>
          <tbody>
            <tr><td>Dificultad</td><td>Fácil a media</td><td>Exigente</td><td>Difícil</td></tr>
            <tr><td>Jugar</td><td>Esta página</td><td><Link href={p("/spider-solitaire-2-suits")}>Spider 2 palos</Link></td><td><Link href={p("/spider-solitaire-4-suits")}>Spider 4 palos</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/spider-solitaire-2-suits": {
    title: "Spider 2 palos (2 Suits) – Solitario gratis",
    description:
      "Juega gratis al Solitario Spider de 2 palos (Spider Solitaire 2 Suits): picas y corazones, dos barajas y escaleras del Rey al As. Deshacer y pistas.",
    name: "Solitario Spider 2 palos",
    faq: [
      {
        q: "¿Qué es el Spider de 2 palos?",
        a: "Es el Spider jugado solo con picas y corazones: 52 cartas de cada palo. Las reglas son las del Spider de 1 palo, pero solo las escaleras de un mismo palo se mueven juntas y salen de la mesa.",
      },
      {
        q: "¿Es mucho más difícil que el de 1 palo?",
        a: "Sí. La mitad de las veces, la carta que encaja por número es del palo equivocado, así que las escaleras se mezclan y hay que ordenarlas. Para muchos jugadores, 2 palos es el nivel más satisfactorio: difícil, pero muy ganable.",
      },
      {
        q: "¿Puedo poner un corazón sobre una pica?",
        a: "Sí, cualquier carta puede ir sobre otra de un valor más alto. Pero una escalera mezclada no se puede mover entera, y solo sale de la mesa una escalera del Rey al As de un solo palo.",
      },
      {
        q: "¿Cuántas escaleras necesito para ganar?",
        a: "Ocho: cuatro escaleras completas de picas y cuatro de corazones.",
      },
    ],
    body: (
      <>
        <h1>Solitario Spider de 2 palos</h1>
        <p className="lead">
          El Spider de 2 palos (Spider Solitaire 2 Suits) es el siguiente paso después del de 1 palo: picas y corazones, dos barajas y diez columnas. Puedes seguir
          poniendo cualquier carta sobre otra de un valor más alto, pero solo las escaleras del mismo palo se mueven
          juntas, así que el juego consiste en mantener los palos ordenados.
        </p>

        <h2>Cómo jugar al Spider de 2 palos</h2>
        <h3>Objetivo</h3>
        <p>Forma ocho escaleras del Rey al As, cada una toda de picas o toda de corazones. Cada escalera completa sale de la mesa.</p>
        <h3>Preparación</h3>
        <p>
          Se reparten 104 cartas (52 picas y 52 corazones) en diez columnas: 54 en la mesa, con la carta de arriba de
          cada columna boca arriba, y 50 en el mazo para cinco repartos de diez.
        </p>
        <h3>Reglas</h3>
        <ul>
          <li>Pon cualquier carta sobre otra de un valor más alto, sea del palo que sea.</li>
          <li>Solo puedes mover una escalera si es de un mismo palo y está en orden.</li>
          <li>Cualquier carta o escalera puede ir a una columna vacía.</li>
          <li>Reparte del mazo cuando te atasques; antes, todas las columnas necesitan una carta.</li>
          <li>Una escalera completa del Rey al As de un solo palo sale de la mesa automáticamente.</li>
        </ul>

        <h2>Consejos para 2 palos</h2>
        <ol>
          <li><strong>Construye en el mismo palo siempre que puedas.</strong> Un corazón sobre un corazón se podrá volver a mover; un corazón sobre una pica no se mueve como parte de una escalera.</li>
          <li><strong>Usa las columnas vacías para ordenar.</strong> Aparca cartas en una columna vacía para deshacer una escalera mezclada.</li>
          <li><strong>Acepta una jugada mezclada si destapa una carta.</strong> Descubrir cartas ocultas suele compensar una escalera desordenada.</li>
          <li><strong>Deshaz sin miedo.</strong> Explora una jugada y vuelve atrás si no sale bien.</li>
        </ol>


        <h2>Cuándo repartir del mazo</h2>
        <p>
          El mazo guarda cinco repartos de diez cartas, una en cada columna, y el contador Repartos indica cuántos
          quedan. Un reparto puede enterrar una escalera que estabas formando, así que haz antes todas las jugadas
          útiles: destapa cartas ocultas, une escaleras del mismo palo y llena cualquier columna vacía, porque no se
          puede repartir mientras haya una.
        </p>

        <h2>Otros Spider</h2>
        <p>
          El de 2 palos es el término medio de los tres Spider: un salto claro desde el de 1 palo, sin los choques de palos constantes del de 4.
          ¿Nuevo en el Spider? Empieza con <Link href={p("/spider-solitaire")}>1 palo</Link>. ¿Quieres la versión más
          difícil? Prueba el <Link href={p("/spider-solitaire-4-suits")}>Solitario Spider de 4 palos</Link>.
        </p>
      </>
    ),
  },

  "/spider-solitaire-4-suits": {
    title: "Spider 4 palos (4 Suits) – Solitario gratis",
    description:
      "Juega gratis al Solitario Spider de 4 palos (Spider Solitaire 4 Suits), el más difícil: los cuatro palos y dos barajas. Deshacer ilimitado y pistas.",
    name: "Solitario Spider 4 palos",
    faq: [
      {
        q: "¿Qué dificultad tiene el Spider de 4 palos?",
        a: "Es el más difícil de los tres Spider: más que el de 2 palos y mucho más que el de 1. Casi siempre, la carta que encaja por número es de otro palo, así que las escaleras se bloquean. Los jugadores expertos ganan una buena parte de las partidas, pero ni mucho menos todas.",
      },
      {
        q: "¿Se pueden ganar todas las partidas de Spider de 4 palos?",
        a: "No. Algunas partidas no tienen solución, aunque con deshacer ilimitado se pueden ganar muchas más de las que imaginas.",
      },
      {
        q: "¿En qué se diferencia del Spider de 1 palo?",
        a: "Solo en las cartas. El Spider de 4 palos usa dos barajas normales; el de 1 palo usa 104 picas. Las reglas son las mismas, pero solo las escaleras de un mismo palo se mueven juntas y salen de la mesa.",
      },
      {
        q: "¿Cuántas escaleras necesito para ganar?",
        a: "Ocho escaleras completas, dos de cada palo.",
      },
    ],
    body: (
      <>
        <h1>Solitario Spider de 4 palos</h1>
        <p className="lead">
          El Spider de 4 palos (Spider Solitaire 4 Suits) es el reto completo: dos barajas normales, los cuatro palos y diez columnas. Cada movimiento cuenta, y ganar una
          partida de Spider de 4 palos es para estar orgulloso.
        </p>

        <h2>Cómo jugar al Spider de 4 palos</h2>
        <h3>Objetivo</h3>
        <p>Forma ocho escaleras del Rey al As, cada una de un solo palo. Cada escalera completa sale de la mesa.</p>
        <h3>Preparación</h3>
        <p>
          Dos barajas mezcladas: 54 cartas en diez columnas con la de arriba boca arriba, y 50 en el mazo para cinco
          repartos de diez.
        </p>
        <h3>Qué cambia con cuatro palos</h3>
        <p>
          Las reglas son las del <Link href={p("/spider-solitaire-2-suits")}>Spider de 2 palos</Link>: cualquier carta va sobre otra de un valor más alto y cualquier carta o escalera puede ocupar una columna vacía. Lo que cambia es la baraja. Con dos barajas normales, tres de cada cuatro cartas que encajan por número son de otro palo, así que las escaleras mezcladas se acumulan enseguida. No se pueden mover enteras, y solo sale de la mesa una escalera del Rey al As de un mismo palo.
        </p>

        <h2>Consejos para 4 palos</h2>
        <ol>
          <li><strong>Las columnas vacías lo son todo.</strong> Con cuatro palos las necesitarás para deshacer escaleras mezcladas. Consigue una pronto y úsala como espacio de trabajo.</li>
          <li><strong>Prioriza el mismo palo.</strong> Si dos cartas encajan, elige siempre la del mismo palo.</li>
          <li><strong>No repartas demasiado pronto.</strong> Cada reparto entierra tus columnas bajo diez cartas nuevas. Haz antes todas las jugadas útiles.</li>
          <li><strong>Piensa varias jugadas por delante y deshaz.</strong> Con deshacer ilimitado, el Spider de 4 palos deja de ser cuestión de suerte y se convierte en un rompecabezas.</li>
        </ol>


        <h2>Un plan para ganar al Spider de 4 palos</h2>
        <ol>
          <li><strong>Apertura:</strong> destapa todas las cartas ocultas que puedas y busca una columna vacía antes del primer reparto.</li>
          <li><strong>Medio juego:</strong> usa las columnas vacías para deshacer escaleras mezcladas y rehacerlas por palo.</li>
          <li><strong>Antes de cada reparto:</strong> deja las escaleras mezcladas donde menos estorben, porque van a caer diez cartas nuevas encima.</li>
          <li><strong>Final:</strong> cuando se acaba el mazo, cada escalera que completas libera espacio. Termina primero los palos que estén más cerca de completarse.</li>
        </ol>

        <h2>Otros Spider</h2>
        <p>
          ¿Buscas algo más suave? Juega con <Link href={p("/spider-solitaire-2-suits")}>2 palos</Link> o al clásico{" "}
          <Link href={p("/spider-solitaire")}>Spider de 1 palo</Link>.
        </p>
      </>
    ),
  },

  "/freecell": {
    title: "Carta Blanca (FreeCell) – Solitario gratis",
    description:
      "Juega gratis a Carta Blanca (FreeCell), el solitario de Windows: 52 cartas boca arriba, cuatro celdas libres y casi todas las partidas ganables. Sin registro.",
    name: "Carta Blanca (FreeCell)",
    faq: [
      {
        q: "¿Carta Blanca y FreeCell son el mismo juego?",
        a: "Sí. Carta Blanca es el nombre que tenía el FreeCell en las versiones en español de Windows. Las reglas son exactamente las mismas.",
      },
      {
        q: "¿Se pueden ganar todas las partidas de FreeCell?",
        a: "Casi todas. Prácticamente cualquier partida se puede ganar con el plan adecuado; de las 32.000 partidas originales de Microsoft, solo una no se ha resuelto nunca.",
      },
      {
        q: "¿Cuántas cartas puedo mover a la vez?",
        a: "Tantas como podrías mover una a una usando las celdas libres y columnas vacías: (celdas libres + 1) × 2 por cada columna vacía. Zolitaire te deja arrastrar la escalera entera cuando cabe.",
      },
      {
        q: "¿Qué va en una celda libre?",
        a: "Cualquier carta suelta. Las celdas libres son aparcamientos temporales: usa una para llegar a la carta de debajo y luego juega la carta aparcada.",
      },
      {
        q: "¿Por qué suben solas las cartas a las bases?",
        a: "Las cartas se suben automáticamente cuando ya no pueden hacer falta en las columnas. Te ahorra clics sin costarte nunca una jugada.",
      },
      {
        q: "¿Puedo jugar al FreeCell con menos celdas libres?",
        a: "Sí. Las pestañas de encima de la mesa cambian entre 4, 3, 2 y 1 celdas libres. Las reglas no varían, pero cada celda que quitas hace el juego más difícil.",
      },
      {
        q: "¿El FreeCell es lo mismo que el Solitario?",
        a: "Es un solitario, pero distinto del Klondike: todas las cartas están boca arriba, no hay mazo y tienes cuatro celdas libres. Depende casi por completo de la habilidad.",
      },
    ],
    body: (
      <>
        <h1>Juega a Carta Blanca (FreeCell) gratis online</h1>
        <p className="lead">
          Carta Blanca (FreeCell), como se llamaba en Windows, es el solitario en el que no hay nada oculto. Las 52
          cartas se reparten boca arriba y cuatro celdas libres te dan margen de maniobra. Casi todas las partidas se
          pueden ganar, así que cada una es un rompecabezas con solución.
        </p>

        <h2>Cómo jugar al FreeCell</h2>
        <h3>Objetivo</h3>
        <p>Lleva las 52 cartas a las cuatro bases, por palo y del As al Rey.</p>
        <h3>Preparación</h3>
        <p>
          Todas las cartas se reparten boca arriba en ocho columnas, siete en las cuatro primeras y seis en las demás.
          Las cuatro celdas libres y las cuatro bases empiezan vacías.
        </p>
        <GuideFigure name="freecell-layout" locale="es" />
        <h3>Reglas</h3>
        <ul>
          <li>En las columnas se baja alternando colores: un 8 rojo sobre un 9 negro.</li>
          <li>Cualquier carta suelta puede ir a una celda libre vacía.</li>
          <li>Cualquier carta o escalera puede ir a una columna vacía.</li>
          <li>Las bases suben por palo, del As al Rey.</li>
          <li>Puedes mover una escalera de golpe si tienes suficientes celdas libres y columnas vacías para moverla carta a carta.</li>
        </ul>
        <h3>Controles</h3>
        <ul>
          <li>Arrastra las cartas o haz clic en una para mandarla al mejor sitio.</li>
          <li><strong>Deshacer</strong> es ilimitado, <strong>Pista</strong> sugiere una jugada y <strong>Reiniciar</strong> repite la partida.</li>
        </ul>

        <h2>Consejos rápidos</h2>
        <ol>
          <li><strong>Mira antes de mover.</strong> Localiza los Ases y planea cómo sacarlos.</li>
          <li><strong>Mantén las celdas libres vacías.</strong> Cada celda ocupada reduce a la mitad las escaleras que puedes mover.</li>
          <li><strong>Vacía una columna.</strong> Vale más que dos celdas libres.</li>
        </ol>

        <h2>¿Es difícil el FreeCell?</h2>
        <p>
          El FreeCell se aprende enseguida y tiene de las mejores probabilidades de victoria de todos los solitarios:
          casi todas las partidas se pueden ganar. Lo difícil es planificar. Una jugada descuidada al principio puede
          llenarte las celdas y dejarte sin salida. Si te gusta ese tipo de reto, prueba después el{" "}
          <Link href={p("/spider-solitaire-2-suits")}>Spider de 2 palos</Link>.
        </p>

        <h2>¿4, 3, 2 o 1 celdas libres?</h2>
        <p>
          El FreeCell clásico tiene cuatro celdas libres. Si quitas algunas, el mismo reparto se complica mucho: puedes
          mover menos cartas de golpe y tienes menos sitio para ordenar las columnas. Cambia de versión con las
          pestañas de encima de la mesa.
        </p>
        <table className="compare">
          <thead>
            <tr><th>Celdas libres</th><th>Dificultad</th><th>Jugar</th></tr>
          </thead>
          <tbody>
            <tr><td>4</td><td>Clásico: casi todas las partidas tienen solución</td><td>Esta página</td></tr>
            <tr><td>3</td><td>Algo más difícil, la mayoría se puede ganar</td><td><Link href={p("/freecell-3-cells")}>FreeCell 3 celdas</Link></td></tr>
            <tr><td>2</td><td>Difícil: muchas se ganan, pero no todas</td><td><Link href={p("/freecell-2-cells")}>FreeCell 2 celdas</Link></td></tr>
            <tr><td>1</td><td>Para expertos: muchas no tienen solución</td><td><Link href={p("/freecell-1-cell")}>FreeCell 1 celda</Link></td></tr>
          </tbody>
        </table>
      </>
    ),
  },

  "/freecell-3-cells": {
    title: "Carta Blanca 3 celdas (FreeCell 3 Cells)",
    description:
      "Juega gratis a Carta Blanca con 3 celdas libres (FreeCell 3 Cells): una celda menos que el clásico y cada jugada pesa más. Deshacer ilimitado y pistas.",
    name: "Carta Blanca 3 celdas (FreeCell)",
    faq: [
      {
        q: "¿Qué tan difícil es el FreeCell con 3 celdas libres?",
        a: "Solo un poco más que el clásico. La mayoría de las partidas siguen teniendo solución, pero el margen de maniobra se reduce y un error en la apertura sale más caro.",
      },
      {
        q: "¿Por qué puedo mover menos cartas de golpe?",
        a: "Porque una escalera pasa por las celdas libres carta a carta. Con tres celdas y ninguna columna vacía mueves hasta cuatro cartas, y cada carta que aparcas en una celda rebaja esa cifra.",
      },
      {
        q: "¿Las partidas con 3 celdas cuentan aparte?",
        a: "Sí. Cada versión del FreeCell guarda sus propias partidas jugadas y ganadas, así que tu historial del clásico queda intacto.",
      },
      {
        q: "¿Puedo volver a jugar con 4 celdas?",
        a: "Claro. Con las pestañas de encima de la mesa pasas cuando quieras entre 4, 3, 2 y 1 celdas libres.",
      },
    ],
    body: (
      <>
        <h1>Carta Blanca 3 celdas (FreeCell 3 Cells)</h1>
        <p className="lead">
          Es la Carta Blanca (FreeCell) de siempre, pero con una celda libre menos. Resulta el escalón más suave por
          encima del original: casi todos los repartos se pueden ganar, aunque ya no hay sitio para jugadas a la
          ligera, y hacia la mitad de la partida notarás la celda que falta.
        </p>

        <h2>En qué se diferencia del FreeCell clásico</h2>
        <p>
          El reparto, las ocho columnas y todas las reglas son idénticos a los del FreeCell de cuatro celdas; solo
          cambia que tienes tres. Parece poca cosa, pero esa celda decide el largo de las escaleras que puedes mover
          de una vez. ¿Es tu primera partida? Las reglas están en la página de{" "}
          <Link href={p("/freecell")}>Carta Blanca (FreeCell)</Link>.
        </p>

        <h2>¿Cuántas cartas mueves de golpe con 3 celdas?</h2>
        <p>
          Una escalera se mueve entera solo si podrías trasladarla carta a carta usando tus celdas libres y columnas
          vacías. Con las 3 celdas despejadas, este es el máximo que puedes pasar a otra columna:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Columnas vacías</th><th>Cartas que puedes mover</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>4</td></tr>
            <tr><td>1</td><td>8</td></tr>
            <tr><td>2</td><td>16</td></tr>
            <tr><td>3</td><td>32</td></tr>
          </tbody>
        </table>
        <p>Cada carta que ocupa una celda reduce estas cifras.</p>

        <h2>Estrategia con 3 celdas</h2>
        <ol>
          <li><strong>Cuenta las celdas antes de cada movimiento largo.</strong> Sin columnas vacías, una escalera de cuatro cartas exige las tres celdas libres. Con una sola carta aparcada, ya no cabe.</li>
          <li><strong>No aparques una carta que no vayas a sacar pronto.</strong> En el clásico, una carta atascada en una celda molesta; aquí te quita un tercio del espacio.</li>
          <li><strong>Busca pronto una columna vacía.</strong> Duplica cualquier escalera que quieras mover y compensa de sobra la celda perdida.</li>
          <li><strong>Libera primero los Ases y los 2.</strong> Las cartas bajas enterradas en columnas largas son las que acaban llenando tus celdas: desentiérralas antes que nada.</li>
        </ol>

        <h2>¿Se puede ganar con 3 celdas?</h2>
        <p>
          La gran mayoría de los repartos con 3 celdas tienen solución. La diferencia con el clásico aparece a mitad
          de partida, cuando toca trasladar escaleras largas y la celda que falta obliga a partirlas en tramos más
          cortos. Si ya ganas al FreeCell normal sin apuros, este es el siguiente reto lógico.
        </p>

        <h2>Más versiones del FreeCell</h2>
        <p>
          Vuelve al <Link href={p("/freecell")}>FreeCell clásico</Link> con cuatro celdas libres o sube la dificultad
          con <Link href={p("/freecell-2-cells")}>2 celdas</Link> o <Link href={p("/freecell-1-cell")}>1 celda</Link>.
        </p>
      </>
    ),
  },

  "/freecell-2-cells": {
    title: "Carta Blanca 2 celdas (FreeCell 2 Cells) gratis",
    description:
      "FreeCell 2 Cells gratis online: Carta Blanca con solo 2 celdas libres, la mitad que el clásico. Una prueba real de planificación, con pistas y sin registro.",
    name: "Carta Blanca 2 celdas (FreeCell)",
    faq: [
      {
        q: "¿Todas las partidas de FreeCell con 2 celdas tienen solución?",
        a: "No. La mayoría exige un plan claro desde la primera jugada, y en algunas las cartas bajas están tan enterradas que no se pueden alcanzar con dos celdas, hagas lo que hagas.",
      },
      {
        q: "¿Cuál es la mejor apertura con 2 celdas?",
        a: "Busca la columna que puedas vaciar con menos jugadas, sobre todo si esconde Ases o 2. Una columna vacía al principio vale más que las dos celdas juntas.",
      },
      {
        q: "¿Cuántas cartas puedo mover a la vez con 2 celdas?",
        a: "Hasta tres si no tienes columnas vacías, seis con una columna vacía y doce con dos.",
      },
      {
        q: "¿Es más difícil con 2 celdas que con 3?",
        a: "Sí, y se nota bastante. Con tres celdas casi todo se puede ganar; con dos tienes que pensar muchas más jugadas por adelantado.",
      },
    ],
    body: (
      <>
        <h1>Carta Blanca 2 celdas (FreeCell 2 Cells)</h1>
        <p className="lead">
          Carta Blanca (FreeCell) con la mitad de aparcamiento. Con solo dos celdas libres, una mala salida no se
          arregla moviendo cartas de un lado a otro: hay que estudiar el reparto, elegir qué columna despejar primero
          y seguir un plan. Muchas partidas se pueden ganar, pero no todas.
        </p>

        <h2>Qué cambia respecto al FreeCell de 4 celdas</h2>
        <p>
          Salvo las celdas, todo es FreeCell clásico: el mismo reparto, las mismas ocho columnas y las mismas reglas.
          Pasar de cuatro celdas a dos te deja la mitad de espacio para ordenar y recorta las escaleras que puedes
          trasladar. Si aún no conoces el juego, repasa las reglas en{" "}
          <Link href={p("/freecell")}>Carta Blanca (FreeCell)</Link>.
        </p>

        <h2>Límite de cartas por movimiento con 2 celdas</h2>
        <p>
          Puedes mover una escalera completa siempre que pudieras hacerlo carta a carta a través de las celdas libres
          y las columnas vacías. Con 2 celdas sin ocupar, el máximo que pasa a otra columna es:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Columnas vacías</th><th>Cartas que puedes mover</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>3</td></tr>
            <tr><td>1</td><td>6</td></tr>
            <tr><td>2</td><td>12</td></tr>
            <tr><td>3</td><td>24</td></tr>
          </tbody>
        </table>
        <p>Si tienes alguna celda ocupada, estos números bajan.</p>

        <h2>Cómo jugar con 2 celdas</h2>
        <ol>
          <li><strong>Elige una columna para vaciar y no pares hasta conseguirlo.</strong> Con dos celdas, la columna vacía es tu verdadera mesa de trabajo: rinde más que ambas celdas juntas. Escoge la más corta o la que oculta más cartas bajas.</li>
          <li><strong>Guarda una celda libre todo lo que puedas.</strong> Con las dos llenas solo mueves cartas sueltas, y la partida puede bloquearse en pocas jugadas.</li>
          <li><strong>Forma escaleras largas solo donde no tengas que moverlas.</strong> Trasladar cinco cartas con dos celdas requiere una columna vacía, así que constrúyelas en columnas que se vayan a quedar quietas.</li>
          <li><strong>Deshaz a tiempo, no al final.</strong> Si las dos celdas están llenas y ninguna carta sube a las bases, vuelve a la jugada que ocupó la segunda celda y prueba otro camino.</li>
        </ol>

        <h2>¿Se puede ganar el FreeCell 2 Cells?</h2>
        <p>
          Con dos celdas el juego cambia de carácter: jugando con cuidado se ganan muchos repartos, pero otros no
          tienen salida porque falta espacio para rescatar las cartas clave. Es ideal si disfrutas trazando la partida
          entera desde el primer vistazo a la mesa.
        </p>

        <h2>Otras variantes de Carta Blanca</h2>
        <p>
          Juega al <Link href={p("/freecell")}>FreeCell clásico</Link> de cuatro celdas, baja un escalón con{" "}
          <Link href={p("/freecell-3-cells")}>3 celdas</Link> o atrévete con{" "}
          <Link href={p("/freecell-1-cell")}>1 celda</Link>.
        </p>
      </>
    ),
  },

  "/freecell-1-cell": {
    title: "Carta Blanca 1 celda (FreeCell 1 Cell)",
    description:
      "Carta Blanca con una sola celda (FreeCell 1 Cell), el FreeCell más difícil, para expertos. Mismo reparto y reglas. Juega gratis, sin descargas ni registro.",
    name: "Carta Blanca 1 celda (FreeCell)",
    faq: [
      {
        q: "¿Se puede ganar al FreeCell con 1 celda?",
        a: "Algunos repartos sí, jugando con muchísimo cuidado, pero bastantes no tienen solución. Es un desafío para jugadores con experiencia más que una partida para relajarse.",
      },
      {
        q: "¿Cuántas cartas muevo a la vez con 1 celda?",
        a: "Dos sin columnas vacías y cuatro con una. En cuanto la celda se llena, solo puedes mover cartas sueltas, salvo que tengas una columna vacía.",
      },
      {
        q: "¿Es la versión más difícil del FreeCell?",
        a: "De las cuatro que hay en Zolitaire, sí. La más fácil es el clásico de cuatro celdas, y después vienen 3, 2 y 1 celda.",
      },
      {
        q: "¿Por dónde empiezo si 1 celda me resulta demasiado?",
        a: "Prueba antes FreeCell 2 o 3 celdas desde las pestañas de encima de la mesa, y vuelve cuando las ganes con regularidad.",
      },
    ],
    body: (
      <>
        <h1>Carta Blanca 1 celda (FreeCell 1 Cell)</h1>
        <p className="lead">
          La Carta Blanca (FreeCell) más exigente: una única celda libre y ningún otro respiro. Casi cada jugada hay
          que pensarla de antemano, muchos repartos no tienen solución y ganar uno es todo un logro. Está pensada
          para quien domina el FreeCell clásico de memoria.
        </p>

        <h2>Diferencias con el FreeCell original</h2>
        <p>
          Reparto y reglas son los del FreeCell de toda la vida; lo único que cambia es el número de celdas, que baja
          de cuatro a una. Con una sola, ya no se trata de administrar el espacio, sino de encontrar el orden exacto
          de jugadas que mantenga ese hueco disponible. Las reglas completas están en{" "}
          <Link href={p("/freecell")}>Carta Blanca (FreeCell)</Link>.
        </p>

        <h2>Cartas que puedes mover con 1 celda</h2>
        <p>
          Una escalera solo se desplaza de una vez si cabría moverla carta por carta con la celda y las columnas
          vacías que tengas. Con la celda libre, estas son las cartas que puedes llevar a otra columna:
        </p>
        <table className="compare">
          <thead>
            <tr><th>Columnas vacías</th><th>Cartas que puedes mover</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>2</td></tr>
            <tr><td>1</td><td>4</td></tr>
            <tr><td>2</td><td>8</td></tr>
            <tr><td>3</td><td>16</td></tr>
          </tbody>
        </table>
        <p>Con la celda ocupada, los límites son menores.</p>

        <h2>Claves para ganar con 1 celda</h2>
        <ol>
          <li><strong>Usa la celda como un paso, no como almacén.</strong> Deja ahí una carta solo si te abre una jugada inmediata, y ten pensado cómo la vas a sacar.</li>
          <li><strong>Las columnas vacías lo son todo.</strong> Con una celda, una columna vacía es tu único espacio de trabajo real. La mayoría de las victorias llegan vaciando una pronto y conservándola.</li>
          <li><strong>Estudia el reparto completo antes de empezar.</strong> Localiza dónde están enterrados los Ases y los 2 y cuenta cuántas cartas tienen encima. Arranca por la columna que más libere.</li>
          <li><strong>Usa Deshacer para explorar.</strong> Sigue una línea de juego hasta el final y retrocede a la última decisión real. Con una celda, así es como se resuelven los repartos.</li>
        </ol>

        <h2>¿Tiene solución el FreeCell 1 Cell?</h2>
        <p>
          Es un rompecabezas para expertos. Algunos repartos se resuelven con un juego preciso, pero muchos no se
          pueden ganar por bien que juegues. Si después de varios intentos una partida parece imposible, puede que lo
          sea: empieza otra o calienta antes con 2 o 3 celdas.
        </p>

        <h2>Sigue jugando al FreeCell</h2>
        <p>
          Relájate con el <Link href={p("/freecell")}>FreeCell clásico</Link> y sus cuatro celdas, o prueba con{" "}
          <Link href={p("/freecell-3-cells")}>3 celdas</Link> y <Link href={p("/freecell-2-cells")}>2 celdas</Link>.
        </p>
      </>
    ),
  },

  "/pyramid-solitaire": {
    title: "Solitario Pirámide (Pyramid) – Juega gratis",
    description:
      "Juega gratis al Solitario Pirámide (Pyramid Solitaire): forma parejas que sumen 13 para despejar la pirámide, con 1, 3 o infinitas vueltas al mazo.",
    name: "Solitario Pirámide",
    faq: [
      {
        q: "¿Qué cartas suman 13?",
        a: "As (1) y Reina (12), 2 y Jota (11), 3 y 10, 4 y 9, 5 y 8, 6 y 7. El Rey vale 13 por sí solo y se retira sin pareja.",
      },
      {
        q: "¿Cuántas vueltas al mazo puedo dar?",
        a: "Tú eliges: 1 vuelta, 3 vueltas (la regla habitual) o ilimitadas, con las pestañas de encima de la mesa.",
      },
      {
        q: "¿Tengo que vaciar el mazo para ganar?",
        a: "No. Ganas en cuanto desaparecen las 28 cartas de la pirámide.",
      },
      {
        q: "¿Es difícil el Solitario Pirámide?",
        a: "Es uno de los solitarios más duros, sobre todo con una sola vuelta. Con vueltas ilimitadas se pueden ganar muchas más partidas.",
      },
      {
        q: "¿Se pueden ganar todas las partidas del Solitario Pirámide?",
        a: "No. En algunas partidas una carta acaba encima de las mismas cartas que necesita, juegues como juegues. Deshacer y más vueltas te ayudan a ganar más a menudo, pero no siempre.",
      },
    ],
    body: (
      <>
        <h1>Juega al Solitario Pirámide gratis online</h1>
        <p className="lead">
          El Solitario Pirámide (Pyramid Solitaire) es rápido, sencillo y sorprendentemente traicionero: retira parejas de cartas que sumen
          13 hasta hacer desaparecer la pirámide. Elige 1, 3 o infinitas vueltas al mazo.
        </p>

        <h2>Cómo jugar al Solitario Pirámide</h2>
        <h3>Objetivo</h3>
        <p>Retira las 28 cartas de la pirámide.</p>
        <h3>Preparación</h3>
        <p>
          Se reparten 28 cartas boca arriba en una pirámide de siete filas, cada carta montada sobre dos de la fila de
          abajo. Las otras 24 cartas forman el mazo.
        </p>
        <GuideFigure name="pyramid-layout" locale="es" />
        <h3>Reglas</h3>
        <ul>
          <li>Retira dos cartas libres que sumen 13. El As vale 1, la Jota 11 y la Reina 12.</li>
          <li>El Rey vale 13, así que se retira solo.</li>
          <li>Una carta de la pirámide está libre cuando ya no hay ninguna carta encima.</li>
          <li>Haz clic en el mazo para pasar una carta al descarte. La carta de encima del descarte puede emparejarse con una carta libre de la pirámide.</li>
          <li>Cuando se acaba el mazo, da la vuelta al descarte si te quedan vueltas.</li>
        </ul>
        <h3>Controles</h3>
        <ul>
          <li>Haz clic en dos cartas para emparejarlas, o arrastra una sobre la otra. Haz clic en un Rey para retirarlo.</li>
          <li><strong>Deshacer</strong> es ilimitado y <strong>Pista</strong> te muestra una pareja.</li>
        </ul>

        <h2>Consejos rápidos</h2>
        <ol>
          <li><strong>Elige parejas que liberen cartas nuevas.</strong> Una pareja de la pirámide vale más que una del descarte.</li>
          <li><strong>Trabaja los dos lados.</strong> Cada carta está sujeta por dos de debajo.</li>
          <li><strong>Recuerda el mazo.</strong> Sale en el mismo orden en cada vuelta.</li>
          <li><strong>Guarda una carta del descarte si puedes.</strong> Si la carta de la pirámide con la que empareja va a quedar libre pronto, espérala.</li>
        </ol>


        <h2>1 vuelta, 3 vueltas o ilimitadas</h2>
        <ul>
          <li><strong>1 vuelta:</strong> recorres el mazo una sola vez. La regla más estricta y la más difícil de ganar.</li>
          <li><strong>3 vueltas:</strong> el descarte se da la vuelta dos veces, para recorrer el mazo tres veces. La regla habitual.</li>
          <li><strong>Ilimitadas:</strong> da la vuelta al descarte tantas veces como quieras. La partida más relajada, y la mejor para aprender.</li>
        </ul>

        <h2>Por qué algunas partidas no se pueden ganar</h2>
        <p>
          La Pirámide es un juego de bloqueos ocultos. Una carta queda atascada para siempre cuando las cartas con las
          que empareja están debajo de ella: por ejemplo, un 6 encima de dos 7 cuando los otros dos 7 ya se han ido.
          Ninguna vuelta al mazo puede liberarlo. Por eso importa tanto el orden en que quitas las parejas: antes de
          retirar una, mira qué cartas destapa y si sus parejas siguen en juego.
        </p>

        <h2>Parejas que suman 13</h2>
        <table className="compare">
          <thead>
            <tr><th>Carta</th><th>Se empareja con</th></tr>
          </thead>
          <tbody>
            <tr><td>As (1)</td><td>Reina (12)</td></tr>
            <tr><td>2</td><td>Jota (11)</td></tr>
            <tr><td>3</td><td>10</td></tr>
            <tr><td>4</td><td>9</td></tr>
            <tr><td>5</td><td>8</td></tr>
            <tr><td>6</td><td>7</td></tr>
            <tr><td>Rey (13)</td><td>Se retira solo</td></tr>
          </tbody>
        </table>
        <p>
          ¿Te gusta emparejar? Prueba el <Link href={p("/mahjong")}>Mahjong Solitario</Link>. ¿Prefieres algo más rápido con picos de cartas? Juega al <Link href={p("/tripeaks-solitaire")}>Solitario TriPeaks</Link>, donde despejas tres picos con cartas una más alta o más baja.
        </p>
      </>
    ),
  },

  "/spades": {
    title: "Spades (Picas) – Juego de cartas gratis",
    description:
      "Juega gratis al Spades (Picas) online con un compañero contra dos rivales del ordenador. Apuesta, gana bazas y juega a 250 o 500 puntos. Sin registro.",
    name: "Spades (Picas)",
    faq: [
      {
        q: "¿Spades y Picas son el mismo juego?",
        a: "Sí. Spades es el nombre original en inglés y significa «picas», el palo que siempre es triunfo. En español se conoce con los dos nombres.",
      },
      {
        q: "¿Qué significa apostar 0?",
        a: "Apostar 0 (llamado Nil) es comprometerte a no ganar ninguna baza. Si lo consigues, tu equipo suma 100; si ganas aunque sea una, pierde 100.",
      },
      {
        q: "¿Qué son las bazas de más?",
        a: "Las bazas que gana tu equipo por encima de lo apostado (en inglés, bags). Cada una vale 1 punto, pero cada 10 bazas de más le cuestan a tu equipo 100 puntos.",
      },
      {
        q: "¿Quién es mi compañero?",
        a: "El jugador sentado enfrente. Con el botón Personajes puedes elegir quién se sienta en cada sitio.",
      },
      {
        q: "¿Puedo salir con una pica?",
        a: "Solo cuando las picas ya se han roto (alguien ha jugado una pica sobre otro palo), o cuando solo te quedan picas.",
      },
      {
        q: "¿Puedo jugar contra otras personas?",
        a: "Todavía no. Juegas con un compañero del ordenador contra dos rivales del ordenador.",
      },
      {
        q: "¿Cuántos puntos hacen falta para ganar al Spades?",
        a: "500 es la partida estándar; elige 250 para una más corta. Si los dos equipos pasan del objetivo en la misma mano, gana la puntuación más alta, y si hay empate se sigue jugando.",
      },
      {
        q: "¿Se puede apostar Blind Nil?",
        a: "No. El Blind Nil (apostar Nil antes de mirar tus cartas) es una regla de casa en algunas mesas. Aquí solo se juega el Nil normal.",
      },
    ],
    body: (
      <>
        <h1>Juega al Spades (Picas) gratis online</h1>
        <p className="lead">
          El Spades (Picas) es el clásico juego de cartas por parejas: apuesta cuántas bazas vais a ganar tu compañero y tú, y
          cúmplelo. Las picas siempre son triunfo. Juega con un compañero del ordenador contra dos rivales, a 250 o 500
          puntos.
        </p>

        <h2>Cómo jugar al Spades</h2>
        <h3>Objetivo</h3>
        <p>Ser el primer equipo en llegar a 500 puntos (o 250 en una partida rápida) cumpliendo vuestras apuestas.</p>

        <h3>Cartas y triunfo</h3>
        <p>
          Una baraja francesa de 52 cartas, 13 para cada jugador. El As es la carta más alta y el 2 la más baja. Las
          picas siempre son triunfo: cualquier pica gana a cualquier carta de otro palo.
        </p>

        <h3>La apuesta</h3>
        <ul>
          <li>Cada jugador recibe 13 cartas y apuesta cuántas bazas cree que ganará, de 0 a 13.</li>
          <li>Tu apuesta y la de tu compañero se suman y forman el contrato del equipo.</li>
          <li>Apostar 0 (Nil) es comprometerte a no ganar ninguna baza: +100 si lo consigues, −100 si no.</li>
        </ul>
        <h3>El juego</h3>
        <ul>
          <li>Sigue el palo de salida si puedes. Si no puedes, juega cualquier carta, incluida una pica.</li>
          <li>La pica más alta gana la baza; si no se ha jugado ninguna pica, la gana la carta más alta del palo de salida.</li>
          <li>No se puede salir con picas hasta que se hayan roto, salvo que solo tengas picas.</li>
        </ul>
        <h3>Puntuación</h3>
        <ul>
          <li>Si cumples tu apuesta: 10 puntos por baza apostada, +1 por cada baza de más.</li>
          <li>Si no la cumples: −10 puntos por baza apostada.</li>
          <li>Cada 10 bazas de más: −100.</li>
        </ul>


        <h2>Ejemplos de puntuación</h2>
        <table className="compare">
          <thead>
            <tr><th>Tu equipo</th><th>Puntos</th></tr>
          </thead>
          <tbody>
            <tr><td>Apuesta 5 (3 + 2) y gana 7 bazas</td><td>+52, y 2 bazas de más</td></tr>
            <tr><td>Apuesta 6 y gana 5 bazas</td><td>−60</td></tr>
            <tr><td>Apuestas Nil y no ganas ninguna; tu compañero apuesta 4 y gana 4</td><td>+140</td></tr>
            <tr><td>Apuestas Nil pero ganas 2; tu compañero apuesta 4 y gana 4</td><td>−58, y 2 bazas de más</td></tr>
          </tbody>
        </table>
        <p>Las bazas de quien apuesta Nil nunca cuentan para la apuesta de su compañero: solo suman bazas de más.</p>

        <h2>Cómo transcurre una mano</h2>
        <p>
          El reparto pasa un puesto a la izquierda en cada mano. Apuesta primero el jugador a la izquierda de quien
          reparte, luego los demás por turno, y ese mismo jugador sale en la primera baza.
        </p>

        <h2>Consejos rápidos</h2>
        <ol>
          <li><strong>Cuenta tus bazas seguras.</strong> Ases, Reyes bien protegidos y picas altas.</li>
          <li><strong>Ayuda a tu compañero.</strong> Si apuesta alto, no le robes las bazas; si apuesta 0, cúbrelo.</li>
          <li><strong>Escóndete cuando ya hayas cumplido.</strong> Las bazas extra se convierten en bazas de más.</li>
          <li><strong>Vigila las bazas de más.</strong> Con 7 u 8 acumuladas, apuesta una baza más antes que arriesgarte a la penalización.</li>
        </ol>
        <p>
          ¿Prefieres que cada uno juegue por su cuenta? Juega a <Link href={p("/hearts")}>Corazones</Link>.
        </p>
      </>
    ),
  },

  "/hearts": {
    title: "Corazones (Hearts) – Juego de cartas gratis",
    description:
      "Juega gratis a Corazones (Hearts) contra tres jugadores del ordenador. Pasa tres cartas, evita los corazones y la Reina de picas, o llévatelo todo.",
    name: "Corazones (Hearts)",
    faq: [
      {
        q: "¿Cómo se gana a Corazones?",
        a: "Teniendo la puntuación más baja cuando alguien llega al límite (100 puntos, o 50 en una partida corta). Cada corazón que te llevas vale 1 punto y la Reina de picas, 13.",
      },
      {
        q: "¿Qué es llevárselo todo?",
        a: "Ganar los 13 corazones y la Reina de picas en una misma mano (en inglés, shoot the moon). Tú sumas 0 y todos los demás suman 26.",
      },
      {
        q: "¿Hacia dónde paso las cartas?",
        a: "A la izquierda, luego a la derecha, luego enfrente, luego no se pasa, y vuelta a empezar.",
      },
      {
        q: "¿Quién sale primero?",
        a: "Quien tenga el 2 de tréboles después del pase, y tiene que salir con él.",
      },
      {
        q: "¿Cuándo se puede salir con corazones?",
        a: "Cuando ya se ha jugado un corazón sobre otro palo, o cuando solo te quedan corazones.",
      },
      {
        q: "¿Cuántos jugadores tiene Corazones?",
        a: "Cuatro, cada uno por su cuenta. Aquí juegas contra tres jugadores del ordenador y eliges quiénes son.",
      },
      {
        q: "¿Corazones es lo mismo que Black Lady?",
        a: "Sí. Black Lady es otro nombre en inglés de Corazones (Hearts), por la Reina de picas. Black Maria es una variante británica con más cartas de penalización.",
      },
    ],
    body: (
      <>
        <h1>Juega a Corazones gratis online</h1>
        <p className="lead">
          Corazones (Hearts) es el juego de bazas en el que ganarlas es mala noticia. Evita los corazones y la Reina de
          picas, o llévatelos todos de golpe. Juega contra tres jugadores del ordenador, a 100 o 50 puntos.
        </p>

        <h2>Cómo jugar a Corazones</h2>
        <h3>Objetivo</h3>
        <p>Tener la puntuación más baja cuando alguien llegue al límite.</p>
        <h3>El pase</h3>
        <p>
          En cada mano, elige tres cartas para pasar: a la izquierda, luego a la derecha, luego enfrente, y luego no se
          pasa. Pasa las cartas que te pueden hacer daño, como la Reina de picas o los corazones altos.
        </p>
        <h3>El juego</h3>
        <ul>
          <li>El 2 de tréboles sale en la primera baza.</li>
          <li>Sigue el palo si puedes; si no, juega cualquier carta.</li>
          <li>La carta más alta del palo de salida gana la baza. No hay triunfo.</li>
          <li>En la primera baza no se juegan puntos, salvo que no tengas otra opción.</li>
          <li>No se puede salir con corazones hasta que se hayan roto.</li>
        </ul>
        <h3>Puntuación</h3>
        <ul>
          <li>Cada corazón: 1 punto. La Reina de picas: 13 puntos.</li>
          <li>Si te lo llevas todo (los 26 puntos), los demás suman 26 cada uno en tu lugar.</li>
        </ul>

        <h2>Estrategia para el pase</h2>
        <p>Las tres cartas que pasas marcan toda la mano, así que pásalas con un plan.</p>
        <ul>
          <li><strong>Pasa el As y el Rey de picas</strong> si tienes pocas picas. Cualquiera de los dos puede ganar la baza en la que caiga la Reina.</li>
          <li><strong>Quédate la Reina de picas</strong> si tienes cuatro o más picas más bajas para esconderla detrás.</li>
          <li><strong>Vacía un palo.</strong> Pasar tus últimos dos o tres tréboles o diamantes te permite soltar corazones antes.</li>
          <li><strong>Lee lo que recibes.</strong> Las cartas que te pasan quedan marcadas: te dicen de qué quería librarse ese jugador.</li>
        </ul>

        <h2>Consejos rápidos</h2>
        <ol>
          <li><strong>Cuenta los puntos.</strong> Cada mano reparte 26. Cuando ya han salido la Reina y casi todos los corazones, ganar bazas es seguro.</li>
          <li><strong>Sal con picas bajas para hacer caer la Reina</strong> cuando no la tienes tú.</li>
          <li><strong>Frena a quien quiera llevárselo todo</strong> ganando tú un corazón.</li>
        </ol>

        <h2>Corazones, Hearts y Black Lady</h2>
        <p>
          Corazones es uno de los juegos de cartas más queridos del mundo: cuatro jugadores, una baraja francesa de 52
          cartas y nadie juega en pareja. En inglés se llama Hearts, y también Black Lady, por la Reina de picas; mucha
          gente lo jugó por primera vez en Windows. Las reglas son las de siempre: se pasan tres cartas, sale el 2 de
          tréboles y los corazones tienen que romperse antes de poder salir con ellos.
        </p>

        <h2>Tus rivales</h2>
        <p>
          Elige contra quién juegas con el botón Personajes, entre ocho jugadores como Robert, profesor jubilado, y
          Margaret, campeona del club de bridge. Juega a 100 puntos para una partida completa o a 50 para una rápida.
        </p>
        <p>
          ¿Quieres jugar con compañero? Prueba el <Link href={p("/spades")}>Spades</Link>.
        </p>
      </>
    ),
  },

  "/mahjong": {
    title: "Mahjong Solitario (Mahjong Solitaire) gratis",
    description:
      "Juega gratis al Mahjong Solitario (Mahjong Solitaire), también llamado Shanghai: empareja fichas libres iguales hasta vaciar el tablero. Todas tienen solución.",
    name: "Mahjong Solitario",
    faq: [
      {
        q: "¿Qué fichas puedo coger?",
        a: "Las fichas libres: las que no tienen otra ficha encima y tienen libre el lado izquierdo o el derecho.",
      },
      {
        q: "¿Se pueden ganar todas las partidas?",
        a: "Sí. Cada partida está preparada para que se pueda despejar, aunque si quitas las parejas en mal orden aún puedes quedarte atascado.",
      },
      {
        q: "¿Y si no quedan parejas?",
        a: "Deshaz para probar otro orden, o pulsa Mezclar para recolocar las fichas restantes en una disposición que todavía se pueda resolver.",
      },
      {
        q: "¿Cuántas fichas tiene el Mahjong Solitario?",
        a: "136: cuatro copias de cada una de 34 fichas distintas (27 de los palos, 4 vientos y 3 dragones).",
      },
      {
        q: "¿Hay límite de tiempo?",
        a: "No. El reloj solo registra cuánto ha durado la partida. Tómate el tiempo que quieras en cada jugada.",
      },
    ],
    body: (
      <>
        <h1>Juega al Mahjong Solitario gratis online</h1>
        <p className="lead">
          El Mahjong Solitario (Mahjong Solitaire o Mahjong de parejas) es un relajante juego de emparejar fichas: encuentra parejas de fichas libres iguales y
          vacía el tablero capa a capa. Aquí todas las partidas tienen solución.
        </p>

        <h2>Cómo jugar al Mahjong Solitario</h2>
        <h3>Objetivo</h3>
        <p>Retira del tablero las 136 fichas por parejas iguales.</p>
        <h3>Reglas</h3>
        <ul>
          <li>Haz clic en dos fichas libres idénticas para retirarlas.</li>
          <li>Una ficha está libre cuando no tiene nada encima y su lado izquierdo o derecho está despejado.</li>
          <li>Las fichas tienen que ser exactamente iguales: el mismo número y palo, o el mismo viento o dragón.</li>
          <li>¿Atascado? Deshaz, pide una pista o mezcla las fichas que quedan.</li>
        </ul>
        <h3>Las fichas</h3>
        <p>
          Tres palos numerados del 1 al 9 (círculos, bambú y caracteres), cuatro vientos y tres dragones, cuatro de
          cada una: 136 fichas en total.
        </p>


        <p>No hay fichas de flores ni de estaciones, así que cada ficha solo empareja con su gemela exacta.</p>
        <ul>
          <li><strong>Círculos</strong> (también llamados puntos o monedas): de uno a nueve círculos.</li>
          <li><strong>Bambú</strong> (o cañas): de una a nueve cañas. El 1 de bambú se dibuja como un pájaro.</li>
          <li><strong>Caracteres</strong>: los números chinos 一 a 九 sobre el signo rojo 萬.</li>
          <li><strong>Vientos</strong>: Este 東, Sur 南, Oeste 西 y Norte 北.</li>
          <li><strong>Dragones</strong>: rojo 中, verde 發 y blanco, una ficha lisa con un marco azul.</li>
        </ul>
        <p>
          La <Link href={p("/guides/how-to-play-mahjong")}>guía del Mahjong Solitario</Link> explica cada ficha en detalle.
        </p>

        <h2>El tablero: cuatro capas, una Linterna</h2>
        <p>
          Todas las partidas usan la misma disposición, la Linterna: cuatro capas de fichas, más ancha abajo y con una
          pequeña torre en el centro. La forma no cambia, pero las fichas se colocan de nuevo en cada partida, así que
          no hay dos iguales.
        </p>
        <p>
          Dos contadores bajo el tablero te orientan. <strong>Fichas</strong> indica cuántas quedan por retirar.{" "}
          <strong>Parejas</strong> indica cuántas parejas iguales están libres ahora mismo. Cuando baja a una o dos, ve
          despacio y elige con cuidado.
        </p>

        <h2>Mahjong Solitario, Shanghai y Mahjong</h2>
        <p>
          Este rompecabezas tiene varios nombres: Mahjong Solitario, Shanghai, Mahjong de parejas o simplemente Mahjong.
          Todos se refieren a este juego de parejas para un solo jugador. El Mahjong tradicional es otra cosa: un juego
          chino para cuatro personas en el que se roban y descartan fichas para formar una mano ganadora, algo parecido
          al rummy. Las fichas son las mismas; los juegos, no.
        </p>

        <h2>Consejos rápidos</h2>
        <ol>
          <li><strong>Libera primero las pilas altas.</strong> Las fichas de debajo están bloqueadas hasta que desaparecen.</li>
          <li><strong>Ataca las filas largas por los dos extremos.</strong></li>
          <li><strong>Si hay tres fichas iguales libres, piénsalo.</strong> Elige la pareja que deje la cuarta a tu alcance.</li>
          <li><strong>Elige parejas que destapen fichas.</strong> Si puedes elegir, quita la pareja que libera algo debajo.</li>
          <li><strong>Sin prisas.</strong> No hay límite de tiempo, y la partida lenta y cuidadosa suele ser la que gana.</li>
        </ol>
        <p>
          ¿Te gusta emparejar? Prueba el <Link href={p("/pyramid-solitaire")}>Solitario Pirámide</Link>, donde las
          cartas se emparejan sumando 13.
        </p>
      </>
    ),
  },

  "/all-games": {
    title: "Todos los juegos – Solitarios y cartas gratis",
    description:
      "Todos los juegos gratis de Zolitaire: Solitario de 1 y 3 cartas, Spider, FreeCell, Pirámide, TriPeaks, Golf, Spades, Corazones y Mahjong. Sin descargas.",
    h1: "Todos los juegos",
    lede: "Todos los juegos son gratis y se juegan en el navegador, sin descargas y sin registro.",
  },

  "/about": {
    title: "Acerca de",
    description:
      "Qué es Zolitaire, nuestros otros sitios de juegos gratis, quién los ha creado y cómo ponerte en contacto con nosotros mediante el formulario.",
    body: (
      <div className="page page-wide">
        <h1>Acerca de</h1>
        <div className="about-columns">
          <div>
            <p>
              Zolitaire es un sitio de solitarios y juegos de cartas gratis construido en torno a una idea: lo primero
              es el juego. Cada página se abre directamente en el juego, listo para jugar. Empieza por el <Link href={p("/")}>Solitario</Link> o mira{" "}
              <Link href={p("/all-games")}>todos los juegos</Link>.
            </p>
            <p>
              Queremos que se sienta como jugar con una baraja de verdad, no como un juego de recreativa. La mesa es de
              tapete verde y las cartas son las tradicionales. Todo se mantiene lo más parecido posible al juego
              físico: solo el juego, como lo jugarías en la mesa de la cocina.
            </p>
            <p>
              Zolitaire está pensado para jugadores adultos: quienes crecieron con una baraja sobre la mesa y cualquiera
              que prefiera una partida tranquila y realista a una llamativa y recargada. Cartas claras, un ritmo
              pausado y nada que te distraiga de la siguiente jugada.
            </p>

            <h2>Nuestra visión</h2>
            <p>
              Llegar a una partida no debería costar ningún esfuerzo. Abres el sitio y ya estás jugando: sin registro,
              sin descargas y sin menús que recorrer primero. Las cartas se reparten en cuanto carga la página.
            </p>
            <p>
              Muchos sitios de juegos ponen capas entre tú y el juego: crear una cuenta, instalar una app, elegir un
              modo, cerrar una ventana emergente. Nosotros las dejamos fuera. Todo lo que no es el juego se queda a un
              lado, para que solo tengas que pensar en las cartas y en tu próxima jugada. Solo ábrelo y juega.
            </p>

            <p>Si te gusta Zolitaire, quizá también disfrutes de nuestros otros sitios de juegos gratis:</p>

            <h2>Los sitios</h2>
            <ul>
              <li><a href={withRef("https://justplaycards.net", "about")}>justplaycards.net</a>: solitarios, Corazones y más juegos de cartas con un estilo de dibujos animados alegre y colorido</li>
              <li><a href={withRef("https://justplay2048.com", "about")}>justplay2048.com</a>: el 2048 y sus variantes</li>
              <li><a href={withRef("https://justplaysnake.net", "about")}>justplaysnake.net</a>: el clásico juego de la serpiente</li>
              <li><a href={withRef("https://playwords.org", "about")}>playwords.org</a>: juegos de palabras como el ahorcado y la sopa de letras</li>
            </ul>

            <h2>Información sobre el propietario y desarrollador</h2>
            <p>Dainiel Lim, ingeniero de software, ha creado y gestiona varios sitios de juegos.</p>

            <h3>Datos de contacto del propietario</h3>
            <address>
              Dainiel Lim
              <br />
              Sukuran St, Poblacion
              <br />
              Bongao, Tawi-Tawi
              <br />
              PH 7500
            </address>

            <h2>Créditos</h2>
            <p>
              Las caras de las cartas son de Vector Playing Cards, de Byron Knoll, publicadas en el dominio público.
            </p>
            <p>Los avatares de los personajes de las mesas de cartas son del pack Spring Avatars de Flaticon.</p>
          </div>

          <div>
            <h2 className="about-contact-title">Contacto</h2>
            <p>
              Envía un mensaje con el <a href="#contact-form">formulario de contacto</a> o escribe a la dirección que
              aparece en los datos de contacto del propietario.
            </p>
            <p>
              No hay campo de correo electrónico y el nombre es opcional, así que puedes escribir sin decir quién eres.
              Eso también significa que no hay forma de responderte directamente.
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
    title: "Política de privacidad",
    description:
      "Qué datos recoge Zolitaire: sin cuentas ni correo. Datos de juego en tu navegador, registros del servidor, Cloudflare, Google Analytics, contacto y AdSense.",
    body: (
      <div className="page">
        <h1>Política de privacidad</h1>
        <p><em>Última actualización: noviembre de 2026</em></p>

        <h2>Lo que este sitio no hace</h2>
        <p>
          No hay cuentas, ni registro, ni se recogen direcciones de correo en ninguna parte del sitio. Nada de lo que
          haces en la mesa de juego se envía a ningún sitio.
        </p>

        <h2>Tus datos de juego</h2>
        <p>
          Cuántas partidas has jugado y ganado, si el sonido está activado, el reverso de tus cartas y quién se sienta
          contigo en las mesas de Spades y Corazones se guardan en el almacenamiento local de tu propio navegador, para
          que sigan ahí la próxima vez que vuelvas. Nunca salen de tu dispositivo, y al borrar los datos del navegador se
          eliminan. Otros ajustes (como robar 1 o 3 cartas) y la partida en curso no se guardan: duran mientras navegas
          por el sitio y, al recargar la página, se empieza de nuevo.
        </p>

        <h2>El formulario de contacto</h2>
        <p>
          Si envías un mensaje con el <Link href={p("/about") + "#contact-form"}>formulario de contacto</Link>, el
          mensaje y el nombre que escribas, si escribes alguno, se entregan a través de un servicio de Google Apps Script
          a la cuenta de Google del propietario del sitio. El formulario no pide dirección de correo y el nombre es
          opcional, así que tú decides si dices quién eres. Los mensajes solo se leen; nunca se venden ni se comparten.
        </p>

        <h2>Información que se recoge de los visitantes</h2>
        <p>
          Como la mayoría de los sitios web, el proveedor de alojamiento guarda registros estándar del servidor, como la
          dirección IP, el tipo de navegador, la página de procedencia y la hora de la visita, para hacer funcionar el
          sitio y protegerlo.
        </p>
        <p>
          Este sitio usa{" "}
          <a href="https://www.cloudflare.com/web-analytics/" target="_blank" rel="noopener noreferrer">Cloudflare Web Analytics</a>{" "}
          para ver el tráfico agregado, como qué páginas se visitan y con qué frecuencia. No usa cookies ni sigue a las
          personas por otros sitios.
        </p>
        <p>
          Este sitio también usa{" "}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Google Analytics</a>
          , que usa cookies para contar las visitas y ver cómo se usa el sitio. Puedes desactivarlo con el{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">complemento de inhabilitación</a> de Google.
        </p>

        <h2>Publicidad</h2>
        <p>
          Este sitio muestra anuncios de Google AdSense. Google, como proveedor externo, usa cookies para mostrar
          anuncios basados en las visitas anteriores de cada persona a este y a otros sitios web. Puedes desactivar la
          publicidad personalizada en la{" "}
          <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">configuración de anuncios de Google</a>, o
          desactivar en general las cookies de proveedores externos en{" "}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">aboutads.info</a>.
        </p>

        <h2>Cookies</h2>
        <p>
          Aparte de las cookies de analítica y publicidad descritas arriba, este sitio no crea cookies propias. Tu
          navegador también puede guardar cookies de tu proveedor de alojamiento o CDN para funciones básicas.
        </p>

        <h2>Cambios en esta política</h2>
        <p>Si alguna vez cambia lo que recoge este sitio, esta página se actualizará para reflejarlo.</p>
      </div>
    ),
  },

  "/terms": {
    title: "Términos de uso",
    description:
      "Las condiciones para usar los solitarios y juegos de cartas gratis de Zolitaire: uso personal, anuncios de terceros y ausencia de garantías.",
    body: (
      <div className="page">
        <h1>Términos de uso</h1>
        <p><em>Última actualización: noviembre de 2026</em></p>
        <p>Al usar este sitio aceptas estos términos. Si no estás de acuerdo, te pedimos que no lo uses.</p>

        <h2>Uso del sitio</h2>
        <p>
          Los juegos de este sitio se pueden usar gratis para jugar de forma personal y no comercial. No hay cuentas. Te
          pedimos que no intentes interrumpir el sitio, sobrecargarlo con peticiones automáticas ni interferir en su
          funcionamiento para otros visitantes.
        </p>

        <h2>Los juegos</h2>
        <p>
          El Solitario, el Spider, el FreeCell, la Pirámide, el Spades, Corazones y el Mahjong Solitario son juegos
          tradicionales que comparten muchos sitios y aplicaciones. El código, los gráficos y los textos de este sitio
          son obra original, salvo el material acreditado más abajo, y no se pueden copiar ni volver a publicar sin
          permiso.
        </p>

        <h2>Créditos</h2>
        <p>
          Las caras de las cartas son de Vector Playing Cards, de Byron Knoll, publicadas en el dominio público. Los
          avatares de los personajes de las mesas de cartas son del pack Spring Avatars de Flaticon. Consulta la página{" "}
          <Link href={p("/about")}>Acerca de</Link>.
        </p>

        <h2>Tu progreso</h2>
        <p>
          Tus estadísticas y preferencias (como el reverso de las cartas) se guardan en tu propio navegador. Se pueden
          perder si borras los datos del navegador o usas una ventana privada, y el sitio no puede recuperarlas.
        </p>

        <h2>Contenido de terceros</h2>
        <p>
          Este sitio muestra anuncios de Google AdSense. Ese contenido procede de Google y está sujeto a sus propias
          condiciones y políticas. Los enlaces a otros sitios se ofrecen por comodidad; este sitio no es responsable de
          su contenido.
        </p>

        <h2>Mensajes que envías</h2>
        <p>
          Si envías un mensaje con el <Link href={p("/about") + "#contact-form"}>formulario de contacto</Link>, no
          incluyas nada ilegal ni nada que no quieras que se lea. Las sugerencias que envíes se pueden usar para mejorar
          el sitio.
        </p>

        <h2>Sin garantía</h2>
        <p>
          El sitio se ofrece tal cual, sin garantías de ningún tipo. En la medida en que la ley lo permita, el
          propietario del sitio no se hace responsable de ninguna pérdida derivada de su uso.
        </p>

        <h2>Cambios</h2>
        <p>
          Estos términos pueden actualizarse de vez en cuando. La fecha de arriba indica cuándo cambiaron por última vez,
          y seguir usando el sitio supone aceptar la versión vigente. El tratamiento de los datos de los visitantes se
          explica por separado en la <Link href={p("/privacy")}>política de privacidad</Link>.
        </p>
      </div>
    ),
  },
};
