# BioSupport Landing Page

Landing page profesional para empresa de logística e importaciones científicas en Perú.

## 🚀 Stack Tecnológico

- **Astro** - Framework web moderno
- **TypeScript** - Tipado estricto
- **Tailwind CSS 4** - Estilos utility-first
- **Bun** - Runtime y gestor de paquetes

## 🎨 Paleta de Colores

- `brand-primary`: #4D59FA (Blue-1)
- `brand-secondary`: #4573DE (Blue-2)
- `brand-light`: #58ACF5 (Blue-3)
- `brand-accent`: #43BCE0 (Blue-4)
- `brand-cyan`: #4DFAFA (Blue-5)

## 📂 Estructura del Proyecto

``` text
frontend/
├── src/
│   ├── components/
│   │   ├── layout/          # Header, Footer, Navigation
│   │   ├── sections/        # Hero, Services, Process, etc.
│   │   ├── ui/              # Button, Card, Input, Badge
│   │   └── forms/           # Form components
│   ├── layouts/
│   │   └── BaseLayout.astro # Layout principal
│   ├── pages/
│   │   └── index.astro      # Página principal
│   ├── styles/
│   │   └── global.css       # Estilos globales + Tailwind
│   ├── data/
│   │   └── mockData.ts      # Datos mock
│   └── utils/
│       └── types.ts         # Tipos TypeScript
├── public/                  # Assets estáticos
├── CLAUDE.md                # Convenciones del proyecto
└── README.md
```

## 🛠️ Comandos

```bash
# Instalar dependencias
bun install

# Iniciar servidor de desarrollo
bun run dev

# Build para producción
bun run build

# Preview del build
bun run preview

# Verificar TypeScript
bun run astro check
```

## 📋 Secciones de la Landing

1. **Hero** - Presentación principal con CTA y social proof
2. **Services** - 4 servicios principales (Importación, Distribución, Certificaciones, Consultoría)
3. **Process** - 4 pasos del proceso de trabajo
4. **Benefits** - 6 beneficios clave
5. **Partners** - Logos de partners y certificaciones
6. **Team** - 4 miembros del equipo
7. **Testimonials** - 5 testimonios de clientes
8. **FAQ** - 6 preguntas frecuentes
9. **Contact Form** - Formulario de contacto completo

## ✨ Características

- ✅ 100% Responsive (Mobile-first)
- ✅ TypeScript con modo estricto
- ✅ Tailwind CSS 4 con paleta personalizada
- ✅ Componentes reutilizables
- ✅ HTML semántico
- ✅ Accesibilidad básica (ARIA labels, keyboard navigation)
- ✅ SEO optimizado (meta tags, Open Graph)
- ✅ Mock data listo para reemplazar
- ✅ Estructura escalable y mantenible

## 📝 Convenciones

Ver [CLAUDE.md](./CLAUDE.md) para convenciones detalladas del proyecto.

## 🚀 Deploy

El proyecto está listo para ser desplegado en:

- Vercel
- Netlify
- Cloudflare Pages
- GitHub Pages

```bash
# Build
bun run build

# La carpeta dist/ contiene los archivos estáticos
```

## 📧 Contacto

Para reemplazar los datos mock, edita: `src/data/mockData.ts`

---

Desarrollado con ❤️ usando Astro, TypeScript y Tailwind CSS
