<div align="center">

# ◆ SPHERE — Startups Services

**Next-Gen AI Software Labs · Landing Page**

![Sphere Landing Page Screenshot](./screenshot.png)

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Motion](https://img.shields.io/badge/Motion-12-FF4154?style=flat-square)](https://motion.dev/)

</div>

---

## 📋 Descripción General

**Sphere** es una landing page de alto rendimiento diseñada para una startup de software con inteligencia artificial. Presenta una experiencia visual inmersiva y cinematográfica, construida con **React 19 + TypeScript + Vite 6**, estilizada con **Tailwind CSS v4** y animada con **Motion (Framer Motion v12)**.

La página combina efectos de rejilla tecnológica, burbujas de gradiente pulsantes en púrpura, barridos de luz tipo espejo, líneas de láser escaneando verticalmente, animaciones de entrada escalonadas (`stagger`), y fondos de imagen generados por IA en la temática morado/negro — todo en una experiencia de modo oscuro puro.

---

## 🖥️ Vista Previa

![Sphere Landing Page](./screenshot.png)

---

## 🗂️ Estructura del Proyecto

```
sphere-_-startups-services/
├── index.html                   # HTML raíz — Google Fonts, meta SEO tags
├── vite.config.ts               # Vite + plugin React + Tailwind CSS v4
├── tsconfig.json                # Configuración TypeScript
├── package.json                 # Dependencias y scripts npm
├── .env.example                 # Variables de entorno (GEMINI_API_KEY)
├── screenshot.png               # Captura de pantalla de la landing page
├── public/
│   └── images/
│       ├── features/            # Imágenes de fondo — WHY SPHERE?
│       │   ├── ai-innovation.jpg
│       │   ├── bespoke-solutions.jpg
│       │   ├── scalable-architecture.jpg
│       │   └── expert-team.jpg
│       └── solutions/           # Imágenes de fondo — AI-POWERED SOLUTIONS
│           ├── custom-avatars.jpg
│           ├── ai-influencers.jpg
│           └── ai-systems.jpg
└── src/
    ├── main.tsx                 # Entry point — monta <App /> con HelmetProvider
    ├── App.tsx                  # Componente raíz — ensamblado de todas las secciones
    ├── index.css                # Estilos globales, tokens, animaciones CSS custom
    ├── types.ts                 # Interfaces TypeScript (FeatureItem, PricingPlan, etc.)
    ├── constant.ts              # Datos estáticos: WHY_SPHERE_ITEMS, AI_SOLUTIONS_ITEMS, etc.
    └── components/
        ├── Header.tsx           # Navbar sticky con scroll spy, mirror shine y menú responsive
        ├── Preloader.tsx        # Pantalla de carga con barra de progreso y esfera pulsante
        ├── PricingSection.tsx   # Toggle mensual/anual + 3 planes de precios
        ├── TestimonialCarousel.tsx  # Carrusel automático de testimonios
        ├── FAQSection.tsx       # Acordeón de preguntas frecuentes animado
        └── ContactForm.tsx      # Formulario de contacto con validación y estados
```

---

## ⚙️ Stack Tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| React | 19 | Framework UI y sistema de componentes |
| TypeScript | ~5.8 | Tipado estático y seguridad del código |
| Vite | ^6.2 | Bundler ultrarrápido y servidor de desarrollo HMR |
| Tailwind CSS | ^4.1 | Framework de utilidades CSS con tokens custom en `@theme` |
| Motion (Framer) | ^12.23 | Animaciones y transiciones declarativas (`motion/react`) |
| Lucide React | ^0.546 | Biblioteca de iconos SVG optimizados |
| React Helmet Async | ^3.0 | Gestión dinámica de `<head>` y metadatos SEO |
| Google Generative AI | ^2.4 | SDK para integración con Gemini API |
| Express | ^4.21 | Servidor Node.js para variables de entorno seguras |

---

## 🎬 Experiencia de Carga — Preloader

Antes de que la landing page sea visible, el usuario ve una **pantalla de carga de pantalla completa** (`Preloader.tsx`) sobre fondo negro puro:

- **Burbuja de gradiente central**: Esfera pulsante en morado/fucsia que respira con animación de escala cíclica.
- **Título `SPHERE`**: En fuente Orbitron con glow text-shadow y efecto de aparición progresiva.
- **Barra de progreso**: Avanza de 0% a 100% con gradiente `from-purple-500 via-violet-500 to-indigo-500`.
- **Transición de salida**: Al completarse, el preloader se desvanece y la landing page aparece con animaciones de entrada escalonadas en el Hero.

---

## 🏗️ Secciones de la Landing Page

La página está compuesta por **8 secciones principales** ensambladas en `App.tsx`.

---

### 1. 🚀 Hero Section — `#hero`

**Fondo:**
- Rejilla tecnológica de alta opacidad (`.tech-grid-hero`) con líneas en `rgba(168,85,247,0.22)` y máscara radial central.
- Burbuja de gradiente pulsante con latido a 2.8s en `easeInOut`.
- Línea de láser escaneadora vertical cada 14s.
- Barra de scroll progress fija con `useScroll` + `useSpring`.

**Contenido (entrada en stagger tras el preloader):**
- Badge `NEXT GEN SOFTWARE LABS` con punto `animate-ping` púrpura.
- Título `<h1> SPHERE` en Orbitron 9xl con glow text-shadow.
- Subtítulo `Just Idea ◆ One Thinking` en Space Grotesk.
- CTA Button `Get Started` con gradiente y flecha animada en hover.
- Scroll Indicator con línea vertical degradada.

---

### 2. 💡 Why Sphere? — `#features`

Grid de **4 tarjetas** con fondos de imagen temáticos en morado y negro:

| Card | Título | Imagen |
|---|---|---|
| why-1 | AI-Powered Innovation | Procesador neuronal cuántico holográfico |
| why-2 | Bespoke Solutions | Cubos de cristal y módulos holográficos |
| why-3 | Scalable Architecture | Monolitos isométricos cloud con haces de luz |
| why-4 | Dedicated Expert Team | Red de avatares digitales con sinapsis neuronales |

Cada tarjeta: zoom de imagen en hover, doble overlay de gradiente oscuro, borde púrpura y glow animado, barra de acento que se expande.

---

### 3. 🧠 Forging the Future — `#about`

Layout de **2 columnas** con fondo de rejilla + láser:

- **Columna izquierda**: Tres anillos orbitales animados + núcleo `AI CORE` + tarjeta flotante "Uptime Global: 99.998%".
- **Columna derecha**: Título con gradiente texto, descripción en párrafos, checklist de 3 bullets (Pioneering Innovation, Collaborative Partnership, Uncompromising Quality).

---

### 4. 🤖 AI-Powered Solutions — `#solutions`

Grid de **3 tarjetas** con fondos de imagen (`min-h-[460px]`):

| Card | Servicio | Imagen |
|---|---|---|
| sol-1 | Custom AI Avatars | Retrato holográfico con redes biométricas en violet glow |
| sol-2 | Next-Gen AI Influencers | Influencer virtual cyberpunk en neón púrpura/magenta |
| sol-3 | Bespoke AI Systems | Matriz de redes neuronales en púrpura oscuro |

---

### 5. 💳 Flexible Pricing — `#pricing`

Fondo idéntico al Hero (rejilla + láser + burbuja estática). Componente `<PricingSection />`:

| Plan | Precio/mes | |
|---|---|---|
| Basic | $49 | — |
| Standard | $149 | ⭐ Most Popular |
| Premium | $399 | — |

Toggle Monthly / Annual con 20% de descuento automático.

---

### 6. 💬 Testimonials

Carrusel automático `<TestimonialCarousel />` con 4 tarjetas de testimonios (Sarah Jenkins, Marcus Vance, Chloe Bennett, Elena Rostova), cada una con avatar de iniciales + gradiente único, nombre, rol, empresa y cita.

---

### 7. ❓ Common Inquiries — `#faq`

Acordeón `<FAQSection />` con **6 preguntas** que se expanden con animación de altura fluida, chevron rotatorio 180°, sin íconos de pregunta ni línea divisoria al expandir.

---

### 8. 📬 Let's Build The Future — `#contact`

Fondo idéntico al Hero (rejilla + láseres + burbuja + vignette). Componente `<ContactForm />`:

- Campos: Full Name, Email Address, Message (textarea).
- Botón **Send Message** a ancho completo (`w-full`).
- Estados: `idle` → `submitting` (spinner) → `success` (mensaje de confirmación).

---

### 🦶 Footer

4 columnas: Logo + Slogan, Quick Links (scroll suave a cada sección), Follow Us (Twitter, GitHub, LinkedIn), Copyright.

---

## 🎨 Sistema de Diseño

### Paleta de Colores

| Token | Valor | Uso |
|---|---|---|
| Background | `#000000` | Fondo de todas las secciones |
| Accent primario | `#a855f7` (purple-500) | Bordes, highlights, barras de acento |
| Gradiente start | `#7c3aed` (violet-700) | Esferas, botones, glows |
| Gradiente end | `#4f46e5` (indigo-600) | Botones CTA, gradientes de texto |
| Accent terciario | `#d946ef` (fuchsia-500) | Detalles de esfera hero |
| Texto principal | `#ffffff` | Títulos |
| Texto secundario | `zinc-400` | Párrafos y descripciones |
| Superficies | `zinc-900/40` | Fondos de cards |
| Bordes | `zinc-800` | Bordes de tarjetas y formularios |

### Fuentes (Google Fonts)

| Familia | Clase Tailwind | Uso | Pesos |
|---|---|---|---|
| **Orbitron** | `font-orbitron` | Logo, títulos de sección, labels técnicos | 600–900 |
| **Space Grotesk** | `font-display` | Subtítulos, párrafos display | 300–700 |
| **Inter** | `font-sans` | Cuerpo de texto, formularios | 300–700 |
| **JetBrains Mono** | `font-mono` | Labels monospace, badges técnicos | 400–500 |

### Animaciones CSS Custom

| Clase | Efecto | Duración |
|---|---|---|
| `.tech-grid-bg` | Rejilla sutil con desplazamiento diagonal | 45s infinito |
| `.tech-grid-hero` | Rejilla alta opacidad + máscara radial | 30s infinito |
| `.tech-laser-line` | Línea de láser que barre verticalmente | 14s infinito |
| `.tech-laser-line-delayed-1` | Variación desfasada 3s | 18s infinito |
| `.animate-header-mirror-shine` | Barrido de brillo tipo espejo sobre el header completo | 3.5s infinito |

### Componente `ScrollReveal`

```tsx
<ScrollReveal direction="up" delay={0.2}>
  <h2>Contenido animado</h2>
</ScrollReveal>
```

Soporta `direction: "up" | "down" | "left" | "right" | "none"` y `delay` en segundos. Usa `whileInView` con `viewport={{ once: true }}`.

---

## 🔄 Flujo de Navegación

```
Preloader completo  →  Hero (animaciones stagger de entrada)
Logo click          →  #hero (scroll al top)
Features            →  #features
About               →  #about
Solutions           →  #solutions
Pricing             →  #pricing
Contact / Get Started  →  #contact
```

**Menú Responsive (Mobile):** Overlay full-screen con apertura desde la derecha y cierre tipo persiana (items se retraen hacia arriba en stagger inverso, luego el panel desliza a la derecha).

---

## 🔍 SEO

Metadatos completos con `react-helmet-async`:

- Title, meta description, meta keywords.
- Open Graph: `og:type`, `og:title`, `og:description`, `og:image`.
- Twitter Card: `twitter:card`, `twitter:title`, `twitter:image`.

---

## 🚀 Instalación y Desarrollo

### Prerrequisitos

- **Node.js** >= 18
- **npm** >= 9

### Pasos

```bash
# 1. Clonar el repositorio
git clone <repo-url>
cd sphere-_-startups-services

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno (opcional, solo para integración Gemini)
cp .env.example .env.local
# Agregar: GEMINI_API_KEY=tu_clave_aqui

# 4. Iniciar servidor de desarrollo
npm run dev
# → http://localhost:3000
```

### Scripts Disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo con HMR en `localhost:3000` |
| `npm run build` | Build de producción en `/dist` |
| `npm run preview` | Preview del build de producción |
| `npm run lint` | Verificación de tipos TypeScript (`tsc --noEmit`) |
| `npm run clean` | Limpia `/dist` y `server.js` |

---

## 🌐 Variables de Entorno

```env
GEMINI_API_KEY=tu_clave_de_api_de_gemini_aqui
```

> ⚠️ Nunca commitees tu `.env.local`. Está incluido en `.gitignore`.

---

## 📦 Deploy

El build de producción se genera en `/dist` y es compatible con **Cloudflare Pages** y otras plataformas de hosting estático:

```bash
npm run build
```

---

## 📄 Licencia

© 2026 Sphere. Todos los derechos reservados.
