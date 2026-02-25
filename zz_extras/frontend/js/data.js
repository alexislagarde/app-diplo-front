// ===============================
// data.js
// Capa de acceso a datos (API)
// ===============================

const API_URL = "http://localhost:3000/api";

/* ===============================
   LUGARES
================================ */

// Obtener lugares
async function obtenerLugares() {
  const res = await fetch(`${API_URL}/lugares`);
  return res.json();
}

// Crear lugar
async function crearLugar(nombre) {
  await fetch(`${API_URL}/lugares`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre_lugar: nombre })
  });
}

// Eliminar lugar
async function eliminarLugarAPI(id) {
  await fetch(`${API_URL}/lugares/${id}`, {
    method: "DELETE"
  });
}

/* ===============================
   EQUIPOS
================================ */

// Obtener equipos
async function obtenerEquipos() {
  const res = await fetch(`${API_URL}/equipos`);
  return res.json();
}

// Crear equipo
async function crearEquipo(nombre, lugarId) {
  await fetch(`${API_URL}/equipos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nombre,
      lugarId
    })
  });
}

// Eliminar equipo
async function eliminarEquipoAPI(id) {
  await fetch(`${API_URL}/equipos/${id}`, {
    method: "DELETE"
  });
}

/* ===============================
   TEMPERATURAS
================================ */

// Obtener temperaturas
async function obtenerTemperaturas() {
  const res = await fetch(`${API_URL}/temperaturas`);
  return res.json();
}

// Crear o actualizar temperatura
async function guardarTemperatura(equipoId, valor) {
  await fetch(`${API_URL}/temperaturas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      equipoId,
      valor
    })
  });
}

// Eliminar temperatura
async function eliminarTemperaturaAPI(equipoId) {
  await fetch(`${API_URL}/temperaturas/${equipoId}`, {
    method: "DELETE"
  });
}
