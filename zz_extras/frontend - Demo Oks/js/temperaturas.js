// ===============================
// Gestión de TEMPERATURAS
// ===============================

function cargarTemperaturas() {
  const contenedor = document.getElementById("temperaturas");

  let html = `
    <h2>Temperaturas</h2>

    <!-- Formulario de temperatura -->
    <select id="equipoTemp">
      ${equiposData.map(e => `
        <option value="${e.id}">
          ${e.nombre}
        </option>
      `).join("")}
    </select>

    <input id="valorTemp" type="number" placeholder="°C">
    <button onclick="agregarTemperatura()">Agregar</button>

    <ul>
  `;

  temperaturasData.forEach((temp, index) => {
    const equipo = equiposData.find(e => e.id === temp.equipoId);
    const lugar = lugaresData.find(l => l.id_lugar === equipo.lugarId);

    // Icono según temperatura
    const alerta = temp.valor > 34 ? " 🔥" : " ❄️";

      html += `
       <li>
         ${lugar.nombre_lugar} → ${equipo.nombre} → ${temp.valor}°C${alerta}
         <button onclick="eliminarTemperatura(${index})">❌</button>
       </li>
      `;

  });

  html += "</ul>";
  contenedor.innerHTML = html;
}

function agregarTemperatura() {
  const equipoId = Number(document.getElementById("equipoTemp").value);
  const valor = Number(document.getElementById("valorTemp").value);

  if (!valor) {
    alert("Ingresá temperatura");
    return;
  }

  // 🔎 Buscar si el equipo ya tiene temperatura
  const existente = temperaturasData.find(
    t => t.equipoId === equipoId
  );

  if (existente) {
    // ✏️ Actualizar el valor (NO cambia el orden)
    existente.valor = valor;
  } else {
    // ➕ Si no existe, agregar nuevo
    temperaturasData.push({
      equipoId,
      valor
    });
  }

  document.getElementById("valorTemp").value = "";
  cargarTemperaturas();
}

function eliminarTemperatura(index) {
  const confirmar = confirm(
    "¿Estás seguro de borrar esta temperatura?"
  );

  if (!confirmar) return;

  temperaturasData.splice(index, 1);
  cargarTemperaturas();
}



