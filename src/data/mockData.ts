import type {
  Service,
  ProcessStep,
  TeamMember,
  Testimonial,
  FAQItem,
  Partner,
  SocialProof,
  HeroSlide,
  FeaturedBrand,
} from "../utils/types";

export const services: Service[] = [
  {
    id: "microscopio-olympus",
    icon: "IconMicroscope",
    title: "Microscopio Olympus CX43",
    description:
      "Microscopio biológico de alto rendimiento con óptica LED y ergonomía avanzada para laboratorios clínicos.",
    features: [
      "Iluminación LED de larga duración",
      "Objetivos plan acromáticos",
      "Sistema óptico UIS2",
      "Diseño ergonómico anti-fatiga",
    ],
  },
  {
    id: "centrifuga-eppendorf",
    icon: "IconRotate",
    title: "Centrífuga Eppendorf 5425",
    description:
      "Microcentrífuga de alta velocidad con tecnología de bajo ruido y rotores intercambiables.",
    features: [
      "Velocidad máxima 21,130 × g",
      "Capacidad 24 × 1.5/2.0 ml",
      "Tecnología ECO de ahorro energético",
      "Operación silenciosa <45 dB",
    ],
  },
  {
    id: "espectrofotometro-thermo",
    icon: "IconFlask",
    title: "Espectrofotómetro Thermo NanoDrop",
    description:
      "Espectrofotómetro UV-Vis de microvolumen para cuantificación de ácidos nucleicos y proteínas.",
    features: [
      "Requiere solo 1-2 µL de muestra",
      "Medición en 3 segundos",
      "Rango espectral 190-850 nm",
      "Software intuitivo integrado",
    ],
  },
  {
    id: "ultracongelador-haier",
    icon: "IconSnowflake",
    title: "Ultracongelador Haier DW-86L728",
    description:
      "Ultracongelador de -86°C con sistema de refrigeración dual y máxima eficiencia energética.",
    features: [
      "Temperatura -40°C a -86°C",
      "Capacidad 728 litros",
      "Alarmas visuales y sonoras",
      "Sistema de respaldo de CO2",
    ],
  },
];

export const featuredBrands: FeaturedBrand[] = [
  {
    id: "olympus",
    icon: "IconMicroscope",
    title: "Olympus",
    description:
      "Líder mundial en microscopía óptica y soluciones de imagen para ciencias de la vida e industria.",
    features: [
      "Microscopios de investigación",
      "Sistemas de imagen digital",
      "Equipos de inspección industrial",
      "Soporte técnico global",
    ],
  },
  {
    id: "eppendorf",
    icon: "IconRotate",
    title: "Eppendorf",
    description:
      "Fabricante premium de equipos de laboratorio para manipulación de líquidos, cultivo celular y procesamiento de muestras.",
    features: [
      "Pipetas de precisión",
      "Centrífugas de alta velocidad",
      "Equipos de PCR",
      "Consumibles certificados",
    ],
  },
  {
    id: "thermo-fisher",
    icon: "IconFlask",
    title: "Thermo Fisher Scientific",
    description:
      "La empresa más grande del mundo en el sector de ciencias de la vida, ofreciendo instrumentos analíticos y reactivos.",
    features: [
      "Espectrofotómetros",
      "Equipos de cromatografía",
      "Reactivos y kits",
      "Software de análisis",
    ],
  },
  {
    id: "haier-biomedical",
    icon: "IconSnowflake",
    title: "Haier Biomedical",
    description:
      "Especialistas en soluciones de cadena de frío y almacenamiento para laboratorios y bancos de sangre.",
    features: [
      "Ultracongeladores -86°C",
      "Refrigeradores de banco de sangre",
      "Congeladores de plasma",
      "Sistemas IoT integrados",
    ],
  },
];

export const processSteps: ProcessStep[] = [
  {
    id: "consulta",
    step: 1,
    title: "Consulta tu Equipo",
    description:
      "Cuéntanos qué equipo necesitas y te asesoramos sobre las mejores opciones del mercado.",
    icon: "IconPhone",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=400&fit=crop&auto=format&q=80",
  },
  {
    id: "cotizacion",
    step: 2,
    title: "Cotización Personalizada",
    description:
      "Recibe una propuesta detallada con precios, especificaciones técnicas y opciones de pago.",
    icon: "IconFileText",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop&auto=format&q=80",
  },
  {
    id: "compra",
    step: 3,
    title: "Compra Segura",
    description:
      "Procesa tu pedido con total seguridad. Nos encargamos de la importación y trámites.",
    icon: "IconShoppingCart",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&auto=format&q=80",
  },
  {
    id: "entrega",
    step: 4,
    title: "Entrega e Instalación",
    description:
      "Recibe tu equipo con instalación profesional, garantía completa y capacitación incluida.",
    icon: "IconCheck",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop&auto=format&q=80",
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: "director",
    name: "Dr. Carlos Mendoza",
    role: "Director General",
    bio: "15 años de experiencia en comercio exterior de equipos científicos y tecnología médica.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&auto=format&q=80",
  },
  {
    id: "logistica",
    name: "Ing. María González",
    role: "Especialista en Logística",
    bio: "Experta en cadena de suministro internacional y optimización de rutas de importación.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&auto=format&q=80",
  },
  {
    id: "aduanas",
    name: "Lic. Roberto Silva",
    role: "Coordinador de Aduanas",
    bio: "Especialista en trámites aduaneros y normativa DIGEMID con más de 10 años de experiencia.",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&auto=format&q=80",
  },
  {
    id: "atencion",
    name: "Ana Torres",
    role: "Atención al Cliente",
    bio: "Dedicada a brindar soporte personalizado y seguimiento continuo a nuestros clientes.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&auto=format&q=80",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    author: "Dr. Luis Ramírez",
    role: "Director de Laboratorio",
    company: "Universidad Nacional Mayor de San Marcos",
    content:
      "Excelente servicio. Nos ayudaron a importar equipos de cromatografía con todos los permisos en tiempo récord. Muy profesionales.",
    rating: 5,
  },
  {
    id: "2",
    author: "Dra. Patricia Vega",
    role: "Jefa de Investigación",
    company: "Instituto Nacional de Salud",
    content:
      "La asesoría fue fundamental para elegir el equipo correcto. El proceso de importación fue transparente y sin contratiempos.",
    rating: 5,
  },
  {
    id: "3",
    author: "Ing. Jorge Castro",
    role: "Gerente de Operaciones",
    company: "LabPeru S.A.C.",
    content:
      "Llevamos 3 años trabajando con ellos. Confiables, puntuales y siempre dispuestos a resolver cualquier inconveniente.",
    rating: 5,
  },
  {
    id: "4",
    author: "Dra. Carmen López",
    role: "Directora",
    company: "Centro de Investigación Biomédica",
    content:
      "Importamos equipos especializados de Europa. Todo el proceso fue impecable desde la cotización hasta la instalación.",
    rating: 5,
  },
  {
    id: "5",
    author: "Dr. Fernando Ruiz",
    role: "Investigador Principal",
    company: "UPCH - Cayetano Heredia",
    content:
      "Servicio excepcional. Nos mantuvieron informados en cada etapa y resolvieron todas nuestras dudas técnicas.",
    rating: 5,
  },
];

export const faqItems: FAQItem[] = [
  {
    id: "1",
    question: "¿Cuánto tiempo tarda una importación típica?",
    answer:
      "El tiempo promedio es de 45-60 días desde la orden de compra hasta la entrega en Perú. Esto incluye fabricación (si aplica), envío internacional, trámites aduaneros y transporte local. Ofrecemos seguimiento en tiempo real durante todo el proceso.",
  },
  {
    id: "2",
    question: "¿Qué documentos necesito para iniciar una importación?",
    answer:
      "Necesitas: RUC de tu institución, autorización de compra o presupuesto aprobado, y especificaciones técnicas del equipo. Nosotros te asesoramos sobre los documentos adicionales según el tipo de equipo y su uso previsto.",
  },
  {
    id: "3",
    question: "¿Ofrecen financiamiento o facilidades de pago?",
    answer:
      "Sí, trabajamos con instituciones financieras especializadas en equipamiento científico. Ofrecemos planes de pago flexibles y podemos estructurar la operación según tu presupuesto y flujo de caja institucional.",
  },
  {
    id: "4",
    question: "¿Los equipos incluyen garantía y servicio técnico?",
    answer:
      "Todos nuestros equipos incluyen garantía del fabricante (típicamente 1-2 años). Además, coordinamos el servicio técnico post-venta, capacitaciones y disponibilidad de repuestos en Perú.",
  },
  {
    id: "5",
    question: "¿Puedo importar equipos usados o reacondicionados?",
    answer:
      "Sí, pero deben cumplir con la normativa peruana vigente. Te asesoramos sobre los requisitos específicos, certificaciones necesarias y evaluamos la viabilidad según el tipo de equipo y su antigüedad.",
  },
  {
    id: "6",
    question: "¿Qué costos adicionales debo considerar además del equipo?",
    answer:
      "Debes considerar: flete internacional, seguro, derechos arancelarios (variable según equipo), IGV, almacenaje, desaduanaje y transporte local. Te entregamos una cotización detallada con todos los costos antes de proceder.",
  },
];

export const partners: Partner[] = [
  {
    id: "1",
    name: "Partner Internacional 1",
    logo: "/placeholder-logo-1.svg",
  },
  {
    id: "2",
    name: "Partner Internacional 2",
    logo: "/placeholder-logo-2.svg",
  },
  {
    id: "3",
    name: "Partner Internacional 3",
    logo: "/placeholder-logo-3.svg",
  },
  {
    id: "4",
    name: "Certificación ISO",
    logo: "/placeholder-logo-4.svg",
  },
  {
    id: "5",
    name: "DIGEMID Autorizado",
    logo: "/placeholder-logo-5.svg",
  },
  {
    id: "6",
    name: "Partner Logístico",
    logo: "/placeholder-logo-6.svg",
  },
  {
    id: "7",
    name: "Partner Tecnológico",
    logo: "/placeholder-logo-7.svg",
  },
  {
    id: "8",
    name: "Asociación Científica",
    logo: "/placeholder-logo-8.svg",
  },
];

export const socialProof: SocialProof[] = [
  { label: "Años de experiencia", value: "15+" },
  { label: "Equipos vendidos", value: "500+" },
  { label: "Clientes satisfechos", value: "200+" },
  { label: "Marcas disponibles", value: "50+" },
];

export const heroSlides: HeroSlide[] = [
  {
    id: "slide-1",
    title: "Venta de",
    highlight: "Equipos Científicos",
    description:
      "Vendemos equipamiento científico de las mejores marcas internacionales para laboratorios, universidades e instituciones de investigación en Perú.",
    image:
      "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=1200&h=800&fit=crop&auto=format&q=80",
    imageAlt: "Laboratorio científico moderno con equipos de última generación",
    layout: "left",
    ctaPrimary: { text: "Solicitar Cotización", href: "#contacto" },
    ctaSecondary: { text: "Ver Productos", href: "#productos" },
  },
  {
    id: "slide-2",
    title: "Tecnología de",
    highlight: "Vanguardia",
    description:
      "Microscopios, centrífugas, espectrofotómetros y más. Equipos certificados FDA y CE con garantía completa y soporte técnico.",
    image:
      "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=1200&h=800&fit=crop&auto=format&q=80",
    imageAlt: "Microscopio de alta precisión en laboratorio",
    layout: "center",
    ctaPrimary: { text: "Explorar Equipos", href: "#productos" },
    ctaSecondary: { text: "Conocer Proceso", href: "#proceso" },
  },
  {
    id: "slide-3",
    title: "Entrega en Todo",
    highlight: "el Perú",
    description:
      "Compra segura con envío a nivel nacional. Transporte especializado, instalación profesional y capacitación incluida.",
    image:
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=1200&h=800&fit=crop&auto=format&q=80",
    imageAlt: "Equipo de distribución y logística especializada",
    layout: "right",
    ctaPrimary: { text: "Contactar Ahora", href: "#contacto" },
    ctaSecondary: { text: "Ver Testimonios", href: "#testimonios" },
  },
];

export const companyInfo = {
  name: "Biologistics",
  tagline: "Venta de Equipos Científicos",
  description:
    "Venta e importación de equipos científicos para laboratorios en Perú",
  email: "contacto@biologistics.pe",
  phone: "+51 999 999 999",
  address: "Lima, Perú",
  whatsapp: "+51999999999",
};
