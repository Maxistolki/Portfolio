export interface Proyecto {
  titulo: string;
  badge: string;
  meta: string;
  descripcion: string;
  rolLabel: string;
  rol: string;
  stack: string[];
  imagen: string;
  alt: string;
  wide?: boolean;
  anim: 'zoom' | 'left' | 'right';
  delay?: string;
  caso?: string;
}

export const proyectos: Proyecto[] = [
  {
    titulo: 'Sea of the Lost',
    badge: 'Proyecto final cuarto año',
    meta: 'Proyecto Final — 2025',
    descripcion:
      'Un juego en el que manejas a un barco pirata y te embarcas en una expedición hacia un mar desconocido en búsqueda de un baúl de enorme poder.',
    rolLabel: 'MI ROL',
    rol: 'Game Designer + Programmer — Diseñé el sistema de movimiento y combate, implementé la IA de enemigos como barcos y la sirena y coordiné el GDD del equipo.',
    stack: ['Unity', 'C#', 'Trello'],
    imagen: '/media/Zigawawa.png',
    alt: 'Sea of the Lost',
    wide: true,
    anim: 'zoom',
    caso: '#',
  },
  {
    titulo: 'Proyecto final Unity',
    badge: 'TP Final Unity',
    meta: 'TP Final — 2025',
    descripcion:
      'Un parkour jugable que utiliza las herramientas de lighting, addForce y raycasting para demostrar lo aprendido en la cursada.',
    rolLabel: 'MI ROL',
    rol: 'Full Stack — Hice tanto el diseño como las funcionalidades y el código del proyecto para probarme a mí mismo y para que no sea uno genérico.',
    stack: ['Unity', 'C#', 'Blender'],
    imagen: '/media/TP.png',
    alt: 'Proyecto final Unity',
    anim: 'left',
  },
  {
    titulo: 'Agarrá la pala',
    badge: 'Proyecto final tercer año',
    meta: 'Proyecto Final — 2024',
    descripcion:
      'Un juego por turnos que trata de un hombre con el objetivo de cavar un pozo hasta el centro de la tierra. A medida que baja, se va encontrando con monstruos que tiene que derrotar con su pala y habilidades.',
    rolLabel: 'MI ROL & APORTACIÓN',
    rol: 'Backend — Hice toda la base de datos de enemigos, las funciones de los ataques y los cálculos.',
    stack: ['JS', 'JSON'],
    imagen: '/media/Alp.png',
    alt: 'Agarrá la pala',
    anim: 'right',
    delay: '.1s',
  },
];

export interface Personal {
  titulo: string;
  descripcion: string;
  stack: string[];
  imagen: string;
  anim: 'left' | 'right';
  delay?: string;
}

export const personales: Personal[] = [
  {
    titulo: '[Proyecto Personal 2]',
    descripcion: 'Descripción breve: idea, mecánica central y qué herramientas o técnicas exploraste.',
    stack: ['Godot', 'GDScript'],
    imagen: '/img/personal-2.jpg',
    anim: 'left',
  },
  {
    titulo: '[Proyecto Personal 3]',
    descripcion: 'Descripción breve: idea, mecánica central y qué herramientas o técnicas exploraste.',
    stack: ['Unreal', 'Blueprints'],
    imagen: '/img/personal-3.jpg',
    anim: 'right',
    delay: '.1s',
  },
];

export const contacto = {
  email: 'maximostolkimer@gmail.com',
  redes: [
    { label: 'LinkedIn', href: '#' },
    { label: 'GitHub', href: '#' },
    { label: '@usuario', href: '#' },
  ],
};
