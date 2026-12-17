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
  { id: 'shield' as const, label: 'Garantía de 7 días' },
];

export const PRINTER_MODELS: PrinterModel[] = [
  { src: '/images/bonecos/touro.webp', name: 'Toro', sizePercent: 62 },
  { src: '/images/bonecos/stitch.webp', name: 'Stitch', sizePercent: 62 },
  { src: '/images/bonecos/cavalo.webp', name: 'Caballo', sizePercent: 62 },
  { src: '/images/bonecos/chaves.webp', name: 'El Chavo', sizePercent: 62 },
  { src: '/images/bonecos/gatinho-preto.webp', name: 'Gatito Negro', sizePercent: 62 },
];

export const BENEFITS: BenefitItem[] = [
  { id: 'brain', label: 'Relaja la mente' },
  { id: 'screens', label: 'Menos pantallas' },
  { id: 'creativity', label: 'Estimula la creatividad' },
  { id: 'family', label: 'Actividad para toda la familia' },
];

export const METHOD_STEPS: MethodStep[] = [
  {
    id: 'step-1',
    image: '/images/met-01.webp',
    alt: 'Molde impreso con piezas numeradas y tijeras sobre la mesa',
    title: '1. Numeración Lógica',
    description: 'Piezas numeradas para que identifiques cada parte sin confusión.',
  },
  {
    id: 'step-2',
    image: '/src/assets/images/met_02_es_1797544226152.jpg',
    alt: 'Pestañas de papel numeradas encajando con precisión al aplicar pegamento',
    title: '2. Encaje Predictivo',
    description: 'Encajes perfectos que muestran exactamente dónde pegar.',
  },
  {
    id: 'step-3',
    image: '/images/met-03.webp',
    alt: 'Esculturas de papercraft 3D finalizadas listas para decorar',
    title: '3. Molde Finalizado',
    description:
      'El resultado cobra forma ante tus ojos y se convierte en una verdadera pieza de decoración.',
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
      'Réplicas a escala de autos clásicos y deportivos. Arma tu propia colección de estantería sin gastar una fortuna en miniaturas metálicas.',
    image: '/images/b-01.webp',
    alt: 'Autos deportivos de papel a escala en estantería',
    badgeText: 'Incluido gratis',
  },
  {
    id: 'bonus-2',
    tag: 'Bono 2',
    title: 'Pack Héroes',
    description:
      'Bustos en tamaño real para exhibir en la pared o en tu repisa. La misma estética de una pieza coleccionable de tienda geek usando solo hojas y pegamento.',
    image: '/images/b-02.webp',
    alt: 'Busto de héroe en papel montado sobre estantería',
    badgeText: 'Incluido gratis',
  },
  {
    id: 'bonus-3',
    tag: 'Bono 3',
    title: 'Santuario Anime & Manga',
    description:
      'Deja de gastar fortunas importando figuras de plástico que se rompen en el envío. Arma tus personajes favoritos en estilo lowpoly con presencia de pieza de museo.',
    image: '/images/b-03.webp',
    alt: 'Personaje de anime armado en papel estilo lowpoly',
    badgeText: 'Incluido gratis',
  },
  {
    id: 'bonus-4',
    tag: 'Bono 4',
    title: 'Zoológico Geométrico',
    description:
      'Esas esculturas angulares de leones, ciervos y lobos que ves en escaparates de diseño de lujo. Ármalas en la mesa de tu sala con un costo mínimo.',
    image: '/images/b-04.webp',
    alt: 'Esculturas geométricas de ciervo, león y lobo en papel',
    badgeText: 'Incluido gratis',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Ana Paula',
    city: 'Ciudad de México – MX',
    avatar: '/images/prova-01.webp',
    quote:
      '“¡De verdad estoy completamente enamorada! Siempre fui la persona más torpe del mundo para las manualidades, no logro cortar nada derecho, pero este método es facilísimo de seguir. Imprimí en un papel un poco más grueso en la impresora de mi casa y quedó perfecto. Armé a Mickey y Minnie y los puse en mi sala; todo el que llega los elogia y pregunta de dónde son. ¡Es maravilloso y súper relajante!”',
    photo: '/images/dep-01.webp',
    photoAlt: 'Modelos de Mickey y Minnie armados por Ana Paula',
  },
  {
    id: 'test-2',
    name: 'Carlos M.',
    city: 'Bogotá – CO',
    avatar: '/images/prova-02.webp',
    quote:
      '“¡Qué maravilla! Confieso que compré con dudas pensando que sería un dolor de cabeza armarlo, pero resulta totalmente adictivo. El sistema de números te guía en todo, no tiene pierde. Armé al Joker el fin de semana y el acabado quedó increíble. Mi hermano vino a casa, lo vio y pensó que había pagado una fortuna en una tienda de coleccionistas. ¡Valió cada centavo, lo recomiendo con los ojos cerrados!”',
    photo: '/images/dep-02.webp',
    photoAlt: 'Modelo armado por Carlos M.',
  },
  {
    id: 'test-3',
    name: 'Juliana T.',
    city: 'Buenos Aires – AR',
    avatar: '/images/prova-03.webp',
    quote:
      '“¡Solo paso para agradecer porque este material fue el mejor hallazgo de mi año! Lo compré para hacerlo con mi hija y ya no podemos parar de armar figuras. Es muy intuitivo, los archivos vienen impecables y todo encaja perfecto. Fue la primera vez que logré alejarla de la tablet toda una tarde riendo y armando juntas. Compren sin miedo, ¡la entrega es instantánea y el contenido es excelente!”',
    photo: '/images/dep-03.webp',
    photoAlt: 'Modelo armado por Juliana T. y su hija',
  },
];

export const COMPLETE_PLAN_BUNDLE_IMAGE = '/src/assets/images/oferta_completa_es_1797544229701.jpg';

export const COMPLETE_PLAN_FEATURES: OfferFeature[] = [
  { label: 'Acceso a +3.500 Moldes', kind: 'star' },
  { label: 'Acceso Vitalicio', kind: 'check' },
  { label: 'Acceso inmediato después de la compra', kind: 'check' },
  { label: 'Garantía de 7 días', kind: 'check' },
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
    question: '¿Es necesario tener talento artístico?',
    answer:
      '¡No! Nuestros modelos están diseñados para principiantes. Si puedes usar tijeras y pegamento, podrás armarlos sin problema. Empieza por los modelos más sencillos y ve avanzando a tu ritmo.',
  },
  {
    question: '¿Cómo recibo los moldes?',
    answer:
      'Una vez confirmado tu pedido, recibirás un correo electrónico con un enlace exclusivo para ingresar a nuestra área de miembros.',
  },
  {
    question: '¿Puedo descargar todo de una sola vez?',
    answer:
      'Para proteger la colección contra la piratería y mantener la seguridad del catálogo, el límite de descarga es de 30 archivos por día (el doble del promedio de uso). Tu acceso es vitalicio, lo que te permite descargar toda la colección de forma organizada a tu ritmo.',
  },
  {
    question: '¿Funciona con una impresora común?',
    answer:
      '¡Sí! La mayoría de los modelos se adaptan a hojas A4 estándar. Solo recomendamos utilizar un papel un poco más grueso (120 g) para un mejor acabado, el cual funciona sin problemas en impresoras domésticas.',
  },
  {
    question: '¿Necesito algún papel especial?',
    answer:
      'Recomendamos papel con gramaje entre 120 g y 240 g para dar firmeza a las esculturas, aunque también puedes practicar con papel común de oficina.',
  },
  {
    question: '¿Pueden hacerlo los niños?',
    answer:
      '¡Por supuesto! Es una actividad fantástica para desarrollar la coordinación motriz y la concentración. En el caso de niños menores de 12 años, recomendamos la supervisión de un adulto para el uso de las tijeras.',
  },
  {
    question: '¿Cuánto tiempo toma armar un modelo?',
    answer:
      'Depende del modelo elegido. Las piezas para principiantes pueden tomar entre 45 minutos y 2 horas. Los proyectos complejos de fin de semana pueden llevarte una tarde entera. ¡Es el tiempo ideal para desconectarte y relajarte!',
  },
  {
    question: '¿Los archivos incluyen instrucciones?',
    answer:
      '¡Sí! La mayoría de los modelos complejos incluyen guías visuales de numeración para facilitar cada doblez y pegado.',
  },
  {
    question: '¿El pago es seguro?',
    answer:
      'Totalmente. Los procesadores de pago utilizan encriptación de alto nivel para que tus datos permanezcan siempre 100 % protegidos.',
  },
];
