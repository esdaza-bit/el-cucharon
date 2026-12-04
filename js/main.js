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
const secciones = $$('main > section');
const cabecera = $('.site-header');
let seccionPulsada = null; // sección elegida en el menú mientras dura el desplazamiento

function marcarActivo(id) {
  enlacesNav.forEach((link) => {
    const activo = link.getAttribute('href') === `#${id}`;
    link.classList.toggle('is-active', activo);
    if (activo) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}

// La sección activa es la última cuyo inicio ya ha pasado por debajo de la cabecera
function actualizarActivo() {
  if (seccionPulsada) return;
  const limite = cabecera.getBoundingClientRect().bottom + 100;
  let actual = secciones[0];
  secciones.forEach((seccion) => {
    if (seccion.getBoundingClientRect().top <= limite) actual = seccion;
  });
  marcarActivo(actual.id);
}

let pendiente = false;
window.addEventListener('scroll', () => {
  if (pendiente) return;
  pendiente = true;
  requestAnimationFrame(() => { actualizarActivo(); pendiente = false; });
}, { passive: true });

// Al pulsar un enlace del menú se marca esa sección aunque la página
// no pueda bajar más (secciones cortas al final de la página)
let temporizador;
enlacesNav.forEach((link) => {
  link.addEventListener('click', () => {
    seccionPulsada = link.getAttribute('href').slice(1);
    marcarActivo(seccionPulsada);
    clearTimeout(temporizador);
    temporizador = setTimeout(() => { seccionPulsada = null; }, 1000);
  });
});

// Si el usuario hace scroll con la rueda o el dedo, vuelve el modo automático
['wheel', 'touchmove', 'keydown'].forEach((evento) => {
  window.addEventListener(evento, () => { seccionPulsada = null; }, { passive: true });
});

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

/* ==========================================================
   3. CONSUMO DE API EXTERNA (TheMealDB) con async/await
   ========================================================== */
const formApi = $('#form-api');
const inputApi = $('#api-busqueda');
const estadoApi = $('#estado-api');
const resultadosApi = $('#resultados-api');

function mostrarEstado(tipo, mensaje) {
  estadoApi.className = `status status-${tipo}`;
  estadoApi.innerHTML = tipo === 'loading'
    ? `<span class="spinner" aria-hidden="true"></span> ${mensaje}`
    : mensaje;
}

async function pedirApi(ruta) {
  const respuesta = await fetch(`${API_BASE}/${ruta}`);
  if (!respuesta.ok) {
    throw new Error(`El servidor respondió con el código ${respuesta.status}`);
  }
  const datos = await respuesta.json();
  return datos.meals; // null si no hay resultados
}

function ingredientesDe(plato) {
  const lista = [];
  for (let i = 1; i <= 20; i++) {
    const ing = plato[`strIngredient${i}`];
    const med = plato[`strMeasure${i}`];
    if (ing && ing.trim()) lista.push(`${med ? med.trim() + ' ' : ''}${ing.trim()}`);
  }
  return lista;
}

function pintarPlatosApi(platos) {
  resultadosApi.innerHTML = '';
  platos.forEach((plato) => {
    const li = document.createElement('li');
    li.className = 'card card-api';
    const ingredientes = ingredientesDe(plato);
    li.innerHTML = `
      <img class="card-img" src="${plato.strMealThumb}/medium" alt="Foto del plato ${plato.strMeal}" width="350" height="350"
           onerror="this.onerror=null; this.src='${plato.strMealThumb}'">
      <div class="card-body">
        <h4 class="card-title">${plato.strMeal}</h4>
        <ul class="tags">
          <li class="tag">${plato.strCategory || 'Sin categoría'}</li>
          <li class="tag">🌍 ${plato.strArea || 'Internacional'}</li>
        </ul>
        <details class="api-details">
          <summary>Ingredientes (${ingredientes.length})</summary>
          <ul class="ingredients">${ingredientes.map((i) => `<li>${i}</li>`).join('')}</ul>
        </details>
      </div>`;
    resultadosApi.appendChild(li);
  });
}

async function buscarPlatos(termino) {
  mostrarEstado('loading', `Buscando «${termino}» en TheMealDB…`);
  resultadosApi.innerHTML = '';
  try {
    const platos = await pedirApi(`search.php?s=${encodeURIComponent(termino)}`);
    if (!platos) {
      mostrarEstado('empty', `No se han encontrado recetas para «${termino}». Prueba con otra palabra en inglés.`);
      return;
    }
    const primeros = platos.slice(0, 9);
    pintarPlatosApi(primeros);
    mostrarEstado('ok', `✔ ${platos.length} receta(s) encontradas${platos.length > 9 ? ' (mostrando 9)' : ''}.`);
  } catch (error) {
    console.error('Error al consultar la API:', error);
    mostrarEstado('error', '⚠ No se ha podido conectar con el servicio de recetas. Revisa tu conexión e inténtalo de nuevo.');
  }
}

async function recetaAleatoria() {
  mostrarEstado('loading', 'Buscando una receta sorpresa…');
  resultadosApi.innerHTML = '';
  try {
    const platos = await pedirApi('random.php');
    if (!platos) throw new Error('Respuesta vacía');
    pintarPlatosApi(platos);
    mostrarEstado('ok', `✔ Hoy te proponemos: ${platos[0].strMeal}`);
  } catch (error) {
    console.error('Error al consultar la API:', error);
    mostrarEstado('error', '⚠ No se ha podido cargar la receta sorpresa. Inténtalo de nuevo en unos segundos.');
  }
}

formApi.addEventListener('submit', (e) => {
  e.preventDefault();
  const termino = inputApi.value.trim();
  if (termino.length < 2) {
    inputApi.classList.add('is-invalid');
    mostrarEstado('error', 'Escribe al menos 2 letras para buscar.');
    inputApi.focus();
    return;
  }
  inputApi.classList.remove('is-invalid');
  buscarPlatos(termino);
});

inputApi.addEventListener('input', () => {
  if (inputApi.value.trim().length >= 2) inputApi.classList.remove('is-invalid');
});

$('#btn-aleatoria').addEventListener('click', recetaAleatoria);

// El botón "Receta sorpresa" del inicio también lanza la petición
$('.hero .btn-secondary').addEventListener('click', recetaAleatoria);

/* ==========================================================
   4. PLANIFICADOR SEMANAL (formulario con validación)
   ========================================================== */
const formPlan = $('#form-plan');
const btnPlan = $('#btn-plan');
const selectReceta = $('#plan-receta');
const tablaMenu = $('#tabla-menu');
const estadoPlan = $('#estado-plan');

// Rellena el desplegable con las recetas de la casa
[...RECETAS]
  .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
  .forEach((r) => selectReceta.add(new Option(r.nombre, r.nombre)));

// Validación en tiempo real: el botón solo se activa si todo es válido
formPlan.addEventListener('input', (e) => {
  e.target.classList.add('touched');
  btnPlan.disabled = !formPlan.checkValidity();
});
formPlan.addEventListener('change', (e) => {
  e.target.classList.add('touched');
  btnPlan.disabled = !formPlan.checkValidity();
});

formPlan.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!formPlan.checkValidity()) {
    formPlan.reportValidity();
    return;
  }

  const datos = new FormData(formPlan);
  const vacia = $('.empty-row', tablaMenu);
  if (vacia) vacia.remove();

  const tr = document.createElement('tr');
  tr.innerHTML = `
    <th scope="row">${datos.get('dia')}</th>
    <td>${datos.get('receta')}</td>
    <td>${datos.get('comensales')}</td>
    <td><button type="button" class="icon-btn btn-borrar" aria-label="Quitar ${datos.get('receta')} del ${datos.get('dia')}">🗑</button></td>`;
  tablaMenu.appendChild(tr);

  estadoPlan.className = 'status status-ok';
  estadoPlan.textContent = `✔ ${datos.get('nombre')}, has añadido «${datos.get('receta')}» al ${datos.get('dia').toLowerCase()}.`;

  // Limpiamos solo día, receta y comensales; nombre y email se mantienen
  $('#plan-dia').value = '';
  selectReceta.value = '';
  $('#plan-comensales').value = 2;
  $$('select', formPlan).forEach((s) => s.classList.remove('touched'));
  btnPlan.disabled = true;
});

tablaMenu.addEventListener('click', (e) => {
  const boton = e.target.closest('.btn-borrar');
  if (!boton) return;
  boton.closest('tr').remove();
  if (!tablaMenu.children.length) {
    tablaMenu.innerHTML = '<tr class="empty-row"><td colspan="4">Todavía no has añadido ningún plato.</td></tr>';
  }
  estadoPlan.className = 'status status-empty';
  estadoPlan.textContent = 'Plato eliminado del menú.';
});

/* ==========================================================
   ARRANQUE
   ========================================================== */
aplicarTema(leer('cucharon-tema') === 'oscuro');
aplicarEscala();
filtrarRecetas();
actualizarActivo();
