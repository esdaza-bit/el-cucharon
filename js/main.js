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

/* ARRANQUE */
filtrarRecetas();
