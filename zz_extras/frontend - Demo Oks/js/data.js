// ===============================
// Datos simulados
// (como si vinieran del backend)
// ===============================

// Lugares físicos donde están los equipos
let lugaresData = [
  { id_lugar: 1, nombre_lugar: "Piso 1" },
  { id_lugar: 2, nombre_lugar: "Piso 2" },
  { id_lugar: 3, nombre_lugar: "Depósito" }
];

// Equipos informáticos
// Cada equipo pertenece a un lugar
let equiposData = [
  { id: 1, nombre: "Servidor A", lugarId: 1 },
  { id: 2, nombre: "Servidor B", lugarId: 1 },
  { id: 3, nombre: "Servidor C", lugarId: 2 }
];

// Mediciones de temperatura
// Cada registro pertenece a un equipo
let temperaturasData = [
  { equipoId: 1, valor: 32 },
  { equipoId: 2, valor: 35 },
  { equipoId: 3, valor: 30 }
];
