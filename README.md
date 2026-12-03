# Portafolio — Renzo Valencia Pinedo

Portafolio profesional de minimalismo editorial técnico construido con **React + Vite + TypeScript + Tailwind CSS**, optimizado para desplegarse como **Static Site en Render**.

## Estructura del proyecto

```text
├── public/
│   ├── CV_Renzo_Valencia_FullStack.pdf
│   ├── images/
│   │   └── renzo-profile.png                 # Retrato editorial del Hero
│   └── certificates/
│       ├── bachiller-usat.jpeg               # Grado de Bachiller USAT
│       ├── scrum-sfpc.jpg                    # Scrum Foundation (SFPC)
│       └── diplomado-ofimatica.jpg           # Diplomado en Ofimática (480 h)
├── src/
│   ├── components/
│   │   ├── diagrams/
│   │   │   └── ProjectDiagrams.tsx           # 3 diagramas técnicos SVG monocromáticos
│   │   ├── CaseStudyModal.tsx                # Vista detallada de casos de estudio (ESC / hash URL)
│   │   ├── CertificateModal.tsx              # Visor Lightbox para certificados (imagen o PDF)
│   │   ├── ContactSection.tsx                # Contacto con botón interactivo de copiar correo y footer
│   │   ├── ExperienceSection.tsx             # Experiencia, credenciales con visor y stack por categorías
│   │   ├── Hero.tsx                          # Hero full-viewport con split layout y retrato editorial
│   │   ├── Navbar.tsx                        # Barra fija minimalista y menú móvil
│   │   ├── PrinciplesSection.tsx             # Grilla 2x2 de enfoque de ingeniería y producto
│   │   └── ProjectsSection.tsx               # Bloques editoriales horizontales de los 3 sistemas ENSA
│   ├── data/
│   │   ├── portfolio.ts                      # Textos, métricas, trayectoria, credenciales y stack
│   │   └── projects.ts                       # Datos de los 3 casos de estudio + screenshots?: string[]
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html                                # Google Fonts (Inter + JetBrains Mono) y SEO / Open Graph
└── render.yaml                               # Blueprint opcional para Render Static Site
```

## Guía de archivos multimedia (`public/`)

Coloca tus archivos estáticos en las siguientes rutas exactas (sin notas internas en `public/`):

1. **Currículum (PDF):**
   - `public/CV_Renzo_Valencia_FullStack.pdf`
2. **Foto de perfil del Hero:**
   - `public/images/renzo-profile.png` (recomendado: retrato vertical nítido, rostro y hombros centrados en el tercio superior; mientras no exista el archivo se muestra un fallback editorial monocromático).
3. **Certificados para el visor modal (Lightbox):**
   - `public/certificates/bachiller-usat.jpeg`
   - `public/certificates/scrum-sfpc.jpg`
   - `public/certificates/diplomado-ofimatica.jpg`
   - *Nota:* si alguno de tus certificados está en formato `.pdf` (o `.png`/`.webp`), colócalo en `public/certificates/` y actualiza su campo `certificateUrl` en `src/data/portfolio.ts`. El visor soporta tanto imágenes como PDFs.
4. **Capturas opcionales de casos de estudio:**
   - Colócalas en `public/screenshots/` y agrega sus rutas al arreglo `screenshots` en `src/data/projects.ts`.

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

## Despliegue en Render (Static Site)

- **Build Command:** `npm run build`
- **Publish Directory:** `dist`
