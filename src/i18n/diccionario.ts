import type { Idioma } from "@/types";

/**
 * Todo el texto de interfaz del sitio, en ambos idiomas.
 * El contenido (proyectos, stack, experiencia) vive en /src/data.
 */
const diccionario = {
  es: {
    saltarAlContenido: "Saltar al contenido",
    nav: {
      sobreMi: "Sobre mí",
      stack: "Stack",
      proyectos: "Proyectos",
      experiencia: "Experiencia",
      contacto: "Contacto",
      abrirMenu: "Abrir menú de navegación",
      cerrarMenu: "Cerrar menú de navegación",
    },
    tema: {
      etiqueta: "Cambiar a modo oscuro",
      etiquetaClaro: "Cambiar a modo claro",
      generico: "Cambiar entre modo claro y oscuro",
    },
    idioma: {
      etiqueta: "Ver este sitio en inglés",
      codigo: "EN",
    },
    hero: {
      rol: "Data Analyst & Data Engineer · Full Stack",
      /** Segunda mitad del titular: las tres herramientas del lado de datos. */
      herramientas: "SQL · Python · Power BI",
      disponible: "Hoy en Makana: datos y backend",
      intro:
        "Trabajo con datos de punta a punta: los integro desde distintas fuentes, los normalizo, los dejo en una base confiable y los convierto en reportes y en interfaces que sirven para decidir.",
      verProyectos: "Ver proyectos",
      altFoto:
        "Benjamín Peña Díaz, de perfil y con lentes de sol, frente a un cerro. Fotografía en blanco y negro.",
    },
    sobreMi: {
      etiqueta: "Sobre mí",
      titulo: "Quién soy",
      parrafos: [
        "Soy analista e ingeniero de datos, y también desarrollo full stack. Estudié Ingeniería Civil en Informática en la Universidad Andrés Bello, con egreso en 2026.",
        "Hoy trabajo en Makana, una startup de bienestar. Ahí trabajo en la plataforma de datos de wearables, que integra y normaliza en un modelo común los datos de salud de Garmin, Whoop, Oura, Polar, Strava, Apple Health y otras fuentes. La llevamos de una VM a servicios administrados en GCP, y reviso la calidad de sus datos en producción con SQL. También trabajo en el backend del módulo de Entrenamiento, que genera los planes de cada persona.",
        "Antes pasé un año y medio en CMPC. En la Práctica I fui analista de datos en End User Care TI, con tableros y modelos en Power BI y Power Query. En la Práctica II, en Cybersecurity Operations TI/OT, automaticé reportes sobre los tickets del área y construí su portal interno, desde la interfaz hasta su puesta en marcha.",
        "Entrego interfaces terminadas, no maquetas. Traduzco un diseño de Figma a una interfaz responsive y accesible, y defino la jerarquía visual cuando el diseño todavía no existe.",
        "Haber trabajado de los dos lados, en los datos y en la interfaz, me ayuda a construir pipelines pensando en quién va a usar el resultado, e interfaces que entienden los datos que muestran.",
      ],
      /** La frase que cierra el tercer párrafo, sacada a cita de cartel. */
      cita: {
        antes: "“Me aseguro de que el producto final se vea bien y ",
        resaltado: "se sienta sólido",
        despues: ".”",
        pie: "Tanto en lo visual como en lo técnico",
      },
      idiomas: "Idiomas",
    },
    stack: {
      etiqueta: "Stack",
      titulo: "Con qué trabajo",
      bajada:
        "Las herramientas que uso a diario, agrupadas por lo que resuelven. Las principales van resaltadas, y lo que estoy sumando va aparte.",
      principal: "herramienta principal",
    },
    proyectos: {
      etiqueta: "Proyectos",
      titulo: "Trabajo seleccionado",
      bajada: "Algunas cosas que he construido.",
      verSitio: "Ver sitio",
      verCodigo: "Ver código",
      enlaceExterno: "(se abre en una pestaña nueva)",
      vacio: "Todavía no hay proyectos publicados. Vuelve pronto.",
      tecnologiasDe: "Tecnologías usadas en",
      captura: "Captura del sitio de",
    },
    experiencia: {
      etiqueta: "Experiencia",
      titulo: "Por dónde he pasado",
      actual: "Actualidad",
    },
    contacto: {
      etiqueta: "Contacto",
      titulo: "Hablemos",
      bajada:
        "¿Conversamos? Escríbeme y te respondo dentro de un día hábil.",
      email: "Correo",
      ubicacion: "Ubicación",
      botonCorreo: "Copiar mi correo",
      correoCopiado: "Dirección de correo copiada al portapapeles.",
      correoFallo: "No pudimos copiarla. Mi correo es:",
      /** Solo para lectores de pantalla, en escritorio: ahí la fila copia. */
      correoFilaCopia: "(copia la dirección al portapapeles)",
      descargarCV: "Descargar CV",
      cvFormato: "(PDF)",
      asuntoCorreo: "Contacto desde tu portafolio",
      cuerpoCorreo:
        "Hola Benjamín,\n\nTe escribo porque me gustaría conversar contigo.\n\n",
    },
    pie: {
      derechos: "Hecho en Santiago de Chile.",
      construidoCon: "Construido con Next.js y Tailwind CSS.",
      volverArriba: "Volver arriba",
    },
    noEncontrado: {
      titulo: "Página no encontrada",
      bajada: "El enlace que seguiste no lleva a ninguna parte.",
      volver: "Volver al inicio",
    },
  },

  en: {
    saltarAlContenido: "Skip to content",
    nav: {
      sobreMi: "About",
      stack: "Stack",
      proyectos: "Projects",
      experiencia: "Experience",
      contacto: "Contact",
      abrirMenu: "Open navigation menu",
      cerrarMenu: "Close navigation menu",
    },
    tema: {
      etiqueta: "Switch to dark mode",
      etiquetaClaro: "Switch to light mode",
      generico: "Toggle light and dark mode",
    },
    idioma: {
      etiqueta: "Ver este sitio en español",
      codigo: "ES",
    },
    hero: {
      rol: "Data Analyst & Data Engineer · Full Stack",
      herramientas: "SQL · Python · Power BI",
      disponible: "Now at Makana: data and back end",
      intro:
        "I work with data end to end: I bring it in from different sources, normalise it, land it in a reliable database and turn it into reports and interfaces that help people decide.",
      verProyectos: "View projects",
      altFoto:
        "Benjamín Peña Díaz in profile, wearing sunglasses, in front of a hillside. Black and white photograph.",
    },
    sobreMi: {
      etiqueta: "About",
      titulo: "Who I am",
      parrafos: [
        "I'm a data analyst and data engineer, and I also build full stack. I studied Computer Engineering at Universidad Andrés Bello in Santiago, graduating in 2026.",
        "Today I work at Makana, a wellbeing startup. I work on its wearables data platform, which brings health data from Garmin, Whoop, Oura, Polar, Strava, Apple Health and other sources into one common model. We moved it from a VM to managed services on GCP, and I check its data quality in production with SQL. I also work on the back end of the Training module, which generates each person's plan.",
        "Before that I spent a year and a half at CMPC. In my first internship I was a data analyst in End User Care IT, building Power BI and Power Query dashboards and models. In my second, in IT/OT Cybersecurity Operations, I automated reporting on the team's tickets and built its internal portal, from the interface through to launch.",
        "I ship finished interfaces, not mockups. I turn a Figma design into a responsive, accessible interface — and define the visual hierarchy myself when the design doesn't exist yet.",
        "Having worked on both sides, data and interface, helps me build pipelines with the end user in mind, and interfaces that understand the data they show.",
      ],
      cita: {
        antes: "“I make sure the final product looks good and ",
        resaltado: "feels solid",
        despues: ".”",
        pie: "Both visually and technically",
      },
      idiomas: "Languages",
    },
    stack: {
      etiqueta: "Stack",
      titulo: "What I work with",
      bajada:
        "The tools I use day to day, grouped by what they solve. The main ones are highlighted, and what I'm still picking up is listed separately.",
      principal: "core tool",
    },
    proyectos: {
      etiqueta: "Projects",
      titulo: "Selected work",
      bajada: "A few things I've built.",
      verSitio: "View site",
      verCodigo: "View code",
      enlaceExterno: "(opens in a new tab)",
      vacio: "No projects published yet. Check back soon.",
      tecnologiasDe: "Technologies used in",
      captura: "Screenshot of the site for",
    },
    experiencia: {
      etiqueta: "Experience",
      titulo: "Where I've been",
      actual: "Present",
    },
    contacto: {
      etiqueta: "Contact",
      titulo: "Let's talk",
      bajada:
        "Shall we talk? Send me a note and I'll reply within one business day.",
      email: "Email",
      ubicacion: "Location",
      botonCorreo: "Copy my email",
      correoCopiado: "Email address copied to your clipboard.",
      correoFallo: "Couldn't copy it. My address is:",
      correoFilaCopia: "(copies the address to the clipboard)",
      descargarCV: "Download CV",
      cvFormato: "(PDF, in Spanish)",
      asuntoCorreo: "Reaching out from your portfolio",
      cuerpoCorreo:
        "Hi Benjamín,\n\nI'm reaching out because I'd like to talk with you.\n\n",
    },
    pie: {
      derechos: "Made in Santiago, Chile.",
      construidoCon: "Built with Next.js and Tailwind CSS.",
      volverArriba: "Back to top",
    },
    noEncontrado: {
      titulo: "Page not found",
      bajada: "The link you followed doesn't lead anywhere.",
      volver: "Back to home",
    },
  },
} as const;

export type Diccionario = (typeof diccionario)["es"];

export function obtenerDiccionario(idioma: Idioma): Diccionario {
  return diccionario[idioma] as Diccionario;
}
