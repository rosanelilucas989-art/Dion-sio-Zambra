export interface PrinterModel {
  src: string;
  name: string;
  sizePercent: number;
}

export interface BenefitItem {
  id: 'brain' | 'screens' | 'creativity' | 'family';
  label: string;
}

export interface MethodStep {
  id: string;
  image: string;
  alt: string;
  title: string;
  description: string;
  hasApprovedSeal?: boolean;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
}

export interface BonusItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  badgeText: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  city: string;
  avatar: string;
  quote: string;
  photo: string;
  photoAlt: string;
}

export interface OfferFeature {
  label: string;
  kind: 'star' | 'check' | 'gift';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const TRUST_BADGES = [
  { id: 'lock' as const, label: 'Pago seguro' },
  { id: 'bolt' as const, label: 'Acceso inmediato' },
  { id: 'shield' as const, label: 'Garantía de 15 días' },
];

export const PRINTER_MODELS: PrinterModel[] = [
  { src: '/images/bonecos/touro.webp', name: 'Toro', sizePercent: 62 },
  { src: '/images/bonecos/stitch.webp', name: 'Stitch', sizePercent: 62 },
  { src: '/images/bonecos/cavalo.webp', name: 'Caballo', sizePercent: 62 },
  { src: '/images/bonecos/chaves.webp', name: 'El Chavo', sizePercent: 62 },
  { src: '/images/bonecos/gatinho-preto.webp', name: 'Gatito Negro', sizePercent: 62 },
];

export const BENEFITS: BenefitItem[] = [
  { id: 'brain', label: 'Calma y concentración' },
  { id: 'screens', label: 'Adiós al exceso de pantallas' },
  { id: 'creativity', label: 'Despierta su creatividad' },
  { id: 'family', label: 'Tiempo real entre padres e hijos' },
];

export const METHOD_STEPS: MethodStep[] = [
  {
    id: 'step-1',
    image: '/images/met-01.webp',
    alt: 'Molde impreso con piezas numeradas y tijeras sobre la mesa',
    title: '1. Numeración Lógica',
    description:
      'Piezas numeradas fáciles de seguir para que tus hijos identifiquen cada parte sin frustración.',
  },
  {
    id: 'step-2',
    image: '/src/assets/images/met_02_es_1797544226152.jpg',
    alt: 'Pestañas de papel numeradas encajando con precisión al aplicar pegamento',
    title: '2. Encaje Predictivo',
    description:
      'Encajes exactos que muestran dónde doblar y pegar, estimulando la coordinación motriz y la paciencia.',
  },
  {
    id: 'step-3',
    image: '/images/met-03.webp',
    alt: 'Esculturas de papercraft 3D finalizadas listas para decorar',
    title: '3. Orgullo en Familia',
    description:
      'La figura cobra forma frente a sus ojos y llena de orgullo a tus hijos para exhibirla en su habitación.',
    hasApprovedSeal: true,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'gal-1', image: '/images/galeria-01.webp', alt: 'Escultura 3D de papercraft modelo personaje azul y rojo' },
  { id: 'gal-2', image: '/images/galeria-02.webp', alt: 'Escultura 3D de papercraft dragón naranja sobre mesa de trabajo' },
  { id: 'gal-3', image: '/images/galeria-03.webp', alt: 'Escultura 3D de papercraft figura amarilla geométrica' },
  { id: 'gal-4', image: '/images/galeria-04.webp', alt: 'Escultura 3D de papercraft perrito blanco sosteniendo un corazón rojo' },
  { id: 'gal-5', image: '/images/galeria-05.webp', alt: 'Pareja de esculturas de papercraft 3D en azul y rosa' },
  { id: 'gal-6', image: '/images/galeria-06.webp', alt: 'Escultura 3D de papercraft bulldog geométrico' },
  { id: 'gal-7', image: '/images/galeria-07.webp', alt: 'Escultura 3D de papercraft perro geométrico en tamaño grande' },
  { id: 'gal-8', image: '/images/galeria-08.webp', alt: 'Escultura 3D de papercraft princesa con vestido morado' },
];

export const BONUSES: BonusItem[] = [
  {
    id: 'bonus-1',
    tag: 'Bono 1',
    title: 'Garaje Supercars 3D',
    description:
      'Autos deportivos y clásicos a escala que fascinan a niños y papás. Armen juntos su propia colección para la repisa sin gastar fortunas en juguetes que se olvidan en un día.',
    image: '/images/b-01.webp',
    alt: 'Autos deportivos de papel a escala en estantería',
    badgeText: 'Incluido gratis',
  },
  {
    id: 'bonus-2',
    tag: 'Bono 2',
    title: 'Pack Héroes',
    description:
      'Bustos y figuras de héroes para decorar el cuarto de tus hijos. Una tarde épica de armado en equipo que convierte simples hojas y pegamento en su pieza favorita.',
    image: '/images/b-02.webp',
    alt: 'Busto de héroe en papel montado sobre estantería',
    badgeText: 'Incluido gratis',
  },
  {
    id: 'bonus-3',
    tag: 'Bono 3',
    title: 'Santuario Anime & Manga',
    description:
      'Los personajes que apasionan a niños y preadolescentes en estilo lowpoly. La excusa perfecta para que suelten el celular por iniciativa propia y construyan con sus manos.',
    image: '/images/b-03.webp',
    alt: 'Personaje de anime armado en papel estilo lowpoly',
    badgeText: 'Incluido gratis',
  },
  {
    id: 'bonus-4',
    tag: 'Bono 4',
    title: 'Zoológico Geométrico',
    description:
      'Leones, ciervos, lobos y animales geométricos impresionantes. Ideales para despertar la curiosidad, trabajar la concentración y compartir tardes creativas en la mesa de casa.',
    image: '/images/b-04.webp',
    alt: 'Esculturas geométricas de ciervo, león y lobo en papel',
    badgeText: 'Incluido gratis',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Ana Paula',
    city: 'Mamá de 2 · Ciudad de México – MX',
    avatar: '/images/prova-01.webp',
    quote:
      '“¡De verdad estoy enamorada de esta actividad! Yo siempre fui pésima para las manualidades y temía no poder ayudar a mis hijos, pero el método numerado es facilísimo. Imprimimos en papel más grueso en casa y armamos a Mickey y Minnie lejos de la tele y del celular. Los pusieron en la sala y cada visita se sorprende al saber que los hicieron ellos mismos. ¡Se volvió nuestro plan favorito de fin de semana!”',
    photo: '/images/dep-01.webp',
    photoAlt: 'Modelos de Mickey y Minnie armados en familia por Ana Paula y sus hijos',
  },
  {
    id: 'test-2',
    name: 'Carlos M.',
    city: 'Papá de Leo (9 años) · Bogotá – CO',
    avatar: '/images/prova-02.webp',
    quote:
      '“Como papá me preocupaba ver a mi hijo pegado al celular todo el fin de semana. Compré con dudas pensando que se iba a aburrir rápido, pero pasó exactamente lo contrario: el sistema por números lo mantuvo concentrado y entusiasmado de principio a fin. Armamos juntos al Joker el sábado y no pidió la tablet ni una sola vez. Ver la cara de orgullo cuando lo terminó valió oro.”',
    photo: '/images/dep-02.webp',
    photoAlt: 'Modelo armado en equipo por Carlos M. y su hijo',
  },
  {
    id: 'test-3',
    name: 'Juliana T.',
    city: 'Mamá de Sofía (7 años) · Buenos Aires – AR',
    avatar: '/images/prova-03.webp',
    quote:
      '“¡Solo paso a agradecer porque fue el mejor hallazgo del año para nuestra casa! Lo compré para hacer algo diferente con mi hija y ahora ella misma me pide imprimir un molde nuevo cada tarde. Todo encaja perfecto y sin enredos. Fue la primera vez que logré alejarla de la tablet toda una tarde riendo, recortando y armando juntas. ¡Totalmente recomendado para mamás y papás!”',
    photo: '/images/dep-03.webp',
    photoAlt: 'Modelo armado por Juliana T. junto a su hija Sofía',
  },
];

export const COMPLETE_PLAN_BUNDLE_IMAGE = '/src/assets/images/oferta_artepapel_familia_es_1797546690072.jpg';

export const COMPLETE_PLAN_FEATURES: OfferFeature[] = [
  { label: 'Acceso a +3.500 Moldes', kind: 'star' },
  { label: 'Acceso Vitalicio', kind: 'check' },
  { label: 'Acceso inmediato después de la compra', kind: 'check' },
  { label: 'Garantía de 15 días', kind: 'check' },
  { label: 'Personajes', kind: 'check' },
  { label: 'Varios', kind: 'check' },
  { label: 'Moldes Gigantes (3D)', kind: 'check' },
  { label: 'Cosas Tiernas', kind: 'check' },
  { label: 'Dinosaurios', kind: 'check' },
  { label: 'Geek', kind: 'check' },
  { label: 'Mitología', kind: 'check' },
  { label: 'Religiosos', kind: 'check' },
  { label: 'Objetos', kind: 'check' },
  { label: 'Espacio – Universo', kind: 'check' },
  { label: 'Bono 01: Garaje Supercars 3D', kind: 'gift' },
  { label: 'Bono 02: Pack Héroes', kind: 'gift' },
  { label: 'Bono 03: Santuario Anime & Manga', kind: 'gift' },
  { label: 'Bono 04: Zoológico Geométrico', kind: 'gift' },
  { label: 'Bono 05: Área de Miembros Premium', kind: 'gift' },
  { label: 'Bono 06: Soporte Prioritario', kind: 'gift' },
  { label: 'Bono 07: Galería de la Comunidad', kind: 'gift' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿Necesitamos tener talento artístico o experiencia?',
    answer:
      '¡Para nada! Nuestros moldes están pensados para familias principiantes. Si pueden usar tijeras y pegamento, podrán armarlos sin problema, empezando por modelos sencillos y subiendo de nivel juntos.',
  },
  {
    question: '¿Cómo recibo los moldes?',
    answer:
      'Una vez confirmado tu pedido, recibirás un correo electrónico con un enlace exclusivo para ingresar al área de miembros y descargar los moldes cuando quieran.',
  },
  {
    question: '¿Puedo descargar todo de una sola vez?',
    answer:
      'Para proteger la colección contra la piratería y mantener la seguridad del catálogo, el límite de descarga es de 30 archivos por día (el doble del promedio de uso). Tu acceso es vitalicio, así que siempre tendrán nuevos proyectos listos para cada semana.',
  },
  {
    question: '¿Funciona con una impresora común de casa?',
    answer:
      '¡Sí! La mayoría de los modelos se adaptan a hojas A4 estándar. Solo recomendamos utilizar un papel un poco más grueso (120 g) para mayor firmeza, el cual funciona perfectamente en impresoras domésticas.',
  },
  {
    question: '¿Necesito algún papel especial?',
    answer:
      'Recomendamos papel con gramaje entre 120 g y 240 g para que las figuras queden bien firmes, aunque también pueden practicar primero con hojas comunes de oficina.',
  },
  {
    question: '¿Pueden hacerlo los niños solos o acompañados?',
    answer:
      '¡Por supuesto! Es una actividad excelente para fortalecer la coordinación motriz, la paciencia y el enfoque lejos de las pantallas. Para niños menores de 12 años recomendamos la compañía de mamá o papá al usar las tijeras, haciendo del armado un gran momento juntos.',
  },
  {
    question: '¿Cuánto tiempo toma armar un modelo?',
    answer:
      'Depende del modelo que elijan. Las piezas para principiantes toman entre 45 minutos y 2 horas; los proyectos más grandes de fin de semana pueden llenar una tarde entera de diversión sin pantallas.',
  },
  {
    question: '¿Los archivos incluyen instrucciones?',
    answer:
      '¡Sí! Los modelos cuentan con numeración lógica y la mayoría de los diseños complejos incluyen guías visuales para que padres e hijos sepan exactamente dónde doblar y pegar.',
  },
  {
    question: '¿El pago es seguro?',
    answer:
      'Totalmente. Los procesadores de pago utilizan encriptación de alto nivel para que tus datos permanezcan siempre 100 % protegidos.',
  },
];
