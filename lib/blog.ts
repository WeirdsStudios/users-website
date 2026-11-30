/**
 * Contenido editorial. Fuente única para /blog, /blog/[slug], el sitemap y
 * los enlaces desde las soluciones.
 *
 * REGLAS DE CONTENIDO
 *  · Ninguna cifra sin fuente verificable. Si el dato ayuda pero no tenemos
 *    fuente, se reformula sin número. Si no aporta, se elimina.
 *  · Los ejemplos numéricos se marcan como hipotéticos, no como hallazgos.
 *  · Un artículo enseña a evaluar; la landing vende. No deben competir.
 *  · Nada sobre ACTIIVA que dé a entender que ya está disponible.
 */

import { siteConfig } from "@/lib/site-config"

export type BlogCategory = "Web" | "Software" | "Operación" | "Clientes" | "Negocio"

export type BlogSection = {
  heading?: string
  body: string
}

export type BlogPost = {
  slug: string
  title: string
  category: BlogCategory
  /** ISO. Alimenta <time datetime> y datePublished del schema. */
  publishedAt: string
  /** ISO. Solo si hubo una revisión real de contenido. */
  updatedAt?: string
  author: string
  thumbnail: string
  intro: string
  /** Meta description (≤160). Si falta, se usa `intro`. */
  metaDescription?: string
  sections: BlogSection[]
  /** Slug de /soluciones relacionado editorialmente. */
  relatedSolution?: string
  /** Slugs de /proyectos que ilustran el artículo. */
  relatedProjects?: string[]
}

/** Autoría institucional: es conocimiento del equipo, no de una firma individual. */
const AUTHOR = "Equipo USERS"

/** Cifras del sitio: se leen de la configuración, no se reescriben a mano. */
const SF = siteConfig.pricing.offerLabelIva("sitio-funcional")
const PL = siteConfig.pricing.offerLabelIva("plataforma")
const T_SF = siteConfig.terms.timelines["sitio-funcional"]
const T_PL = siteConfig.terms.timelines.plataforma
const SEMANAS_SF = `${T_SF.min} a ${T_SF.max} semanas`
const SEMANAS_PL = `${T_PL.min} a ${T_PL.max} semanas`

export const BLOG_POSTS: BlogPost[] = [
  // ───────────────────────────────────────────────────────────────────────────
  // Fase 9 (SEO): tres artículos por intención de búsqueda. Cada uno responde
  // la pregunta tal como la escribe quien busca, usa solo cifras del sitio y
  // termina en el Diagnóstico (el CTA lo pone la página del artículo).
  {
    slug: "cuanto-cuesta-una-pagina-web-para-un-negocio",
    title: "Cuánto cuesta una página web para un negocio en México",
    category: "Web",
    publishedAt: "2026-11-30",
    author: AUTHOR,
    thumbnail: "/imgs/blog/thumb-1.webp",
    intro:
      "El precio de una página web cambia mucho según lo que tiene que hacer. Aquí está de qué depende, qué debe incluir una cotización y qué preguntar para comparar propuestas sin sorpresas.",
    metaDescription:
      "De qué depende el precio de una página web para un negocio en México, qué debe incluir la cotización y qué preguntar antes de pagar.",
    relatedSolution: "desarrollo-web",
    relatedProjects: ["las-frescas"],
    sections: [
      {
        heading: "Por qué no hay un precio único",
        body: `Preguntar cuánto cuesta una página web es como preguntar cuánto cuesta un local: depende de qué vas a hacer ahí dentro. Una página que solo presenta tu negocio y una que recibe citas, cotiza o cobra son productos distintos, aunque se vean parecidas.

Por eso dos cotizaciones pueden diferir mucho sin que una sea “la cara” y otra “la barata”. Lo que cambia es lo que está incluido.`,
      },
      {
        heading: "De qué depende el precio",
        body: `Casi siempre se reduce a cuatro cosas:

1. Qué tiene que hacer el sitio: mostrar información, recibir solicitudes, agendar, cotizar o vender.
2. Si necesitas administrarlo tú: un panel para cambiar productos, precios o citas sin pedírselo a nadie.
3. Cuánto contenido hay que preparar: textos, fotografías, catálogo.
4. Qué pasa después de publicarlo: dominio, hosting, soporte y cambios.

Mientras más funciones y más personas lo usen, más trabajo hay detrás. Un sitio que solo se ve no es lo mismo que uno que trabaja dentro de tu operación.`,
      },
      {
        heading: "Qué debe incluir una cotización clara",
        body: `Antes de pagar, pide que te digan por escrito:

· Qué incluye exactamente, incluida la función principal del sitio.
· Cuánto cuesta y si el monto ya trae IVA.
· Cuánto tarda y cuándo se te entrega.
· Quién es dueño del sitio y qué pasa con el dominio y el hosting después del primer año.
· Cómo se pagan los avances y qué pasa si el resultado no es el acordado.

Si alguno de esos puntos queda en “después lo vemos”, ahí es donde suelen aparecer los costos que no esperabas.`,
      },
      {
        heading: "Cómo lo planteamos en USERS",
        body: `Nuestro punto de entrada es Sitio Funcional, desde ${SF}. Incluye un sitio con tu marca, una función útil acotada —catálogo, tienda sencilla, cotizador o solicitud de citas—, tu panel para administrarla y el dominio y hosting el primer año. El tiempo típico es de ${SEMANAS_SF}.

Cuando necesitas cuentas para tu equipo o tus clientes, reservas, inventario o varias sucursales, el nivel es Plataforma, desde ${PL}, con un tiempo típico de ${SEMANAS_PL}. Lo que se sale de lo acordado se cotiza aparte antes de construirlo.`,
      },
      {
        heading: "Cómo saber qué te conviene",
        body: `Más útil que comparar precios es saber qué necesita tu negocio. Si todavía no lo tienes claro, el Diagnóstico de USERS te hace unas preguntas sobre cómo trabajas hoy y te dice qué nivel te corresponde y desde dónde parte la inversión, sin compromiso.`,
      },
    ],
  },
  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: "cotizador-en-linea-para-negocios-como-funciona",
    title: "Cotizador en línea para tu negocio: cómo funciona y cuándo conviene",
    category: "Clientes",
    publishedAt: "2026-11-30",
    author: AUTHOR,
    thumbnail: "/imgs/blog/thumb-2.webp",
    intro:
      "Si cotizas cada solicitud a mano por WhatsApp, un cotizador en línea puede ahorrarte horas. Esto es lo que hace, cuándo tiene sentido y qué necesitas tener claro antes de pedir uno.",
    metaDescription:
      "Qué es un cotizador en línea, cuándo conviene a un negocio que cotiza por WhatsApp y qué definir antes de construirlo.",
    relatedSolution: "cotizadores-digitales",
    relatedProjects: ["las-frescas"],
    sections: [
      {
        heading: "El problema que resuelve",
        body: `Muchos negocios cotizan igual: llega un mensaje, se pregunta qué necesita el cliente, se hacen cuentas, se responde y a veces se repite varias veces antes de cerrar. Cada cotización empieza de cero.

Un cotizador en línea mueve la primera parte de esa conversación al sitio: el cliente arma lo que necesita y la solicitud te llega completa.`,
      },
      {
        heading: "Cómo funciona",
        body: `El cliente entra a tu sitio, elige productos o servicios, ajusta cantidades u opciones y envía su solicitud. Tú recibes el detalle ordenado y continúas la conversación con la decisión ya avanzada.

Según cómo lo definamos contigo, el cotizador puede mostrar un precio en el momento o solo recopilar la solicitud para que tú respondas con el monto. Depende de cuán estandarizado esté lo que vendes.`,
      },
      {
        heading: "Cuándo conviene y cuándo no",
        body: `Conviene cuando:

· Recibes muchas solicitudes parecidas entre sí.
· Pasas tiempo aclarando lo mismo antes de poder dar un precio.
· Tus productos o servicios se pueden describir con opciones claras.

Conviene menos cuando cada trabajo es completamente distinto y no hay forma de ordenarlo en opciones. En ese caso, un formulario de solicitud bien pensado puede ser mejor que un cotizador.`,
      },
      {
        heading: "Qué definir antes de pedirlo",
        body: `Para que el cotizador funcione, ten claro:

1. Qué vendes y cómo lo describes: nombres, variantes, unidades.
2. Qué datos necesitas del cliente para poder cotizar.
3. Si el precio se calcula solo o lo confirmas tú.
4. Quién recibe las solicitudes y por qué medio.

Un cotizador está dentro de Sitio Funcional, desde ${SF}, con un tiempo típico de ${SEMANAS_SF}. Un ejemplo real es el de Las Frescas, donde el cliente arma lo que necesita antes de escribir.`,
      },
      {
        heading: "Siguiente paso",
        body: `Si no sabes si tu caso es de cotizador, formulario o algo más completo, el Diagnóstico de USERS te ayuda a verlo con unas preguntas sobre tu operación actual.`,
      },
    ],
  },
  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: "de-excel-y-whatsapp-a-un-sistema-para-tu-negocio",
    title: "De Excel y WhatsApp a un sistema propio: cuándo dar el paso",
    category: "Operación",
    publishedAt: "2026-11-30",
    author: AUTHOR,
    thumbnail: "/imgs/blog/thumb-3.webp",
    intro:
      "Excel y WhatsApp funcionan hasta que dejan de hacerlo. Estas son las señales de que tu negocio ya necesita un sistema, y cómo dar el paso sin parar la operación.",
    metaDescription:
      "Señales de que tu negocio ya necesita dejar Excel y WhatsApp por un sistema propio, y cómo hacer el cambio sin detener la operación.",
    relatedSolution: "software-a-medida",
    relatedProjects: ["greek-gym"],
    sections: [
      {
        heading: "No es malo empezar con Excel y WhatsApp",
        body: `Casi todos los negocios empiezan así, y está bien: es rápido, no cuesta y lo sabes usar. El problema no es haberlo usado, sino seguir dependiendo de ello cuando el negocio ya creció.`,
      },
      {
        heading: "Señales de que ya no alcanza",
        body: `Suele ser momento de cambiar cuando:

· La misma información vive en varios archivos o chats y no coincide.
· Solo una persona sabe cómo funciona el archivo, y si falta, se detiene todo.
· Revisar quién pagó, quién falta o qué hay en inventario toma tiempo cada día.
· Varias personas necesitan acceso, pero no todas deben ver lo mismo.
· Respondes por mensaje cosas que el cliente podría consultar solo.

Con una o dos señales puede bastar ordenar lo que tienes. Con cuatro o cinco, el costo de seguir igual ya es mayor que el de cambiar.`,
      },
      {
        heading: "Qué cambia con un sistema propio",
        body: `Un sistema reúne en un solo lugar lo que hoy está disperso: clientes, pagos, reservas, inventario, caja. Cada persona entra con su rol y ve lo que le corresponde, y tus clientes pueden consultar lo suyo sin escribirte.

En Greek Gym, por ejemplo, el sitio con reservas y el sistema administrativo con roles, punto de venta e inventario se construyeron juntos, para que dejaran de ser mundos separados.`,
      },
      {
        heading: "Cómo dar el paso sin parar la operación",
        body: `Lo que más funciona es no cambiarlo todo de golpe:

1. Anota qué haces hoy y dónde se te traba.
2. Elige la parte que más tiempo o dinero te cuesta y empieza por ella.
3. Mantén tus herramientas actuales mientras se construye lo nuevo.
4. Acuerda por escrito qué incluye, cuánto cuesta y cuándo se entrega.

Una Plataforma parte desde ${PL}, con un tiempo típico de ${SEMANAS_PL}. Si tu proceso tiene reglas muy propias, una App a medida se cotiza después de revisar cómo trabajas.`,
      },
      {
        heading: "Por dónde empezar",
        body: `Antes de decidir qué construir, conviene entender qué necesita tu negocio. El Diagnóstico de USERS te hace preguntas sobre tu operación actual y te dice qué nivel te corresponde y desde dónde parte la inversión.`,
      },
    ],
  },
  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: "por-que-tu-negocio-necesita-mas-que-un-sitio-web-bonito",
    title: "Por qué tu negocio necesita más que un sitio web bonito",
    category: "Web",
    publishedAt: "2026-07-08",
    updatedAt: "2026-08-19",
    author: AUTHOR,
    thumbnail: "/imgs/blog/thumb-1.webp",
    intro:
      "Un sitio que se ve bien pero no convierte es como una tienda bien decorada con la puerta cerrada. El problema no suele ser el diseño: es la decisión de negocio detrás de él.",
    metaDescription:
      "Un sitio que se ve bien pero no convierte es una tienda bonita con la puerta cerrada. El problema casi nunca es el diseño.",
    relatedSolution: "desarrollo-web",
    relatedProjects: ["greek-gym", "las-frescas"],
    sections: [
      {
        heading: "El error más común",
        body: `Cada semana hablamos con dueños de negocio que tienen sitios modernos, bien fotografiados, con paleta consistente y hasta animaciones — y que no generan ni un solo cliente nuevo al mes. La queja es siempre parecida: "invertí en el sitio, pero no me sirve de nada".

Casi nunca es culpa del diseño. El problema es que el sitio se construyó para verse bien en el portafolio de quien lo hizo, no para funcionar dentro de un negocio.

Un sitio web es una herramienta de ventas. Como cualquier herramienta, si no defines para qué la vas a usar antes de pedirla, terminas con algo que no resuelve nada.`,
      },
      {
        heading: "Las tres preguntas de los primeros segundos",
        body: `Antes de hablar de colores o tipografías, un buen sitio tiene que responder tres cosas casi de inmediato:

¿Qué ofrece este negocio? ¿Es para mí? ¿Qué hago ahora?

Si tu visitante no puede responderlas sin leer varios párrafos, ya perdiste su atención. Y como la mayoría de la gente va a llegar desde un teléfono, tienes todavía menos margen: menos pantalla, más prisa y a veces peor conexión.

Además de eso, el sitio tiene trabajo que hacer: capturar contacto, abrir conversaciones, mostrar trabajo real, responder objeciones frecuentes y ser encontrable cuando alguien te busque.`,
      },
      {
        heading: "Diseño y estrategia no son lo mismo",
        body: `El diseño responde a "¿cómo se ve?". La estrategia responde a "¿para qué sirve y cómo se va a usar?". Separarlas es caro.

Si contratas diseño sin estrategia, obtienes algo bonito. Si contratas desarrollo sin diseño, obtienes algo funcional pero poco convincente. Cuando hay una decisión de negocio detrás de ambos, obtienes algo que trabaja mientras tú atiendes otras cosas.

Esa decisión incluye saber a qué cliente quieres atraer, qué le preocupa, qué palabras usa para buscarte y qué lo hace dudar antes de escribirte.`,
      },
      {
        heading: "Cómo lo abordamos",
        body: `Antes de diseñar una pantalla, dedicamos tiempo a entender el negocio. No con formularios genéricos, sino con preguntas concretas: quién es tu cliente ideal, cuántos clientes al mes necesitas para que el proyecto se pague, qué te preguntan siempre antes de contratarte.

Con eso definimos la estructura: qué va en cada sección, qué mensaje lleva cada botón, cómo se mueve alguien desde que llega hasta que te contacta. El diseño visual viene después y refuerza esa estructura.

En Las Frescas, por ejemplo, la conclusión no fue "hace falta un sitio más bonito", sino que el cuello de botella estaba en cotizar a mano. El sitio terminó incluyendo un cotizador.`,
      },
      {
        heading: "Cómo saber si el tuyo necesita más que un rediseño",
        body: `Hazte estas preguntas: ¿sabes cuántas personas visitan tu sitio al mes? ¿Cuántas de ellas te contactan? ¿Cuántas terminan comprando?

Si no tienes esos números, el problema probablemente no es el diseño: es que el sitio nunca se construyó con métricas de negocio en mente. Y no puedes mejorar lo que no estás midiendo.

Si ya los tienes y la proporción de visitantes que te contactan te parece baja, ahí hay trabajo por hacer — pero conviene revisar primero qué tráfico estás recibiendo, porque no todo visitante es un cliente potencial.`,
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: "lo-que-aprendimos-trabajando-con-gimnasios",
    title: "Lo que aprendimos trabajando con gimnasios",
    category: "Negocio",
    publishedAt: "2026-07-22",
    updatedAt: "2026-11-29",
    author: AUTHOR,
    thumbnail: "/imgs/blog/thumb-2.webp",
    intro:
      "No llegamos al giro fitness con una lista de funciones. Llegamos trabajando con negocios reales y viendo el mismo problema repetirse. Esto es lo que encontramos.",
    metaDescription:
      "Lo que aprendimos trabajando con gimnasios y estudios fitness: dónde se va el tiempo del dueño y qué conviene construir primero.",
    relatedSolution: "software-a-medida",
    relatedProjects: ["greek-gym"],
    sections: [
      {
        heading: "El punto de partida",
        body: `En México hay miles de gimnasios boutique, estudios de yoga, boxes de CrossFit y estudios de pilates. La mayoría los opera una o dos personas que además entrenan, venden, cobran, coordinan y responden mensajes.

Las opciones de software solían ser dos: producto extranjero caro y complejo, o nada. Muchos dueños terminan en un punto medio incómodo: WhatsApp para agendar, transferencias para cobrar, hojas de cálculo para la asistencia y bastante energía gastada en tareas administrativas.

Uno de nuestros primeros acercamientos serios al segmento fue Hot Legs Cardio, un estudio fitness en Ecatepec, Estado de México. Ahí vimos de cerca cómo se va la jornada: cobrar, recordar vencimientos y saber quién había asistido. Ese trabajo fue el punto de partida para entender qué necesita de verdad un negocio fitness.`,
      },
      {
        heading: "Qué encontramos al preguntar",
        body: `Antes de escribir código pasamos tiempo hablando con dueños de gimnasio. No les preguntamos qué funciones querían en un software — esa pregunta casi siempre devuelve una lista de deseos. Les preguntamos qué hacían el lunes por la mañana, qué les quitaba el sueño y qué pasaba cuando un alumno dejaba de pagar.

Las respuestas fueron consistentes. El problema principal no era la tecnología: era el tiempo. Tiempo para cobrar, para recordar que una mensualidad venció, para saber quién vino esta semana y quién lleva días sin aparecer.`,
      },
      {
        heading: "Lo que sí construimos y entregamos",
        body: `Lo aprendido con Hot Legs Cardio se sumó después al trabajo con otros negocios del giro. El caso que podemos mostrar completo es Greek Gym, un gimnasio con tres sucursales en Puebla: sitio público, reservas por WhatsApp y un sistema administrativo con tres perfiles de acceso —Super Administrador, Administrador y Cajero—, punto de venta, catálogo, inventario y corte de caja.

Ahí quedó claro qué se repite entre negocios del mismo giro: el control de membresías, el cobro, la asistencia y la necesidad de que cada puesto vea solo lo que le corresponde.`,
      },
      {
        heading: "Qué significa para tu gimnasio",
        body: `Si tienes un gimnasio o estudio y necesitas resolver algo ya, el camino es el mismo que siguió Greek Gym: desarrollo a la medida de cómo opera tu negocio.

Antes de construir nada revisamos tu proceso contigo: qué se hace a mano, qué se repite y qué conviene resolver primero. A veces la respuesta es empezar con algo pequeño, y te lo decimos.`,
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: "el-costo-real-de-no-tener-un-sistema-de-gestion-para-tu-negocio",
    title: "El costo real de no tener un sistema de gestión",
    category: "Operación",
    publishedAt: "2026-06-17",
    updatedAt: "2026-08-19",
    author: AUTHOR,
    thumbnail: "/imgs/blog/thumb-3.webp",
    intro:
      "No tener un sistema tiene un costo que rara vez se contabiliza: tiempo, errores y clientes que se van sin decir por qué. Aquí va una forma de estimarlo con tus propios números.",
    metaDescription:
      "No tener un sistema cuesta tiempo, errores y clientes que se van sin decir por qué. Aquí va cómo estimarlo con tus números.",
    relatedSolution: "software-a-medida",
    relatedProjects: ["greek-gym", "llevelin"],
    sections: [
      {
        heading: "El costo invisible",
        body: `Cuando preguntamos a dueños de negocio cuánto les cuesta no tener un sistema, la respuesta habitual es "no sé". Nadie lleva la cuenta porque el costo está repartido en cientos de fricciones pequeñas: el tiempo que tardas en encontrar una factura, el cliente que no volvió porque no le llegó el recordatorio, la cotización que no enviaste porque no tenías el dato a la mano.

Cada evento parece menor. La suma, mes con mes, es lo que separa a un negocio que crece de uno que se queda igual.`,
      },
      {
        heading: "Cómo estimar el costo del tiempo",
        body: `En vez de darte un promedio de la industria, te proponemos hacer la cuenta con tus datos. Es más útil y no depende de que confíes en una estadística ajena.

Anota durante una semana cuánto tiempo dedican tú o tu equipo a tareas administrativas repetitivas: responder las mismas preguntas, dar seguimiento a cobros, actualizar inventario a mano, coordinar agenda por mensaje.

Después multiplica: horas al día × lo que vale esa hora × días trabajados al mes. Si el resultado te parece alto, ya tienes el número contra el que comparar el costo de un sistema. Si te parece bajo, probablemente todavía no lo necesitas — y eso también es información útil.

Un ejemplo hipotético, solo para mostrar la aritmética: 3 horas diarias valoradas en $300 MXN, sobre 22 días hábiles, dan alrededor de $19,800 MXN al mes. No es un dato de mercado: es una operación que puedes rehacer con tus cifras reales.`,
      },
      {
        heading: "El costo del error humano",
        body: `Los procesos manuales tienen errores que un sistema evita por construcción: un cobro mal registrado, un pedido con la cantidad equivocada, dos citas en el mismo horario.

Cada uno tiene un costo directo —un reembolso, una merma, un cliente molesto— y uno indirecto: el tiempo de resolverlo y el desgaste de quien lo resuelve.

No vamos a darte un porcentaje de reducción de errores, porque depende demasiado del proceso concreto. Lo que sí es estructural: un sistema no se distrae, no se salta un paso y no depende de que alguien recuerde una regla.`,
      },
      {
        heading: "El costo de los clientes que no reclaman",
        body: `Este es el más difícil de ver. Un cliente que tuvo una mala experiencia operativa —no le llegó la confirmación, se le cobró mal, nadie le dio seguimiento— no siempre se queja. Simplemente no vuelve.

En negocios donde el valor está en la recurrencia, perder un cliente por fricción operativa es especialmente caro, porque además se pierde lo que hubiera comprado después y las recomendaciones que no hizo.`,
      },
      {
        heading: "Cuándo tiene sentido invertir",
        body: `La regla es simple: si el costo mensual de operar sin sistema es mayor que el de tenerlo, el sistema se paga solo. Lo difícil no es la regla, es medir el primer número — y por eso vale la pena hacer el ejercicio de la semana.

Conviene también revisar si una herramienta que ya existe en el mercado resuelve tu caso. Muchas veces sí, y es la respuesta más barata. El desarrollo a medida tiene sentido cuando tu operación tiene reglas que ninguna herramienta contempla sin adaptaciones incómodas.`,
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: "diseno-vs-desarrollo-por-que-separarlos-es-el-error-mas-caro",
    title: "Diseño y desarrollo por separado: por qué suele salir más caro",
    category: "Negocio",
    publishedAt: "2026-06-03",
    updatedAt: "2026-08-19",
    author: AUTHOR,
    thumbnail: "/imgs/blog/thumb-4.webp",
    intro:
      "Contratar al diseñador y al desarrollador por separado parece la opción económica. Con frecuencia termina costando más. Aquí está por qué, y qué preguntar antes de contratar.",
    metaDescription:
      "Contratar diseñador y desarrollador por separado parece más barato y suele costar más. Por qué pasa y qué preguntar antes.",
    relatedSolution: "desarrollo-web",
    sections: [
      {
        heading: "Por qué parece lógico separarlos",
        body: `La lógica es aparente: contratas a alguien que haga los diseños, los mandas a quien programa, cada uno cobra por su parte y tú supervisas.

El problema es que supone que diseño y desarrollo son etapas independientes. En la práctica se retroalimentan. Un diseño que no considera las restricciones técnicas es un diseño que no se puede implementar tal cual, o que cuesta bastante más de lo presupuestado cuando se intenta.`,
      },
      {
        heading: "Qué pasa cuando no se hablan",
        body: `El patrón es reconocible: llega un archivo de diseño impecable, quien programa lo abre, identifica varias cosas que no se pueden hacer como están planteadas y empieza a negociar qué se queda y qué cambia.

Cada negociación cuesta: tiempo de desarrollo, revisiones de diseño y decisiones que el cliente toma sin la información completa. Al final el resultado se parece menos a lo acordado, el presupuesto se estiró y ninguno de los dos responsables tiene toda la culpa — simplemente no compartían el mismo objetivo.

Quien pagó las dos partes absorbe el costo de esa fricción.`,
      },
      {
        heading: "El costo de la desincronización",
        body: `Cuando ambas partes trabajan por separado y sin un proceso de comunicación formal, cada cambio tarda más: hay que coordinar dos calendarios y dos listas de prioridades antes de mover nada.

La calidad también sufre. Quien implementa un diseño sin entender su intención toma decisiones que pueden comprometer la experiencia. Y quien diseña sin conocer las limitaciones técnicas produce cosas que se ven bien en la presentación y se sienten mal en el teléfono.`,
      },
      {
        heading: "Qué cambia con un equipo integrado",
        body: `Cuando diseño y desarrollo comparten objetivo desde el inicio, las decisiones son distintas. Quien diseña sabe qué es costoso de implementar y propone alternativas que funcionan. Quien desarrolla conoce la intención detrás de cada elemento e implementa con criterio, no solo con instrucciones.

Cuando alguien propone un cambio, el impacto en ambas dimensiones se evalúa al mismo tiempo. Menos ida y vuelta, menos malentendidos que aparecen en la entrega.`,
      },
      {
        heading: "Qué preguntar antes de contratar",
        body: `Antes de decidir, pregunta cómo trabajan diseño y desarrollo en conjunto. Si la respuesta es "el diseñador entrega los archivos y el desarrollador los implementa", ya sabes lo que va a pasar.

Busca que quien diseña participe desde el planteamiento del problema y que quien desarrolla entienda los objetivos de negocio, no solo las especificaciones.

Y pregunta algo más concreto: qué pasa si a mitad del proyecto descubren que algo no se puede hacer como se diseñó. La respuesta te dice bastante sobre cómo trabajan de verdad.`,
      },
    ],
  },
]

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug)
}

/** Más recientes primero. */
export function postsByDate(): BlogPost[] {
  return [...BLOG_POSTS].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

/** Estimación a ~200 palabras por minuto, calculada del contenido real. */
export function readingTime(post: BlogPost): string {
  const words = [post.intro, ...post.sections.map((s) => `${s.heading ?? ""} ${s.body}`)]
    .join(" ")
    .trim()
    .split(/\s+/).length
  return `${Math.max(1, Math.round(words / 200))} min`
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
}
