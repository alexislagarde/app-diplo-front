// ===============================
// Gestión de LUGARES
// (preparado para API)
// ===============================

// Carga y muestra la lista de lugares
async function cargarLugares() {
  const contenedor = document.getElementById("lugares");

  // Pedimos los lugares a la "API" (data.js)
  const lugares = await obtenerLugares();

  let html = `
    <h2>Lugares</h2>

    <!-- Agregar lugar -->
    <input id="nuevoLugar" placeholder="Nombre del lugar">
    <button onclick="agregarLugar()">Agregar Lugar</button>

    <ul>
  `;

  lugares.forEach(lugar => {
    html += `
      <li>
        ${lugar.nombre_lugar}
        <button onclick="eliminarLugar(${lugar.id_lugar})">❌</button>
      </li>
    `;
  });

  html += "</ul>";
  contenedor.innerHTML = html;
}

// Agrega un nuevo lugar
async function agregarLugar() {
  const input = document.getElementById("nuevoLugar");
  const nombre = input.value.trim();

  if (!nombre) {
    alert("Ingresá un nombre");
    return;
  }

  // Creamos el lugar usando la "API"
  await crearLugar(nombre);

  input.value = "";

  // Refrescamos todo
  cargarLugares();
  cargarEquipos();
  cargarTemperaturas();
}

// Elimina un lugar (con confirmación)
async function eliminarLugar(id) {
  const confirmar = confirm(
    "¿Estás seguro de borrar este lugar?\nSe eliminarán sus equipos y temperaturas."
  );

  if (!confirmar) return;

  // Eliminamos usando la "API"
  await eliminarLugarAPI(id);

  // Refrescamos todo
  cargarLugares();
  cargarEquipos();
  cargarTemperaturas();
}
