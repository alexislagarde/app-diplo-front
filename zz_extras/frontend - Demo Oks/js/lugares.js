// ===============================
// Gestión de LUGARES
// ===============================

// ID automático para nuevos lugares
let siguienteLugarId = 4;

// Muestra la lista de lugares
function cargarLugares() {
  const contenedor = document.getElementById("lugares");

  let html = `
    <h2>Lugares</h2>

    <!-- Input para agregar lugar -->
    <input id="nuevoLugar" placeholder="Nombre del lugar">
    <button onclick="agregarLugar()">Agregar Lugar</button>

    <ul>
  `;

  lugaresData.forEach((lugar, index) => {
    html += `
      <li>
        ${lugar.nombre_lugar}
        <button onclick="eliminarLugar(${index})">❌</button>
      </li>
    `;
  });

  html += "</ul>";
  contenedor.innerHTML = html;
}

// Agrega un lugar nuevo
function agregarLugar() {
  const nombre = document.getElementById("nuevoLugar").value.trim();
  if (!nombre) return alert("Ingresá un nombre");

  lugaresData.push({
    id_lugar: siguienteLugarId++,
    nombre_lugar: nombre
  });

  document.getElementById("nuevoLugar").value = "";
  cargarLugares();
  cargarEquipos();
  cargarTemperaturas();
}

// Elimina un lugar y todo lo relacionado
function eliminarLugar(index) {
  const confirmar = confirm(
    "¿Estás seguro de eliminar este lugar?\n\n" +
    "⚠️ También se eliminarán todos los equipos y temperaturas asociadas."
  );

  // Si el usuario cancela, no se hace nada
  if (!confirmar) return;

  const lugarId = lugaresData[index].id_lugar;

  // Eliminar lugar
  lugaresData.splice(index, 1);

  // Eliminar equipos del lugar
  equiposData = equiposData.filter(e => e.lugarId !== lugarId);

  // Eliminar temperaturas de esos equipos
  temperaturasData = temperaturasData.filter(t =>
    equiposData.some(e => e.id === t.equipoId)
  );

  // Recargar pantallas
  cargarLugares();
  cargarEquipos();
  cargarTemperaturas();
}
