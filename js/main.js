/* ==========================================================
   El Cucharón · main.js
   JavaScript Vanilla: filtro dinámico, controles del DOM,
   consumo de la API TheMealDB y planificador semanal.
   ========================================================== */

'use strict';

const API_BASE = 'https://www.themealdb.com/api/json/v1/1';

/* ---------- Utilidades ---------- */
const $ = (selector, ctx = document) => ctx.querySelector(selector);
const $$ = (selector, ctx = document) => [...ctx.querySelectorAll(selector)];

// Normaliza texto: minúsculas y sin tildes, para que "Pulpo" = "pulpo" = "púlpo"
const normalizar = (texto) =>
  texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

// Lectura/escritura segura de localStorage (puede fallar en modo privado)
const guardar = (clave, valor) => {
  try { localStorage.setItem(clave, valor); } catch (e) { /* sin almacenamiento */ }
};
const leer = (clave) => {
  try { return localStorage.getItem(clave); } catch (e) { return null; }
};

const NOMBRE_CATEGORIA = { entrante: 'Entrante', principal: 'Principal', postre: 'Postre' };
const ORDEN_DIFICULTAD = { 'fácil': 1, 'media': 2, 'difícil': 3 };

/* ==========================================================
   1. BUSCADOR Y FILTRO DINÁMICO
   ========================================================== */
const filtroTexto = $('#filtro-texto');
const filtroCategoria = $('#filtro-categoria');
const filtroOrden = $('#filtro-orden');
const checksDificultad = $$('input[name="dificultad"]');
const listaRecetas = $('#lista-recetas');
const tablaRecetas = $('#tabla-recetas');
const contador = $('#contador-recetas');

function filtrarRecetas() {
  const texto = normalizar(filtroTexto.value.trim());
  const categoria = filtroCategoria.value;
  const dificultades = checksDificultad.filter((c) => c.checked).map((c) => c.value);

  const resultado = RECETAS.filter((receta) => {
    const enNombre = normalizar(receta.nombre).includes(texto);
    const enIngredientes = receta.ingredientes.some((ing) => normalizar(ing).includes(texto));
    const okTexto = texto === '' || enNombre || enIngredientes;
    const okCategoria = categoria === 'todas' || receta.categoria === categoria;
    const okDificultad = dificultades.includes(receta.dificultad);
    return okTexto && okCategoria && okDificultad;
  });

  const orden = filtroOrden.value;
  resultado.sort((a, b) => {
    if (orden === 'tiempo') return a.tiempo - b.tiempo;
    if (orden === 'dificultad') return ORDEN_DIFICULTAD[a.dificultad] - ORDEN_DIFICULTAD[b.dificultad];
    return a.nombre.localeCompare(b.nombre, 'es');
  });

  pintarRecetas(resultado);
}

function pintarRecetas(recetas) {
  listaRecetas.innerHTML = '';
  tablaRecetas.innerHTML = '';

  contador.textContent = recetas.length === 1
    ? '1 receta encontrada'
    : `${recetas.length} recetas encontradas`;

  if (recetas.length === 0) {
    listaRecetas.innerHTML = '<li class="empty">No hay recetas que coincidan. Prueba con otra búsqueda o activa más filtros.</li>';
    tablaRecetas.innerHTML = '<tr class="empty-row"><td colspan="5">Sin resultados</td></tr>';
    return;
  }

  recetas.forEach((receta) => {
    // Tarjeta
    const li = document.createElement('li');
    li.className = 'card';
    li.innerHTML = `
      <div class="card-icon" aria-hidden="true">${receta.icono}</div>
      <div class="card-body">
        <h4 class="card-title">${receta.nombre}</h4>
        <ul class="tags">
          <li class="tag tag-${receta.categoria}">${NOMBRE_CATEGORIA[receta.categoria]}</li>
          <li class="tag">⏱ ${receta.tiempo} min</li>
          <li class="tag">${receta.dificultad}</li>
        </ul>
        <button type="button" class="btn btn-small" data-id="${receta.id}">Ver receta</button>
      </div>`;
    listaRecetas.appendChild(li);

    // Fila de la tabla
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <th scope="row">${receta.nombre}</th>
      <td>${NOMBRE_CATEGORIA[receta.categoria]}</td>
      <td>${receta.tiempo} min</td>
      <td>${receta.raciones}</td>
      <td>${receta.dificultad}</td>`;
    tablaRecetas.appendChild(tr);
  });
}

filtroTexto.addEventListener('input', filtrarRecetas);
filtroCategoria.addEventListener('change', filtrarRecetas);
filtroOrden.addEventListener('change', filtrarRecetas);
checksDificultad.forEach((c) => c.addEventListener('change', filtrarRecetas));

/* ==========================================================
   2. CONTROLES DEL DOM: panel colapsable, menú, tema y fuente
   ========================================================== */

/* --- Panel de detalle de receta (mostrar / minimizar / cerrar) --- */
const panel = $('#panel-detalle');
const panelCuerpo = $('#detalle-cuerpo');
const panelTitulo = $('#detalle-titulo');
const btnColapsar = $('#btn-colapsar-detalle');

function abrirDetalle(id) {
  const receta = RECETAS.find((r) => r.id === Number(id));
  if (!receta) return;

  panelTitulo.textContent = `${receta.icono} ${receta.nombre}`;
  panelCuerpo.innerHTML = `
    <p><strong>${NOMBRE_CATEGORIA[receta.categoria]}</strong> · ${receta.tiempo} min · ${receta.raciones} raciones · dificultad ${receta.dificultad}</p>
    <h4>Ingredientes</h4>
    <ul class="ingredients">${receta.ingredientes.map((i) => `<li>${i}</li>`).join('')}</ul>
    <h4>Preparación</h4>
    <p>${receta.pasos}</p>`;

  panel.hidden = false;
  panel.classList.remove('is-collapsed');
  btnColapsar.setAttribute('aria-expanded', 'true');
  btnColapsar.setAttribute('aria-label', 'Minimizar panel');
  btnColapsar.textContent = '▲';
  panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

listaRecetas.addEventListener('click', (e) => {
  const boton = e.target.closest('button[data-id]');
  if (boton) abrirDetalle(boton.dataset.id);
});

btnColapsar.addEventListener('click', () => {
  const colapsado = panel.classList.toggle('is-collapsed');
  btnColapsar.setAttribute('aria-expanded', String(!colapsado));
  btnColapsar.setAttribute('aria-label', colapsado ? 'Desplegar panel' : 'Minimizar panel');
  btnColapsar.textContent = colapsado ? '▼' : '▲';
});

$('#btn-cerrar-detalle').addEventListener('click', () => { panel.hidden = true; });

/* --- Menú de navegación colapsable (móvil) --- */
const btnMenu = $('#btn-menu');
const menu = $('#menu-principal');

btnMenu.addEventListener('click', () => {
  const abierto = menu.classList.toggle('is-open');
  btnMenu.setAttribute('aria-expanded', String(abierto));
  btnMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
  btnMenu.textContent = abierto ? '✕' : '☰';
});

// Al pulsar un enlace en móvil se cierra el menú
$$('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    if (menu.classList.contains('is-open')) btnMenu.click();
  });
});

/* --- Indicador de sección activa en el menú --- */
const enlacesNav = $$('.nav-link');
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (!entrada.isIntersecting) return;
    enlacesNav.forEach((link) => {
      const activo = link.getAttribute('href') === `#${entrada.target.id}`;
      link.classList.toggle('is-active', activo);
      if (activo) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' });

$$('main > section').forEach((seccion) => observador.observe(seccion));

/* --- Modo oscuro / claro --- */
const btnTema = $('#btn-theme');

function aplicarTema(oscuro) {
  document.documentElement.classList.toggle('dark', oscuro);
  btnTema.setAttribute('aria-pressed', String(oscuro));
  btnTema.setAttribute('aria-label', oscuro ? 'Activar modo claro' : 'Activar modo oscuro');
  btnTema.title = oscuro ? 'Modo claro' : 'Modo oscuro';
  btnTema.textContent = oscuro ? '☀️' : '🌙';
}

btnTema.addEventListener('click', () => {
  const oscuro = !document.documentElement.classList.contains('dark');
  aplicarTema(oscuro);
  guardar('cucharon-tema', oscuro ? 'oscuro' : 'claro');
});

/* --- Tamaño de letra (zoom de accesibilidad) --- */
const ESCALAS = [0.875, 1, 1.125, 1.25, 1.375];
let escala = Number(leer('cucharon-escala')) || 1;
if (!ESCALAS.includes(escala)) escala = 1;

function aplicarEscala() {
  document.documentElement.style.setProperty('--font-scale', escala);
  $('#btn-font-down').disabled = escala === ESCALAS[0];
  $('#btn-font-up').disabled = escala === ESCALAS[ESCALAS.length - 1];
  guardar('cucharon-escala', escala);
}

$('#btn-font-up').addEventListener('click', () => {
  escala = ESCALAS[Math.min(ESCALAS.indexOf(escala) + 1, ESCALAS.length - 1)];
  aplicarEscala();
});
$('#btn-font-down').addEventListener('click', () => {
  escala = ESCALAS[Math.max(ESCALAS.indexOf(escala) - 1, 0)];
  aplicarEscala();
});

/* ARRANQUE */
aplicarTema(leer('cucharon-tema') === 'oscuro');
aplicarEscala();
filtrarRecetas();
