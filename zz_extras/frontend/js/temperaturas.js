// ===============================
// Gestión de TEMPERATURAS
// (preparado para API)
// ===============================

// Carga y muestra temperaturas
async function cargarTemperaturas() {
  const contenedor = document.getElementById("temperaturas");

  // Pedimos datos a la "API"
  const lugares = await obtenerLugares();
  const equipos = await obtenerEquipos();
  const temperaturas = await obtenerTemperaturas();

  let html = `
    <h2>Temperaturas</h2>

    <!-- Agregar temperatura -->
    <select id="equipoTemp">
      ${equipos.map(e => `
        <option value="${e.id}">
          ${e.nombre}
        </option>
      `).join("")}
    </select>

    <input id="valorTemp" type="number" placeholder="°C">
    <button onclick="agregarTemperatura()">Agregar</button>

    <ul>
  `;

  temperaturas.forEach(temp => {
    const equipo = equipos.find(e => e.id === temp.equipoId);
    if (!equipo) return;

    const lugar = lugares.find(l => l.id_lugar === equipo.lugarId);

    // Icono según temperatura
    const alerta = temp.valor > 34 ? " 🔥" : " ❄️";

    html += `
      <li>
        ${lugar.nombre_lugar} → ${equipo.nombre} → ${temp.valor}°C${alerta}
        <button onclick="eliminarTemperatura(${temp.equipoId})">❌</button>
      </li>
    `;
  });

  html += "</ul>";
  contenedor.innerHTML = html;
}

// Agrega o actualiza temperatura
async function agregarTemperatura() {
  const equipoId = Number(document.getElementById("equipoTemp").value);
  const valor = Number(document.getElementById("valorTemp").value);

  if (!valor) {
    alert("Ingresá temperatura");
    return;
  }

  // Crear o actualizar vía "API"
  await guardarTemperatura(equipoId, valor);

  document.getElementById("valorTemp").value = "";
  cargarTemperaturas();
}

// Elimina temperatura (con confirmación)
async function eliminarTemperatura(equipoId) {
  const confirmar = confirm(
    "¿Estás seguro de borrar esta temperatura?"
  );

  if (!confirmar) return;

  // Eliminar vía "API"
  await eliminarTemperaturaAPI(equipoId);

  cargarTemperaturas();
}

