import cvFile from "../file/CV-AdministradorPlataformas-CarlosZambrano.pdf";

/**
 * Todo el contenido del sitio vive aquí.
 * Edita este archivo para actualizar textos, enlaces y proyectos
 * sin tocar los componentes.
 */

export const profile = {
  name: "Carlos Zambrano",
  brand: "ZamDev",
  roles: [
    "Desarrollador Web Fullstack",
    "Especialista en IA aplicada",
    "Apps y software a medida",
    "Consultor Tecnológico",
  ],
  tagline:
    "Construyo aplicaciones y sistemas a medida, integro IA en productos reales y cuido cada detalle de la experiencia.",
  location: "Tepic, Nay. | Guadalajara, Jal.",
  email: "emmanuelzzz123@gmail.com",
  phone: "(311) 391 3306",
  phoneHref: "tel:+523113913306",
  whatsapp: "https://api.whatsapp.com/send?phone=3113913306",
  availability: {
    label: "Disponible para nuevos proyectos",
    detail: "Freelance o colaboración remota · Zona GMT-6",
  },
};

export const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/carlos.zambrano.696166.",
    icon: "fa-brands fa-facebook-f",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/carlos-zambra/",
    icon: "fa-brands fa-linkedin-in",
  },
  {
    label: "WhatsApp",
    href: profile.whatsapp,
    icon: "fa-brands fa-whatsapp",
  },
];

export const links = {
  cv: cvFile,
  certificates: "https://i.ibb.co/GRzN3Wg/Carlos-Zambrano-Certificado.jpg",
};

export const about = {
  intro: [
    "¡Saludos! Soy Carlos Zambrano, Ingeniero en Sistemas y Desarrollador Web Fullstack con más de 4 años de experiencia creando productos digitales.",
    "Me especializo en desarrollo web, aplicaciones móviles y soluciones a medida: desde landing pages y tiendas en línea hasta sistemas internos, integraciones con IA y visores 3D. Me involucro en todo el ciclo: entiendo el problema, diseño la solución y la dejo funcionando en producción.",
  ],
  facts: [
    { label: "Edad", value: "29 años" },
    { label: "Experiencia", value: "+4 años" },
    { label: "Teléfono", value: profile.phone },
    { label: "Estudios", value: "Instituto Tecnológico" },
    { label: "Título", value: "Ingeniero en Sistemas" },
    { label: "Residencia", value: "Tepic / Guadalajara" },
    { label: "Cargo", value: "Desarrollador Web Fullstack" },
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  ],
  services: [
    { icon: "fa-solid fa-globe", label: "Web Apps" },
    { icon: "fa-solid fa-code", label: "Sistemas a medida" },
    { icon: "fa-solid fa-mobile-screen", label: "Apps móviles" },
    { icon: "fa-solid fa-robot", label: "IA aplicada" },
    { icon: "fa-solid fa-database", label: "SAP / ERP" },
    { icon: "fa-solid fa-shopping-cart", label: "E-commerce" },
    { icon: "fa-solid fa-credit-card", label: "Pagos" },
    { icon: "fa-solid fa-wand-magic-sparkles", label: "Automatización" },
    { icon: "fa-solid fa-cube", label: "Modelos 3D" },
    { icon: "fa-solid fa-map", label: "Mapas" },
    { icon: "fa-solid fa-plug", label: "Tiempo real" },
    { icon: "fa-solid fa-comment-dots", label: "SMS / WhatsApp" },
  ],
};

export const skillGroups = [
  {
    title: "Técnicas",
    kind: "bars",
    items: [
      { name: "HTML / CSS", level: "Avanzado" },
      { name: "JavaScript / TypeScript", level: "Avanzado" },
      { name: "React / React Native", level: "Avanzado" },
      { name: "SQL / NoSQL", level: "Avanzado" },
      { name: "IA aplicada (OpenAI API)", level: "Avanzado" },
      { name: "Next / Vue / Python", level: "Intermedio" },
      { name: "C# / .NET", level: "Intermedio" },
      { name: "Java / Spring Boot", level: "Intermedio" },
      { name: "SAP / ERP", level: "Intermedio" },
      { name: "CI/CD y despliegues", level: "Intermedio" },
    ],
  },
  {
    title: "Profesionales",
    kind: "chips",
    description:
      "Cómo trabajo con clientes y equipos, más allá del código.",
    items: [
      { name: "Comunicación" },
      { name: "Trabajo en equipo" },
      { name: "Resolución de problemas" },
      { name: "Adaptabilidad" },
      { name: "Trabajo remoto" },
      { name: "Orientación al cliente" },
    ],
  },
];

export const education = [
  {
    title: "Especialidad en Desarrollo Ágil",
    place: "Instituto Tecnológico de Tepic",
    period: "2022 - 2023",
    description:
      "Curso de materias para el desarrollo ágil de aplicaciones web y móviles:",
    bullets: [
      "Gestión de Proyectos",
      "Desarrollo Móvil",
      "Aplicaciones Híbridas",
      "Programación Web",
      "Inteligencia Artificial",
      "Programación Lógica y Funcional",
      "Graficación",
      "Autómatas",
    ],
  },
  {
    title: "Ingeniería en Sistemas Computacionales",
    place: "Instituto Tecnológico de Tepic",
    period: "2018 - 2023",
    description:
      "Ingeniería a nivel licenciatura en la carrera de Sistemas Computacionales con especialidad en desarrollo ágil de aplicaciones.",
  },
  {
    title: "Profesional Técnico Bachiller",
    place: "Colegio Nacional de Educación Profesional Técnica",
    period: "2012 - 2016",
    description:
      "Estudio de la carrera de informática a nivel bachillerato (educación media superior) en el instituto CONALEP de Tepic.",
  },
];

export const experience = [
  {
    title: "SRV Sistemas",
    role: "Desarrollador Web & Soporte",
    period: "2026 - Actualidad",
    description:
      "Desarrollo y soporte de sistemas y aplicaciones web a medida para clientes como Onix y Tostadas Norteñas, con trabajo presencial en Tepic.",
    bullets: [
      "Desarrollo de sistemas y apps web a medida",
      "Soporte y mantenimiento a clientes",
      "SQL y C# en entornos empresariales",
      "React, Next.js e integración de IA",
    ],
  },
  {
    title: "Garmon Solutions",
    role: "Fullstack Developer",
    period: "2024",
    description:
      "Encargado de crear y desarrollar proyectos para nuestros clientes, desde landing pages y tiendas online hasta aplicaciones con un propósito específico.",
    bullets: [
      "Análisis de requisitos",
      "Diseño de soluciones",
      "Desarrollo de software",
      "Pruebas y depuración",
      "Despliegue online",
      "Mantenimiento",
      "Respaldo de información",
    ],
  },
  {
    title: "Coca-Cola Company",
    role: "Fullstack Developer",
    period: "2023",
    description:
      "Desarrollé una aplicación web desde cero para optimizar y agilizar el proceso de contratos físicos y entrega de enfriadores, transformándolo en un flujo de trabajo completamente digital.",
    bullets: [
      "Desarrollo de chatbots con la API de OpenAI",
      "Manejo de PDFs, videos e imágenes",
      "Cifrado de datos",
      "Diseño y construcción de componentes y servicios reutilizables",
      "Administración de base de datos",
    ],
  },
  {
    title: "Web Solutions Tepic",
    role: "Web Developer",
    period: "2022",
    description:
      "Diseño, desarrollo y mantenimiento de aplicaciones web.",
    bullets: [
      "Diseño de módulos interactivos utilizando Figma",
      "Diseño, creación y alojamiento de la base de datos",
      "Desarrollo web con HTML, CSS, React, JS y Node",
      "Encriptación y microservicios",
      "Apoyo y mantenimiento de los servicios web",
    ],
  },
];

export const projects = [
  {
    title: "Reparapp · Gestión de talleres",
    category: "Móvil",
    description:
      "Aplicación para talleres de reparación: recepción de equipos y vehículos, seguimiento de trabajos, cobros, clientes, catálogos, equipo y administración. Funciona en web y Android, con datos en Supabase y una demo local.",
    highlight:
      "Del mostrador al cobro: cada trabajo, repuesto y pago en un solo flujo.",
    image: "/images/reparapp-app.webp",
    url: "https://reparapp-772.netlify.app/",
    alt: "Pantalla de Inicio de Reparapp con el resumen del día, trabajos por atender y accesos a trabajos y cobros",
    tags: ["React Native", "Expo", "TypeScript", "Supabase"],
    linkLabel: "Abrir aplicación",
    featured: true,
  },
  {
    title: "Reparapp · Laboratorio de diseño",
    category: "Diseño de producto",
    description:
      "Antes de escribir la interfaz construí un laboratorio para comparar cuatro paletas, modo claro/oscuro, densidad, navegación y color de estados. Las pantallas se navegan de verdad y cada combinación mide su contraste WCAG en vivo.",
    highlight:
      "Elegir el sistema visual con datos: paletas, accesibilidad y comportamiento probados antes del código.",
    image: "/images/reparapp-lab.webp",
    url: "https://reparapp-772.netlify.app/diseno/",
    alt: "Laboratorio interactivo de diseño de Reparapp con la app y los controles de tema",
    tags: ["Sistema de diseño", "Prototipo interactivo", "WCAG", "React Native Web"],
    linkLabel: "Abrir laboratorio",
  },
  {
    title: "SRV Nube",
    category: "Web",
    description:
      "Sistema de gestión para negocios, en local o en la nube: productos e inventario, e-commerce, facturación electrónica con timbrado del SAT, panel de ventas y reportes.",
    highlight:
      "Inventario, ventas y facturación SAT en un solo panel, sin hojas de cálculo.",
    image: "/images/srv-nube.webp",
    url: "https://srv-nube-frontend.vercel.app/",
    alt: "Panel de ventas del sistema SRV Nube con módulos de productos, e-commerce y facturación",
    tags: ["Sistema web", "SAT / Facturación", "E-commerce", "Inventario"],
    featured: true,
  },
  {
    title: "Modelado & Ensamble 3D",
    category: "Web",
    description:
      "Visor 3D interactivo para ensamblajes: despiece de piezas, vistas guiadas y modo de conducción. Sirve para revisar planos y prototipos antes de fabricarlos.",
    highlight:
      "Revisa ensambles y prototipos en el navegador antes de fabricar, sin instalar software.",
    image: "/images/modelado-ensamble.webp",
    url: "https://modelado-ensamble.netlify.app",
    alt: "Visor 3D interactivo del Robot SRV con despiece de piezas",
    tags: ["3D interactivo", "Ensamblaje", "Prototipos"],
    featured: true,
  },
  {
    title: "Animazing",
    category: "Web",
    description:
      "Tienda en línea real para vender figuras de anime: catálogo de productos, carrito y proceso de compra completo.",
    highlight:
      "Catálogo, carrito y compra en línea listos para vender desde el primer día.",
    image: "/images/animazing-1.webp",
    url: "https://animazing-vaweei.netlify.app",
    alt: "Captura de la tienda en línea Animazing",
    tags: ["E-commerce", "Pagos", "Catálogo"],
  },
  {
    title: "El Camino",
    category: "Web",
    description:
      "Sitio para una iglesia con donaciones en línea y un flujo de pago pensado para facilitar aportaciones desde cualquier lugar.",
    highlight:
      "Donaciones en línea en menos de un minuto, desde cualquier dispositivo.",
    image: "/elcamino.webp",
    url: "https://el-camino-app.netlify.app",
    alt: "Captura del sitio de la iglesia El Camino",
    tags: ["Donaciones", "Pagos en línea"],
  },
  {
    title: "Garmon Solutions",
    category: "Web",
    description:
      "Landing page interactiva para una empresa de software: animaciones, secciones dinámicas y diseño responsive.",
    highlight:
      "Presenta el servicio con animaciones y guía al visitante hasta el contacto.",
    image: "/p0.webp",
    url: "https://garmon-page.netlify.app",
    alt: "Captura de la landing page de Garmon Solutions",
    tags: ["Landing page", "Animaciones"],
  },
  {
    title: "Facebook Clon",
    category: "Web",
    description:
      "Red social funcional creada como ejercicio: registro de usuarios, publicaciones y feed.",
    highlight:
      "Registro, publicaciones y feed funcionando de punta a punta.",
    image: "/clonfb.webp",
    url: "https://zam-fb.netlify.app/",
    alt: "Captura del clon de Facebook",
    tags: ["Red social", "Autenticación"],
  },
  {
    title: "Chat Grupal",
    category: "Web",
    description:
      "PWA de chat grupal con personajes ficticios: mensajes en tiempo real y notificaciones.",
    highlight:
      "Mensajes en tiempo real con notificaciones e instalación como app.",
    image: "/p4.webp",
    url: "https://chatzam.netlify.app",
    alt: "Captura de la aplicación de chat grupal",
    tags: ["Tiempo real", "PWA"],
  },
  {
    title: "Pokémon API",
    category: "Web",
    description:
      "Buscador de Pokémon que consume una API pública y muestra el detalle de cada personaje.",
    highlight:
      "Búsqueda instantánea y detalle de cada Pokémon desde una API pública.",
    image: "/p5.webp",
    url: "https://pokedex-zam.netlify.app",
    alt: "Captura de la aplicación Pokémon API",
    tags: ["API REST", "Búsqueda"],
  },
  {
    title: "ZAM 3D",
    category: "Web",
    description:
      "Experimentos de renders y modelos 3D interactivos directamente en el navegador.",
    highlight:
      "Modelos 3D interactivos que corren directo en el navegador, sin plugins.",
    image: "/images/zam-3d.webp",
    url: "https://zam-3d.netlify.app",
    alt: "Captura del proyecto de renders 3D ZAM 3D",
    tags: ["3D", "Web interactiva"],
  },
  {
    title: "Apprende",
    category: "Móvil",
    description:
      "App móvil de lectura bilingüe (español/inglés) para aprender inglés: biblioteca por niveles A1–C2, filtros, favoritos, progreso de lectura y sistema de XP. Desarrollada con React Native, Expo y Supabase.",
    highlight:
      "Lectura por niveles A1–C2 con progreso y XP que fomenta el hábito diario.",
    image: "/images/apprende.webp",
    alt: "Pantalla de la app Apprende con las categorías de libros",
    tags: ["App móvil", "React Native", "Supabase", "Inglés"],
    portrait: true,
  },
];
