/**
 * Textos del sitio en español (versión principal, en "/").
 * La versión en inglés está en `en.ts` y tiene que tener exactamente las mismas claves.
 *
 * Marcas dentro de los textos:
 *   *palabra*   → cursiva con degradé (<em>)
 *   **palabra** → negrita (<strong>)
 */
export const es = {
  lang: "es",
  htmlLang: "es-AR",
  path: "/",

  meta: {
    title: "LumaDev - Hacé realidad tu marca",
    description:
      "LumaDev: identidad de marca, webs animadas, tiendas online, turnos y asistentes con IA para emprendimientos y pymes. Landings, webs completas, rediseños y mantenimiento.",
    shareDescription:
      "Marca, webs con movimiento y herramientas que trabajan por vos, para emprendimientos y pymes que no quieren verse como todas.",
    ogLocale: "es_AR",
    ogImage: "/og-image.jpg",
  },

  /** Mensaje que aparece escrito al abrir WhatsApp desde la web. */
  waText: "¡Hola LumaDev! Vi su web y quiero consultar por un proyecto.",
  emailSubject: "Consulta LumaDev",

  langSwitch: { label: "Idioma", es: "Español", en: "English" },

  nav: {
    homeLabel: "LumaDev, inicio",
    menuLabel: "Principal",
    links: [
      ["#estudio", "Estudio"],
      ["#servicios", "Servicios"],
      ["#conceptos", "Conceptos"],
      ["#proceso", "Proceso"],
      ["#proba", "Probá"],
      ["#faq", "FAQ"],
    ] as [string, string][],
    cta: "Hablemos",
  },

  loader: { meta: "Diseño y desarrollo · Buenos Aires" },

  hero: {
    status: "Disponibles para nuevos proyectos",
    city: "Buenos Aires",
    label: "Marca · Web · IA",
    /** Cada elemento es una línea del título. */
    title: ["Hacé *realidad*", "tu marca."],
    sub: "Marca, webs con **movimiento** y herramientas que trabajan por vos, para emprendimientos y pymes que no quieren verse como todas.",
    ctaMain: "Empezá tu proyecto",
    ctaSecondary: "Ver servicios",
    badgeLabel: "Hablemos",
    badgeText: "HABLEMOS · HABLEMOS · HABLEMOS · ",
    scroll: "Scrolleá para explorar",
  },

  design: {
    title: ["Diseño que", "*brilla.*"],
    /** Se ilumina palabra por palabra. */
    manifest:
      "Una web no es un trámite: es la primera impresión de tu marca. Por eso diseñamos cada página como una experiencia, con *movimiento,* con *intención* y con detalles que hacen que te recuerden.",
    link: "Ver servicios",
  },

  rules: {
    services: ["Servicios", "Lo que hacemos"],
    concepts: ["Conceptos", "Webs de ejemplo"],
    includes: ["Incluido", "Sin letra chica"],
    process: ["Proceso", "Cuatro pasos"],
    tryBrand: ["Probá tu marca", "Tu web en 10 segundos"],
    faq: ["Preguntas", "Dudas frecuentes"],
    contact: ["Contacto", "Hablemos"],
  } as Record<string, [string, string]>,

  services: {
    title: "Lo que *hacemos*",
    sub: "Marca, web y herramientas que trabajan por vos.",
    note: "Seguí scrolleando →",
    idealFor: "Ideal para",
    cards: [
      {
        tag: "Marca",
        title: "Identidad de marca",
        text: "Logo, colores y tipografías para que tu negocio se reconozca en todos lados: la web, las redes y el local.",
        bullets: ["Logo y sus variantes", "Paleta de colores y tipografías", "Mini manual para usar tu marca bien"],
        ideal: "Emprendimientos que arrancan o marcas que necesitan un cambio",
      },
      {
        tag: "Web",
        title: "Web a medida",
        text: "Desde una landing de impacto hasta una web completa, o el rediseño de la que ya tenés. Siempre con movimiento.",
        bullets: ["Landing para lanzar o presentar tu negocio", "Web completa con todas tus secciones", "Rediseño de tu web actual"],
        ideal: "Negocios que quieren una web que no se vea como todas",
      },
      {
        tag: "Vender",
        title: "Tienda online",
        text: "Vendé las 24 horas: tus productos con fotos, precios y carrito, y el cobro directo con Mercado Pago.",
        bullets: ["Catálogo con categorías y stock", "Carrito y pago con Mercado Pago", "Aviso de cada venta por WhatsApp o mail"],
        ideal: "Moda, comercios y marcas que venden productos",
      },
      {
        tag: "Agendar",
        title: "Turnos y reservas",
        text: "Tus clientes reservan solos, a cualquier hora, y vos dejás de coordinar por teléfono.",
        bullets: ["Agenda online con tus horarios", "Recordatorios automáticos", "Menú digital y reservas para gastronomía"],
        ideal: "Salud, estética, profesionales y gastronomía",
      },
      {
        tag: "IA",
        title: "Asistente con IA",
        text: "Responde por vos en WhatsApp y en tu web, a cualquier hora, con la información y el tono de tu negocio.",
        bullets: ["Preguntas frecuentes, precios y horarios", "Toma pedidos y turnos", "Te pasa la charla cuando hace falta una persona"],
        ideal: "Negocios que reciben muchas consultas repetidas",
      },
    ],
    extraTitle: "Mantenimiento mensual",
    extraText:
      "Vos te ocupás de tu negocio y nosotros de que todo siga funcionando: cambios cuando los necesites, copias de seguridad y soporte directo por WhatsApp.",
  },

  zoom: {
    label: "Así se puede ver tu marca",
    /** Texto gigante del zoom. El zoom entra por el palo de la primera letra. */
    word: "TU MARCA",
    hint: "Entrá a ver",
  },

  concepts: {
    title: "Así se puede ver *tu marca.*",
    sectionsLabel: "Secciones",
    c1: {
      bar: "Concepto · Cervecería",
      tagline: "Birras · Tap room · Eventos",
      h1: "Birra",
      h2: "de verdad.",
      sub: "Cerveza artesanal, tirada al momento. Jueves de música en vivo.",
      badge: ["Tap room", "abierto"],
      beersTitle: "Nuestras birras",
      beers: [
        ["IPA", "6,2% · Lupulada"],
        ["Golden", "4,8% · Refrescante"],
        ["Stout", "5,9% · Café y cacao"],
        ["Honey", "5,4% · Miel de campo"],
      ] as [string, string][],
      agendaTitle: "Agenda",
      events: [
        ["JUE", "Música en vivo", "21 h"],
        ["VIE", "Trivia cervecera", "20 h"],
        ["SÁB", "DJ set en la terraza", "22 h"],
      ] as [string, string, string][],
      book: "Reservar",
      footQ: "¿Pasás esta noche?",
      footCta: "Reservá tu mesa →",
      phoneCta: "Reservá tu mesa",
      name: "Ámbar Norte",
      type: "Cervecería artesanal · Landing animada",
      desc: "Una landing con mucha personalidad para un tap room: tipografía gigante, burbujas en movimiento, la carta de birras y la agenda de eventos siempre a mano.",
      secs: "Inicio · Birras · Agenda · Reservas",
      tags: ["Landing", "Eventos", "Reservas por WhatsApp"],
    },
    c2: {
      bar: "Concepto · Indumentaria",
      navLeft: "Colección",
      cart: "Carrito (0)",
      h: ["Nueva", "*colección*", "otoño."],
      link: "Ver colección",
      strip: "ENVÍOS A TODO EL PAÍS · 3 CUOTAS SIN INTERÉS · CAMBIOS SIN CARGO · ",
      bestTitle: "Lo más *elegido*",
      seeAll: "Ver todo →",
      newBadge: "Nuevo",
      items: [
        ["Saco Nube", "$89.900"],
        ["Camisa Lino", "$54.900"],
        ["Pantalón Duna", "$62.900"],
        ["Tejido Bruma", "$71.900"],
      ] as [string, string][],
      madeIn: ["Hecho en", "*Buenos Aires.*"],
      madeText: "Prendas atemporales, confeccionadas en pequeños talleres con telas nobles.",
      madeLink: "Conocé la marca →",
      nlTitle: "Sumate a *Mora*",
      nlText: "Lanzamientos y preventas antes que nadie.",
      nlInput: "Tu email",
      nlBtn: "Suscribirme",
      phoneH: ["Nueva", "*colección*"],
      phoneCta: "Comprar",
      name: "Mora",
      type: "Indumentaria · Web completa",
      desc: "Una web editorial para lanzar colecciones: fotos que entran al scrollear, catálogo con lo más elegido, la historia de la marca y newsletter.",
      secs: "Inicio · Catálogo · La marca · Newsletter",
      tags: ["Tienda", "Editorial", "Autoadministrable"],
    },
    c3: {
      bar: "Concepto · Arquitectura",
      navLinks: "Obras · Estudio · Contacto",
      h: ["Espacios que", "cuentan *historias.*"],
      list: ["01 Residencial", "02 Comercial", "03 Interiorismo"],
      worksTitle: "Obras seleccionadas",
      works: [
        ["Casa Nogal", "Residencial · 2025"],
        ["Local Alba", "Comercial · 2024"],
        ["Oficinas Trama", "Interiorismo · 2024"],
      ] as [string, string][],
      howTitle: "Cómo trabajamos",
      steps: [
        ["Idea", "Escuchamos cómo querés vivir el espacio."],
        ["Proyecto", "Planos, materiales y renders."],
        ["Obra", "Dirección hasta la entrega de llaves."],
      ] as [string, string][],
      foot: ["Hablemos de", "tu proyecto."],
      footCta: "Contacto →",
      phoneH: "Espacios que cuentan *historias.*",
      phoneCta: "Ver obras",
      name: "Plano",
      type: "Estudio de arquitectura · Rediseño",
      desc: "Un rediseño minimalista y preciso: grillas, obras en primer plano, el proceso de trabajo explicado y un contacto directo.",
      secs: "Inicio · Obras · Proceso · Contacto",
      tags: ["Portfolio", "Minimal", "Rediseño"],
    },
  },

  includes: {
    title: "Todo lo que tu proyecto necesita, *incluido.*",
    note: "Cada proyecto sale listo para usar. Sin extras escondidos ni letra chica.",
    items: [
      ["Diseño a medida", "Pensado desde cero para tu negocio. Cero plantillas."],
      ["Pensado para el celular", "Todo se ve y funciona perfecto donde están tus clientes."],
      ["Animaciones", "Movimiento suave que hace que tu marca se recuerde."],
      ["Todo a tu WhatsApp", "Consultas, pedidos y turnos te llegan a un toque."],
      ["Listo para Google", "SEO básico para que te encuentren cuando te buscan."],
      ["Te enseñamos a usarlo", "Una guía simple para manejar tu tienda, tu agenda o tu asistente."],
      ["Dominio y hosting", "Si tu proyecto tiene web, ya están en el precio."],
      ["Pagos y datos seguros", "Conexión https desde el primer día y, si vendés, cobros con Mercado Pago."],
    ] as [string, string][],
  },

  code: {
    title: ["Código", "que *funciona.*"],
    text: "Rápida, liviana y pensada primero para el celular. Que se vea increíble y que además ande.",
    link: "Ver cómo trabajamos",
    file: "tu-marca.html",
    writing: "Escribiendo",
    done: "Online",
    /** Textos dentro del código de ejemplo y de la vista previa. */
    h1: "Tu marca, en movimiento.",
    btn: "Escribinos",
    sectionClass: "productos",
    comment: "// listo para publicar ✓",
    pvBrand: "tu marca",
    pvH: ["Tu marca,", "*en movimiento.*"],
  },

  process: {
    title: "De la idea a tu proyecto, *en cuatro pasos.*",
    note: "Un proceso claro, sin sorpresas: sabés en qué etapa está tu proyecto en todo momento.",
    freePill: "Web sin costo",
    steps: [
      ["Charla", "Nos contás tu negocio y tus objetivos, y te recomendamos lo que de verdad te sirve: marca, web, tienda, turnos o asistente. Sin tecnicismos."],
      ["Diseño", "Te mostramos la propuesta (cómo se va a ver tu web, cómo va a responder tu asistente o las primeras ideas de tu marca) y la aprobás antes de avanzar. El diseño inicial de la web no tiene costo; la identidad de marca se presupuesta aparte."],
      ["Desarrollo", "Construimos todo: la web con sus animaciones, la tienda, la agenda o el asistente. Probamos cada detalle en el celular antes de entregarlo."],
      ["Lanzamiento", "Publicamos, dejamos todo funcionando y te enseñamos a usarlo. Si querés, seguimos juntos con el plan de mantenimiento mensual."],
    ] as [string, string][],
  },

  tryBrand: {
    title: "Probá *tu marca.*",
    note: "Escribí el nombre de tu negocio, elegí rubro, color y estilo, y mirá cómo podría verse tu web. Si te gusta, nos la mandás por WhatsApp.",
    nameLabel: "Nombre de tu negocio",
    rubroLabel: "Rubro",
    colorLabel: "Color",
    styleLabel: "Estilo",
    wantIt: "Quiero una web así",
    shuffle: "Sorprendeme",
    disclaimer: "Es una vista previa automática para que te imagines la idea. Tu web real se diseña a medida, desde cero.",
    fallbackName: "Tu marca",
    previewLabel: "Vista previa de la web de {name}",
    domain: ".com.ar",
    slugFallback: "tumarca",
    defaultName: "Café Aurora",
    /** {name}, {rubro}, {color}, {estilo} se reemplazan por lo que eligió la persona. */
    waMessage: "¡Hola LumaDev! Probé la vista previa para \"{name}\" (rubro: {rubro}, color: {color}, estilo: {estilo}) y quiero una web así.",
    waNameFallback: "mi negocio",
    rubros: {
      gastro: { n: "Gastronomía", k: "Cocina de autor", sub: "Mirá la carta, reservá tu mesa y pedí online sin vueltas.", cta: "Reservar mesa", nav: ["Carta", "Reservas", "Nosotros"], cards: ["La carta", "Reservas", "Delivery"] },
      moda: { n: "Moda", k: "Nueva colección", sub: "Prendas pensadas para durar. Envíos a todo el país.", cta: "Ver colección", nav: ["Colección", "Tienda", "Contacto"], cards: ["Temporada", "Más vendidos", "Envíos"] },
      salud: { n: "Salud y bienestar", k: "Cuidarte es lo primero", sub: "Atención personalizada y turnos online cuando los necesites.", cta: "Pedir turno", nav: ["Servicios", "Turnos", "Equipo"], cards: ["Servicios", "Turnos online", "Equipo"] },
      prof: { n: "Servicios profesionales", k: "Estudio y asesoría", sub: "Soluciones claras para tu negocio, con acompañamiento real.", cta: "Agendar reunión", nav: ["Servicios", "Casos", "Contacto"], cards: ["Asesoría", "Casos", "Contacto"] },
      inmo: { n: "Inmobiliaria", k: "Tu próximo hogar", sub: "Propiedades en venta y alquiler, con tasaciones sin cargo.", cta: "Ver propiedades", nav: ["Propiedades", "Tasaciones", "Contacto"], cards: ["Venta", "Alquiler", "Tasaciones"] },
      comercio: { n: "Comercio", k: "Todo en un lugar", sub: "Productos, promos y atención directa por WhatsApp.", cta: "Ver productos", nav: ["Productos", "Promos", "Contacto"], cards: ["Productos", "Promos", "Envíos"] },
    } as Record<string, { n: string; k: string; sub: string; cta: string; nav: string[]; cards: string[] }>,
    colores: { ambar: "Ámbar", coral: "Coral", bosque: "Bosque", oceano: "Océano", lavanda: "Lavanda", grafito: "Grafito" } as Record<string, string>,
    estilos: { moderno: "Moderno", elegante: "Elegante", audaz: "Audaz" } as Record<string, string>,
    exampleNames: ["Café Aurora", "Lumbre Bistró", "Casa Olivo", "Nómade Studio", "Kiné Vital", "Barrio Verde", "Sastrería Norte", "Punto Raíz", "Mística Deco", "Estudio Faro"],
  },

  faq: {
    title: "Lo que *siempre* nos preguntan.",
    note: "¿Tenés otra duda? Escribinos y te respondemos.",
    items: [
      { q: "¿Cuánto tarda en estar listo mi proyecto?", a: "Depende de lo que necesites: no lleva el mismo tiempo una landing que una tienda online o una marca completa. En la primera charla vemos el alcance y te pasamos un plazo estimado antes de empezar." },
      { q: "¿Cuánto cuesta?", a: "Cada proyecto se cotiza según lo que necesitás. Después de la primera charla te enviamos un presupuesto cerrado, sin costos ocultos." },
      { q: "¿Qué necesito tener para empezar?", a: "Solo tu idea. Si ya tenés logo, textos o fotos, mejor; si no, te ayudamos a armarlos." },
      { q: "¿También hacen el logo y la identidad de marca?", a: "Sí. Si todavía no tenés marca o querés renovarla, diseñamos el logo, los colores y las tipografías. Lo podés pedir solo o junto con la web, y en ese caso la web se diseña con tu nueva identidad desde el principio. Como el diseño de la marca es el trabajo en sí, se presupuesta desde el arranque." },
      { q: "¿Puedo vender y cobrar desde mi web?", a: "Sí. Armamos tu tienda online con catálogo, carrito y cobro con Mercado Pago, y te llega un aviso con cada venta. Si tu negocio trabaja con turnos o reservas, también podemos sumar una agenda online para que tus clientes reserven solos." },
      { q: "¿Cómo funciona el asistente con IA?", a: "Lo cargamos con la información de tu negocio (productos, precios, horarios y preguntas frecuentes) y responde en WhatsApp y en tu web a cualquier hora. Si una consulta necesita una persona, te la deriva. Antes de activarlo revisás cómo responde, y el costo mensual según el volumen de mensajes queda detallado en el presupuesto." },
      { q: "¿Puedo pedir cambios después de publicada?", a: "Sí. Con el plan de mantenimiento mensual nos pasás lo que quieras cambiar (textos, fotos, promos) y lo actualizamos por vos. Es un servicio aparte, con un costo mensual." },
      { q: "¿Las animaciones hacen lenta la web?", a: "No. Las optimizamos para que la web cargue rápido y se mueva fluida, incluso en celulares de gama media." },
      { q: "¿Qué pasa si no me gusta el diseño?", a: "El diseño se aprueba antes de avanzar. Si algo no te convence, lo ajustamos. En las webs, la propuesta inicial no tiene costo; la identidad de marca se presupuesta aparte desde el inicio." },
      { q: "¿Se encargan del dominio y el hosting?", a: "Sí, nos encargamos de todo y ya está incluido en el precio de tu web: registramos el dominio, configuramos el hosting y el certificado de seguridad, y la dejamos publicada y funcionando." },
    ],
  },

  contact: {
    title: ["¿Empezamos", "*tu proyecto?*"],
    sub: "Contanos tu idea. Si es una web, te mostramos el diseño sin costo y avanzamos solo cuando lo aprobás.",
    cta: "Hablemos",
  },

  footer: { location: "Buenos Aires, Argentina", top: "Volver arriba ↑" },

  luma: {
    sections: {
      hero: "¡Hola! Soy Luma. Te acompaño mientras recorrés la página.",
      estudio: "Webs con movimiento, pensadas para que tu marca se note.",
      servicios: "Marca, web, tienda, turnos y hasta un asistente con IA para tu WhatsApp. ¿Cuál te sirve?",
      conceptos: "Seguí bajando: cada web de ejemplo se recorre sola.",
      proba: "Escribí el nombre de tu negocio y mirá cómo quedaría.",
      proceso: "Dato: el diseño inicial de tu web es sin costo. Lo ves antes de decidir.",
      faq: "¿Te quedó alguna duda? Tocame y hablamos.",
      contacto: "¡Te esperamos! Escribinos cuando quieras.",
    } as Record<string, string>,
    rubro: {
      gastro: "Mmm… ya me dio hambre.",
      moda: "Con ese estilo, la colección se vende sola.",
      salud: "Turnos online: menos llamadas, más tiempo para vos.",
      prof: "Clara y confiable, como tiene que ser.",
      inmo: "Una buena foto vende la casa. Y una buena web, también.",
      comercio: "WhatsApp a un toque: así se vende hoy.",
    } as Record<string, string>,
    color: {
      ambar: "Ámbar: cálido, como una buena birra.",
      coral: "Coral: fresco y con mucha energía.",
      bosque: "Verde bosque: natural y confiable.",
      oceano: "Océano, mi favorito. Es el color de LumaDev.",
      lavanda: "Lavanda: suave y distinto a todo.",
      grafito: "Grafito: minimal y elegante.",
    } as Record<string, string>,
    estilo: {
      moderno: "Moderno: limpio y directo al grano.",
      elegante: "Elegante, con serif y todo. Qué fino.",
      audaz: "¡Audaz! Esto no pasa desapercibido.",
    } as Record<string, string>,
    /** {name} es el nombre que escribió la persona y {domain} su dominio de ejemplo. */
    name: ["“{name}”… me gusta cómo suena.", "Ya me imagino el cartel de {name}.", "{domain}… ¿ya lo registraste?", "{name} tiene pinta de marca grande."],
    shuffle: ["¡Sorpresa! ¿Qué te parece esta?", "Tiré los dados. ¿Te sirve?", "Esta me gusta. ¿Otra?"],
    wa: "¡Genial! Te espero del otro lado.",
    idleTop: "¿Seguís ahí? Bajá, que lo mejor está más abajo.",
    idle: "¿Seguís ahí? Si querés, tocame y te llevo a donde quieras.",
    zoom: "¡Agarrate, que entramos!",
    menuTitle: "¿En qué te ayudo?",
    menuWa: "Escribinos por WhatsApp",
    menuTry: "Probá tu marca",
    menuConcepts: "Ver webs de ejemplo",
    menuTop: "Volver arriba",
    botLabel: "Luma, el asistente de LumaDev. Abrir menú",
  },
};

export type Dict = typeof es;
