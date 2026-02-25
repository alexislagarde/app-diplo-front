const API_URL = `${window.location.protocol}//${window.location.hostname}:3001`;

async function cargarLugares() {
  const contenedor = document.getElementById("lugares");

  try {
    const response = await fetch(`${API_URL}/lugares/listar`);

    if (!response.ok) {
      throw new Error("Error al obtener los lugares");
    }

    const lugares = await response.json();

    let html = `
      <h2>Lugares</h2>
      <input id="nuevoLugar" placeholder="Nombre del lugar">
      <button onclick="agregarLugar()">Agregar Lugar</button>
      <ul>
    `;

    lugares.forEach((lugar) => {
      html += `
        <li>
          ${lugar.nombre_lugar}
        </li>
      `;
    });

    html += "</ul>";
    contenedor.innerHTML = html;
  } catch (error) {
    console.error(error);
    contenedor.innerHTML = "<p>Error cargando los lugares</p>";
  }
}

async function agregarLugar() {
  const input = document.getElementById("nuevoLugar");

  if (!input) {
    console.error("No existe el input nuevoLugar");
    return;
  }

  const nombre = input.value.trim();

  if (!nombre) {
    alert("Ingresá un nombre");
    return;
  }

  try {
    const response = await fetch(`${API_URL}/lugares/agregar`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nombre_lugar: nombre,
      }),
    });

    if (!response.ok) {
      throw new Error("Error en el POST");
    }

    input.value = "";
    cargarLugares();
  } catch (error) {
    console.error(error);
    alert("Error al agregar lugar");
  }
}

async function eliminarLugar(id) {
  const confirmar = confirm(
    "¿Estás seguro de borrar este lugar?\nSe eliminarán sus equipos y temperaturas."
  );

  if (!confirmar) return;

  await eliminarLugarAPI(id);

  cargarLugares();
  listarEquipos();
  cargarTemperaturas();
}
