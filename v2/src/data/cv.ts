/* =====================================================================
   cv.ts — ÚNICA fuente de verdad del CV.
   Editá acá tus datos: secciones, terminal, Command Palette y la
   versión imprimible se generan a partir de este archivo.
   ===================================================================== */

export type Accent = "cyan" | "emerald" | "violet" | "amber" | "blue" | "rose";

export interface Experience {
  role: string;
  company: string;
  url?: string;
  urlLabel?: string;
  period: string;
  periodExtra?: string;
  current: boolean;
  type: string;
  accent: Accent;
  bullets: string[];
  tags: string[];
}

export interface Project {
  name: string;
  kind: string;
  description: string;
  tags: string[];
  url?: string;
  urlLabel?: string;
  status: "live" | "ongoing" | "campaign";
  accent: Accent;
}

export interface SkillGroup {
  key: string;
  label: string;
  accent: Accent;
  items: { name: string; tip: string }[];
}

export interface Education {
  title: string;
  institution: string;
  period: string;
  current: boolean;
}

export const profile = {
  name: "Pablo Facundo Merkin Vera",
  alias: "Facu Merkin",
  role: "Web Developer",
  focus: "Automatizaciones & Infraestructura Web",
  studies: "Estudiante de Ingeniería en Informática (UBA)",
  location: "CABA, Argentina",
  locationLong: "Ciudad Autónoma de Buenos Aires (CABA), Argentina",
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "Intermedio" },
  ],
  status: "Open to work",
  /* Foto: guardala en v2/public/ con este nombre (jpg, png o webp, cuadrada idealmente).
     Si el archivo no existe se muestran tus iniciales. */
  photo: "foto.jpg",
  about:
    "Desarrollador web y estudiante de Ingeniería en Informática en la UBA. Me enfoco en construir soluciones web a medida, automatizaciones con webhooks y gestión de infraestructura (dominios/DNS). Combino perfil técnico con experiencia real liderando equipos y resolviendo operaciones de alta demanda.",
  highlights: [
    { title: "Webs a medida", text: "Landing pages, funnels y sitios WordPress orientados a conversión." },
    { title: "Automatizaciones", text: "Webhooks (Pluga) + Google Sheets para operar pedidos sin carga manual." },
    { title: "Infraestructura", text: "Dominios, DNS, hosting y configuración técnica de plataformas." },
    { title: "Liderazgo", text: "2+ años liderando equipos en operaciones de alta demanda." },
  ],
};

/* Contacto — el email se reutilizó de la v1.
   TODO: reemplazá TU-USUARIO por tus URLs reales de LinkedIn y GitHub.
   Mientras tengan TU-USUARIO, no se muestran en el sitio. */
export const contact = {
  email: "facundomerkin@gmail.com",
  linkedin: "https://www.linkedin.com/in/TU-USUARIO",
  github: "https://github.com/TU-USUARIO",
  whatsapp: "", // opcional, formato: https://wa.me/54911XXXXXXXX
};

/* Si dejás un PDF en /public (ej: public/CV-Facu-Merkin.pdf) poné acá
   "CV-Facu-Merkin.pdf" y "Export CV" lo descargará. Vacío = imprime una
   versión limpia del CV (Guardar como PDF). */
export const pdfUrl: string = "";

/* Soporte IT para empresas (se muestra en README.md y en la terminal: `soporte`).
   TODO: revisá la lista y dejá solo lo que hacés realmente. */
export const itSupport = {
  title: "Soporte IT · Hardware & Software",
  pitch:
    "Además del desarrollo web, me ocupo del mantenimiento de equipos y de que la tecnología de tu empresa funcione sin interrupciones.",
  services: [
    "Mantenimiento preventivo y correctivo de PCs y notebooks (limpieza, pasta térmica, upgrades de RAM y SSD).",
    "Diagnóstico y solución de fallas de hardware y software.",
    "Instalación y configuración de sistemas operativos, drivers y software de oficina.",
    "Configuración de redes, Wi-Fi, impresoras y periféricos.",
    "Backups, eliminación de malware y puesta a punto de equipos.",
    "Soporte técnico a usuarios, presencial o remoto.",
  ],
};

export const isPlaceholder = (url: string) => !url || /TU-USUARIO/i.test(url);
export const prettyUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export const experience: Experience[] = [
  {
    role: "Desarrollador Web Freelance",
    company: "Independiente",
    period: "2026 – Actualidad",
    current: true,
    type: "Freelance",
    accent: "cyan",
    bullets: [
      "Desarrollo de landing pages a medida y embudos de venta con HTML, CSS, JavaScript y WordPress.",
      "Flujos de trabajo modernos asistidos por IA (VS Code, Claude Code) priorizando código limpio y performance.",
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "WordPress", "Claude Code"],
  },
  {
    role: "Cofundador & Tech Lead",
    company: "WePick",
    url: "https://somoswepick.com",
    urlLabel: "somoswepick.com",
    period: "May 2026 – Actualidad",
    current: true,
    type: "Cofundador",
    accent: "emerald",
    bullets: [
      "Arquitectura web completa en WordPress, configuración de hosting y dominio.",
      "Automatización de pedidos mediante webhooks (Pluga) conectados a Google Sheets para la operación de delivery local en CABA.",
    ],
    tags: ["WordPress", "Webhooks", "Pluga", "Google Sheets", "Hosting", "DNS"],
  },
  {
    role: "Web Developer, Automatizaciones & Account Manager",
    company: "Influendedores (Advaling / Honell)",
    period: "Mar 2025 – Abr 2026",
    periodExtra: "Part-time: Sep 2026 – Nov 2026",
    current: false,
    type: "Relación de dependencia",
    accent: "violet",
    bullets: [
      "Administración de infraestructura web: dominios, registros DNS y configuraciones técnicas en Systeme.io.",
      "Desarrollo y despliegue de funnels multi-página (registro, VSL, thank-you pages) para proyectos como ESCALA y Zibanna.",
    ],
    tags: ["Systeme.io", "DNS", "Dominios", "Funnels", "HTML", "CSS"],
  },
  {
    role: "Encargado de Sucursal",
    company: "Rapanui",
    period: "Feb 2023 – Nov 2025",
    current: false,
    type: "Management",
    accent: "amber",
    bullets: ["2 años liderando equipos, gestión de operaciones, control de stock y resolución de problemas bajo presión."],
    tags: ["Liderazgo", "Gestión operativa", "Atención al cliente"],
  },
];

export const projects: Project[] = [
  {
    name: "WePick",
    kind: "Producto propio · Delivery CABA",
    description:
      "Sitio completo en WordPress con hosting y dominio propios. Los pedidos entran por webhooks (Pluga) y se registran automáticamente en Google Sheets para que el equipo opere sin carga manual.",
    tags: ["WordPress", "Webhooks", "Pluga", "Google Sheets", "DNS"],
    url: "https://somoswepick.com",
    urlLabel: "somoswepick.com",
    status: "live",
    accent: "emerald",
  },
  {
    name: "Fit-Vital · Black Friday",
    kind: "Cliente · FITMYLEGS",
    description:
      "Landing de Black Friday para un programa de nutrición y entrenamiento de 9 meses para mujeres: selector por etapa de vida, cuenta regresiva, casos de clientas, FAQ, contacto por WhatsApp y checkout integrado con ThriveCart.",
    tags: ["WordPress", "Landing page", "ThriveCart", "Countdown", "WhatsApp"],
    url: "https://www.fitmylegs.com/fit-vital-black-friday/",
    urlLabel: "fitmylegs.com/fit-vital-black-friday",
    status: "campaign",
    accent: "violet",
  },
  {
    name: "Black Friday 2026 · Mentoría 6 Cifras",
    kind: "Cliente · Influendedores (Advaling / Honell)",
    description:
      "Página de venta larga para la campaña de Black Friday: bloques de problema/solución, módulos del programa, bonos, oferta con garantía, planes y estado de oferta finalizada.",
    tags: ["Sales page", "Funnels", "Copy-driven", "Black Friday"],
    url: "https://www.influendedores.com/black-friday-2026",
    urlLabel: "influendedores.com/black-friday-2026",
    status: "campaign",
    accent: "amber",
  },
  {
    name: "Aquafeel · Análisis gratis",
    kind: "Cliente · Purificación de agua (MD, DC, VA)",
    description:
      "Landing de captación de leads para solicitar un análisis gratuito de agua, desplegada en Netlify.",
    tags: ["Landing page", "Lead generation", "Netlify"],
    url: "https://aquafeel.netlify.app/",
    urlLabel: "aquafeel.netlify.app",
    status: "live",
    accent: "cyan",
  },
  {
    name: "Funnels ESCALA & Zibanna",
    kind: "Cliente · Influendedores",
    description:
      "Embudos multi-página (registro → VSL → thank-you) desplegados en Systeme.io, con dominios y registros DNS configurados para cada proyecto.",
    tags: ["Systeme.io", "Funnels", "DNS", "HTML", "CSS"],
    status: "live",
    accent: "violet",
  },
  {
    name: "Landing pages a medida",
    kind: "Freelance",
    description:
      "Páginas de venta rápidas y responsive con HTML, CSS, JavaScript y WordPress, desarrolladas con flujos asistidos por IA para entregar en menos tiempo y con código limpio.",
    tags: ["HTML5", "CSS3", "JavaScript", "WordPress"],
    status: "ongoing",
    accent: "cyan",
  },
  {
    name: "Turnito",
    kind: "Proyecto personal · Demo de producto",
    description:
      "Landing de un SaaS de turnos para peluquerías y barberías de barrio: el cliente reserva solo desde un link que se comparte por WhatsApp o Instagram. HTML, CSS y JavaScript sin frameworks, publicada en GitHub Pages.",
    tags: ["HTML", "CSS", "JavaScript", "Landing page", "GitHub Pages"],
    url: "https://facumerkin.github.io/turnito/",
    urlLabel: "facumerkin.github.io/turnito",
    status: "live",
    accent: "rose",
  },
  {
    name: "CV interactivo (este sitio)",
    kind: "Proyecto personal",
    description:
      "Currículum con estética de IDE: pestañas animadas, terminal con comandos, Command Palette y exportación a PDF. Hecho con React, TypeScript, Tailwind y Framer Motion.",
    tags: ["React", "TypeScript", "Tailwind", "Framer Motion"],
    status: "live",
    accent: "amber",
  },
];

export const stack: SkillGroup[] = [
  {
    key: "frontend",
    label: "Frontend & Web",
    accent: "cyan",
    items: [
      { name: "HTML5", tip: "Maquetado semántico y accesible" },
      { name: "CSS3", tip: "Responsive, Flexbox, Grid, animaciones" },
      { name: "JavaScript", tip: "Interactividad y lógica del lado del cliente" },
      { name: "WordPress", tip: "Sitios completos, temas y plugins" },
      { name: "Systeme.io", tip: "Funnels, páginas de venta y configuración técnica" },
    ],
  },
  {
    key: "infraestructura",
    label: "Infraestructura & Automatización",
    accent: "emerald",
    items: [
      { name: "Webhooks (Pluga)", tip: "Integraciones entre plataformas sin intervención manual" },
      { name: "Google Sheets", tip: "Base operativa para pedidos y reportes" },
      { name: "Dominios", tip: "Registro, transferencia y administración" },
      { name: "DNS", tip: "Registros A, CNAME, MX, TXT y verificaciones" },
    ],
  },
  {
    key: "soporteIT",
    label: "Soporte IT · Hardware & Software",
    accent: "blue",
    items: [
      { name: "Armado y mantenimiento de PCs", tip: "Limpieza, pasta térmica, upgrades de RAM y SSD" },
      { name: "Diagnóstico de hardware", tip: "Detección y solución de fallas de componentes" },
      { name: "Windows & software", tip: "Instalación de SO, drivers y programas de oficina" },
      { name: "Redes & periféricos", tip: "Wi-Fi, router, impresoras y dispositivos" },
      { name: "Backups & seguridad", tip: "Copias de seguridad, antivirus y eliminación de malware" },
      { name: "Soporte a usuarios", tip: "Asistencia técnica presencial o remota" },
    ],
  },
  {
    key: "herramientas",
    label: "Entorno & Herramientas",
    accent: "violet",
    items: [
      { name: "VS Code", tip: "Editor principal" },
      { name: "Git", tip: "Control de versiones" },
      { name: "Claude Code", tip: "Desarrollo asistido por IA" },
      { name: "Gemini", tip: "Investigación y prototipado con IA" },
    ],
  },
  {
    key: "softSkills",
    label: "Soft Skills",
    accent: "amber",
    items: [
      { name: "Liderazgo de equipos", tip: "2+ años como encargado de sucursal" },
      { name: "Gestión operativa", tip: "Stock, turnos y procesos bajo presión" },
      { name: "Trato directo con clientes", tip: "Account management y atención al público" },
    ],
  },
];

export const education: Education[] = [
  { title: "Ingeniería en Informática", institution: "Universidad de Buenos Aires (UBA)", period: "En curso", current: true },
  { title: "Capacitación Técnica", institution: "Escuela Da Vinci", period: "2025", current: false },
];
