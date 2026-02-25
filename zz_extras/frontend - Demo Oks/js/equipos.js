// ===============================
// Gestión de EQUIPOS
// ===============================

let siguienteEquipoId = 4;

function cargarEquipos() {
  const contenedor = document.getElementById("equipos");

  let html = `
    <h2>Equipos</h2>

    <!-- Formulario para agregar equipo -->
    <input id="nuevoEquipo" placeholder="Nombre del equipo">

    <select id="lugarEquipo">
      ${lugaresData.map(l => `
        <option value="${l.id_lugar}">
          ${l.nombre_lugar}
        </option>
      `).join("")}
    </select>

    <button onclick="agregarEquipo()">Agregar Equipo</button>
  `;

  lugaresData.forEach(lugar => {
    html += `<h3>${lugar.nombre_lugar}</h3><ul>`;

    equiposData
      .filter(e => e.lugarId === lugar.id_lugar)
      .forEach((equipo, index) => {
        html += `
          <li>
            ${equipo.nombre}
            <button onclick="eliminarEquipo(${index})">❌</button>
          </li>
        `;
      });

    html += "</ul>";
  });

  contenedor.innerHTML = html;
}

function agregarEquipo() {
  const nombre = document.getElementById("nuevoEquipo").value.trim();
  const lugarId = Number(document.getElementById("lugarEquipo").value);

  if (!nombre) return alert("Ingresá un nombre");

  equiposData.push({
    id: siguienteEquipoId++,
    nombre,
    lugarId
  });

  document.getElementById("nuevoEquipo").value = "";
  cargarEquipos();
  cargarTemperaturas();
}

function eliminarEquipo(index) {
  const confirmar = confirm(
    "¿Estás seguro de borrar este equipo?\nSe eliminará su temperatura."
  );

  if (!confirmar) return;

  const equipoId = equiposData[index].id;

  equiposData.splice(index, 1);
  temperaturasData = temperaturasData.filter(
    t => t.equipoId !== equipoId
  );

  cargarEquipos();
  cargarTemperaturas();
}

