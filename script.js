/**
 * script.js — Los Naranjos · Ruta de las Flores
 * Interactividad: Navbar, menú hamburguesa, scroll animations,
 * validación de formulario con JavaScript, año dinámico.
 */

/* ═══════════════════════════════════════════════════════════════
   1. AÑO DINÁMICO EN EL FOOTER
   ═══════════════════════════════════════════════════════════════ */
document.getElementById('year').textContent = new Date().getFullYear();


/* ═══════════════════════════════════════════════════════════════
   2. NAVBAR — Scroll effect + Hamburger menú
   ═══════════════════════════════════════════════════════════════ */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

// Cambia estilo de navbar al hacer scroll
const handleNavScroll = () => {
  const scrolled = window.scrollY > 60;
  navbar.classList.toggle('scrolled', scrolled);
};

window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll(); // Ejecutar al cargar por si ya hay scroll

// Menú hamburguesa — abrir / cerrar
hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
  // Prevenir scroll del body cuando menú está abierto
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Cerrar menú al hacer clic en cualquier enlace
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  });
});

// Cerrar menú al hacer clic fuera
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  }
});


/* ═══════════════════════════════════════════════════════════════
   3. SCROLL ANIMATIONS — IntersectionObserver
   ═══════════════════════════════════════════════════════════════ */
// Agregar clase 'reveal' a todos los elementos a animar
const revealTargets = [
  '.nosotros-visual',
  '.nosotros-text',
  '.nosotros-stats .stat',
  '.servicio-card',
  '.gal-item',
  '.contacto-info',
  '.form-container',
  '.section-header',
];

revealTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 80}ms`;
  });
});

// Observer
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // Una sola vez
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


/* ═══════════════════════════════════════════════════════════════
   4. FECHA MÍNIMA — inputs de fecha (no pueden ser pasadas)
   ═══════════════════════════════════════════════════════════════ */
const today       = new Date().toISOString().split('T')[0];
const llegadaInput = document.getElementById('llegada');
const salidaInput  = document.getElementById('salida');

llegadaInput.setAttribute('min', today);
salidaInput.setAttribute('min', today);

// Cuando se selecciona llegada, la salida no puede ser anterior
llegadaInput.addEventListener('change', () => {
  salidaInput.setAttribute('min', llegadaInput.value || today);
  // Resetear salida si es anterior a llegada
  if (salidaInput.value && salidaInput.value <= llegadaInput.value) {
    salidaInput.value = '';
    clearFieldError(salidaInput, 'salidaError');
  }
});


/* ═══════════════════════════════════════════════════════════════
   5. VALIDACIÓN DE FORMULARIO
   ═══════════════════════════════════════════════════════════════ */

// ── Reglas de validación ──────────────────────────────────────
const validations = {
  nombre: {
    validate: (v) => v.trim().length >= 3,
    message: 'Por favor ingresa tu nombre completo (mínimo 3 caracteres).',
  },
  email: {
    validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    message: 'Ingresa un correo electrónico válido (ej: nombre@correo.com).',
  },
  telefono: {
    validate: (v) => /^[\d\s\+\-\(\)]{7,}$/.test(v.trim()),
    message: 'Ingresa un número de teléfono válido (mínimo 7 dígitos).',
  },
  personas: {
    validate: (v) => v !== '',
    message: 'Selecciona el número de personas.',
  },
  llegada: {
    validate: (v) => v !== '' && v >= today,
    message: 'Selecciona una fecha de llegada válida (no puede ser pasada).',
  },
  salida: {
    validate: (v) => {
      const llegada = llegadaInput.value;
      return v !== '' && (!llegada || v > llegada);
    },
    message: 'La salida debe ser posterior a la llegada.',
  },
};

// ── Helpers ───────────────────────────────────────────────────
function showFieldError(input, errorId, message) {
  const errorEl = document.getElementById(errorId);
  if (errorEl) errorEl.textContent = message;
  input.classList.add('error');
  input.classList.remove('valid');
  input.setAttribute('aria-invalid', 'true');
}

function clearFieldError(input, errorId) {
  const errorEl = document.getElementById(errorId);
  if (errorEl) errorEl.textContent = '';
  input.classList.remove('error');
  input.setAttribute('aria-invalid', 'false');
}

function markFieldValid(input, errorId) {
  clearFieldError(input, errorId);
  input.classList.add('valid');
}

// ── Validar un campo individual ───────────────────────────────
function validateField(fieldId) {
  const rule    = validations[fieldId];
  if (!rule) return true;

  const input   = document.getElementById(fieldId);
  const errorId = `${fieldId}Error`;
  const value   = input.value;

  if (!rule.validate(value)) {
    showFieldError(input, errorId, rule.message);
    return false;
  } else {
    markFieldValid(input, errorId);
    return true;
  }
}

// ── Validación en tiempo real (blur) ─────────────────────────
Object.keys(validations).forEach(fieldId => {
  const input = document.getElementById(fieldId);
  if (!input) return;

  input.addEventListener('blur', () => validateField(fieldId));
  input.addEventListener('input', () => {
    // Limpiar error al tipear si ya había uno
    if (input.classList.contains('error')) validateField(fieldId);
  });
});

// ── Validar todo el formulario ────────────────────────────────
function validateForm() {
  const fields  = Object.keys(validations);
  let isValid   = true;
  let firstError = null;

  fields.forEach(fieldId => {
    const ok = validateField(fieldId);
    if (!ok) {
      isValid = false;
      if (!firstError) firstError = document.getElementById(fieldId);
    }
  });

  // Enfocar el primer campo con error
  if (firstError) firstError.focus();

  return isValid;
}


/* ═══════════════════════════════════════════════════════════════
   6. ENVÍO DEL FORMULARIO
   ═══════════════════════════════════════════════════════════════ */
const form        = document.getElementById('reservaForm');
const submitBtn   = document.getElementById('submitBtn');
const btnText     = submitBtn.querySelector('.btn-text');
const btnLoader   = submitBtn.querySelector('.btn-loader');
const formSuccess = document.getElementById('formSuccess');
const resetBtn    = document.getElementById('resetBtn');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  // Mostrar estado de carga
  btnText.hidden  = true;
  btnLoader.hidden = false;
  submitBtn.disabled = true;

  // Simular envío (en producción reemplazar con fetch a tu endpoint)
  await new Promise(resolve => setTimeout(resolve, 1800));

  // Mostrar éxito
  form.hidden         = true;
  formSuccess.hidden  = false;

  // Restaurar botón por si acaso
  btnText.hidden   = false;
  btnLoader.hidden = true;
  submitBtn.disabled = false;

  // Scroll suave al mensaje de éxito
  formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// Resetear formulario
resetBtn.addEventListener('click', () => {
  form.reset();

  // Limpiar estados visuales de los campos
  Object.keys(validations).forEach(fieldId => {
    const input   = document.getElementById(fieldId);
    const errorEl = document.getElementById(`${fieldId}Error`);
    if (input) {
      input.classList.remove('error', 'valid');
      input.removeAttribute('aria-invalid');
    }
    if (errorEl) errorEl.textContent = '';
  });

  form.hidden        = false;
  formSuccess.hidden = true;
});


/* ═══════════════════════════════════════════════════════════════
   7. SMOOTH SCROLL — Anclas de navegación
   ═══════════════════════════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();

    const navH = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--nav-h')) || 72;

    const offsetTop = target.getBoundingClientRect().top
      + window.scrollY - navH - 8;

    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
  });
});


/* ═══════════════════════════════════════════════════════════════
   8. GALERÍA — Interacción click (manipulación DOM)
   ═══════════════════════════════════════════════════════════════ */
const galItems = document.querySelectorAll('.gal-item');

galItems.forEach(item => {
  item.addEventListener('click', () => {
    const label = item.getAttribute('data-label');

    // Crear overlay lightbox
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position: fixed; inset: 0; z-index: 9999;
      background: rgba(0,0,0,.85); backdrop-filter: blur(8px);
      display: flex; flex-direction: column;
      align-items: center; justify-content: center; gap: 16px;
      animation: fadeIn .2s ease;
      cursor: pointer;
    `;

    const emoji = item.querySelector('.gal-inner').textContent;
    overlay.innerHTML = `
      <style>@keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }</style>
      <div style="font-size: 8rem; line-height: 1;">${emoji}</div>
      <p style="
        font-family: 'Space Mono', monospace;
        font-size: .85rem;
        letter-spacing: .18em;
        text-transform: uppercase;
        color: rgba(255,255,255,.75);
      ">${label}</p>
      <p style="
        font-size: .72rem;
        color: rgba(255,255,255,.4);
        font-family: 'Space Mono', monospace;
        margin-top: 8px;
      ">Clic o ESC para cerrar</p>
    `;

    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    const close = () => {
      document.body.removeChild(overlay);
      document.body.style.overflow = '';
      document.removeEventListener('keydown', keyClose);
    };

    const keyClose = (e) => { if (e.key === 'Escape') close(); };
    overlay.addEventListener('click', close);
    document.addEventListener('keydown', keyClose);
  });

  // Cambiar cursor para indicar interactividad
  item.style.cursor = 'zoom-in';
});


/* ═══════════════════════════════════════════════════════════════
   9. ACTIVE NAV LINK — Highlight según sección visible
   ═══════════════════════════════════════════════════════════════ */
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link:not(.nav-cta)');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinkEls.forEach(link => {
          const href = link.getAttribute('href');
          link.style.fontWeight = href === `#${id}` ? '700' : '';
        });
      }
    });
  },
  { threshold: 0.4, rootMargin: '-80px 0px 0px 0px' }
);

sections.forEach(s => sectionObserver.observe(s));
