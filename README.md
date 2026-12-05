# Portfolio 2024 — Carlos Zambrano (ZamDev)

Portfolio personal de **Carlos Zambrano**, Ingeniero en Sistemas y Desarrollador
Fullstack. SPA construida con **React 18 + Vite 5**, sin librerías de UI pesadas:
todo el diseño está hecho con CSS propio.

## Requisitos

- Node.js 18 o superior (probado con Node 26)
- npm 9 o superior

## Empezar

```bash
npm install
npm run dev
```

Abre <http://localhost:5173>.

## Scripts

| Comando                 | Descripción                                                    |
| ----------------------- | -------------------------------------------------------------- |
| `npm run dev`           | Servidor de desarrollo con HMR                                 |
| `npm run build`         | Build de producción en `dist/`                                 |
| `npm run preview`       | Sirve el build de producción localmente                        |
| `npm run lint`          | ESLint (0 errores y 0 warnings)                                |
| `npm run optimize:images` | Regenera las imágenes WebP optimizadas desde `assets-src/`   |

## Estructura

```
src/
├── components/        # Una sección por componente
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Experience.jsx
│   ├── Projects.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   └── SectionHeading.jsx
├── data/
│   └── portfolio.js   # TODO el contenido editable (textos, enlaces, proyectos)
├── hooks/
│   └── usePortfolio.js  # Scroll reveal, sección activa y roles rotativos
├── lib/
│   └── particles.js   # Fondo de partículas
├── styles/
│   └── global.css     # Sistema de diseño (tokens, componentes, responsive)
├── file/              # CV y certificados (PDF)
└── main.jsx
public/                # Imágenes optimizadas, imagen social, sitemap y robots
assets-src/            # Imágenes originales (no se publican)
scripts/               # Utilidades (optimización de imágenes)
```

## Editar contenido

Casi todo el contenido está en **`src/data/portfolio.js`**:

- `profile` — nombre, marca, roles, frase, contacto
- `socials` — redes sociales
- `links` — CV y certificados
- `about` — bio, datos personales y servicios
- `skillGroups` — habilidades técnicas (nivel) y competencias profesionales
- `education` / `experience` — línea de tiempo
- `projects` — proyectos (categoría `Web` o `Móvil`)

Para añadir un proyecto, agrega un objeto al array `projects` con `title`,
`category`, `description`, `highlight`, `image`, `url` y `alt`.

## Imágenes

Las versiones publicadas están en `public/` en formato **WebP** (mucho más
ligeras que los PNG originales). Los originales se conservan en
`assets-src/public-unused/` para poder regenerarlas:

```bash
npm run optimize:images
```

## Formulario de contacto

El formulario envía los mensajes con **Netlify Forms** (sin backend propio). En
el HTML hay un formulario oculto con los mismos campos para que Netlify lo
detecte durante el deploy.

Para activarlo en la cuenta de Netlify:

1. Entra a **Site configuration → Forms → Form detection**.
2. Pulsa **Enable form detection**.
3. Vuelve a desplegar el sitio (un push a `main` basta).

Si el envío falla, el formulario muestra un enlace para abrir el correo con el
mensaje ya redactado, sin perder lo que escribió el visitante.

## Deploy

Genera el build y publica la carpeta `dist/`:

```bash
npm run build
```

Funciona en Netlify, Vercel, GitHub Pages o cualquier hosting estático.

## Notas

- Si al ejecutar `npm` en PowerShell aparece un error de *"la ejecución de
  scripts está deshabilitada"*, usa `npm.cmd` o habilita la política con:
  `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.
- El fondo de partículas respeta `prefers-reduced-motion` y reduce la cantidad
  de partículas en pantallas pequeñas para ahorrar batería.
