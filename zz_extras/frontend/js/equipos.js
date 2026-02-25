// ===============================
// Gestión de EQUIPOS
// (preparado para API)
// ===============================

// Carga y muestra los equipos agrupados por lugar
async function cargarEquipos() {
  const contenedor = document.getElementById("equipos");

  // Pedimos datos a la "API"
  const lugares = await obtenerLugares();
  const equipos = await obtenerEquipos();

  let html = `
    <h2>Equipos</h2>

    <!-- Agregar equipo -->
    <input id="nuevoEquipo" placeholder="Nombre del equipo">

    <select id="lugarEquipo">
      ${lugares.map(l => `
        <option value="${l.id_lugar}">
          ${l.nombre_lugar}
        </option>
      `).join("")}
    </select>

    <button onclick="agregarEquipo()">Agregar Equipo</button>
  `;

  // Mostrar equipos por lugar
  lugares.forEach(lugar => {
    html += `<h3>${lugar.nombre_lugar}</h3><ul>`;

    equipos
      .filter(e => e.lugarId === lugar.id_lugar)
      .forEach(equipo => {
        html += `
          <li>
            ${equipo.nombre}
            <button onclick="eliminarEquipo(${equipo.id})">❌</button>
          </li>
        `;
      });

    html += "</ul>";
  });

  contenedor.innerHTML = html;
}

// Agrega un equipo nuevo
async function agregarEquipo() {
  const nombre = document.getElementById("nuevoEquipo").value.trim();
  const lugarId = Number(document.getElementById("lugarEquipo").value);

  if (!nombre) {
    alert("Ingresá un nombre");
    return;
  }

  // Crear equipo vía "API"
  await crearEquipo(nombre, lugarId);

  document.getElementById("nuevoEquipo").value = "";

  cargarEquipos();
  cargarTemperaturas();
}

// Elimina un equipo (con confirmación)
async function eliminarEquipo(id) {
  const confirmar = confirm(
    "¿Estás seguro de borrar este equipo?\nSe eliminará su temperatura."
  );

  if (!confirmar) return;

  // Borrar equipo vía "API"
  await eliminarEquipoAPI(id);

  cargarEquipos();
  cargarTemperaturas();
}
