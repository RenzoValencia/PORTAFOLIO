import { projects, type Project, type ProjectId } from './projects';

export { projects };
export type { Project, ProjectId };

export interface HeroMetric {
  value: string;
  label: string;
}

export interface EngineeringPrinciple {
  index: string;
  title: string;
  description: string;
  keywords: string[];
}

export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  location?: string;
  description: string;
}

export interface StackCategory {
  category: string;
  items: string[];
}

export const siteProfile = {
  name: 'Renzo Valencia',
  fullName: 'Renzo Valencia Pinedo',
  location: 'Chiclayo, Perú',
  availability: 'DISPONIBLE PARA NUEVOS PROYECTOS · CHICLAYO, PERÚ (REMOTO / HÍBRIDO)',
  headline:
    'Ingeniero de Sistemas diseñando software Full-Stack, Mobile y GIS en producción.',
  subtitle:
    'Construyo plataformas End-to-End con Python, TypeScript, React y Flutter sobre PostgreSQL/PostGIS: desde apps móviles offline-first hasta telemetría GPS en tiempo real y pipelines ETL.',
  cvUrl: '/CV_Renzo_Valencia_FullStack.pdf',
  email: 'renzovalencia195@gmail.com',
  githubUrl: 'https://github.com/RenzoValencia',
  linkedinUrl: 'https://www.linkedin.com/in/renzo-valencia-801682258/',
  footerText: '© 2026 Renzo Valencia Pinedo — Chiclayo, Perú',
};

export const navigationLinks = [
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Enfoque', href: '#enfoque' },
  { label: 'Trayectoria', href: '#trayectoria' },
  { label: 'Contacto', href: '#contacto' },
];

export const heroMetrics: HeroMetric[] = [
  { value: '3', label: 'Plataformas End-to-End en producción' },
  { value: '88%', label: 'Reducción de payload GIS (25 MB → 3 MB)' },
  { value: '<15s', label: 'Latencia de telemetría GPS dual' },
  { value: '10+', label: 'Usuarios operativos en campo y control' },
];

export const engineeringPrinciples: EngineeringPrinciple[] = [
  {
    index: '01',
    title: 'Arquitectura Offline-First',
    description:
      'Diseño de experiencias resilientes para operación en campo sin conectividad: colas transaccionales, idempotencia por etapas y gestión local confiable en SQLite/SQFlite.',
    keywords: ['SQFlite', 'Idempotencia', 'Clean Architecture'],
  },
  {
    index: '02',
    title: 'Interfaces GIS y Tiempo Real',
    description:
      'Visualización fluida de cientos de entidades geoespaciales sin degradar la UX mediante HTML5 Canvas, WebSockets, renderizado adaptativo por nivel de zoom y algoritmos espaciales.',
    keywords: ['HTML5 Canvas', 'Socket.io', 'PostGIS', 'Ray-Casting'],
  },
  {
    index: '03',
    title: 'Pipelines ETL y Analítica Aplicada',
    description:
      'Transformación de datos heterogéneos en decisiones operativas confiables mediante validación estacional YoY, SQL avanzado (CTEs/Window Functions) y Machine Learning aplicado al ruteo.',
    keywords: ['Pandas', 'SQL Avanzado', 'K-Means', 'Escudo YoY'],
  },
  {
    index: '04',
    title: 'Sistemas End-to-End Sostenibles',
    description:
      'Cobertura completa del ciclo de ingeniería: desde el modelado relacional y seguridad JWT/RBAC multi-sede hasta interfaces rápidas, legibles y desplegadas en la nube.',
    keywords: ['FastAPI', 'TypeScript', 'JWT / RBAC', 'Docker'],
  },
];

export const timelineEntries: TimelineEntry[] = [
  {
    period: 'MAR 2026 – PRESENTE',
    role: 'Desarrollador Full-Stack (Practicante Profesional de Sistemas)',
    organization: 'Electronorte S.A. (ENSA – Grupo Distriluz)',
    location: 'Chiclayo, Perú',
    description:
      'Diseño, desarrollo y despliegue de 3 plataformas operativas End-to-End en producción para auditoría en campo, despacho de interrupciones en tiempo real y control analítico de pérdidas eléctricas.',
  },
  {
    period: '2019 – 2025',
    role: 'Bachiller en Ingeniería de Sistemas y Computación',
    organization: 'Universidad Santo Toribio de Mogrovejo (USAT)',
    location: 'Chiclayo, Perú',
    description:
      'Formación en ingeniería de software, arquitectura de sistemas, bases de datos relacionales y análisis de datos aplicados a entornos empresariales.',
  },
  {
    period: '2024',
    role: 'Certificaciones',
    organization: 'CertiProf · Formación Complementaria',
    description:
      'Scrum Foundation Professional Certification (SFPC, CertiProf) · Diplomado en Ofimática Profesional (Excel, Power BI, Power Query, MS Project; 480 h).',
  },
];

export const techStack: StackCategory[] = [
  {
    category: 'Lenguajes',
    items: ['Python', 'TypeScript', 'JavaScript', 'Dart', 'SQL'],
  },
  {
    category: 'Backend y APIs',
    items: [
      'FastAPI',
      'SQLAlchemy Async',
      'Node.js',
      'Express',
      'REST APIs',
      'Socket.io',
      'JWT',
      'RBAC',
      'Laravel',
    ],
  },
  {
    category: 'Frontend Web',
    items: [
      'React',
      'Vite',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'Canvas',
      'Leaflet',
      'Recharts',
      'Zustand',
      'TanStack Query',
    ],
  },
  {
    category: 'Mobile',
    items: [
      'Flutter (Riverpod, Clean Architecture, Offline-First)',
      'React Native (Expo)',
      'SQFlite / SQLite',
    ],
  },
  {
    category: 'Bases de Datos y Cloud',
    items: [
      'PostgreSQL',
      'PostGIS',
      'MySQL',
      'Supabase',
      'Docker',
      'Render',
      'Git',
      'GitHub',
      'Scrum',
    ],
  },
  {
    category: 'Datos y GIS',
    items: [
      'Pandas',
      'NumPy',
      'Scikit-Learn',
      'GeoPandas',
      'ETL',
      'GeoJSON/KMZ',
      'OpenPyXL',
      'Power BI',
    ],
  },
];

export const contactContent = {
  heading: '¿Conversamos sobre tu próximo producto o equipo?',
  subtitle:
    'Disponible para roles Full-Stack, Backend, Mobile o Product Engineering en equipos remotos o híbridos.',
};
