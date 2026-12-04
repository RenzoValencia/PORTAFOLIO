import type { ProjectId } from '../../data/projects';

interface ProjectDiagramProps {
  projectId: ProjectId;
  variant?: 'preview' | 'detailed';
}

const MONO = "'JetBrains Mono', ui-monospace, monospace";
const SANS = "'Inter', -apple-system, sans-serif";

function DiagramDefs({ idPrefix }: { idPrefix: string }) {
  return (
    <defs>
      <pattern
        id={`${idPrefix}-grid`}
        width="16"
        height="16"
        patternUnits="userSpaceOnUse"
      >
        <circle cx="1" cy="1" r="0.7" fill="#1F1F1F" />
      </pattern>
      <marker
        id={`${idPrefix}-arrow`}
        viewBox="0 0 8 8"
        refX="6.5"
        refY="4"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path
          d="M1 1.5L6.5 4L1 6.5"
          fill="none"
          stroke="#71717A"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </marker>
    </defs>
  );
}

/* -------------------------------------------------------------------------- */
/*  1. AUDITORÍA Y TELEMETRÍA DE CONEXIONES CLANDESTINAS                      */
/* -------------------------------------------------------------------------- */

function AuditoriaPreview() {
  return (
    <svg
      viewBox="0 0 460 280"
      className="h-auto w-full block"
      role="img"
      aria-label="Diagrama de arquitectura del Sistema de Auditoría y Telemetría de Conexiones Clandestinas"
    >
      <DiagramDefs idPrefix="aud-prev" />
      <rect width="460" height="280" fill="#0D0D0D" />
      <rect width="460" height="280" fill="url(#aud-prev-grid)" />

      {/* Top technical header */}
      <text x="20" y="26" fill="#71717A" fontFamily={MONO} fontSize="9.5" letterSpacing="0.08em">
        ARCH // OFFLINE-FIRST + GPS WRITE-THROUGH
      </text>
      <line x1="20" y1="36" x2="440" y2="36" stroke="#1E1E1E" strokeWidth="1" />

      {/* Row 1: Flutter Offline -> Sync Idempotente */}
      <g>
        <rect x="20" y="56" width="184" height="74" rx="4" fill="#111111" stroke="#2A2A2A" strokeWidth="1" />
        <text x="32" y="75" fill="#71717A" fontFamily={MONO} fontSize="9">01 · CAMPO (SIN SEÑAL)</text>
        <text x="32" y="95" fill="#F4F4F5" fontFamily={SANS} fontSize="12" fontWeight="500">App Flutter Offline</text>
        <text x="32" y="114" fill="#A1A1AA" fontFamily={MONO} fontSize="9.5">SQFlite · Riverpod · GPS</text>
      </g>

      <line
        x1="204"
        y1="93"
        x2="252"
        y2="93"
        stroke="#52525B"
        strokeWidth="1"
        markerEnd="url(#aud-prev-arrow)"
      />
      <line
        x1="204"
        y1="93"
        x2="249"
        y2="93"
        strokeWidth="1.2"
        className="diagram-flow-overlay"
      />
      <text x="228" y="85" textAnchor="middle" fill="#71717A" fontFamily={MONO} fontSize="8">
        QUEUE
      </text>

      <g>
        <rect x="256" y="56" width="184" height="74" rx="4" fill="#111111" stroke="#2A2A2A" strokeWidth="1" />
        <text x="268" y="75" fill="#71717A" fontFamily={MONO} fontSize="9">02 · SINCRONIZACIÓN</text>
        <text x="268" y="95" fill="#F4F4F5" fontFamily={SANS} fontSize="12" fontWeight="500">Sync Idempotente</text>
        <text x="268" y="114" fill="#A1A1AA" fontFamily={MONO} fontSize="9.5">Retry etapas · HEIC → JPEG</text>
      </g>

      {/* Connector down from box 2 to box 3 */}
      <path
        d="M348 130 L348 150 L112 150 L112 168"
        fill="none"
        stroke="#52525B"
        strokeWidth="1"
        markerEnd="url(#aud-prev-arrow)"
      />
      <path
        d="M348 130 L348 150 L112 150 L112 165"
        fill="none"
        strokeWidth="1.2"
        className="diagram-flow-overlay"
      />

      {/* Row 2: FastAPI + RAM Haversine -> PostgreSQL + Dashboard GIS */}
      <g>
        <rect x="20" y="172" width="184" height="82" rx="4" fill="#141414" stroke="#3A3A3A" strokeWidth="1" />
        <text x="32" y="191" fill="#71717A" fontFamily={MONO} fontSize="9">03 · TELEMETRÍA API</text>
        <text x="32" y="211" fill="#F4F4F5" fontFamily={SANS} fontSize="12" fontWeight="500">FastAPI + Caché RAM</text>
        <text x="32" y="229" fill="#A1A1AA" fontFamily={MONO} fontSize="9.5">Haversine ≥ 10 m</text>
        <text x="32" y="244" fill="#71717A" fontFamily={MONO} fontSize="9">Alerta &gt;15m / &lt;20m</text>
      </g>

      <line
        x1="204"
        y1="213"
        x2="252"
        y2="213"
        stroke="#52525B"
        strokeWidth="1"
        markerEnd="url(#aud-prev-arrow)"
      />
      <line
        x1="204"
        y1="213"
        x2="249"
        y2="213"
        strokeWidth="1.2"
        className="diagram-flow-overlay"
      />
      <text x="228" y="205" textAnchor="middle" fill="#71717A" fontFamily={MONO} fontSize="8">
        CTEs
      </text>

      <g>
        <rect x="256" y="172" width="184" height="82" rx="4" fill="#111111" stroke="#2A2A2A" strokeWidth="1" />
        <text x="268" y="191" fill="#71717A" fontFamily={MONO} fontSize="9">04 · DATOS &amp; CONTROL</text>
        <text x="268" y="211" fill="#F4F4F5" fontFamily={SANS} fontSize="12" fontWeight="500">PostgreSQL / Supabase</text>
        <text x="268" y="229" fill="#A1A1AA" fontFamily={MONO} fontSize="9.5">Dashboard GIS React</text>
        <text x="268" y="244" fill="#71717A" fontFamily={MONO} fontSize="9">Excel OpenPyXL</text>
      </g>
    </svg>
  );
}

function AuditoriaDetailed() {
  return (
    <svg
      viewBox="0 0 880 230"
      className="h-auto w-full block"
      role="img"
      aria-label="Diagrama técnico detallado del Sistema de Auditoría y Telemetría"
    >
      <DiagramDefs idPrefix="aud-det" />
      <rect width="880" height="230" fill="#0D0D0D" />
      <rect width="880" height="230" fill="url(#aud-det-grid)" />

      <text x="24" y="28" fill="#71717A" fontFamily={MONO} fontSize="10" letterSpacing="0.08em">
        FLUJO DE ARQUITECTURA // AUDITORÍA &amp; TELEMETRÍA CLANDESTINAS
      </text>
      <line x1="24" y1="40" x2="856" y2="40" stroke="#1E1E1E" strokeWidth="1" />

      {/* Node 1 */}
      <rect x="24" y="64" width="186" height="118" rx="4" fill="#111111" stroke="#2E2E2E" strokeWidth="1" />
      <text x="38" y="86" fill="#71717A" fontFamily={MONO} fontSize="9.5">01 · MOBILE FIELD</text>
      <text x="38" y="108" fill="#F4F4F5" fontFamily={SANS} fontSize="13" fontWeight="500">App Flutter Offline</text>
      <text x="38" y="128" fill="#A1A1AA" fontFamily={MONO} fontSize="10">SQFlite + Riverpod</text>
      <line x1="38" y1="142" x2="196" y2="142" stroke="#1F1F1F" strokeWidth="1" />
      <text x="38" y="160" fill="#71717A" fontFamily={MONO} fontSize="9.5">Fotos · Audios · GPS</text>
      <text x="38" y="173" fill="#71717A" fontFamily={MONO} fontSize="9.5">10+ usuarios en campo</text>

      {/* Arrow 1 -> 2 */}
      <line x1="210" y1="123" x2="242" y2="123" stroke="#52525B" strokeWidth="1" markerEnd="url(#aud-det-arrow)" />

      {/* Node 2 */}
      <rect x="246" y="64" width="186" height="118" rx="4" fill="#111111" stroke="#2E2E2E" strokeWidth="1" />
      <text x="260" y="86" fill="#71717A" fontFamily={MONO} fontSize="9.5">02 · SYNC PIPELINE</text>
      <text x="260" y="108" fill="#F4F4F5" fontFamily={SANS} fontSize="13" fontWeight="500">Sync Idempotente</text>
      <text x="260" y="128" fill="#A1A1AA" fontFamily={MONO} fontSize="10">HEIC → JPEG Async</text>
      <line x1="260" y1="142" x2="418" y2="142" stroke="#1F1F1F" strokeWidth="1" />
      <text x="260" y="160" fill="#71717A" fontFamily={MONO} fontSize="9.5">Reintento por etapas</text>
      <text x="260" y="173" fill="#71717A" fontFamily={MONO} fontSize="9.5">Cero duplicados</text>

      {/* Arrow 2 -> 3 */}
      <line x1="432" y1="123" x2="464" y2="123" stroke="#52525B" strokeWidth="1" markerEnd="url(#aud-det-arrow)" />

      {/* Node 3 */}
      <rect x="468" y="64" width="186" height="118" rx="4" fill="#141414" stroke="#3F3F46" strokeWidth="1" />
      <text x="482" y="86" fill="#71717A" fontFamily={MONO} fontSize="9.5">03 · CORE BACKEND</text>
      <text x="482" y="108" fill="#F4F4F5" fontFamily={SANS} fontSize="13" fontWeight="500">FastAPI + Caché RAM</text>
      <text x="482" y="128" fill="#A1A1AA" fontFamily={MONO} fontSize="10">Write-Through · Haversine</text>
      <line x1="482" y1="142" x2="640" y2="142" stroke="#242424" strokeWidth="1" />
      <text x="482" y="160" fill="#71717A" fontFamily={MONO} fontSize="9.5">Filtro espacial ≥ 10 m</text>
      <text x="482" y="173" fill="#71717A" fontFamily={MONO} fontSize="9.5">Alertas &gt;15m / &lt;20m</text>

      {/* Arrow 3 -> 4 */}
      <line x1="654" y1="123" x2="686" y2="123" stroke="#52525B" strokeWidth="1" markerEnd="url(#aud-det-arrow)" />

      {/* Node 4 */}
      <rect x="690" y="64" width="166" height="118" rx="4" fill="#111111" stroke="#2E2E2E" strokeWidth="1" />
      <text x="704" y="86" fill="#71717A" fontFamily={MONO} fontSize="9.5">04 · PERSISTENCIA &amp; UI</text>
      <text x="704" y="108" fill="#F4F4F5" fontFamily={SANS} fontSize="13" fontWeight="500">PostgreSQL + React</text>
      <text x="704" y="128" fill="#A1A1AA" fontFamily={MONO} fontSize="10">Supabase · GIS Web</text>
      <line x1="704" y1="142" x2="842" y2="142" stroke="#1F1F1F" strokeWidth="1" />
      <text x="704" y="160" fill="#71717A" fontFamily={MONO} fontSize="9.5">CTEs · Window Fn</text>
      <text x="704" y="173" fill="#71717A" fontFamily={MONO} fontSize="9.5">Reportes OpenPyXL</text>

      {/* Bottom footnote strip */}
      <text x="24" y="210" fill="#71717A" fontFamily={MONO} fontSize="9.5">
        PROTOCOLO: HTTP REST IDEMPOTENTE · SQLITE LOCAL → RAM CACHE → POSTGRESQL
      </text>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  2. SISTEMA CORE DE DESPACHO DE INTERRUPCIONES ELÉCTRICAS                  */
/* -------------------------------------------------------------------------- */

function DespachoPreview() {
  return (
    <svg
      viewBox="0 0 460 280"
      className="h-auto w-full block"
      role="img"
      aria-label="Diagrama de arquitectura del Sistema Core de Despacho de Interrupciones Eléctricas"
    >
      <DiagramDefs idPrefix="desp-prev" />
      <rect width="460" height="280" fill="#0D0D0D" />
      <rect width="460" height="280" fill="url(#desp-prev-grid)" />

      <text x="20" y="26" fill="#71717A" fontFamily={MONO} fontSize="9.5" letterSpacing="0.08em">
        ARCH // TELEMETRÍA DUAL &lt;15S + GIS CANVAS
      </text>
      <line x1="20" y1="36" x2="440" y2="36" stroke="#1E1E1E" strokeWidth="1" />

      {/* Dual input boxes on left */}
      <rect x="20" y="54" width="164" height="52" rx="4" fill="#111111" stroke="#2A2A2A" strokeWidth="1" />
      <text x="32" y="72" fill="#71717A" fontFamily={MONO} fontSize="8.5">FLOTA VEHICULAR</text>
      <text x="32" y="91" fill="#F4F4F5" fontFamily={SANS} fontSize="11.5" fontWeight="500">Hardware GPS MiCODUS</text>

      <rect x="20" y="118" width="164" height="52" rx="4" fill="#111111" stroke="#2A2A2A" strokeWidth="1" />
      <text x="32" y="136" fill="#71717A" fontFamily={MONO} fontSize="8.5">CUADRILLAS EN CAMPO</text>
      <text x="32" y="155" fill="#F4F4F5" fontFamily={SANS} fontSize="11.5" fontWeight="500">App React Native (Expo)</text>

      {/* Merge lines to Node.js + Socket.io */}
      <path d="M184 80 L214 80 L214 112 L242 112" fill="none" stroke="#52525B" strokeWidth="1" markerEnd="url(#desp-prev-arrow)" />
      <path d="M184 80 L214 80 L214 112 L239 112" fill="none" strokeWidth="1.2" className="diagram-flow-overlay" />
      <path d="M184 144 L214 144 L214 112" fill="none" stroke="#52525B" strokeWidth="1" />
      <path d="M184 144 L214 144 L214 112" fill="none" strokeWidth="1.2" className="diagram-flow-overlay" />

      {/* Realtime Hub */}
      <rect x="246" y="64" width="194" height="96" rx="4" fill="#141414" stroke="#3A3A3A" strokeWidth="1" />
      <text x="258" y="84" fill="#71717A" fontFamily={MONO} fontSize="9">REALTIME BROKER · JWT/RBAC</text>
      <text x="258" y="105" fill="#F4F4F5" fontFamily={SANS} fontSize="12.5" fontWeight="500">Node.js + Socket.io</text>
      <text x="258" y="125" fill="#A1A1AA" fontFamily={MONO} fontSize="9.5">WebSockets &lt; 15s</text>
      <text x="258" y="143" fill="#71717A" fontFamily={MONO} fontSize="9">Priorización Haversine</text>

      {/* Down to PostGIS and Control Center */}
      <path d="M343 160 L343 176 L112 176 L112 190" fill="none" stroke="#52525B" strokeWidth="1" markerEnd="url(#desp-prev-arrow)" />
      <path d="M343 160 L343 176 L112 176 L112 187" fill="none" strokeWidth="1.2" className="diagram-flow-overlay" />

      {/* PostGIS */}
      <rect x="20" y="194" width="164" height="64" rx="4" fill="#111111" stroke="#2A2A2A" strokeWidth="1" />
      <text x="32" y="213" fill="#71717A" fontFamily={MONO} fontSize="9">MOTOR ESPACIAL</text>
      <text x="32" y="232" fill="#F4F4F5" fontFamily={SANS} fontSize="12" fontWeight="500">PostGIS + BI SED</text>
      <text x="32" y="248" fill="#71717A" fontFamily={MONO} fontSize="8.5">ETL Excel · Multi-sede</text>

      <line x1="184" y1="226" x2="242" y2="226" stroke="#52525B" strokeWidth="1" markerEnd="url(#desp-prev-arrow)" />
      <line x1="184" y1="226" x2="239" y2="226" strokeWidth="1.2" className="diagram-flow-overlay" />
      <text x="213" y="218" textAnchor="middle" fill="#71717A" fontFamily={MONO} fontSize="8">GEO</text>

      {/* Control Center */}
      <rect x="246" y="194" width="194" height="64" rx="4" fill="#111111" stroke="#2A2A2A" strokeWidth="1" />
      <text x="258" y="213" fill="#71717A" fontFamily={MONO} fontSize="9">CENTRO DE CONTROL GIS</text>
      <text x="258" y="232" fill="#F4F4F5" fontFamily={SANS} fontSize="12" fontWeight="500">Canvas + React-Leaflet</text>
      <text x="258" y="248" fill="#A1A1AA" fontFamily={MONO} fontSize="9">Ray-Casting · Zoom Adapt.</text>
    </svg>
  );
}

function DespachoDetailed() {
  return (
    <svg
      viewBox="0 0 880 230"
      className="h-auto w-full block"
      role="img"
      aria-label="Diagrama técnico detallado del Sistema Core de Despacho de Interrupciones Eléctricas"
    >
      <DiagramDefs idPrefix="desp-det" />
      <rect width="880" height="230" fill="#0D0D0D" />
      <rect width="880" height="230" fill="url(#desp-det-grid)" />

      <text x="24" y="28" fill="#71717A" fontFamily={MONO} fontSize="10" letterSpacing="0.08em">
        FLUJO DE ARQUITECTURA // DESPACHO DE INTERRUPCIONES ELÉCTRICAS
      </text>
      <line x1="24" y1="40" x2="856" y2="40" stroke="#1E1E1E" strokeWidth="1" />

      {/* Node 1: Dual telemetry sources */}
      <rect x="24" y="64" width="190" height="118" rx="4" fill="#111111" stroke="#2E2E2E" strokeWidth="1" />
      <text x="38" y="86" fill="#71717A" fontFamily={MONO} fontSize="9.5">01 · TELEMETRÍA DUAL</text>
      <text x="38" y="108" fill="#F4F4F5" fontFamily={SANS} fontSize="13" fontWeight="500">GPS MiCODUS + Móvil</text>
      <text x="38" y="128" fill="#A1A1AA" fontFamily={MONO} fontSize="10">API Vehicular + RN Expo</text>
      <line x1="38" y1="142" x2="200" y2="142" stroke="#1F1F1F" strokeWidth="1" />
      <text x="38" y="160" fill="#71717A" fontFamily={MONO} fontSize="9.5">Prioridad Haversine</text>
      <text x="38" y="173" fill="#71717A" fontFamily={MONO} fontSize="9.5">Rutas Google Maps</text>

      <line x1="214" y1="123" x2="246" y2="123" stroke="#52525B" strokeWidth="1" markerEnd="url(#desp-det-arrow)" />

      {/* Node 2: Node.js + Socket.io */}
      <rect x="250" y="64" width="186" height="118" rx="4" fill="#141414" stroke="#3F3F46" strokeWidth="1" />
      <text x="264" y="86" fill="#71717A" fontFamily={MONO} fontSize="9.5">02 · TIEMPO REAL</text>
      <text x="264" y="108" fill="#F4F4F5" fontFamily={SANS} fontSize="13" fontWeight="500">Node.js + Socket.io</text>
      <text x="264" y="128" fill="#A1A1AA" fontFamily={MONO} fontSize="10">Express · TS · &lt;15s</text>
      <line x1="264" y1="142" x2="422" y2="142" stroke="#242424" strokeWidth="1" />
      <text x="264" y="160" fill="#71717A" fontFamily={MONO} fontSize="9.5">JWT / RBAC multi-sede</text>
      <text x="264" y="173" fill="#71717A" fontFamily={MONO} fontSize="9.5">Ingesta ETL Excel</text>

      <line x1="436" y1="123" x2="468" y2="123" stroke="#52525B" strokeWidth="1" markerEnd="url(#desp-det-arrow)" />

      {/* Node 3: PostGIS */}
      <rect x="472" y="64" width="166" height="118" rx="4" fill="#111111" stroke="#2E2E2E" strokeWidth="1" />
      <text x="486" y="86" fill="#71717A" fontFamily={MONO} fontSize="9.5">03 · BASE ESPACIAL</text>
      <text x="486" y="108" fill="#F4F4F5" fontFamily={SANS} fontSize="13" fontWeight="500">PostGIS</text>
      <text x="486" y="128" fill="#A1A1AA" fontFamily={MONO} fontSize="10">Índices Geoespaciales</text>
      <line x1="486" y1="142" x2="624" y2="142" stroke="#1F1F1F" strokeWidth="1" />
      <text x="486" y="160" fill="#71717A" fontFamily={MONO} fontSize="9.5">Subestaciones (SED)</text>
      <text x="486" y="173" fill="#71717A" fontFamily={MONO} fontSize="9.5">Historial de fallas</text>

      <line x1="638" y1="123" x2="670" y2="123" stroke="#52525B" strokeWidth="1" markerEnd="url(#desp-det-arrow)" />

      {/* Node 4: Control Center */}
      <rect x="674" y="64" width="182" height="118" rx="4" fill="#111111" stroke="#2E2E2E" strokeWidth="1" />
      <text x="688" y="86" fill="#71717A" fontFamily={MONO} fontSize="9.5">04 · CENTRO CONTROL</text>
      <text x="688" y="108" fill="#F4F4F5" fontFamily={SANS} fontSize="13" fontWeight="500">Canvas / Leaflet GIS</text>
      <text x="688" y="128" fill="#A1A1AA" fontFamily={MONO} fontSize="10">Polígonos Ray-Casting</text>
      <line x1="688" y1="142" x2="842" y2="142" stroke="#1F1F1F" strokeWidth="1" />
      <text x="688" y="160" fill="#71717A" fontFamily={MONO} fontSize="9.5">Radar ciudad / Pines calle</text>
      <text x="688" y="173" fill="#71717A" fontFamily={MONO} fontSize="9.5">Heatmaps + BI Crítico</text>

      <text x="24" y="210" fill="#71717A" fontFamily={MONO} fontSize="9.5">
        EVENT STREAM: WEBSOCKETS BIDIRECCIONAL (&lt;15S) · ASIGNACIÓN MASIVA POR POLÍGONOS
      </text>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  3. PLATAFORMA DE CONTROL Y ANALÍTICA DE PÉRDIDAS ELÉCTRICAS               */
/* -------------------------------------------------------------------------- */

function PerdidasPreview() {
  return (
    <svg
      viewBox="0 0 460 280"
      className="h-auto w-full block"
      role="img"
      aria-label="Diagrama de arquitectura de la Plataforma de Control y Analítica de Pérdidas Eléctricas"
    >
      <DiagramDefs idPrefix="perd-prev" />
      <rect width="460" height="280" fill="#0D0D0D" />
      <rect width="460" height="280" fill="url(#perd-prev-grid)" />

      <text x="20" y="26" fill="#71717A" fontFamily={MONO} fontSize="9.5" letterSpacing="0.08em">
        ARCH // ETL + ESCUDO YOY + COMPRESIÓN GIS 88%
      </text>
      <line x1="20" y1="36" x2="440" y2="36" stroke="#1E1E1E" strokeWidth="1" />

      {/* Box 1: Raw Excel + KMZ */}
      <rect x="20" y="56" width="184" height="74" rx="4" fill="#111111" stroke="#2A2A2A" strokeWidth="1" />
      <text x="32" y="75" fill="#71717A" fontFamily={MONO} fontSize="9">01 · FUENTES CRUDAS</text>
      <text x="32" y="95" fill="#F4F4F5" fontFamily={SANS} fontSize="12" fontWeight="500">Excel + KMZ (25 MB)</text>
      <text x="32" y="114" fill="#A1A1AA" fontFamily={MONO} fontSize="9.5">SED · Alimentadores · AP</text>

      <line x1="204" y1="93" x2="252" y2="93" stroke="#52525B" strokeWidth="1" markerEnd="url(#perd-prev-arrow)" />
      <line x1="204" y1="93" x2="249" y2="93" strokeWidth="1.2" className="diagram-flow-overlay" />
      <text x="228" y="85" textAnchor="middle" fill="#71717A" fontFamily={MONO} fontSize="8">ETL</text>

      {/* Box 2: Pandas + YoY + GZip */}
      <rect x="256" y="56" width="184" height="74" rx="4" fill="#141414" stroke="#3A3A3A" strokeWidth="1" />
      <text x="268" y="75" fill="#71717A" fontFamily={MONO} fontSize="9">02 · MOTOR PYTHON</text>
      <text x="268" y="95" fill="#F4F4F5" fontFamily={SANS} fontSize="12" fontWeight="500">Pandas + Escudo YoY</text>
      <text x="268" y="114" fill="#A1A1AA" fontFamily={MONO} fontSize="9.5">GZip 3 MB · Rollback lotes</text>

      <path d="M348 130 L348 150 L112 150 L112 168" fill="none" stroke="#52525B" strokeWidth="1" markerEnd="url(#perd-prev-arrow)" />
      <path d="M348 130 L348 150 L112 150 L112 165" fill="none" strokeWidth="1.2" className="diagram-flow-overlay" />

      {/* Box 3: MySQL + K-Means */}
      <rect x="20" y="172" width="184" height="82" rx="4" fill="#111111" stroke="#2A2A2A" strokeWidth="1" />
      <text x="32" y="191" fill="#71717A" fontFamily={MONO} fontSize="9">03 · ML &amp; PERSISTENCIA</text>
      <text x="32" y="211" fill="#F4F4F5" fontFamily={SANS} fontSize="12" fontWeight="500">MySQL + K-Means</text>
      <text x="32" y="229" fill="#A1A1AA" fontFamily={MONO} fontSize="9.5">Indexación RAM O(1)</text>
      <text x="32" y="244" fill="#71717A" fontFamily={MONO} fontSize="9">Nearest Neighbor · &gt;30%</text>

      <line x1="204" y1="213" x2="252" y2="213" stroke="#52525B" strokeWidth="1" markerEnd="url(#perd-prev-arrow)" />
      <line x1="204" y1="213" x2="249" y2="213" strokeWidth="1.2" className="diagram-flow-overlay" />
      <text x="228" y="205" textAnchor="middle" fill="#71717A" fontFamily={MONO} fontSize="8">3 MB</text>

      {/* Box 4: Visor GIS React + Excel */}
      <rect x="256" y="172" width="184" height="82" rx="4" fill="#111111" stroke="#2A2A2A" strokeWidth="1" />
      <text x="268" y="191" fill="#71717A" fontFamily={MONO} fontSize="9">04 · ANALÍTICA &amp; GIS</text>
      <text x="268" y="211" fill="#F4F4F5" fontFamily={SANS} fontSize="12" fontWeight="500">Visor GIS React</text>
      <text x="268" y="229" fill="#A1A1AA" fontFamily={MONO} fontSize="9.5">Recharts · Rutas ML</text>
      <text x="268" y="244" fill="#71717A" fontFamily={MONO} fontSize="9">Reportes OpenPyXL</text>
    </svg>
  );
}

function PerdidasDetailed() {
  return (
    <svg
      viewBox="0 0 880 230"
      className="h-auto w-full block"
      role="img"
      aria-label="Diagrama técnico detallado de la Plataforma de Control y Analítica de Pérdidas Eléctricas"
    >
      <DiagramDefs idPrefix="perd-det" />
      <rect width="880" height="230" fill="#0D0D0D" />
      <rect width="880" height="230" fill="url(#perd-det-grid)" />

      <text x="24" y="28" fill="#71717A" fontFamily={MONO} fontSize="10" letterSpacing="0.08em">
        FLUJO DE ARQUITECTURA // CONTROL Y ANALÍTICA DE PÉRDIDAS ELÉCTRICAS
      </text>
      <line x1="24" y1="40" x2="856" y2="40" stroke="#1E1E1E" strokeWidth="1" />

      {/* Node 1 */}
      <rect x="24" y="64" width="182" height="118" rx="4" fill="#111111" stroke="#2E2E2E" strokeWidth="1" />
      <text x="38" y="86" fill="#71717A" fontFamily={MONO} fontSize="9.5">01 · INGESTA BRUTA</text>
      <text x="38" y="108" fill="#F4F4F5" fontFamily={SANS} fontSize="13" fontWeight="500">Excel + KMZ 25 MB</text>
      <text x="38" y="128" fill="#A1A1AA" fontFamily={MONO} fontSize="10">Tablas heterogéneas</text>
      <line x1="38" y1="142" x2="192" y2="142" stroke="#1F1F1F" strokeWidth="1" />
      <text x="38" y="160" fill="#71717A" fontFamily={MONO} fontSize="9.5">Alimentadores y SED</text>
      <text x="38" y="173" fill="#71717A" fontFamily={MONO} fontSize="9.5">Libres + Alumbrado</text>

      <line x1="206" y1="123" x2="238" y2="123" stroke="#52525B" strokeWidth="1" markerEnd="url(#perd-det-arrow)" />

      {/* Node 2 */}
      <rect x="242" y="64" width="194" height="118" rx="4" fill="#141414" stroke="#3F3F46" strokeWidth="1" />
      <text x="256" y="86" fill="#71717A" fontFamily={MONO} fontSize="9.5">02 · ETL &amp; COMPRESIÓN</text>
      <text x="256" y="108" fill="#F4F4F5" fontFamily={SANS} fontSize="13" fontWeight="500">Pandas + YoY + GZip</text>
      <text x="256" y="128" fill="#A1A1AA" fontFamily={MONO} fontSize="10">Unpivoting · 25→3 MB</text>
      <line x1="256" y1="142" x2="422" y2="142" stroke="#242424" strokeWidth="1" />
      <text x="256" y="160" fill="#71717A" fontFamily={MONO} fontSize="9.5">Escudo YoY (&gt;30%)</text>
      <text x="256" y="173" fill="#71717A" fontFamily={MONO} fontSize="9.5">Rollback por lotes</text>

      <line x1="436" y1="123" x2="468" y2="123" stroke="#52525B" strokeWidth="1" markerEnd="url(#perd-det-arrow)" />

      {/* Node 3 */}
      <rect x="472" y="64" width="182" height="118" rx="4" fill="#111111" stroke="#2E2E2E" strokeWidth="1" />
      <text x="486" y="86" fill="#71717A" fontFamily={MONO} fontSize="9.5">03 · DATOS &amp; RUTEO ML</text>
      <text x="486" y="108" fill="#F4F4F5" fontFamily={SANS} fontSize="13" fontWeight="500">MySQL + K-Means</text>
      <text x="486" y="128" fill="#A1A1AA" fontFamily={MONO} fontSize="10">Scikit-Learn · GeoPandas</text>
      <line x1="486" y1="142" x2="640" y2="142" stroke="#1F1F1F" strokeWidth="1" />
      <text x="486" y="160" fill="#71717A" fontFamily={MONO} fontSize="9.5">Nearest Neighbor</text>
      <text x="486" y="173" fill="#71717A" fontFamily={MONO} fontSize="9.5">Indexación RAM O(1)</text>

      <line x1="654" y1="123" x2="686" y2="123" stroke="#52525B" strokeWidth="1" markerEnd="url(#perd-det-arrow)" />

      {/* Node 4 */}
      <rect x="690" y="64" width="166" height="118" rx="4" fill="#111111" stroke="#2E2E2E" strokeWidth="1" />
      <text x="704" y="86" fill="#71717A" fontFamily={MONO} fontSize="9.5">04 · EXPLORACIÓN</text>
      <text x="704" y="108" fill="#F4F4F5" fontFamily={SANS} fontSize="13" fontWeight="500">Visor GIS + Excel</text>
      <text x="704" y="128" fill="#A1A1AA" fontFamily={MONO} fontSize="10">React · Recharts</text>
      <line x1="704" y1="142" x2="842" y2="142" stroke="#1F1F1F" strokeWidth="1" />
      <text x="704" y="160" fill="#71717A" fontFamily={MONO} fontSize="9.5">GeoJSON optimizado</text>
      <text x="704" y="173" fill="#71717A" fontFamily={MONO} fontSize="9.5">Export OpenPyXL</text>

      <text x="24" y="210" fill="#71717A" fontFamily={MONO} fontSize="9.5">
        RESULTADO: -88% PAYLOAD GIS · AUDITORÍA REPRODUCIBLE SIN FALSOS POSITIVOS ESTACIONALES
      </text>
    </svg>
  );
}

export function ProjectDiagram({ projectId, variant = 'preview' }: ProjectDiagramProps) {
  if (projectId === 'auditoria-clandestinas') {
    return variant === 'detailed' ? <AuditoriaDetailed /> : <AuditoriaPreview />;
  }

  if (projectId === 'despacho-interrupciones') {
    return variant === 'detailed' ? <DespachoDetailed /> : <DespachoPreview />;
  }

  return variant === 'detailed' ? <PerdidasDetailed /> : <PerdidasPreview />;
}
