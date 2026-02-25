//const API_URL = `${window.location.protocol}//${window.location.hostname}:3001`;

async function cargarTemperaturas() {
  const contenedor = document.getElementById("temperaturas");

  try {
    const response = await fetch(`${API_URL}/temperaturas/listar`);
    const data = await response.json();

    let html = `
      <h2>Temperaturas</h2>
      <button onclick="actualizarTemperaturas()">🔄 Actualizar temperaturas</button>
      <ul>
    `;

    data.forEach(item => {
      const valor = item.temperatura?.valor_temperatura;
      const icono = valor > 34 ? " 🔥" : " ❄️";

      html += `
        <li>
          ${item.equipo?.lugar?.nombre_lugar ?? "Sin lugar"}
          → ${item.equipo?.nombre_equipo ?? "Sin equipo"}
          → ${valor ?? "--"}°C${icono}
          → ${formatearFecha(item.horario)}
        </li>
      `;
    });

    html += "</ul>";
    contenedor.innerHTML = html;
  } catch (error) {
    console.error(error);
    contenedor.innerHTML = "<p>Error cargando temperaturas</p>";
  }
}

async function actualizarTemperaturas() {
  try {
    const response = await fetch(`${API_URL}/temperaturas/actualizar`, {
      method: "POST",
    });

    if (!response.ok) {
      throw new Error("Error al actualizar temperaturas");
    }

    await cargarTemperaturas();
  } catch (error) {
    console.error(error);
    alert("Error al actualizar temperaturas");
  }
}

function mostrarPronostico() {
  const contenedor = document.getElementById("temperaturas");

  contenedor.innerHTML = `
    <h2>Pronóstico del clima</h2>
    <p>Cargando pronóstico...</p>
  `;

  const lat = -27.479601;
  const lon = -58.821098;

  const url = `
    https://api.open-meteo.com/v1/forecast
    ?latitude=${lat}
    &longitude=${lon}
    &current_weather=true
    &daily=temperature_2m_max,temperature_2m_min
    &timezone=auto
  `.replace(/\s+/g, "");

  fetch(url)
    .then(res => res.json())
    .then(data => {
      const actual = data.current_weather;
      const dias = data.daily.time;
      const max = data.daily.temperature_2m_max;
      const min = data.daily.temperature_2m_min;

      let html = `
        <h2>Pronóstico del clima</h2>
        <h3>Ahora</h3>
        <p>
          🌡️ ${actual.temperature} °C |
          💨 ${actual.windspeed} km/h |
          ${iconoClima(actual.weathercode)}
        </p>
        <h3>Próximos días</h3>
        <ul>
      `;

      dias.forEach((dia, i) => {
        html += `
          <li>
            📅 ${dia} — 🌡️ ${min[i]}° / ${max[i]}°
          </li>
        `;
      });

      html += "</ul>";
      contenedor.innerHTML = html;
    })
    .catch(err => {
      contenedor.innerHTML = "<p>Error al cargar el pronóstico</p>";
      console.error(err);
    });
}

function iconoClima(code) {
  if (code === 0) return "☀️ Despejado";
  if (code >= 1 && code <= 3) return "🌤️ Parcialmente nublado";
  if (code >= 45 && code <= 48) return "🌫️ Niebla";
  if (code >= 51 && code <= 67) return "🌧️ Lluvia";
  if (code >= 71 && code <= 77) return "❄️ Nieve";
  if (code >= 80 && code <= 82) return "🌦️ Chaparrones";
  if (code >= 95) return "⛈️ Tormenta";
  return "❓ Desconocido";
}

function formatearFecha(fechaISO) {
  const fecha = new Date(fechaISO);

  return fecha.toLocaleString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
