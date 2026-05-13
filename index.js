//dia 3 construccion de la api 
const express = require("express");
const app = express();
app.use(express.json());
 
const PORT = process.env.PORT || 7777;
//dia 1 Datos de las bebidas
const BEBIDAS = [
  // --- Chupitos ---
  { cate: "chupito", nombre: "Jägermeister",   desc: "Licor de hierbas alemán, frío del congelador.",   precio: 2.00, marca: "Jägermeister" },
  { cate: "chupito", nombre: "Tequila Reposado",desc: "Suave con sal y limón.",                         precio: 2.00, marca: "José Cuervo" },
  { cate: "chupito", nombre: "Manzana Verde",   desc: "Schnapps dulce y refrescante.",                  precio: 2.00, marca: "DeKuyper"    },
  { cate: "chupito", nombre: "Limoncello",       desc: "Limoncello artesanal helado.",                  precio: 2.00, marca: "Artesanal"  },
  { cate: "chupito", nombre: "Fireball",         desc: "Whisky con canela picante.",                    precio: 2.50, marca: "Fireball"   },
 
  // --- Cubatas ---
  { cate: "cubata", nombre: "Ron con Cola",     desc: "Ron oscuro con Coca-Cola.",           precio: 5.00, marca: "Barceló"         },
  { cate: "cubata", nombre: "Gin Tonic",        desc: "Gin con tónica Fever-Tree.",          precio: 6.00, marca: "Bombay Sapphire" },
  { cate: "cubata", nombre: "Vodka Arándanos",  desc: "Absolut Berri con Sprite.",           precio: 5.00, marca: "Absolut"         },
  { cate: "cubata", nombre: "Whisky Cola",      desc: "Jack Daniel's con Coca-Cola Zero.",   precio: 6.00, marca: "Jack Daniel's"   },
  { cate: "cubata", nombre: "Vodka Naranja",    desc: "Smirnoff con zumo de naranja.",       precio: 5.00, marca: "Smirnoff"        },
  { cate: "cubata", nombre: "Malibu con Piña",  desc: "Malibu coco con zumo de piña.",       precio: 5.00, marca: "Malibu"          },
 
  // --- Cervezas ---
  { cate: "cerveza", nombre: "Cruzcampo",     desc: "La clásica andaluza, bien fría.",          precio: 2.50, marca: "Cruzcampo"    },
  { cate: "cerveza", nombre: "Estrella Damm", desc: "Lager mediterránea premium.",              precio: 3.00, marca: "Estrella Damm"},
  { cate: "cerveza", nombre: "Voll-Damm",     desc: "Doble malta. Robusta y con carácter.",     precio: 3.50, marca: "Voll-Damm"    },
  { cate: "cerveza", nombre: "Heineken",      desc: "Lager internacional icónica.",             precio: 3.00, marca: "Heineken"     },
  { cate: "cerveza", nombre: "Victoria",      desc: "Cerveza malagueña, ligera y fresca.",      precio: 2.50, marca: "Victoria"     },
  { cate: "cerveza", nombre: "Guinness",      desc: "Stout irlandesa, cremosa y oscura.",       precio: 4.00, marca: "Guinness"     },
];
//dia 2 mas datos y funciones
const CUBALITRO = {
  nombre:       "El Cubalitro",
  descripcion:  "Un litro entero de nuestro combinado estrella. Perfecto para compartir... o no.",
  precio:       9.00,
  ingredientes: ["Jägermeister — 200ml","red bull — hasta arriba","Hielo extra picado","Lima fresca en rodajas","Vaso de 1 litro propio del bar",],
};
const horario = [
{dia: "Lunes",    abre:"19:00",     cierra:"2:00"},
{dia: "Martes",   abre:"19:00",     cierra:"2:00"},
{dia: "Miercoles",abre:"19:00",     cierra:"3:00"},
{dia: "Jueves",   abre:"19:00",     cierra:"3:00"},
{dia: "Viernes",  abre:"17:00",     cierra:"4:00"},
{dia: "Sabado",   abre:"17:00",     cierra:"4:00"},
{dia: "Domingo",  abre:"18:00",     cierra:"2:00"},
];
//pa filtrar el tipo de bebida que quiere
function filtrarBebidas(categoria) {
  if (categoria === "todos") return BEBIDAS;
  return BEBIDAS.filter((b) => b.cat === categoria);
}
//ahora es para que te diga que bebida dentro de la categoria que has elegido
function buscarBebida(termino) {
  const t = termino.toLowerCase().trim();
  return BEBIDAS.filter(
    (b) =>
      b.nombre.toLowerCase().includes(t) ||
      b.marca.toLowerCase().includes(t)
  );
}
function formatearPrecio(precio) {
  return precio.toFixed(2).replace(".", ",") + " €";
}
function calcularPedido(pedido) {
  const lineas = [];
  let total = 0;
 
  pedido.forEach((nombre) => {
    // Busca primero en BEBIDAS, luego comprueba si es el Cubalitro
    const esCubalitro =
      nombre.toLowerCase().includes("cubalitro");
 
    if (esCubalitro) {
      lineas.push({ nombre: CUBALITRO.nombre, precio: CUBALITRO.precio });
      total += CUBALITRO.precio;
      return;
    }
 
    const bebida = BEBIDAS.find(
      (b) => b.nombre.toLowerCase() === nombre.toLowerCase()
    );
 
    if (bebida) {
      lineas.push({ nombre: bebida.nombre, precio: bebida.precio });
      total += bebida.precio;
    } else {
      lineas.push({ nombre, precio: null, error: "No encontrado" });
    }
  });
 
  return {
    lineas,
    total: formatearPrecio(total),
  };
}
function estaAbierto() {
  const DIAS = ["Domingo","Lunes","Martes","Miercoles","Jueves","Viernes","Sabado"];
  const ahora = new Date();
  const diaActual = DIAS[ahora.getDay()];
  const turno = horario.find((h) => h.dia === diaActual);
 
  if (!turno) return { abierto: false, mensaje: "Hoy cerramos." };
 
  const [hA, mA] = turno.abre.split(":").map(Number);
  const [hC, mC] = turno.cierra.split(":").map(Number);
 
  const minutosAhora = ahora.getHours() * 60 + ahora.getMinutes();
  const minutosAbre  = hA * 60 + mA;
  // Si el cierre es de madrugada lo pasamos al día siguiente
  const minutesCierre = hC < hA ? hC * 60 + mC + 24 * 60 : hC * 60 + mC;
 
  const abierto = minutosAhora >= minutosAbre && minutosAhora < minutesCierre;
 
  return {
    abierto,
    mensaje: abierto? `Abierto. Cerramos a las ${turno.cierra}.`: `Cerrado. Hoy abrimos a las ${turno.abre}.`,
  };
}
 
app.use((req, res, next) => {
  const ahora = new Date().toLocaleTimeString("es-ES");
  console.log(`[${ahora}] ${req.method} ${req.url}`);
  next();
});

app.get("/carta", (req, res) => {
  const { cat } = req.query;
  const categorias = ["chupito", "cubata", "cerveza"];
 
  if (cat && !categorias.includes(cat)) {
    return res.status(400).json({
      error: `Categoría no válida. Usa: ${categorias.join(", ")}`,
    });
  }
 
  const bebidas = filtrarBebidas(cat || "todos");
  res.json({ total: bebidas.length, bebidas });
});
 
// GET /carta/buscar?q=ron
app.get("/carta/buscar", (req, res) => {
  const { q } = req.query;
 
  if (!q || q.trim() === "") {
    return res.status(400).json({ error: "Parámetro ?q= requerido." });
  }
 
  const resultados = buscarBebida(q);
  res.json({ termino: q, total: resultados.length, resultados });
});
 
// GET /cubalitro
app.get("/cubalitro", (req, res) => {
  res.json({ ...CUBALITRO, precio_formato: formatearPrecio(CUBALITRO.precio) });
});
 
// GET /horario
app.get("/horario", (req, res) => {
  const DIAS_SEMANA = ["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
  const hoy  = DIAS_SEMANA[new Date().getDay()];
  const horarioFormateado = horario.map((h) => ({ ...h, es_hoy: h.dia === hoy }))
  res.json({ hoy, horario: horarioFormateado });
});
 
// GET /estado
app.get("/estado", (req, res) => {
  res.json(estaAbierto());
});
 
// GET /bebida/:nombre
app.get("/bebida/:nombre", (req, res) => {
  const nombre = req.params.nombre.toLowerCase();
 
  if (nombre === "cubalitro" || nombre === "el cubalitro") {
    return res.json({
      ...CUBALITRO,
      precio_formato: formatearPrecio(CUBALITRO.precio),
      es_especialidad: true,
    });
  }
 
  const bebida = BEBIDAS.find((b) => b.nombre.toLowerCase() === nombre);
 
  if (!bebida) {
    return res.status(404).json({
      error: `No encontramos "${req.params.nombre}" en la carta.`,
    });
  }
 
  res.json({ ...bebida, precio_formato: formatearPrecio(bebida.precio) });
});
 
app.post("/pedido", (req, res) => {
  const { bebidas } = req.body;
 
  if (!bebidas || !Array.isArray(bebidas) || bebidas.length === 0) {
    return res.status(400).json({
      error: 'Body inválido. Envía { "bebidas": ["nombre1", "nombre2"] }',
    });
  }
 
  const resultado = calcularPedido(bebidas);
  const noEncontradas = resultado.lineas.filter((l) => l.error);
 
  res.status(noEncontradas.length > 0 ? 207 : 200).json({
    ...resultado,
    advertencias: noEncontradas.length > 0
      ? noEncontradas.map((l) => `"${l.nombre}" no está en la carta.`)
      : [],
  });
});
 
app.use((req, res) => {
  res.status(404).json({ error: `Ruta ${req.url} no existe.` });
});
 
app.use((err, req, res, _next) => {
  console.error("Error interno:", err.message);
  res.status(500).json({ error: "Error interno del servidor." });
});
app.listen(PORT, () => {
  console.log(`El Cubalitro API corriendo en http://localhost:${PORT}`);
  console.log("  GET  /carta               → Toda la carta");
  console.log("  GET  /carta?cat=chupito   → Filtrar por categoría");
  console.log("  GET  /carta/buscar?q=ron  → Buscar bebida");
  console.log("  GET  /cubalitro           → Especialidad de la casa");
  console.log("  GET  /horario             → Horario semanal");
  console.log("  GET  /estado              → ¿Abierto ahora mismo?");
  console.log("  GET  /bebida/:nombre      → Detalle de una bebida");
  console.log("  POST /pedido              → Calcular total de una ronda");
});