// =====================================================
// AutoTech Integral · script.js — v2
// =====================================================

// ── Datos ─────────────────────────────────────────────

const MARCAS = [
  { name: 'Volkswagen', file: 'volkswagen-logo.png' },
  { name: 'Ford',       file: 'ford-logo.png'       },
  { name: 'Honda',      file: 'honda-logo.png'      },
  { name: 'Mercedes',   file: 'mercedes-logo.png'   },
  { name: 'Fiat',       file: 'fiat-logo.png'       },
  { name: 'Peugeot',    file: 'peugeot-logo.png'    },
  { name: 'Renault',    file: 'renault-logo.png'    }
];

const SERVICIOS = [
  {
    titulo: 'Mecánica integral',
    img: 'img/servicios/mecanica-general.png',
    desc: 'Reparaciones generales de motor, caja y dirección para que tu auto circule con seguridad.',
    modal: {
      subtitulo: 'Todo lo que tu auto necesita en un solo lugar',
      descripcion: 'Nuestro equipo cubre desde diagnóstico de fallas hasta reparaciones complejas de motor y transmisión. Trabajamos con todas las marcas y modelos usando repuestos originales o de primera marca certificados.',
      items: ['Reparación y revisión de motor', 'Caja de cambios y diferencial', 'Sistema de dirección hidráulica y asistida', 'Juntas, retenes y sellos', 'Diagnóstico de fallas incluido en cada visita', 'Garantía por escrito en cada trabajo']
    }
  },
  {
    titulo: 'Service programado',
    img: 'img/servicios/service-programado.png',
    desc: 'Service según especificaciones del fabricante. Preservamos la garantía y el rendimiento.',
    modal: {
      subtitulo: 'Mantenimiento preventivo que cuida tu inversión',
      descripcion: 'Realizamos el service completo respetando los intervalos y especificaciones del fabricante. Documentamos cada intervención para mantener la garantía de fábrica vigente y el historial del vehículo al día.',
      items: ['Cambio de aceite y filtros según fabricante', 'Revisión de frenos, suspensión y dirección', 'Control de fluidos: refrigerante, frenos, transmisión', 'Revisión de correas y cadenas de distribución', 'Chequeo de batería y sistema eléctrico', 'Informe completo del estado del vehículo']
    }
  },
  {
    titulo: 'Diagnóstico por computadora',
    img: 'img/servicios/diagnostico-computadora.png',
    desc: 'Escáner de última generación para leer fallas de la centralita. Sin adivinar, sin gastar de más.',
    modal: {
      subtitulo: 'Diagnóstico preciso antes de gastar',
      descripcion: 'Contamos con equipos de diagnóstico compatibles con todas las marcas. Leemos los códigos de falla, analizamos los datos en vivo y te explicamos exactamente qué tiene el auto antes de cualquier reparación.',
      items: ['Lectura de códigos de falla OBD2', 'Diagnóstico de motor, ABS, airbag y transmisión', 'Análisis de sensores en tiempo real', 'Diagnóstico de sistemas ADAS y ESP', 'Informe detallado por escrito', 'Presupuesto de reparación incluido sin cargo']
    }
  },
  {
    titulo: 'Cajas automáticas',
    img: 'img/servicios/caja-automatica.png',
    desc: 'Diagnóstico, reparación y mantenimiento de cajas automáticas, CVT y doble embrague.',
    modal: {
      subtitulo: 'Especialistas en transmisiones automáticas',
      descripcion: 'Somos especialistas en todo tipo de transmisiones automáticas. Desde el cambio de aceite hasta la reconstrucción completa. Trabajamos con cajas hidráulicas, CVT, DSG y doble embrague de todas las marcas.',
      items: ['Cajas automáticas hidráulicas (4, 5, 6 velocidades)', 'Transmisión CVT (VW, Nissan, Toyota, Honda)', 'Doble embrague DSG / DCT / PDK', 'Cambio de aceite y filtro de caja', 'Reparación de solenoides y válvulas hidráulicas', 'Garantía por trabajo realizado']
    }
  },
  {
    titulo: 'Frenos y suspensión',
    img: 'img/servicios/frenos-suspension.png',
    desc: 'Revisión completa de frenos y suspensión. Pastillas, discos, amortiguadores, bujes y rótulas.',
    modal: {
      subtitulo: 'Tu seguridad no es negociable',
      descripcion: 'El sistema de frenos y suspensión es crítico para la seguridad. Hacemos una revisión exhaustiva de todos los componentes y te informamos el estado real antes de cualquier intervención.',
      items: ['Pastillas y discos de freno todas las marcas', 'Freno de mano y sistema ABS / ESP', 'Amortiguadores y resortes', 'Bujes, rótulas y terminales de dirección', 'Alineación y balanceo tras la reparación', 'Diagnóstico incluido sin cargo']
    }
  }
];

const PORQUE = [
  { img: 'img/elegirnos/Diagnostico.png',          titulo: 'Diagnóstico claro antes de reparar',   desc: 'Primero te explicamos qué tiene el auto y qué hay que hacer. Nada de trabajos innecesarios ni sorpresas al retirar.' },
  { img: 'img/elegirnos/presupuesto.png',           titulo: 'Presupuesto informado y por escrito',  desc: 'Antes de tocar el auto, recibís un presupuesto detallado con repuestos y mano de obra. Sin costos ocultos.' },
  { img: 'img/elegirnos/historial-de-auto.png',     titulo: 'Historial de mantenimientos',          desc: 'Llevamos un registro completo de cada intervención. Ideal para particulares y flotas que necesitan trazabilidad.' },
  { img: 'img/elegirnos/trabajo-de-calidad.png',    titulo: 'Trabajo de calidad garantizado',       desc: 'Usamos repuestos originales o de primera marca y te respaldamos cada trabajo. Tu auto queda bien hecho, punto.' }
];

const TESTIMONIOS = [
  {
    nombre: 'Sebastián M.', vehiculo: 'Toyota Corolla 2020',
    texto: 'Me explicaron el problema antes de empezar y me pasaron el presupuesto por escrito. Quedé muy conforme con el resultado y el trato. Profesionalismo de verdad.',
    estrellas: 5
  },
  {
    nombre: 'Luciana P.', vehiculo: 'Volkswagen Gol 2017',
    texto: 'Fui por un ruido raro en la suspensión y me diagnosticaron el problema en el momento. Me mostraron la pieza rota y me explicaron todo. Nada de cuentos, todo transparente.',
    estrellas: 5
  },
  {
    nombre: 'Marcelo R.', vehiculo: 'Chevrolet Onix 2019 — flota empresa',
    texto: 'Llevo toda la flota de la empresa al AutoTech hace más de dos años. Excelente organización, respetan los tiempos y tienen el historial de cada vehículo al día.',
    estrellas: 5
  }
];

// ── Render marcas ──────────────────────────────────────
function renderMarcas() {
  const track = document.getElementById('marcas-track');
  if (!track) return;
  // Cuadruplicar para que no queden vacíos en pantallas anchas
  const all = [...MARCAS, ...MARCAS, ...MARCAS, ...MARCAS];
  track.innerHTML = all.map(m => `
    <div class="marca-item">
      <img class="marca-img" src="img/${m.file}" alt="${m.name}" loading="lazy" />
      <span class="marca-name">${m.name}</span>
    </div>
  `).join('');
}

// ── Render servicios ──────────────────────────────────
function renderServicios() {
  const grid = document.getElementById('servicios-grid');
  if (!grid) return;
  grid.innerHTML = SERVICIOS.map((s, i) => `
    <article class="sc-card reveal">
      <div class="sc-photo" style="background-image:url('${s.img}')"></div>
      <div class="sc-shadow"></div>
      <div class="sc-scrim"></div>
      <div class="sc-static">
        <h3 class="sc-title">${s.titulo}</h3>
      </div>
      <div class="sc-info" aria-hidden="true">
        <p>${s.desc}</p>
      </div>
      <button class="sc-btn" data-id="${i}" aria-label="Ver más sobre ${s.titulo}">Ver más →</button>
    </article>
  `).join('');
}

// ── Modal servicios ───────────────────────────────────
function initModal() {
  document.body.insertAdjacentHTML('beforeend', `
    <div class="sc-modal-overlay" id="sc-modal" role="dialog" aria-modal="true" aria-hidden="true">
      <div class="sc-modal-box">
        <button class="sc-modal-close" id="sc-modal-close" aria-label="Cerrar">✕</button>
        <div class="sc-modal-header">
          <h2 id="sc-modal-title"></h2>
          <p id="sc-modal-sub"></p>
        </div>
        <p id="sc-modal-desc"></p>
        <ul id="sc-modal-items"></ul>
        <a href="#contacto" class="btn-wa sc-modal-cta" id="sc-modal-cta">Consultar este servicio →</a>
      </div>
    </div>
  `);

  const modal   = document.getElementById('sc-modal');
  const closeBtn = document.getElementById('sc-modal-close');

  const openModal = (id) => {
    const s = SERVICIOS[id];
    document.getElementById('sc-modal-title').textContent = s.titulo;
    document.getElementById('sc-modal-sub').textContent   = s.modal.subtitulo;
    document.getElementById('sc-modal-desc').textContent  = s.modal.descripcion;
    document.getElementById('sc-modal-items').innerHTML   = s.modal.items
      .map(item => `<li><span class="sc-modal-check">✔</span>${item}</li>`).join('');
    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.addEventListener('click', e => {
    const btn = e.target.closest('.sc-btn');
    if (btn) { e.stopPropagation(); openModal(parseInt(btn.dataset.id)); }
  });
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  document.getElementById('sc-modal-cta').addEventListener('click', closeModal);
}

// ── Render por qué ────────────────────────────────────
function renderPorque() {
  const grid = document.getElementById('porque-grid');
  if (!grid) return;
  grid.innerHTML = PORQUE.map(p => `
    <article class="porque-card reveal">
      <div class="porque-img-wrap">
        <img src="${p.img}" alt="${p.titulo}" class="porque-img" loading="lazy" />
      </div>
      <div class="porque-body">
        <h3>${p.titulo}</h3>
        <p>${p.desc}</p>
      </div>
    </article>
  `).join('');
}

// ── Render testimonios ────────────────────────────────
function renderTestimonios() {
  const grid = document.getElementById('testimonios-grid');
  if (!grid) return;
  grid.innerHTML = TESTIMONIOS.map(t => {
    const initials = t.nombre.split(' ').map(w => w[0]).join('');
    const stars = '★'.repeat(t.estrellas);
    return `
      <article class="testimonio-card reveal">
        <div class="testimonio-q" aria-hidden="true">"</div>
        <div class="testimonio-stars" aria-label="${t.estrellas} estrellas de 5">${stars}</div>
        <p class="testimonio-text">${t.texto}</p>
        <div class="testimonio-author">
          <div class="testimonio-av" aria-hidden="true">${initials}</div>
          <div>
            <div class="testimonio-name">${t.nombre}</div>
            <div class="testimonio-vehicle">${t.vehiculo}</div>
            <div class="testimonio-verified">✔ Cliente verificado</div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// ── Marcas: color al entrar en el viewport ────────────
function initMarcasReveal() {
  const section = document.querySelector('.section-marcas');
  if (!section) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => section.classList.toggle('en-plano', e.isIntersecting));
  }, { threshold: 0.15 });
  io.observe(section);
}

// ── Contador animado ──────────────────────────────────
function animateCounters() {
  const nums = document.querySelectorAll('.stat-num[data-target]');
  if (!nums.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el  = e.target;
      const end = parseInt(el.dataset.target, 10);
      const duration = 1600;
      const step = 16;
      const steps = duration / step;
      let current = 0;
      const increment = end / steps;

      const timer = setInterval(() => {
        current += increment;
        if (current >= end) { current = end; clearInterval(timer); }
        el.textContent = Math.round(current).toLocaleString('es-AR');
      }, step);

      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  nums.forEach(n => observer.observe(n));
}

// ── Menú hamburguesa ──────────────────────────────────
function initHamburger() {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('nav-menu');
  if (!btn || !menu) return;

  const close = () => {
    menu.classList.remove('open');
    btn.classList.remove('active');
    btn.setAttribute('aria-expanded', 'false');
  };

  btn.addEventListener('click', e => {
    e.stopPropagation();
    const open = menu.classList.toggle('open');
    btn.classList.toggle('active', open);
    btn.setAttribute('aria-expanded', String(open));
  });

  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('click', e => { if (!btn.contains(e.target) && !menu.contains(e.target)) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

// ── Navbar scroll ─────────────────────────────────────
function initNavbarScroll() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 40), { passive: true });
}

// ── Scroll reveal ──────────────────────────────────────
function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.1 });

  const observe = () => document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  observe();
  setTimeout(observe, 200);
}

// ── Scroll suave ──────────────────────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = document.getElementById('navbar')?.offsetHeight || 68;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    });
  });
}

// ── Validación de formulario ──────────────────────────
function initForm() {
  const form = document.getElementById('contacto-form');
  const ok   = document.getElementById('form-ok');
  if (!form || !ok) return;

  const rules = {
    nombre:   { required: true,  msg: 'El nombre es obligatorio.' },
    telefono: { required: true,  msg: 'El teléfono es obligatorio.' },
    email:    { required: false, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, msg: 'El email no es válido.' },
    consulta: { required: true,  msg: 'La consulta es obligatoria.' }
  };

  const showErr = (name, msg) => {
    const input = form.elements[name];
    const span  = document.getElementById(`error-${name}`);
    if (!input || !span) return;
    span.textContent = msg;
    input.classList.toggle('error', !!msg);
  };

  const validate = () => {
    let ok = true;
    Object.entries(rules).forEach(([name, rule]) => {
      const val = (form.elements[name]?.value || '').trim();
      let msg = '';
      if (rule.required && !val)                          msg = rule.msg;
      else if (rule.pattern && val && !rule.pattern.test(val)) msg = rule.msg;
      showErr(name, msg);
      if (msg) ok = false;
    });
    return ok;
  };

  form.querySelectorAll('input, textarea').forEach(el => el.addEventListener('input', () => showErr(el.name, '')));

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate()) return;
    const btn = form.querySelector('.btn-submit');
    btn.textContent = 'Enviando...';
    btn.disabled = true;

    // ----- Conectar EmailJS / Formspree / API propia -----
    setTimeout(() => {
      form.reset();
      ok.classList.add('visible');
      btn.textContent = 'Enviar consulta';
      btn.disabled = false;
      setTimeout(() => ok.classList.remove('visible'), 6000);
    }, 1200);
  });
}

// ── Tema claro / oscuro ───────────────────────────────
function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const html = document.documentElement;
  const saved = localStorage.getItem('at-theme') || 'dark';
  html.setAttribute('data-theme', saved);
  btn.textContent = saved === 'dark' ? '☀️' : '🌙';

  btn.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    btn.textContent = next === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('at-theme', next);
  });
}

// ── Init ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderMarcas();
  renderServicios();
  renderPorque();
  renderTestimonios();
  initHamburger();
  initNavbarScroll();
  initReveal();
  initMarcasReveal();
  initSmoothScroll();
  initForm();
  animateCounters();
  initThemeToggle();
  initModal();
});
