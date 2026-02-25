

async function listarEquipos() {
  const contenedor = document.getElementById("equipos");

  try {
    const respEquipos = await fetch(`${API_URL}/equipos/listar`);
    if (!respEquipos.ok) throw new Error("Error equipos");
    const equipos = await respEquipos.json();

    const respLugares = await fetch(`${API_URL}/lugares/listar`);
    if (!respLugares.ok) throw new Error("Error lugares");
    const lugares = await respLugares.json();

    let html = `
      <h2>Equipos</h2>
      <input id="nuevoEquipo" placeholder="Nombre del equipo">
      <select id="lugarEquipo">
        <option value="">Seleccionar lugar</option>
    `;

    lugares.forEach((lugar) => {
      html += `
        <option value="${lugar.id_lugar}">
          ${lugar.nombre_lugar}
        </option>
      `;
    });

    html += `
      </select>
      <button onclick="agregarEquipo()">Agregar Equipo</button>
      <ul>
    `;

    equipos.forEach((equipo) => {
      html += `
        <li>
          ${equipo.nombre_equipo} 
          <span style="color: #666;">
            (en ${equipo.lugar.nombre_lugar})
          </span>
          <button onclick="eliminarEquipo(${equipo.id_equipo})">❌</button>
        </li>
      `;
    });

    html += `</ul>`;
    contenedor.innerHTML = html;
  } catch (error) {
    console.error(error);
    contenedor.innerHTML = "<p>Error cargando equipos</p>";
  }
}

async function agregarEquipo() {
  const inputNombre = document.getElementById("nuevoEquipo");
  const selectLugar = document.getElementById("lugarEquipo");

  if (!inputNombre || !selectLugar) {
    alert("Faltan campos");
    return;
  }

  const nombre = inputNombre.value.trim();
  const fk_lugar = selectLugar.value;

  if (!nombre || !fk_lugar) {
    alert("Completá nombre y lugar");
    return;
  }

  try {
    const response = await fetch(`${API_URL}/equipos/agregar`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nombre_equipo: nombre,
        fk_lugar: Number(fk_lugar),
      }),
    });

    if (!response.ok) {
      throw new Error("Error al crear equipo");
    }

    inputNombre.value = "";
    selectLugar.value = "";

    listarEquipos();
  } catch (error) {
    console.error(error);
    alert("Error al agregar equipo");
  }
}

async function eliminarEquipo(id) {
  const confirmar = confirm("¿Estás seguro de borrar este equipo?");

  if (!confirmar) return;

  try {
    const response = await fetch(`${API_URL}/equipos/eliminar/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Error al eliminar equipo");
    }

    listarEquipos();
  } catch (error) {
    console.error(error);
    alert("Error al eliminar el equipo");
  }
}
