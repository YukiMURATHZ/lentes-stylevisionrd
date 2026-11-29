/* ==========================================================================
   LENTES ORIGINALES — Script (JS puro)
   Datos de productos, filtros, modal, animaciones y preloader.
   ========================================================================== */

/* ===== Configuración ===== */
const WHATSAPP_NUMBER = '18494575271'; // +1(849)457-5271 (sin símbolos para wa.me)

/* ===== Datos de productos (única fuente de verdad) ===== */
const productos = [
  {
    id: 'estilo-01',
    nombre: 'Estilo 01',
    titulo: 'Clásico Fotocromático',
    tipo: 'montura-completa',
    imagen: 'imagen/estilo-01.jpg',
    imagenes: [
      'imagen/estilo-01.jpg',
      'imagen/estilo-01.jpg',
      'imagen/estilo-01.jpg'
    ],
    descripcion: 'Montura negra cuadrada/rectangular de acetato grueso, con la parte superior recta y ancha. Ornamentos plateados en las esquinas frontales. Cristales fotocromáticos: transparentes en interiores y tono gris-azulado oscuro con la luz.',
    etiquetas: ['Fotocromático', 'Anti luz azul', 'Unisex'],
    caracteristicas: [
      { texto: 'Montura de acetato negro brillante', icono: '👓' },
      { texto: 'Ornamentos plateados en esquinas frontales', icono: '✦' },
      { texto: 'Cristales fotocromáticos (se adaptan a la luz)', icono: '☀️' },
      { texto: 'Tipo: montura completa', icono: '🔲' },
      { texto: 'Unisex, ligero, incluye estuche y paño', icono: '🧴' }
    ],
    precio: 'RD$1,000'
  },
  {
    id: 'estilo-02',
    nombre: 'Estilo 02',
    titulo: 'Media Montura Dorada',
    tipo: 'media-montura',
    imagen: 'imagen/estilo-02.jpg',
    imagenes: [
      'imagen/estilo-02.jpg',
      'imagen/estilo-02.jpg',
      'imagen/estilo-02.jpg'
    ],
    descripcion: 'Estilo "browline": parte superior de acetato negro grueso y parte inferior de aro metálico dorado delgado. Puente metálico dorado y almohadillas nasales. Ornamentos dorados en las esquinas. Cristales claros.',
    etiquetas: ['Claros', 'Anti luz azul', 'Unisex'],
    caracteristicas: [
      { texto: 'Estilo browline con ceja de acetato negro', icono: '👓' },
      { texto: "Aro inferior metálico dorado delgado", icono: '✦' },
      { texto: 'Puente dorado con almohadillas nasales', icono: '👃' },
      { texto: 'Tipo: media montura', icono: '🔲' },
      { texto: 'Cristales claros anti luz azul', icono: '🛡️' }
    ],
    precio: 'RD$1,000'
  },
  {
    id: 'estilo-03',
    nombre: 'Estilo 03',
    titulo: 'Media Montura Clásica',
    tipo: 'media-montura',
    imagen: 'imagen/estilo-03.jpg',
    imagenes: [
      'imagen/estilo-03.jpg',
      'imagen/estilo-03.jpg',
      'imagen/estilo-03.jpg'
    ],
    descripcion: 'Estilo "browline" similar al 02: ceja de acetato negro y aro inferior metálico delgado, con un perfil un poco más fino y alargado. Puente metálico y almohadillas nasales. Cristales claros.',
    etiquetas: ['Claros', 'Anti luz azul', 'Unisex'],
    caracteristicas: [
      { texto: 'Perfil fino y alargado (browline)', icono: '👓' },
      { texto: 'Aro inferior metálico delgado', icono: '✦' },
      { texto: 'Puente metálico y almohadillas nasales', icono: '👃' },
      { texto: 'Tipo: media montura', icono: '🔲' },
      { texto: 'Cristales claros anti luz azul', icono: '🛡️' }
    ],
    precio: 'RD$1,000'
  },
  {
    id: 'estilo-04',
    nombre: 'Estilo 04',
    titulo: 'Cuadrado Grueso',
    tipo: 'montura-completa',
    imagen: 'imagen/estilo-04.jpg',
    imagenes: [
      'imagen/estilo-04.jpg',
      'imagen/estilo-04.jpg',
      'imagen/estilo-04.jpg'
    ],
    descripcion: 'Montura completa negra, cuadrada, de acetato grueso con bordes marcados. Ornamentos dorados en las esquinas. Cristales claros anti luz azul.',
    etiquetas: ['Anti luz azul', 'Unisex'],
    caracteristicas: [
      { texto: 'Montura completa negra cuadrada', icono: '👓' },
      { texto: 'Acetato grueso con bordes marcados', icono: '✦' },
      { texto: 'Ornamentos dorados en esquinas', icono: '🔶' },
      { texto: 'Tipo: montura completa', icono: '🔲' },
      { texto: 'Cristales claros anti luz azul', icono: '🛡️' }
    ],
    precio: 'RD$1,000'
  },
  {
    id: 'estilo-05',
    nombre: 'Estilo 05',
    titulo: 'Cuadrado Suave',
    tipo: 'montura-completa',
    imagen: 'imagen/estilo-05.jpg',
    imagenes: [
      'imagen/estilo-05.jpg',
      'imagen/estilo-05.jpg',
      'imagen/estilo-05.jpg'
    ],
    descripcion: 'Montura completa negra, cuadrada con esquinas ligeramente redondeadas y un frente un poco más compacto que el 04. Ornamentos dorados en las esquinas. Cristales claros anti luz azul.',
    etiquetas: ['Anti luz azul', 'Unisex'],
    caracteristicas: [
      { texto: 'Montura completa cuadrada suave', icono: '👓' },
      { texto: 'Esquinas ligeramente redondeadas', icono: '✦' },
      { texto: 'Ornamentos dorados en esquinas', icono: '🔶' },
      { texto: 'Tipo: montura completa', icono: '🔲' },
      { texto: 'Cristales claros anti luz azul', icono: '🛡️' }
    ],
    precio: 'RD$1,000'
  }
];

/* ===== Características de la sección principal ===== */
const caracteristicasLista = [
  { icono: '☀️', titulo: 'CLAROS', desc: 'Visión natural todo el día' },
  { icono: '🖥️', titulo: 'ANTI LUZ AZUL', desc: 'Menos cansancio, más enfoque' },
  { icono: '⛅', titulo: 'FOTOCROMÁTICOS', desc: 'Se adaptan a la luz' },
  { icono: '👫', titulo: 'UNISEX', desc: 'Para cualquier estilo' },
  { icono: '🛡️', titulo: 'ACABADOS PREMIUM', desc: 'Detalles finos y elegantes' },
  { icono: '😎', titulo: 'POLARIZADOS', desc: 'Máxima protección y estilo' }
];

/* ===== Ítems del bloque de precio ===== */
const precioItems = [
  { icono: '👓', texto: 'Montura de acetato negro brillante' },
  { icono: '✦', texto: 'Ornamento metálico en flor/cruz' },
  { icono: '🧴', texto: 'Incluye estuche y paño de limpieza' },
  { icono: '👫', texto: 'Unisex y ligero' },
  { icono: '🛡️', texto: 'Anti luz azul disponible' }
];

/* ===== Detalles que marcan la diferencia ===== */
const detallesLista = [
  {
    imagen: 'imagen/detalle-1.jpg',
    titulo: 'ACABADOS PREMIUM',
    texto: 'Detalles finos y elegantes en cada esquina.'
  },
  {
    imagen: 'imagen/detalle-2.jpg',
    titulo: 'MATERIAL RESISTENTE',
    texto: 'Ligero, duradero y cómodo para todo el día.'
  },
  {
    imagen: 'imagen/detalle-3.jpg',
    titulo: 'DISEÑO CLÁSICO',
    texto: 'Un estilo atemporal que nunca pasa de moda.'
  }
];

/* ===== Selectores del DOM ===== */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

const preloader = $('#preloader');
const header = $('#header');
const btnFotocromatico = $('#btn-fotocromatico');
const heroFoto = $('#hero-foto');
const catalogoGrid = $('#catalogo-grid');
const filtrosBtns = $$('.filtro-btn');
const modal = $('#modal-producto');
const modalOverlay = $('#modal-overlay');
const modalPanel = $('#modal-panel');
const btnCerrarModal = $('#modal-cerrar');
const btnWhatsappFlotante = $('#btn-whatsapp-flotante');

/* ===== Utilidades ===== */
const construirMensajeWA = (texto) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;

/* ===== Preloader ===== */
window.addEventListener('load', () => {
  setTimeout(() => {
    preloader.classList.add('done');
  }, 1400);
});

/* ===== Header blur en scroll ===== */
let ultimoScroll = 0;
window.addEventListener('scroll', () => {
  const actual = window.scrollY;
  if (actual > 60) {
    header.classList.add('blur');
  } else {
    header.classList.remove('blur');
  }
  ultimoScroll = actual;
});

/* ===== Renderizar características (sección 3) ===== */
function renderCaracteristicas() {
  const grid = $('#caracteristicas-grid');
  grid.innerHTML = caracteristicasLista.map((c) => `
    <div class="col-caracteristica reveal">
      <div class="icono-caracteristica">${c.icono}</div>
      <div class="titulo-caracteristica">${c.titulo}</div>
      <div class="desc-caracteristica">${c.desc}</div>
    </div>
  `).join('');
}

/* ===== Renderizar ítems de precio ===== */
function renderPrecioItems() {
  const lista = $('#precio-items');
  lista.innerHTML = precioItems.map((p) => `
    <li class="precio-item reveal">
      <div class="precio-item-icono">${p.icono}</div>
      <div class="precio-item-texto">${p.texto}</div>
    </li>
  `).join('');
}

/* ===== Renderizar catálogo ===== */
/* Normaliza texto: minúsculas, sin tildes, sin espacios ni guiones */
function normalizar(texto) {
  return String(texto)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')      // quita tildes y diacríticos
    .replace(/[^a-z0-9]/g, '');          // quita espacios, guiones, etc.
}

function renderCatalogo(filtro = 'todos') {
  const filtroNorm = normalizar(filtro);
  catalogoGrid.innerHTML = productos
    .filter(p => {
      if (filtro === 'todos') return true;
      if (normalizar(p.tipo) === filtroNorm) return true;
      return p.etiquetas.some(e => normalizar(e) === filtroNorm);
    })
    .map(p => `
      <article class="tarjeta-producto reveal" data-id="${p.id}">
        <div class="tarjeta-foto">
          <img src="${p.imagen}" alt="${p.titulo} - ${p.nombre}" class="tarjeta-img" loading="lazy">
          <span class="etiqueta-estilo">${p.nombre}</span>
        </div>
        <div class="tarjeta-info">
          <span class="tarjeta-tipo">${p.tipo.replace('-', ' ')}</span>
          <h3 class="tarjeta-titulo">${p.titulo}</h3>
          <div class="tarjeta-etiquetas">
            ${p.etiquetas.map(e => `<span class="etiqueta">${e}</span>`).join('')}
          </div>
          <div class="tarjeta-precio">${p.precio}</div>
        </div>
      </article>
    `).join('');

  // Re-aplicar reveal a las nuevas tarjetas
  observerTarjetas();
}

/* ===== Renderizar detalles ===== */
function renderDetalles() {
  const grid = $('#detalles-grid');
  grid.innerHTML = detallesLista.map(d => `
    <article class="tarjeta-detalle reveal">
      <div class="detalle-foto-contenedor">
        <img src="${d.imagen}" alt="${d.titulo}" class="detalle-img" loading="lazy">
        <div class="detalle-capa-brillo"></div>
      </div>
      <div class="detalle-info">
        <div class="detalle-titulo">${d.titulo}</div>
        <div class="detalle-texto">${d.texto}</div>
      </div>
    </article>
  `).join('');
  observerTarjetas();
}

/* ===== Filtros ===== */
filtrosBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filtrosBtns.forEach(b => b.classList.remove('activo'));
    btn.classList.add('activo');
    renderCatalogo(btn.dataset.filtro);
  });
});

/* ===== Abrir modal de producto ===== */
function abrirModal(id) {
  const p = productos.find(x => x.id === id);
  if (!p) return;

  $('#modal-titulo').textContent = `${p.nombre} – ${p.titulo}`;
  $('#modal-descripcion').textContent = p.descripcion;
  $('#modal-img-principal').src = p.imagen;
  $('#modal-img-principal').alt = `${p.titulo} - ${p.nombre}`;

  // Miniaturas
  const miniaturas = $('#modal-miniaturas');
  miniaturas.innerHTML = p.imagenes.map((img, i) =>
    `<img src="${img}" alt="Miniatura ${i+1}" class="miniatura${i === 0 ? ' activa' : ''}" loading="lazy">`
  ).join('');

  // Etiquetas
  const contenedorEtiquetas = $('#modal-etiquetas');
  contenedorEtiquetas.innerHTML = p.etiquetas.map(e => `<span class="etiqueta">${e}</span>`).join('');

  // Características
  const listaCaract = $('#modal-caracteristicas');
  listaCaract.innerHTML = p.caracteristicas.map(c =>
    `<li class="caracteristica-modal"><span>${c.icono}</span>${c.texto}</li>`
  ).join('');

  // Precio
  const precioVal = $('.modal-precio-valor');
  if (precioVal) precioVal.textContent = p.precio;

  // Botón WhatsApp del modal
  const btnModalWA = $('#btn-whatsapp-modal');
  btnModalWA.href = construirMensajeWA(`Hola, me interesa el ${p.nombre} – ${p.titulo}`);

  modal.classList.add('abierto');
  document.body.style.overflow = 'hidden';
}

/* Eventos de tarjetas del catálogo (delegación) */
catalogoGrid.addEventListener('click', (e) => {
  const tarjeta = e.target.closest('.tarjeta-producto');
  if (tarjeta) {
    abrirModal(tarjeta.dataset.id);
  }
});

/* Miniaturas del modal */
$('#modal-miniaturas').addEventListener('click', (e) => {
  const img = e.target.closest('.miniatura');
  if (!img) return;
  $('#modal-miniaturas').querySelectorAll('.miniatura').forEach(m => m.classList.remove('activa'));
  img.classList.add('activa');
  $('#modal-img-principal').src = img.src;
});

/* ===== Cerrar modal ===== */
function cerrarModal() {
  modal.classList.remove('abierto');
  document.body.style.overflow = '';
}

btnCerrarModal.addEventListener('click', cerrarModal);
modalOverlay.addEventListener('click', cerrarModal);

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('abierto')) cerrarModal();
});

/* ===== Botón flotante WhatsApp ===== */
btnWhatsappFlotante.href = construirMensajeWA('Hola, me interesan los lentes Stylevisionrd');

/* ===== Demo fotocromática hero ===== */
let exterior = false;
btnFotocromatico.addEventListener('click', () => {
  exterior = !exterior;
  btnFotocromatico.setAttribute('aria-pressed', exterior);
  heroFoto.classList.toggle('cristal-oscuro', exterior);
});

/* ===== Intersection Observer (scroll reveal) ===== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      if (entry.target.classList.contains('linea-reveal')) {
        entry.target.classList.add('dibujada');
      }
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

function observerTarjetas() {
  $$('.reveal').forEach(el => observer.observe(el));
  $$('.linea-reveal').forEach(el => observer.observe(el));
}

observerTarjetas();

/* ===== Parallax sutil hero (mouse) ===== */
document.addEventListener('mousemove', (e) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const x = (window.innerWidth - e.pageX * 2) / 100;
  const y = (window.innerHeight - e.pageY * 2) / 100;
  heroFoto.style.transform = `translate(${x}px, ${y}px)`;
});

/* ===== Inicialización ===== */
renderCaracteristicas();
renderPrecioItems();
renderDetalles();
renderCatalogo();
