import cvFile from "../file/CV-CarlosZambrano-Developer.pdf";

/**
 * Todo el contenido del sitio vive aquí.
 * Edita este archivo para actualizar textos, enlaces y proyectos
 * sin tocar los componentes.
 */

export const profile = {
  name: "Carlos Zambrano",
  brand: "ZamDev",
  roles: [
    "Ingeniero en Sistemas",
    "Desarrollador Fullstack",
    "Consultor Tecnológico",
  ],
  tagline:
    "Construyo aplicaciones web y móviles de principio a fin: interfaces cuidadas, APIs sólidas y despliegues que funcionan.",
  location: "Tepic, Nay. | Guadalajara, Jal.",
  email: "emmanuelzzz123@gmail.com",
  phone: "(311) 391 3306",
  phoneHref: "tel:+523113913306",
  whatsapp: "https://api.whatsapp.com/send?phone=3113913306",
};

export const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/EmmanueelZ",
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
  certificates:
    "https://drive.google.com/file/d/1J3XE9a0rlRPHmtOrrYIWB6tH4qsR3yz7/view?usp=sharing",
};

export const about = {
  intro: [
    "¡Saludos! Soy Carlos Zambrano, un apasionado egresado de la carrera de sistemas del Instituto Tecnológico.",
    "Me considero un entusiasta de la tecnología y un amante de todo lo relacionado con la informática. Con más de 3 años de experiencia en el desarrollo Full Stack, estoy constantemente explorando y expandiendo mis habilidades en el mundo digital.",
  ],
  facts: [
    { label: "Edad", value: "29 años" },
    { label: "Teléfono", value: profile.phone },
    { label: "Estudios", value: "Instituto Tecnológico" },
    { label: "Título", value: "Ingeniero en Sistemas" },
    { label: "Residencia", value: "Tepic / Guadalajara" },
    { label: "Cargo", value: "Desarrollador Fullstack" },
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  ],
  services: [
    { icon: "fa-solid fa-globe", label: "Web Apps" },
    { icon: "fa-solid fa-clipboard-check", label: "Formularios" },
    { icon: "fa-solid fa-credit-card", label: "Pagos" },
    { icon: "fa-solid fa-robot", label: "Chatbots" },
    { icon: "fa-solid fa-plug", label: "Sockets" },
    { icon: "fa-solid fa-shopping-cart", label: "E-commerce" },
    { icon: "fa-solid fa-users-cog", label: "Roles" },
    { icon: "fa-solid fa-mobile-screen", label: "Responsive" },
    { icon: "fa-solid fa-map", label: "Mapas" },
    { icon: "fa-solid fa-cube", label: "Modelos 3D" },
    { icon: "fa-solid fa-comment-dots", label: "SMS / WhatsApp" },
    { icon: "fa-solid fa-wand-magic-sparkles", label: "Automatización" },
  ],
};

export const skillGroups = [
  {
    title: "Técnicas",
    items: [
      { name: "HTML / CSS", level: 80 },
      { name: "JavaScript / TypeScript", level: 80 },
      { name: "React / React Native", level: 90 },
      { name: "Vue / Next / Python", level: 50 },
      { name: "SQL / NoSQL", level: 80 },
      { name: "Java / Spring Boot", level: 50 },
    ],
  },
  {
    title: "Profesionales",
    items: [
      { name: "Comunicación", level: 90 },
      { name: "Trabajo en equipo", level: 85 },
      { name: "Trabajo remoto", level: 90 },
      { name: "CI / CD", level: 90 },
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
    title: "Animazing",
    category: "Web",
    description:
      "Aplicación web real para mi proyecto personal de venta de figuras de anime.",
    image: "/images/animazing-1.webp",
    url: "https://animazing-vaweei.netlify.app",
    alt: "Captura de la tienda en línea Animazing",
  },
  {
    title: "El Camino",
    category: "Web",
    description:
      "Proyecto para una iglesia donde pueden realizar donaciones en línea.",
    image: "/elcamino.webp",
    url: "https://el-camino-app.netlify.app",
    alt: "Captura del sitio de la iglesia El Camino",
  },
  {
    title: "Garmon Solutions",
    category: "Web",
    description:
      "Landing page interactiva y dinámica para la empresa Garmon Solutions.",
    image: "/p0.webp",
    url: "https://garmon-page.netlify.app",
    alt: "Captura de la landing page de Garmon Solutions",
  },
  {
    title: "Facebook Clon",
    category: "Web",
    description:
      "Clon de Facebook creado para aprender a construir redes sociales.",
    image: "/clonfb.webp",
    url: "https://zam-fb.netlify.app/",
    alt: "Captura del clon de Facebook",
  },
  {
    title: "ZAM 3D",
    category: "Web",
    description: "Proyecto de prueba para el uso de renders 3D en la web.",
    image: "/images/zam-3d.webp",
    url: "https://zam-3d.netlify.app",
    alt: "Captura del proyecto de renders 3D ZAM 3D",
  },
  {
    title: "Chat Grupal",
    category: "Web",
    description:
      "PWA creada para tener un chat grupal con personajes ficticios.",
    image: "/p4.webp",
    url: "https://chatzam.netlify.app",
    alt: "Captura de la aplicación de chat grupal",
  },
  {
    title: "Pokémon API",
    category: "Web",
    description: "Aplicación web de Pokémon que consume una API pública.",
    image: "/p5.webp",
    url: "https://pokedex-zam.netlify.app",
    alt: "Captura de la aplicación Pokémon API",
  },
  {
    title: "Animazing App",
    category: "Móvil",
    description: "Aplicación móvil para leer libros y aprender inglés.",
    image: "/images/animazing-app.webp",
    url: "https://expo.dev/artifacts/eas/oa9GaWDoTnw8c9MKfLXB7.apk",
    alt: "Captura de la aplicación móvil Animazing",
  },
];
