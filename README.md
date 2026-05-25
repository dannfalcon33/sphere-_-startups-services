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

**Sphere** es una landing page de alto rendimiento diseñada para una startup de servicios de software con IA. Presenta una experiencia visual inmersiva con animaciones fluidas, secciones informativas y un flujo de conversión bien estructurado. Construida con **React 19 + TypeScript + Vite** y estilizada con **Tailwind CSS v4** y **Motion (Framer Motion)**.

---

## 🖥️ Vista Previa

![Sphere Landing Page](./screenshot.png)

*Landing page de SPHERE mostrando el hero con la esfera luminosa de gradiente púrpura, navegación sticky y secciones de contenido en modo oscuro.*

---

## 🗂️ Estructura del Proyecto

```
sphere-_-startups-services/
├── index.html              # HTML raíz con fuentes de Google Fonts y meta tags
├── vite.config.ts          # Configuración de Vite con plugin de React y Tailwind
├── tsconfig.json           # Configuración de TypeScript
├── package.json            # Dependencias y scripts del proyecto
├── .env.example            # Variables de entorno requeridas (GEMINI_API_KEY)
├── screenshot.png          # Captura de pantalla de la landing page
└── src/
    ├── main.tsx            # Entry point — monta <App /> con HelmetProvider
    ├── App.tsx             # Componente raíz — ensamblado de todas las secciones
    ├── index.css           # Estilos globales, fuentes, animaciones CSS custom
    ├── types.ts            # Interfaces TypeScript (FeatureItem, PricingPlan, etc.)
    ├── constant.ts         # Datos estáticos de contenido (items, precios, testimonios)
    └── components/
        ├── Header.tsx          # Barra de navegación sticky con scroll spy
        ├── PricingSection.tsx  # Toggle mensual/anual + 3 planes de precios
        ├── TestimonialCarousel.tsx  # Carrusel automático de testimonios
        ├── FAQSection.tsx      # Acordeón de preguntas frecuentes
        └── ContactForm.tsx     # Formulario de contacto con validación
```

---

## ⚙️ Stack Tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| React | 19 | Framework UI y sistema de componentes |
| TypeScript | ~5.8 | Tipado estático y seguridad del código |
| Vite | ^6.2 | Bundler y servidor de desarrollo |
| Tailwind CSS | ^4.1 | Framework de utilidades CSS |
| Motion (Framer) | ^12.23 | Animaciones y transiciones declarativas |
| Lucide React | ^0.546 | Biblioteca de iconos SVG |
| React Helmet Async | ^3.0 | Gestión dinámica de `<head>` y SEO |
| Google Generative AI | ^2.4 | SDK para integración con Gemini API |
| Express | ^4.21 | Servidor Node.js para variables de entorno seguras |

---

## 🏗️ Arquitectura de la Landing Page

La página está compuesta por **8 secciones principales** ensambladas en [`App.tsx`](./src/App.tsx), cada una con su ID único para la navegación por smooth scroll.

### 1. 🚀 Hero Section (`#hero`)

La primera sección visible al cargar la página. Sus elementos clave:

- **Barra de progreso de scroll** fija en la parte superior con gradiente púrpura→violeta→índigo, animada con `useScroll` + `useSpring` de Motion.
- **Esfera luminosa animada**: Un `div` circular con gradiente radial `from-[#7c3aed]/40` que pulsa con animación de escala cíclica (`scale: [0.95, 1.05, 0.98, 1.03, 0.95]`, duración 12s en bucle infinito).
- **Badge de etiqueta superior**: `NEXT GEN SOFTWARE LABS` en mayúsculas con un punto púrpura animado (`animate-ping`).
- **Título principal `<h1>`**: `SPHERE` en fuente Orbitron, 9xl, tracking ultra-amplio y text-shadow con glow púrpura.
- **Subtítulo con diamante**: `Just Idea ◆ One Thinking` en fuente display, peso ligero.
- **CTA Button**: `Get Started` con gradiente, sombra glow, efecto hover overlay y flecha animada que se desplaza hacia la derecha al hacer hover. Navega a `#contact`.
- **Indicador "Scroll Down"**: Línea vertical con gradiente `from-purple-500 to-transparent`.

### 2. 💡 Why Sphere? (`#features`)

Grid de **4 tarjetas de características** con animación stagger al entrar en el viewport (`containerStagger` + `cardStaggerItem` variants de Motion):

| Ítem | Título | Icono |
|---|---|---|
| why-1 | AI-Powered Innovation | `Cpu` |
| why-2 | Bespoke Solutions | `Settings` |
| why-3 | Scalable Architecture | `Layers` |
| why-4 | Dedicated Expert Team | `Users` |

Cada tarjeta incluye: hover con borde púrpura, overlay de gradiente sutil, badge de icono que cambia de color en hover, y sombra glow animada.

### 3. 🧠 Forging the Future (`#about`)

Layout de **2 columnas** (`lg:grid-cols-2`):

- **Columna izquierda — AI Core Visual**: Tres anillos orbitales animados (rotación continua, velocidades distintas y sentidos opuestos), núcleo central `AI CORE` con gradiente deep-purple y sombra glow. Incluye una tarjeta flotante que muestra **"Uptime Global: 99.998%"** con ícono de checkmark verde.
- **Columna derecha — Contenido**: Título `FORGING THE FUTURE OF SOFTWARE` con parte en gradiente texto `from-purple-400 to-indigo-400`, dos párrafos descriptivos, y checklist de 3 bullets (`FORGING_FUTURE_BULLETS`):
  - Pioneering Innovation
  - Collaborative Partnership
  - Uncompromising Quality
- **Fondo decorativo**: `tech-grid-bg` (rejilla CSS) con `tech-laser-line` (línea de escaneo animada).

### 4. 🤖 AI-Powered Solutions (`#solutions`)

Grid de **3 tarjetas de servicios** con stagger:

| Ítem | Servicio | Descripción |
|---|---|---|
| sol-1 | Custom AI Avatars | Avatares hiper-realistas para asistencia virtual y representación de marca |
| sol-2 | Next-Gen AI Influencers | Influencers virtuales con personalidad dinámica, activos 24/7 |
| sol-3 | Bespoke AI Systems | Soluciones IA a medida: análisis de datos, automatización de procesos |

### 5. 💳 Flexible Pricing (`#pricing`)

Sección con fondo decorativo de **rutas SVG tipo snake game** con gradiente púrpura→fucsia→índigo y efecto glow (`feGaussianBlur`). Delega el renderizado al componente [`<PricingSection />`](./src/components/PricingSection.tsx):

- Toggle de facturación **Monthly / Annual** (20% de descuento).
- **3 planes**: Basic ($49/mo), Standard ($149/mo · Most Popular), Premium ($399/mo).
- El plan *Standard* tiene borde y badge de "Most Popular" destacado.

### 6. 💬 Testimonials — Trusted by Innovators

Carrusel automático renderizado por [`<TestimonialCarousel />`](./src/components/TestimonialCarousel.tsx) con **4 testimonios** de clientes (`TESTIMONIALS_DATA`):

| Autor | Empresa | Rating |
|---|---|---|
| Sarah Jenkins — CMO | InnovateCorp | ⭐⭐⭐⭐⭐ |
| Marcus Vance — VP Engineering | Ascent Digital | ⭐⭐⭐⭐⭐ |
| Chloe Bennett — Director Digital | AuraMedia Group | ⭐⭐⭐⭐⭐ |
| Elena Rostova — Architect | ZenithGroup | ⭐⭐⭐⭐⭐ |

Cada tarjeta muestra: avatar con gradiente único, nombre, rol, empresa y cita.

### 7. ❓ FAQ (`#faq`)

Acordeón de preguntas frecuentes renderizado por [`<FAQSection />`](./src/components/FAQSection.tsx). Las preguntas se expanden/colapsan con animación suave. Etiqueta de sección: `COMMON INQUIRIES`.

### 8. 📬 Contact (`#contact`)

Formulario de contacto renderizado por [`<ContactForm />`](./src/components/ContactForm.tsx) con efecto de esfera glow central animada (pulso `scale: [0.97, 1.03, 0.99, 1.02, 0.97]`, duración 8s). Incluye un blob decorativo de gradiente en la esquina inferior derecha.

### 🦶 Footer

Layout de **4 columnas** (`md:grid-cols-4`):
- **Logo + Slogan** (span 2 cols)
- **Quick Links**: Features, About Us, Solutions, Pricing, Contact — todos con smooth scroll
- **Follow Us**: Iconos de Twitter, GitHub y LinkedIn

---

## 🎨 Sistema de Diseño

### Paleta de Colores

| Token | Color | Uso |
|---|---|---|
| Background principal | `#000000` | Fondo de todas las secciones |
| Accent primario | `#a855f7` (purple-500) | Bordes, íconos, highlights |
| Accent secundario | `#6366f1` (indigo-500) | Gradientes, CTA |
| Accent terciario | `#d946ef` (fuchsia-500) | Detalles de snake paths |
| Texto principal | `#ffffff` | Títulos |
| Texto secundario | `zinc-400` | Párrafos y descripciones |
| Tarjetas | `zinc-900/40` | Fondos de cards con transparencia |

### Fuentes (Google Fonts)

- **Orbitron** — Títulos principales y logo (`font-orbitron`), peso black/extrabold
- **Space Grotesk** — Textos display y subtítulos (`font-display`)
- **Inter** — Cuerpo de texto y descripciones (`font-sans`)

### Componente de Animación Reutilizable — `ScrollReveal`

```tsx
// Componente wrapper que aplica reveal al entrar al viewport
<ScrollReveal direction="up" delay={0.2}>
  <h2>Contenido animado</h2>
</ScrollReveal>
```

Soporta: `direction: "up" | "down" | "left" | "right" | "none"` y `delay` en segundos.

---

## 🔄 Flujo de Navegación

La navegación por la página es completamente controlada por smooth scroll mediante la función `handleScrollTo(id)` del componente `App`:

```
Logo click → #hero (top)
Features → #features
About → #about  
Solutions → #solutions
Pricing → #pricing
Contact → #contact
Get Started (CTA) → #contact
```

---

## 🔍 SEO

La página implementa metadatos completos con `react-helmet-async`:

- **Title**: `Sphere | Startups Services`
- **Meta description**: Descripción de servicios de AI Avatars y deep learning
- **Meta keywords**: AI Avatars, Virtual Influencers, Startups Services, Deep Learning
- **Open Graph** (Facebook): `og:type`, `og:url`, `og:title`, `og:description`, `og:image`
- **Twitter Card**: `twitter:card`, `twitter:url`, `twitter:title`, `twitter:image`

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

# 3. Configurar variables de entorno
cp .env.example .env.local
# Editar .env.local y agregar tu GEMINI_API_KEY

# 4. Iniciar servidor de desarrollo
npm run dev
# → http://localhost:3000
```

### Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo en `localhost:3000` |
| `npm run build` | Build de producción en `/dist` |
| `npm run preview` | Preview del build de producción |
| `npm run lint` | Verificación de tipos TypeScript (`tsc --noEmit`) |
| `npm run clean` | Limpia `/dist` y `server.js` |

---

## 🌐 Variables de Entorno

Crear un archivo `.env.local` basado en `.env.example`:

```env
GEMINI_API_KEY=tu_clave_de_api_de_gemini_aqui
```

> ⚠️ **Importante**: Nunca commitees tu `.env.local` al repositorio. Está incluido en `.gitignore`.

---

## 📦 Deploy

El proyecto está configurado para desplegarse en **Cloudflare Pages**. El build de producción se genera en `/dist` con:

```bash
npm run build
```

---

## 📄 Licencia

© 2026 Sphere. Todos los derechos reservados.
