# Portafolio — Renzo Valencia Pinedo

Portafolio profesional de minimalismo editorial técnico construido con **React + Vite + TypeScript + Tailwind CSS**, optimizado para desplegarse como **Static Site en Render**.

## Estructura del proyecto

```text
├── public/
│   ├── README_CV.txt                     # Instrucciones para colocar el CV
│   └── CV_Renzo_Valencia_FullStack.pdf   # (Agregar tu PDF aquí)
├── src/
│   ├── components/
│   │   ├── diagrams/
│   │   │   └── ProjectDiagrams.tsx       # 3 diagramas técnicos SVG monocromáticos
│   │   ├── CaseStudyModal.tsx            # Vista detallada de casos de estudio (ESC / hash URL)
│   │   ├── ContactSection.tsx            # Contacto con botón interactivo de copiar correo y footer
│   │   ├── ExperienceSection.tsx         # Experiencia, formación y stack por categorías
│   │   ├── Hero.tsx                      # Hero editorial asimétrico y métricas tabulares
│   │   ├── Navbar.tsx                    # Barra fija minimalista y menú móvil
│   │   ├── PrinciplesSection.tsx         # Grilla 2x2 de enfoque de ingeniería y producto
│   │   └── ProjectsSection.tsx           # Bloques editoriales horizontales de los 3 sistemas ENSA
│   ├── data/
│   │   ├── portfolio.ts                  # Textos, métricas, trayectoria, stack y re-export de proyectos
│   │   └── projects.ts                   # Datos de los 3 casos de estudio + screenshots?: string[]
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html                            # Google Fonts (Inter + JetBrains Mono) y SEO / Open Graph
└── render.yaml                           # Blueprint opcional para Render Static Site
```

## Ejecución local

```bash
npm install
npm run dev
```

## Compilación para producción

```bash
npm run build
npm run preview
```

## Configuración previa antes de desplegar

1. **Agregar tu CV en PDF:** copia tu archivo en `public/CV_Renzo_Valencia_FullStack.pdf`.
2. **Capturas opcionales de proyectos:** cuando desees mostrar pantallas anonimizadas en algún caso de estudio, coloca las imágenes en `public/screenshots/` y agrega sus rutas al arreglo `screenshots` en `src/data/projects.ts`.

## Despliegue en Render (Static Site)

- **Build Command:** `npm install && npm run build` (o `npm run build`)
- **Publish Directory:** `dist`
