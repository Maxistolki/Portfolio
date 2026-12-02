// Un solo archivo con todo el contenido. Para agregar un proyecto, sumá un objeto a "proyectos".
export const proyectos = [
  {
    slug: 'sea-of-the-lost',
    titulo: 'Sea of the Lost',
    badge: 'Proyecto final cuarto año',
    meta: 'Proyecto Final — 2025',
    contexto: 'Proyecto final · Cuarto año',
    descripcion:
      'Un juego en el que manejas a un barco pirata y te embarcas en una expedición hacia un mar desconocido en búsqueda de un baúl de enorme poder.',
    rol: 'Game Designer + Programmer — Diseñé el sistema de movimiento y combate, implementé la IA de enemigos como barcos y la sirena y el sistema de dinero y tienda.',
    stack: ['Unity', 'C#', 'Trello'],
    imagen: '/media/Zigawawa.png',
    wide: true,
    aportes: [
      { area: 'GAMEPLAY · DISEÑO + PROGRAMACIÓN', titulo: 'Sistema de movimiento',
        texto: 'Diseñé el sistema de movimiento del barco, uno de los pilares de la experiencia de navegación.',
        videoDesc: 'Una secuencia de navegación que muestre el desplazamiento y los cambios de dirección.' },
      { area: 'GAMEPLAY · DISEÑO + PROGRAMACIÓN', titulo: 'Sistema de combate',
        texto: 'Diseñé el sistema de combate para acompañar los encuentros durante la expedición.',
        foco: 'Las acciones de combate y su integración con el movimiento del barco.',
        videoDesc: 'Un encuentro completo que permita ver el movimiento y el combate en conjunto.' },
      { area: 'INTELIGENCIA ARTIFICIAL · PROGRAMACIÓN', titulo: 'IA de barcos',
        texto: 'Implementé la inteligencia artificial de los barcos enemigos presentes en el juego.',
        foco: 'El comportamiento de los barcos y su interacción con el jugador.',
        videoDesc: 'Un encuentro con un barco enemigo, desde el acercamiento hasta la interacción en combate.' },
      { area: 'INTELIGENCIA ARTIFICIAL · PROGRAMACIÓN', titulo: 'IA de la sirena',
        texto: 'Implementé la inteligencia artificial de la sirena como parte de los enemigos de la expedición.',
        foco: 'El comportamiento de la sirena dentro de su encuentro con el jugador.',
        videoDesc: 'Una secuencia del encuentro que muestre cómo actúa la sirena y cómo responde el jugador.' },
      { area: 'GAME DESIGN · DOCUMENTACIÓN', titulo: 'Dinero y tienda',
        texto: 'Coordiné el Game Design Document del equipo para reunir y comunicar el diseño del proyecto.',
        foco: 'La documentación de los sistemas y la comunicación de las decisiones de diseño.',
        videoDesc: 'Un recorrido comentado por el GDD y su relación con los sistemas implementados.' },
    ],
  },
  {
    slug: 'proyecto-final-unity',
    titulo: 'Proyecto final Unity',
    badge: 'TP Final Unity',
    meta: 'TP Final — 2025',
    contexto: 'TP Final · Unity',
    descripcion:
      'Un parkour jugable que utiliza las herramientas de lighting, addForce y raycasting para demostrar lo aprendido en la cursada.',
    rol: 'Full Stack — Hice tanto el diseño como las funcionalidades y el código del proyecto para probarme a mí mismo y para que no sea uno genérico.',
    stack: ['Unity', 'C#', 'Blender'],
    imagen: '/media/TP.png',
    aportes: [],
  },
  {
    slug: 'agarra-la-pala',
    titulo: 'Agarrá la pala',
    badge: 'Proyecto final tercer año',
    meta: 'Proyecto Final — 2024',
    contexto: 'Proyecto final · Tercer año',
    descripcion:
      'Un juego por turnos que trata de un hombre con el objetivo de cavar un pozo hasta el centro de la tierra. A medida que baja, se va encontrando con monstruos que tiene que derrotar con su pala y habilidades.',
    rol: 'Backend — Hice toda la base de datos de enemigos, las funciones de los ataques y los cálculos.',
    stack: ['JS', 'JSON'],
    imagen: '/media/Alp.png',
    aportes: [],
  },
];

export const personales = [
  {
    slug: 'forge-clicker',
    destacado: true,
    titulo: 'Forge Clicker',
    meta: 'Clicker — 2026',
    contexto: 'Proyecto personal',
    descripcion:
      'Un clicker hecho en Unity 6 en el que obtenés minerales y creás armas generadas mediante generación procedural, según cómo las craftees.',
    stack: ['Unity', 'C#', 'Aseprite'],
    imagen: '/media/ore.png',
    demo: '', // link a la demo; vacío = no se muestra el botón
    aportes: [],
  },
  {
    slug: 'daga-blender',
    titulo: 'Daga blender práctica',
    meta: 'Práctica — Blender',
    contexto: 'Proyecto personal',
    descripcion:
      'Un proyecto que hice para entender cómo funcionan las texturas y el stencil de Blender.',
    stack: ['Blender'],
    imagen: '/media/Daga.png',
    aportes: [],
  },
];
export const contacto = {
  email: 'maximostolkiner@gmail.com',
  redes: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/m%C3%A1ximo-stolkiner-115722415/' },
    { label: 'GitHub', href: 'https://github.com/Maxistolki' },
  ],
};
