# 🍊 Los Naranjos — Alojamiento Turístico · Ruta de las Flores

> **Landing page interactiva** para alojamiento turístico ubicado en la Ruta de las Flores, El Salvador.  
> Proyecto académico — Implementación de interactividad avanzada con HTML, CSS y JavaScript puro.

---

## 🌐 Demo en vivo

[**Ver sitio →**](https://tu-usuario.github.io/naranjos-ruta-flores/) *(reemplaza con tu URL de GitHub Pages)*

---

## 📋 Descripción del Proyecto

**Título:** Implementación de interactividad avanzada: manipulación del DOM, validación de formularios y publicación con control de versiones y apoyo de IA.

**Temática:** Finca Los Naranjos es un alojamiento turístico ficticio situado en el corazón de la Ruta de las Flores, Ahuachapán, El Salvador. El sitio busca atraer turistas nacionales e internacionales con información sobre cabañas, servicios y formulario de reservas.

---

## 🗂️ Estructura de Archivos

```
naranjos-ruta-flores/
├── index.html      # Estructura HTML semántica de la landing page
├── styles.css      # Estilos CSS con variables, Grid, Flexbox y animaciones
├── script.js       # Lógica JavaScript: DOM, validación, animaciones
└── README.md       # Documentación del proyecto
```

---

## 📄 Secciones Implementadas

| # | Sección | Descripción |
|---|---------|-------------|
| 1 | **Hero** | Imagen de fondo (CSS), título, subtítulo y CTA de reserva |
| 2 | **Navbar** | Fija en la parte superior, con anclas, menú hamburguesa responsive |
| 3 | **Nosotros** | Historia y valores de la finca, con estadísticas animadas |
| 4 | **Servicios** | 6 tarjetas con CSS Grid (3 columnas), hover effects y CTA |
| 5 | **Galería** | Grid interactivo con lightbox mediante manipulación del DOM |
| 6 | **Formulario** | Reservas con validación completa en JavaScript |
| 7 | **Footer** | Redes sociales, datos de contacto, año dinámico y créditos |

---

## ⚙️ Características Técnicas

### Manipulación del DOM
- **Navbar dinámica:** Agrega/remueve clase `scrolled` según el scroll del usuario.
- **Menú hamburguesa:** Abre y cierra el menú móvil manipulando clases CSS.
- **Lightbox de galería:** Crea y destruye elementos DOM en tiempo real al hacer clic en fotos.
- **Validación en tiempo real:** Actualiza el DOM para mostrar/ocultar mensajes de error.
- **Formulario de éxito:** Oculta el form y muestra mensaje de confirmación sin recargar la página.
- **Año dinámico:** Inserta el año actual automáticamente con `new Date().getFullYear()`.

### Validación de Formulario (JavaScript)
- **Nombre:** Mínimo 3 caracteres.
- **Email:** Expresión regular para formato válido.
- **Teléfono:** Mínimo 7 dígitos, acepta formatos internacionales.
- **N.º de personas:** Selección obligatoria.
- **Fecha de llegada:** No puede ser una fecha pasada.
- **Fecha de salida:** Debe ser posterior a la llegada.
- Feedback visual: clases `error` / `valid` en los campos.
- Enfoca automáticamente el primer campo con error.

### CSS Avanzado
- **Variables CSS** (`--verde`, `--naranja`, etc.) para consistencia.
- **CSS Grid** para servicios (3 columnas) y footer (4 columnas).
- **Flexbox** para navbar, hero-badges, formulario y más.
- **Animaciones:** `@keyframes` para entrada del hero y scroll pulse.
- **IntersectionObserver** para reveal animations al hacer scroll.
- **Diseño responsive** con 3 breakpoints: 1024px, 768px, 480px.

### Accesibilidad
- `aria-label` en botones y enlaces.
- `aria-expanded` en el menú hamburguesa.
- `aria-invalid` en campos con error.
- Contraste de color adecuado (WCAG AA).
- Navegación por teclado (cierre de lightbox con ESC).

---

## 🚀 Despliegue en GitHub Pages

### Paso a paso

```bash
# 1. Inicializar repositorio
git init
git add .
git commit -m "feat: landing page inicial — Los Naranjos Ruta de las Flores"

# 2. Conectar con GitHub
git remote add origin https://github.com/TU_USUARIO/naranjos-ruta-flores.git
git branch -M main
git push -u origin main

# 3. Activar GitHub Pages
# → Ve a Settings > Pages > Source: Deploy from branch > Branch: main > /(root)
# → Tu sitio estará en: https://TU_USUARIO.github.io/naranjos-ruta-flores/
```

### Commits sugeridos (flujo de trabajo)

```
git commit -m "init: estructura base del repositorio y README"
git commit -m "feat: hero section con imagen de fondo y CTA"
git commit -m "feat: navbar fija con scroll effect y menú hamburguesa"
git commit -m "feat: sección nosotros con estadísticas animadas"
git commit -m "feat: servicios con CSS Grid y tarjetas interactivas"
git commit -m "feat: galería con lightbox en JavaScript puro"
git commit -m "feat: formulario de reservas con validación JS"
git commit -m "feat: footer con redes sociales y año dinámico"
git commit -m "style: responsive design para móvil y tablet"
git commit -m "fix: accesibilidad — aria labels y navegación teclado"
git commit -m "docs: README con documentación completa"
```

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Uso |
|------------|-----|
| **HTML5** | Estructura semántica (nav, section, article, footer) |
| **CSS3** | Grid, Flexbox, Variables, Keyframes, Media Queries |
| **JavaScript ES6+** | DOM, Events, IntersectionObserver, Async/Await |
| **Google Fonts** | Playfair Display + Crimson Pro + Space Mono |
| **GitHub Pages** | Hosting gratuito en producción |

---

## 📐 Paleta de Colores

| Color | Variable | Hex | Uso |
|-------|----------|-----|-----|
| Verde bosque | `--verde` | `#2d5016` | Primario, fondos |
| Verde medio | `--verde-med` | `#4a7c2f` | Gradientes |
| Naranja | `--naranja` | `#e8700a` | Acento, CTAs |
| Naranja dorado | `--naranja-med` | `#f4a432` | Detalles |
| Crema | `--crema` | `#fdf8f0` | Fondos claros |
| Tierra | `--tierra-dark` | `#5c3a1e` | Texto del cuerpo |

---

## 🎨 Tipografía

- **Playfair Display** — Títulos y headings (elegante, con serif)
- **Crimson Pro** — Cuerpo del texto (legible, cálido)
- **Space Mono** — Labels, etiquetas, datos (técnico, contrastante)

---

## 👤 Créditos

Desarrollado como proyecto académico de programación web.  
Diseño e implementación asistida por IA (Claude — Anthropic).  
Contenido original, temática: Finca Los Naranjos, Ruta de las Flores, El Salvador.

---

© 2025 Finca Los Naranjos · El Salvador
