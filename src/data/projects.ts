export type ProjectId =
  | 'auditoria-clandestinas'
  | 'despacho-interrupciones'
  | 'perdidas-electricas';

export interface ProjectDecision {
  title: string;
  rationale: string;
  detail: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectScreenshot {
  src: string;
  caption: string;
  isMobile?: boolean;
}

export interface Project {
  id: ProjectId;
  index: string;
  title: string;
  shortTitle: string;
  role: string;
  year: string;
  company: string;
  summary: string;
  impactHeadline: string;
  keyMetrics: ProjectMetric[];
  stack: string[];
  problem: string;
  decisions: ProjectDecision[];
  outcomes: string[];
  architectureCaption: string;
  screenshots?: ProjectScreenshot[];
  confidentialityNote: string;
}

const CONFIDENTIALITY_NOTE =
  'Código fuente bajo repositorio corporativo privado (ENSA – Grupo Distriluz). Arquitectura y métricas documentadas sin exposición de datos confidenciales.';

export const projects: Project[] = [
  {
    id: 'auditoria-clandestinas',
    index: '01',
    title: 'Sistema de Auditoría y Telemetría de Conexiones Clandestinas',
    shortTitle: 'Auditoría y Telemetría Clandestinas',
    role: 'Full-Stack & Mobile Engineer',
    year: '2026',
    company: 'Electronorte S.A. (ENSA)',
    summary:
      'Plataforma móvil Offline-First y panel GIS para registrar cortes de conexiones clandestinas en campo sin pérdida de evidencia, con telemetría en vivo y analítica SQL de reincidencia.',
    impactHeadline:
      'Continuidad operativa total sin cobertura celular para más de 10 usuarios en campo y trazabilidad completa de evidencia multimedia.',
    keyMetrics: [
      { value: '10+', label: 'Usuarios operativos en campo' },
      { value: '10 m', label: 'Umbral filtro espacial Haversine' },
      { value: '>15 min', label: 'Alerta inactividad en radio <20 m' },
    ],
    stack: [
      'Flutter',
      'Dart',
      'Riverpod',
      'SQFlite',
      'FastAPI',
      'React',
      'PostgreSQL',
      'Supabase',
      'OpenPyXL',
    ],
    problem:
      'Cuadrillas vehiculares (inspectores) y técnicos a pie registraban cortes de conexiones clandestinas en zonas sin cobertura celular, arriesgando pérdida o duplicación de fotos, audios y coordenadas GPS al intentar sincronizar manualmente.',
    decisions: [
      {
        title: 'Arquitectura Offline-First con sincronización transaccional e idempotente',
        rationale: 'UX resiliente ante conectividad intermitente en campo',
        detail:
          'App móvil en Flutter (Clean Architecture + Riverpod + SQFlite) que persiste cada intervención y sus archivos localmente. La cola sincroniza por etapas con idempotencia: si falla la carga de una fotografía, el sistema reintenta únicamente los archivos pendientes sin duplicar registros.',
      },
      {
        title: 'Telemetría GPS con caché Write-Through en RAM y filtrado Haversine',
        rationale: 'Reducción de escrituras innecesarias y monitoreo operativo accionable',
        detail:
          'Backend en FastAPI con caché Write-Through en memoria y filtro espacial Haversine (umbral de 10 m) para descartar ruido GPS antes de persistir en PostgreSQL. Dispara alertas automáticas de inactividad cuando una unidad permanece más de 15 minutos dentro de un radio menor a 20 m.',
      },
      {
        title: 'Analítica SQL avanzada y pipeline multimedia asíncrono',
        rationale: 'Trazabilidad ejecutiva sin fricción para auditores de oficina',
        detail:
          'Consultas en PostgreSQL con CTEs y Window Functions para identificar suministros reincidentes y cuantificar amperaje recuperado. Conversión asíncrona de imágenes HEIC a JPEG para compatibilidad universal y exportación automatizada de reportes ejecutivos en Excel con OpenPyXL.',
      },
    ],
    outcomes: [
      'Operación continua sin señal para más de 10 usuarios entre inspectores vehiculares y técnicos a pie.',
      'Eliminación de registros duplicados y pérdida de evidencia multimedia gracias a la sincronización idempotente por etapas.',
      'Reducción de escrituras redundantes en PostgreSQL mediante caché Write-Through en RAM y filtrado Haversine de 10 m.',
      'Detección automatizada de suministros reincidentes, cuantificación de amperaje recuperado y generación directa de entregables en Excel.',
    ],
    architectureCaption:
      'Flujo End-to-End: App Flutter Offline (SQFlite) → Sync Idempotente + Conversión HEIC a JPEG → FastAPI + Caché RAM Haversine → PostgreSQL / Supabase + Dashboard GIS React.',
    screenshots: [
      {
        src: '/screenshots/clandestinos-1.webp',
        caption:
          'App móvil Flutter Offline-First: captura de evidencia en campo y cola local transaccional en SQFlite.',
        isMobile: true,
      },
      {
        src: '/screenshots/clandestinos-2.webp',
        caption:
          'Dashboard GIS en React: monitoreo de telemetría GPS, alertas de inactividad y auditoría de reincidencias.',
      },
    ],
    confidentialityNote: CONFIDENTIALITY_NOTE,
  },
  {
    id: 'despacho-interrupciones',
    index: '02',
    title: 'Sistema Core de Despacho de Interrupciones Eléctricas',
    shortTitle: 'Core de Despacho de Interrupciones',
    role: 'Full-Stack, GIS & Mobile Engineer',
    year: '2026',
    company: 'Electronorte S.A. (ENSA)',
    summary:
      'Centro de control geoespacial en tiempo real con HTML5 Canvas, telemetría GPS dual vía WebSockets y app móvil para priorización y atención de fallas eléctricas.',
    impactHeadline:
      'Visibilidad geoespacial unificada con telemetría GPS dual menor a 15 segundos y asignación masiva de cuadrillas por polígonos.',
    keyMetrics: [
      { value: '<15s', label: 'Latencia telemetría GPS dual' },
      { value: 'Canvas', label: 'Renderizado adaptativo por zoom' },
      { value: 'RBAC', label: 'Control multi-sede con JWT' },
    ],
    stack: [
      'Node.js',
      'Express',
      'TypeScript',
      'PostGIS',
      'Socket.io',
      'React',
      'React-Leaflet',
      'HTML5 Canvas',
      'React Native (Expo)',
      'JWT / RBAC',
    ],
    problem:
      'El monitoreo de fallas eléctricas y el despacho manual de cuadrillas carecía de visibilidad geoespacial unificada en tiempo real y saturaba el navegador cuando se concentraban cientos de incidencias simultáneas sobre el mapa.',
    decisions: [
      {
        title: 'Centro de control GIS en React-Leaflet + HTML5 Canvas adaptativo',
        rationale: 'Fluidez visual sin saturación cognitiva ni caída de FPS',
        detail:
          'Implementación de renderizado adaptativo por nivel de zoom: modo radar de alta densidad sobre HTML5 Canvas a nivel ciudad y pines SVG detallados a nivel calle, complementado con mapas de calor ponderados por criticidad y asignación masiva por polígonos usando el algoritmo Ray-Casting.',
      },
      {
        title: 'Telemetría GPS dual en tiempo real sobre Socket.io',
        rationale: 'Trazabilidad unificada entre flota vehicular y técnicos móviles',
        detail:
          'Integración simultánea del hardware GPS vehicular (API MiCODUS) y la aplicación móvil en React Native (Expo) sobre Node.js + WebSockets (Socket.io), entregando actualizaciones de posición y estado con latencia inferior a 15 segundos.',
      },
      {
        title: 'Priorización espacial, navegación nativa e inteligencia operativa multi-sede',
        rationale: 'Menor tiempo de respuesta en campo y control gerencial por sede',
        detail:
          'Ordenamiento automático de incidencias por cercanía mediante Haversine con lanzamiento directo a navegación giro a giro en Google Maps. Incluye ingesta ETL desde Excel, dashboards BI de subestaciones críticas (SED) y seguridad JWT con RBAC multi-sede.',
      },
    ],
    outcomes: [
      'Actualizaciones de telemetría GPS dual (MiCODUS + React Native) en tiempo real por debajo de los 15 segundos vía Socket.io.',
      'Despacho masivo de órdenes en segundos dibujando polígonos sobre el mapa mediante algoritmo Ray-Casting.',
      'Renderizado fluido de cientos de incidencias en simultáneo combinando HTML5 Canvas y pines SVG adaptativos según el zoom.',
      'Gobernanza operativa multi-sede con autenticación JWT/RBAC e indicadores BI sobre subestaciones críticas (SED).',
    ],
    architectureCaption:
      'Flujo End-to-End: Hardware GPS MiCODUS + App React Native → Node.js + Socket.io (<15s) → PostGIS → Centro de Control Canvas / Leaflet (Ray-Casting).',
    screenshots: [
      {
        src: '/screenshots/despacho-1.webp',
        caption:
          'Centro de control GIS con React-Leaflet + HTML5 Canvas, renderizado adaptativo por zoom y despacho por polígonos.',
      },
      {
        src: '/screenshots/despacho-2.webp',
        caption:
          'App móvil React Native (Expo): priorización de fallas por cercanía Haversine y navegación nativa en campo.',
        isMobile: true,
      },
    ],
    confidentialityNote: CONFIDENTIALITY_NOTE,
  },
  {
    id: 'perdidas-electricas',
    index: '03',
    title: 'Plataforma de Control y Analítica de Pérdidas Eléctricas',
    shortTitle: 'Control y Analítica de Pérdidas Eléctricas',
    role: 'Full-Stack & Data Engineer',
    year: '2026',
    company: 'Electronorte S.A. (ENSA)',
    summary:
      'Plataforma de ingeniería de datos y GIS para auditar desbalances de energía, comprimir cartografía eléctrica de 25 MB a 3 MB y optimizar rutas de inspección con Machine Learning.',
    impactHeadline:
      'Reducción del 88% en payload cartográfico (25 MB a 3 MB) y detección estacional interanual de desbalances superiores al 30%.',
    keyMetrics: [
      { value: '88%', label: 'Reducción GIS (25 MB → 3 MB)' },
      { value: '>30%', label: 'Detección de desbalance YoY' },
      { value: 'O(1)', label: 'Indexación cartográfica en memoria' },
    ],
    stack: [
      'Python',
      'FastAPI',
      'MySQL',
      'React',
      'Pandas',
      'NumPy',
      'Scikit-Learn',
      'GeoPandas',
      'Recharts',
      'OpenPyXL',
    ],
    problem:
      'Los reportes energéticos llegaban en formatos heterogéneos y tablas dinámicas complejas, generando auditorías manuales lentas, falsos positivos provocados por estacionalidad de consumo y mapas de red eléctrica de ~25 MB que bloqueaban el navegador.',
    decisions: [
      {
        title: 'Pipelines ETL heurísticos con unpivoting y rollback por lotes',
        rationale: 'Integridad de datos ante planillas heterogéneas de múltiples fuentes',
        detail:
          'Procesamiento automatizado en Pandas y NumPy que clasifica heurísticamente cada archivo entrante, normaliza tablas dinámicas mediante unpivoting y ejecuta cargas transaccionales con rollback por lotes para auditar alimentadores, subestaciones (SED), clientes libres y alumbrado público.',
      },
      {
        title: 'Escudo Estacional interanual (YoY) para anomalías energéticas',
        rationale: 'Eliminar falsos positivos y enfocar inspecciones de alto valor',
        detail:
          'Motor analítico que detecta desbalances de energía superiores al 30% contrastándolos contra su comportamiento histórico interanual (YoY), filtrando variaciones estacionales legítimas antes de emitir alertas a campo.',
      },
      {
        title: 'Optimización cartográfica 88% + zonificación inteligente con K-Means',
        rationale: 'Exploración GIS instantánea en web y rutas eficientes para cuadrillas',
        detail:
          'Pipeline geoespacial con GeoPandas y compresión GZip que redujo el peso de capas KMZ/GeoJSON de 25 MB a 3 MB con indexación en memoria O(1). Zonificación automática de rutas mediante K-Means (Scikit-Learn) + Nearest Neighbor, dashboards en Recharts y reportes Excel con OpenPyXL.',
      },
    ],
    outcomes: [
      'Reducción del 88% en el peso cartográfico KMZ/GeoJSON (de 25 MB a 3 MB) mediante compresión GZip e indexación en memoria O(1).',
      'Detección precisa de desbalances de energía superiores al 30% con Escudo Estacional YoY, reduciendo falsos positivos en campo.',
      'Auditoría unificada y reproducible con rollback por lotes sobre alimentadores, subestaciones (SED), clientes libres y alumbrado público.',
      'Generación automatizada de zonas de inspección con K-Means + Nearest Neighbor y reportes dinámicos listos para gestión en OpenPyXL.',
    ],
    architectureCaption:
      'Flujo End-to-End: Reportes Excel + KMZ 25 MB → ETL Pandas + Escudo YoY + GZip 3 MB → MySQL + K-Means Routing → Visor GIS React + Excel OpenPyXL.',
    screenshots: [
      {
        src: '/screenshots/perdidas-1.webp',
        caption:
          'Visor GIS en React con capas cartográficas comprimidas (-88%) y zonificación de rutas mediante K-Means.',
      },
      {
        src: '/screenshots/perdidas-2.webp',
        caption:
          'Panel analítico en Recharts para auditoría de desbalances (>30%), Escudo Estacional YoY y reportes OpenPyXL.',
      },
    ],
    confidentialityNote: CONFIDENTIALITY_NOTE,
  },
];
