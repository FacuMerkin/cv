/* =====================================================================
   data.js — ÚNICA fuente de verdad del CV.
   Editá acá tus datos: el resto del sitio (vistas, terminal, PDF)
   se genera automáticamente a partir de este objeto.
   ===================================================================== */

window.CV = {
  /* ---------- Perfil (README.md) ---------- */
  profile: {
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
    about:
      "Desarrollador web y estudiante de Ingeniería en Informática en la UBA. " +
      "Me enfoco en construir soluciones web a medida, automatizaciones con webhooks " +
      "y gestión de infraestructura (dominios/DNS). Combino perfil técnico con " +
      "experiencia real liderando equipos y resolviendo operaciones de alta demanda.",
    // Resumen para recruiters: 4 ideas clave, se leen en 5 segundos.
    highlights: [
      { icon: "</>", title: "Webs a medida", text: "Landing pages, funnels y sitios WordPress listos para vender." },
      { icon: "⚡", title: "Automatizaciones", text: "Webhooks (Pluga) + Google Sheets para operar pedidos en tiempo real." },
      { icon: "🌐", title: "Infraestructura", text: "Dominios, DNS, hosting y configuración técnica de plataformas." },
      { icon: "👥", title: "Liderazgo", text: "2+ años liderando equipos y operaciones de alta demanda." },
    ],
  },

  /* ---------- Contacto (contacto.sh) ----------
     TODO: reemplazá LinkedIn / GitHub por tus URLs reales.
     WhatsApp es opcional: dejalo vacío ("") para ocultarlo.
     Formato WhatsApp: https://wa.me/54911XXXXXXXX                       */
  contact: {
    email: "facundomerkin@gmail.com",
    linkedin: "https://www.linkedin.com/in/TU-USUARIO",
    github: "https://github.com/TU-USUARIO",
    whatsapp: "",
  },

  /* Si subís un PDF de tu CV (ej: assets/CV-Facu-Merkin.pdf), poné la ruta acá.
     Si queda vacío, el botón "Export PDF" abre la impresión del navegador
     con una versión limpia del CV (Guardar como PDF).                    */
  pdfUrl: "",

  /* ---------- Experiencia (experiencia.json) ---------- */
  experience: [
    {
      role: "Desarrollador Web Freelance",
      company: "Independiente",
      period: "2026 – Actualidad",
      current: true,
      type: "Freelance",
      accent: "cyan",
      bullets: [
        "Desarrollo de landing pages a medida y embudos de venta con HTML, CSS, JavaScript y WordPress.",
        "Integración de flujos de trabajo modernos asistidos por IA (VS Code, Claude Code) para entregar código limpio y optimizado.",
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
      accent: "green",
      bullets: [
        "Arquitectura web completa en WordPress, configuración de hosting y dominio.",
        "Automatización de pedidos con webhooks (Pluga) conectados a Google Sheets para la operación de delivery en CABA.",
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
        "Gestión de infraestructura web: administración de dominios, registros DNS y configuración técnica en Systeme.io.",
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
      accent: "yellow",
      bullets: [
        "2 años liderando equipos de trabajo en un local de alta demanda.",
        "Gestión de operaciones, control de stock y resolución de problemas bajo presión.",
      ],
      tags: ["Liderazgo", "Gestión operativa", "Atención al cliente"],
    },
  ],

  /* ---------- Proyectos (proyectos.ts) ---------- */
  projects: [
    {
      name: "WePick",
      kind: "Producto propio · Delivery CABA",
      description:
        "Sitio completo en WordPress con hosting y dominio propios. Los pedidos entran por webhooks (Pluga) y se registran automáticamente en Google Sheets para que el equipo opere sin carga manual.",
      tags: ["WordPress", "Webhooks", "Pluga", "Google Sheets", "DNS"],
      url: "https://somoswepick.com",
      urlLabel: "somoswepick.com",
      status: "live",
      accent: "green",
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
      name: "CV interactivo (este sitio)",
      kind: "Proyecto personal",
      description:
        "Currículum con estética de editor de código: explorador de archivos, pestañas, terminal con comandos y exportación a PDF. Hecho con HTML, CSS y JavaScript sin frameworks.",
      tags: ["HTML5", "CSS3", "JavaScript", "UX"],
      status: "live",
      accent: "yellow",
    },
  ],

  /* ---------- Stack (stack.config.js) ---------- */
  stack: [
    {
      key: "frontend",
      label: "Frontend & Web",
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
      items: [
        { name: "Webhooks (Pluga)", tip: "Integraciones entre plataformas sin intervención manual" },
        { name: "Google Sheets", tip: "Base operativa para pedidos y reportes" },
        { name: "Dominios", tip: "Registro, transferencia y administración" },
        { name: "DNS", tip: "Registros A, CNAME, MX, TXT y verificaciones" },
        { name: "Hosting", tip: "Configuración y puesta en producción" },
      ],
    },
    {
      key: "herramientas",
      label: "Entorno & Herramientas",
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
      items: [
        { name: "Liderazgo de equipos", tip: "2+ años como encargado de sucursal" },
        { name: "Gestión operativa", tip: "Stock, turnos y procesos bajo presión" },
        { name: "Trato con clientes", tip: "Account management y atención directa" },
      ],
    },
  ],

  /* ---------- Educación (educacion.md) ---------- */
  education: [
    {
      title: "Ingeniería en Informática",
      institution: "Universidad de Buenos Aires (UBA)",
      period: "En curso",
      current: true,
    },
    {
      title: "Capacitación Técnica",
      institution: "Escuela Da Vinci",
      period: "2025",
      current: false,
    },
  ],
};

/* Archivos del "proyecto" que se muestran en el explorador.
   id = ancla de la URL (#experiencia), render = función en render.js */
window.FILES = [
  { id: "readme",      name: "README.md",        type: "md",   title: "Perfil" },
  { id: "experiencia", name: "experiencia.json", type: "json", title: "Experiencia" },
  { id: "proyectos",   name: "proyectos.ts",     type: "ts",   title: "Proyectos" },
  { id: "stack",       name: "stack.config.js",  type: "js",   title: "Stack técnico" },
  { id: "educacion",   name: "educacion.md",     type: "md",   title: "Educación" },
  { id: "contacto",    name: "contacto.sh",      type: "sh",   title: "Contacto" },
];
