/**
 * Contenidos editoriales. Todo el texto se basa en la información profesional
 * provista: no hay testimonios, honorarios, teléfonos ni credenciales inventadas.
 */

export type Faq = { q: string; a: string };

export const faqs = {
  obrasSociales: {
    q: "¿Trabajás con obras sociales o prepagas?",
    a: "No. La atención es particular. Al coordinar la primera entrevista te informo los honorarios, la frecuencia posible y la modalidad.",
  },
  online: {
    q: "¿Atendés de forma online?",
    a: "Sí. Además del consultorio presencial en Necochea, atiendo por videollamada a personas que viven en otras localidades o que prefieren la modalidad virtual.",
  },
  donde: {
    q: "¿Dónde está el consultorio?",
    a: "En Necochea, provincia de Buenos Aires, zona centro y playa. La dirección exacta se comparte al confirmar el turno. Es una opción cercana también para quienes viven en Quequén.",
  },
  edades: {
    q: "¿A quiénes está dirigida la psicoterapia?",
    a: "A adultos jóvenes, adultos y adultos mayores. También ofrezco terapia de pareja y espacios de orientación a familias.",
  },
  pareja: {
    q: "¿Hacés terapia de pareja?",
    a: "Sí. Es un espacio para pensar en conjunto los conflictos, los modos de comunicarse y lo que cada integrante espera del vínculo, en modalidad presencial u online.",
  },
  test: {
    q: "¿La orientación vocacional es un test?",
    a: "No se reduce a un test. Es un proceso de encuentros para pensar intereses, deseos, expectativas y posibilidades reales, y construir una elección propia.",
  },
  reorientacion: {
    q: "¿Qué es la reorientación vocacional?",
    a: "Es un acompañamiento para quienes ya iniciaron una carrera, un estudio o un trabajo y sienten que ya no los representa. Se trata de revisar el recorrido hecho y abrir nuevas posibilidades sin vivirlo como un fracaso.",
  },
  quienesOV: {
    q: "¿Para quién es la orientación vocacional?",
    a: "Para jóvenes que están terminando la escuela secundaria y para personas adultas que quieren revisar, redefinir o retomar su recorrido formativo o laboral. La orientación a familias acompaña también a madres, padres y referentes en esas decisiones.",
  },
  evaluaciones: {
    q: "¿Realizás evaluaciones o tratamientos psicopedagógicos?",
    a: "No. En el área de psicopedagogía mi trabajo se centra en la orientación: orientación a familias, orientación y reorientación vocacional, y acompañamiento en decisiones educativas. No realizo evaluaciones diagnósticas ni tratamientos de dificultades de aprendizaje.",
  },
  primeraConsulta: {
    q: "¿Cómo pido una primera consulta?",
    a: "Podés escribirme por WhatsApp, por Instagram o a través del formulario de esta página, indicando si tu consulta es de psicología u orientación. La disponibilidad de turnos es limitada, por eso respondo cada mensaje de forma personal para coordinar.",
  },
  urgencias: {
    q: "¿Atendés urgencias?",
    a: "No. Este no es un servicio de urgencias. Ante una situación de riesgo, comunicate con el 911 o acercate a la guardia del hospital más cercano.",
  },
} satisfies Record<string, Faq>;

export const homeFaqs: Faq[] = [
  faqs.obrasSociales,
  faqs.online,
  faqs.donde,
  faqs.edades,
  faqs.test,
  faqs.evaluaciones,
  faqs.primeraConsulta,
];

export const psychology = {
  title: "Un espacio para poner en palabras aquello que nos atraviesa.",
  population: ["Adultos jóvenes", "Adultos", "Adultos mayores"],
  services: [
    {
      name: "Psicoterapia individual",
      text: "Un encuentro semanal para hablar de lo que preocupa, duele o se repite, y construir otras maneras de estar con uno mismo y con los demás.",
    },
    {
      name: "Terapia de pareja",
      text: "Un espacio para pensar juntos los conflictos, la comunicación y los acuerdos, y lo que cada integrante busca en el vínculo.",
    },
    {
      name: "Orientación a familias",
      text: "Acompañamiento a madres, padres y referentes para comprender lo que está pasando y encontrar modos posibles de intervenir.",
    },
  ],
  topics: [
    "Ansiedad y angustia",
    "Estrés",
    "Conflictos vinculares",
    "Autoestima e identidad",
    "Crisis vitales",
    "Dificultades emocionales",
    "Procesos de duelo",
    "Malestar subjetivo",
  ],
};

export const orientation = {
  title: "Acompañar preguntas, descubrir posibilidades y construir nuevos caminos.",
  services: [
    {
      name: "Orientación a familias",
      text: "Para madres, padres y referentes que atraviesan preguntas sobre la crianza, la escolaridad o las decisiones de sus hijas e hijos.",
    },
    {
      name: "Orientación vocacional",
      text: "Un proceso para pensar qué estudiar o a qué dedicarse a partir de los intereses, deseos y posibilidades de cada persona.",
    },
    {
      name: "Reorientación vocacional",
      text: "Para quienes empezaron un camino que ya no los representa y necesitan revisar su elección sin culpa ni apuro.",
    },
    {
      name: "Decisiones educativas",
      text: "Acompañamiento en elecciones sobre trayectorias formativas: cambios de escuela, modalidades, instituciones y proyectos de estudio.",
    },
  ],
};

export const vocationalSteps = [
  {
    key: "intereses",
    title: "Intereses",
    lead: "¿Qué despierta tu curiosidad?",
    text: "Lo que te entusiasma, lo que hacés sin mirar el reloj, las preguntas que vuelven. Los intereses son una primera pista, no una respuesta cerrada.",
  },
  {
    key: "deseos",
    title: "Deseos",
    lead: "Lo propio, entre tantas voces.",
    text: "Lo que se desea no siempre coincide con lo que se espera de nosotros. Darle lugar al deseo es parte de elegir con mayor libertad.",
  },
  {
    key: "posibilidades",
    title: "Posibilidades",
    lead: "Conocer el mapa real.",
    text: "Carreras, oficios, instituciones, modalidades, tiempos y contextos. Explorar información concreta para que la elección se apoye en lo posible.",
  },
  {
    key: "expectativas",
    title: "Expectativas",
    lead: "Las propias, las de la familia, las de la época.",
    text: "Ponerlas en palabras permite distinguir qué de todo eso es propio, qué se hereda y qué puede quedar afuera.",
  },
  {
    key: "proyecto",
    title: "Proyecto de vida",
    lead: "Una elección que se construye.",
    text: "No se trata de acertar para siempre, sino de construir un proyecto posible que pueda revisarse, ajustarse y crecer con vos.",
  },
] as const;

export const approachPillars = [
  {
    n: "01",
    title: "Psicoanálisis",
    text: "La escucha como punto de partida. Un espacio donde la palabra permite comprender aquello que insiste, duele o se repite, y abrir otras formas de habitarlo.",
  },
  {
    n: "02",
    title: "En clave social",
    text: "Nadie se constituye en soledad. Cada historia se entrelaza con vínculos, instituciones, condiciones de vida y con la época que nos toca atravesar.",
  },
  {
    n: "03",
    title: "Perspectiva de derechos",
    text: "Cada persona es sujeto de derechos. Una mirada formada en años de trabajo junto al Sistema de Promoción y Protección Integral de los Derechos de Niñas, Niños y Adolescentes.",
  },
];

export const training = [
  "Infancias y adolescencias",
  "Orientación a familias",
  "Educación Sexual Integral (ESI)",
  "Sistema de Promoción y Protección Integral de los Derechos de Niñas, Niños y Adolescentes",
  "Cursos y formación de posgrado en estas áreas",
];
