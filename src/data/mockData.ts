import type {
  Service,
  ProcessStep,
  TeamMember,
  Testimonial,
  FAQItem,
  Partner,
  SocialProof,
  HeroSlide,
} from "../utils/types";

export const services: Service[] = [
  {
    id: "importacion",
    icon: "IconPackage",
    title: "Importación de Equipos Científicos",
    description:
      "Gestión integral de importación de instrumentos y equipos de laboratorio con todas las certificaciones necesarias.",
    features: [
      "Trámites aduaneros completos",
      "Certificaciones FDA y CE",
      "Seguro internacional",
      "Seguimiento en tiempo real",
    ],
  },
  {
    id: "distribucion",
    icon: "IconTruck",
    title: "Distribución Nacional",
    description:
      "Red de distribución especializada que cubre todo el territorio peruano con equipos sensibles.",
    features: [
      "Cobertura nacional",
      "Transporte especializado",
      "Rastreo GPS",
      "Entrega en 24-48h",
    ],
  },
  {
    id: "certificacion",
    icon: "IconCertificate",
    title: "Certificaciones y Registros",
    description:
      "Asesoría y gestión de registros sanitarios, permisos DIGEMID y certificaciones de calidad.",
    features: [
      "Registro DIGEMID",
      "Certificados de calidad",
      "Documentación técnica",
      "Validación de equipos",
    ],
  },
  {
    id: "consultoria",
    icon: "IconBulb",
    title: "Consultoría Especializada",
    description:
      "Asesoramiento experto en selección de equipos, optimización logística y cumplimiento normativo.",
    features: [
      "Selección de equipos",
      "Análisis de costos",
      "Optimización de procesos",
      "Capacitación técnica",
    ],
  },
];

export const processSteps: ProcessStep[] = [
  {
    id: "contacto",
    step: 1,
    title: "Contacto Inicial",
    description:
      "Nos cuentas tus necesidades y te asesoramos sobre las mejores opciones disponibles.",
    icon: "IconPhone",
  },
  {
    id: "cotizacion",
    step: 2,
    title: "Cotización Detallada",
    description:
      "Elaboramos una propuesta completa con costos, tiempos y alternativas de financiamiento.",
    icon: "IconFileText",
  },
  {
    id: "importacion",
    step: 3,
    title: "Importación y Trámites",
    description:
      "Gestionamos toda la logística internacional y trámites aduaneros necesarios.",
    icon: "IconWorld",
  },
  {
    id: "entrega",
    step: 4,
    title: "Entrega e Instalación",
    description:
      "Entregamos el equipo en tu ubicación e incluimos instalación y capacitación inicial.",
    icon: "IconCheck",
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: "director",
    name: "Dr. Carlos Mendoza",
    role: "Director General",
    bio: "15 años de experiencia en comercio exterior de equipos científicos y tecnología médica.",
    image: "/placeholder-avatar.jpg",
  },
  {
    id: "logistica",
    name: "Ing. María González",
    role: "Especialista en Logística",
    bio: "Experta en cadena de suministro internacional y optimización de rutas de importación.",
    image: "/placeholder-avatar.jpg",
  },
  {
    id: "aduanas",
    name: "Lic. Roberto Silva",
    role: "Coordinador de Aduanas",
    bio: "Especialista en trámites aduaneros y normativa DIGEMID con más de 10 años de experiencia.",
    image: "/placeholder-avatar.jpg",
  },
  {
    id: "atencion",
    name: "Ana Torres",
    role: "Atención al Cliente",
    bio: "Dedicada a brindar soporte personalizado y seguimiento continuo a nuestros clientes.",
    image: "/placeholder-avatar.jpg",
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
  { label: "Importaciones exitosas", value: "500+" },
  { label: "Clientes satisfechos", value: "200+" },
  { label: "Países de origen", value: "25+" },
];

export const heroSlides: HeroSlide[] = [
  {
    id: "slide-1",
    title: "Importación de",
    highlight: "Equipos Científicos",
    description:
      "Somos especialistas en logística e importación de equipamiento científico para laboratorios, universidades e instituciones de investigación en Perú.",
    image:
      "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=1200&h=800&fit=crop&auto=format&q=80",
    imageAlt: "Laboratorio científico moderno con equipos de última generación",
    layout: "left",
    ctaPrimary: { text: "Solicitar Cotización", href: "#contacto" },
    ctaSecondary: { text: "Ver Servicios", href: "#servicios" },
  },
  {
    id: "slide-2",
    title: "Tecnología de",
    highlight: "Vanguardia",
    description:
      "Equipos de laboratorio certificados con estándares internacionales FDA y CE. Garantía completa y soporte técnico en todo el Perú.",
    image:
      "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=1200&h=800&fit=crop&auto=format&q=80",
    imageAlt: "Microscopio de alta precisión en laboratorio",
    layout: "center",
    ctaPrimary: { text: "Explorar Equipos", href: "#servicios" },
    ctaSecondary: { text: "Conocer Proceso", href: "#proceso" },
  },
  {
    id: "slide-3",
    title: "Distribución",
    highlight: "Nacional",
    description:
      "Cobertura en todo el territorio peruano. Transporte especializado con rastreo GPS y entrega en 24-48 horas para equipos sensibles.",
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
  tagline: "Logística e Importaciones Científicas",
  description:
    "Especialistas en importación y distribución de equipos científicos en Perú",
  email: "contacto@biologistics.pe",
  phone: "+51 999 999 999",
  address: "Lima, Perú",
  whatsapp: "+51999999999",
};
