import type { Hito } from "@/types";

/** Línea de tiempo, del hito más reciente al más antiguo. Fechas según el CV. */
export const experiencia: Hito[] = [
  {
    id: "makana",
    organizacion: "Makana",
    rol: {
      es: "Desarrollador backend y datos",
      en: "Back end and data developer",
    },
    periodo: { es: "Mayo 2026 — Hoy", en: "May 2026 — Present" },
    lugar: "Santiago, Chile",
    descripcion: {
      es: "Plataforma de datos de wearables (Python, FastAPI, PostgreSQL, Redis): integración y normalización de datos de salud de Garmin, Whoop, Oura, Polar, Strava, Suunto, Google Health Connect y Apple Health en un modelo común, con la fuente de cada valor. Migración desde una VM a GCP (Cloud Run, Cloud SQL, Secret Manager), migraciones de esquema sin caídas y control de calidad de datos en producción con SQL. En el módulo de Entrenamiento (Ruby on Rails, PostgreSQL, Flutter), la lógica que genera planes de entrenamiento y de carrera, y el onboarding definido a partir de entrevistas con usuarios.",
      en: "Wearables data platform (Python, FastAPI, PostgreSQL, Redis): integrating and normalising health data from Garmin, Whoop, Oura, Polar, Strava, Suunto, Google Health Connect and Apple Health into one common model, keeping the source of every value. Moved it from a VM to GCP (Cloud Run, Cloud SQL, Secret Manager), with zero-downtime schema migrations and data quality checks in production with SQL. In the Training module (Ruby on Rails, PostgreSQL, Flutter), the logic that generates training and running plans, and an onboarding shaped by user interviews.",
    },
    actual: true,
  },
  {
    id: "tesis",
    organizacion: "Universidad Andrés Bello",
    rol: {
      es: "Tesista · Ingeniería Civil en Informática",
      en: "Thesis student · Computer Engineering",
    },
    periodo: {
      es: "2026",
      en: "2026",
    },
    lugar: "Santiago, Chile",
    descripcion: {
      es: "Triple Resolutive Approach: tres configuraciones de Búsqueda Tabú (básica, intermedia y avanzada) para cinco problemas de optimización combinatoria, en Python. La avanzada baja la brecha promedio de 6,50 % a 3,40 %. Presentado en ECP 2026 y publicado como dataset con DOI. Profesor guía: Gustavo Gatica.",
      en: "Triple Resolutive Approach: three Tabu Search configurations (basic, intermediate and advanced) for five combinatorial optimisation problems, in Python. The advanced one cuts the average gap from 6.50% to 3.40%. Presented at ECP 2026 and published as a dataset with a DOI. Supervisor: Gustavo Gatica.",
    },
    enlaces: [
      {
        etiqueta: { es: "Dataset (DOI)", en: "Dataset (DOI)" },
        url: "https://doi.org/10.60483/UNAB/HYCFL7",
      },
      {
        etiqueta: { es: "Paper ECP 2026", en: "ECP 2026 paper" },
        url: "https://sciforum.net/paper/35126",
      },
      {
        etiqueta: { es: "Código", en: "Code" },
        url: "https://github.com/gustavgatica/Triple-Resolutive-Approach",
      },
    ],
  },
  {
    id: "cmpc-ciberseguridad",
    organizacion: "CMPC",
    rol: {
      es: "Práctica II · Cybersecurity Operations TI/OT",
      en: "Internship II · IT/OT Cybersecurity Operations",
    },
    periodo: { es: "Enero — Junio 2026", en: "January — June 2026" },
    lugar: "Santiago, Chile · Híbrido",
    descripcion: {
      es: "Desarrollé el portal interno del área con Power Pages y Power Apps, desde el diseño de la interfaz hasta su puesta en marcha. Automaticé reportes en Power BI sobre los tickets de IBM BMC Helix, y monitoreé incidentes con CrowdStrike Falcon bajo marcos ITIL.",
      en: "Built the team's internal portal with Power Pages and Power Apps, from interface design through to launch. Automated Power BI reporting over IBM BMC Helix tickets, and monitored incidents with CrowdStrike Falcon under ITIL frameworks.",
    },
  },
  {
    id: "cmpc-datos",
    organizacion: "CMPC",
    rol: {
      es: "Práctica I · Analista de datos, End User Care TI",
      en: "Internship I · Data analyst, End User Care IT",
    },
    periodo: { es: "Enero 2025 — Enero 2026", en: "January 2025 — January 2026" },
    lugar: "Santiago, Chile · Híbrido",
    descripcion: {
      es: "Dashboards y modelos de datos para End User Care TI y áreas transversales. Transformación de datos con Power Query y automatización de reportes con apoyo de IA, reemplazando un proceso manual de consolidación.",
      en: "Dashboards and data models for End User Care IT and cross-functional teams. Data transformation with Power Query and AI-assisted report automation, replacing a manual consolidation process.",
    },
  },
  {
    id: "unab",
    organizacion: "Universidad Andrés Bello",
    rol: {
      es: "Ingeniería Civil en Informática",
      en: "Computer Engineering",
    },
    periodo: { es: "2022 — 2026", en: "2022 — 2026" },
    lugar: "Santiago, Chile",
    descripcion: {
      es: "Desarrollo full stack (React, HTML/CSS, JavaScript, UX/UI, MVC, REST/SOAP), análisis de datos con Python y ciberseguridad aplicada.",
      en: "Full stack development (React, HTML/CSS, JavaScript, UX/UI, MVC, REST/SOAP), data analysis with Python and applied cybersecurity.",
    },
  },
];
