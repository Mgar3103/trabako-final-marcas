//dia 3 construccion de la api 
const express = require("express");// importa express
const app = express();// crea la app
app.use(express.json());// permite leer JSON en el body
const PORT = process.env.PORT || 7777;// puerto 7777 por defecto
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
const CUBALITRO = {  // objeto con la especialidad de la casa
  nombre:       "El Cubalitro",
  descripcion:  "Un litro entero de nuestro combinado estrella. Perfecto para compartir... o no.",
  precio:       9.00,
  ingredientes: ["Jägermeister — 200ml","red bull — hasta arriba","Hielo extra picado","Lima fresca en rodajas","Vaso de 1 litro propio del bar",],
};
const horario = [  // array con el horario de cada día
{dia: "Lunes",    abre:"19:00",     cierra:"2:00"},
{dia: "Martes",   abre:"19:00",     cierra:"2:00"},
{dia: "Miercoles",abre:"19:00",     cierra:"3:00"},
{dia: "Jueves",   abre:"19:00",     cierra:"3:00"},
{dia: "Viernes",  abre:"17:00",     cierra:"4:00"},
{dia: "Sabado",   abre:"17:00",     cierra:"4:00"},
{dia: "Domingo",  abre:"18:00",     cierra:"2:00"},
];
//pa filtrar el tipo de bebida que quiere
function filtrarBebidas(categoria) {// filtra bebidas por categoría
  if (categoria === "todos") return BEBIDAS;// si pide todos devuelve el array entero
  return BEBIDAS.filter((b) => b.cate === categoria); // si no filtra por la categoría
}
//ahora es para que te diga que bebida dentro de la categoria que has elegido
function buscarBebida(termino) { // busca bebidas por nombre o marca
  const t = termino.toLowerCase().trim();// pasa el término a minúsculas
  return BEBIDAS.filter(
    (b) =>
      b.nombre.toLowerCase().includes(t) || // comprueba si el nombre contiene el término
      b.marca.toLowerCase().includes(t) // o si la marca lo contiene
  );
}
function formatearPrecio(precio) {  // convierte número a texto con formato euro
  return precio.toFixed(2).replace(".", ",") + " €";  // ej: 5.00 → "5,00 €"
}
function calcularPedido(pedido) { // calcula el total de una ronda
  const lineas = [];// array donde se guardan las líneas del pedido
  let total = 0; // acumulador del precio total
 
  pedido.forEach((nombre) => {// recorre cada bebida del pedido
    const esCubalitro = // comprueba si es el cubalitro
      nombre.toLowerCase().includes("cubalitro");
 
    if (esCubalitro) { // si es el cubalitro lo añade aparte
      lineas.push({ nombre: CUBALITRO.nombre, precio: CUBALITRO.precio });
      total += CUBALITRO.precio; // suma su precio al total
      return;
    }
 
    const bebida = BEBIDAS.find(  // busca la bebida en el array por nombre
      (b) => b.nombre.toLowerCase() === nombre.toLowerCase()
    );
 
    if (bebida) { // si la encuentra la añade a las líneas
      lineas.push({ nombre: bebida.nombre, precio: bebida.precio });
      total += bebida.precio;  // suma su precio al total
    } else {
      lineas.push({ nombre, precio: null, error: "No encontrado" });
    }
  });
 
  return {
    lineas,  // devuelve las líneas del pedido
    total: formatearPrecio(total), // y el total formateado
  };
}
function estaAbierto() { // comprueba si el bar está abierto ahora mismo
  const DIAS = ["Domingo","Lunes","Martes","Miercoles","Jueves","Viernes","Sabado"];
  const ahora = new Date();// obtiene la fecha y hora actual
  const diaActual = DIAS[ahora.getDay()];// saca el nombre del día de hoy
  const turno = horario.find((h) => h.dia === diaActual);// busca el horario de hoy
 
  if (!turno) return { abierto: false, mensaje: "Hoy cerramos." };// si no hay turno cierra
 
 
  const [hA, mA] = turno.abre.split(":").map(Number);// separa hora y minuto de apertura
  const [hC, mC] = turno.cierra.split(":").map(Number);// separa hora y minuto de cierre
 
  const minutosAhora = ahora.getHours() * 60 + ahora.getMinutes();// hora actual en minutos
  const minutosAbre  = hA * 60 + mA;// apertura en minutos
  const minutesCierre = hC < hA ? hC * 60 + mC + 24 * 60 : hC * 60 + mC;// cierre en minutos, suma 24h si es madrugada
 
  const abierto = minutosAhora >= minutosAbre && minutosAhora < minutesCierre;// compara horas
 
  return {
    abierto,// true o false
    mensaje: abierto? `Abierto. Cerramos a las ${turno.cierra}.`: `Cerrado. Hoy abrimos a las ${turno.abre}.`,// mensaje según estado
  };
}
 
app.use((req, res, next) => { // middleware que se ejecuta en cada petición
  const ahora = new Date().toLocaleTimeString("es-ES");// hora actual
  console.log(`[${ahora}] ${req.method} ${req.url}`);// imprime en consola método y ruta
  next(); // pasa a la siguiente función
});

app.get("/carta", (req, res) => {// ruta para obtener la carta
  const { cate } = req.query;   // recoge el query param ?cat=
  const categorias = ["chupito", "cubata", "cerveza"]; // cateegorías válidas
 
  if (cate && !categorias.includes(cate)) { // si la categoría no es válida
    return res.status(400).json({
      error: `Categoría no válida. Usa: ${categorias.join(", ")}`,
    });
  }
 
  const bebidas = filtrarBebidas(cate || "todos");
  res.json({ total: bebidas.length, bebidas });
});
 
// GET /carta/buscar?q=ron
app.get("/carta/buscar", (req, res) => {// ruta para buscar bebidas
  const { q } = req.query; // recoge el query param ?q=
 
  if (!q || q.trim() === "") { // si no hay término de búsqueda
    return res.status(400).json({ error: "Parámetro ?q= requerido." }); // error 400
  }
 
  const resultados = buscarBebida(q);// busca en el array
  res.json({ termino: q, total: resultados.length, resultados });// devuelve resultados
});
 
// GET /cubalitro
app.get("/cubalitro", (req, res) => { // ruta para ver la especialidad
  res.json({ ...CUBALITRO, precio_formato: formatearPrecio(CUBALITRO.precio) });// devuelve el objeto con precio formateado
});
 
// GET /horario
app.get("/horario", (req, res) => { // ruta para ver el horario
  const DIAS_SEMANA = ["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
  const hoy  = DIAS_SEMANA[new Date().getDay()]; // día de hoy
  const horarioFormateado = horario.map((h) => ({ ...h, es_hoy: h.dia === hoy })) // marca el día de hoy
  res.json({ hoy, horario: horarioFormateado }); // devuelve el horario
});
 
// GET /estado
app.get("/estado", (req, res) => {// ruta para saber si está abierto
  res.json(estaAbierto()); // llama a la función y devuelve el resultado
});
 
// GET /bebida/:nombre
app.get("/bebida/:nombre", (req, res) => { // ruta para buscar una bebida por nombre
  const nombre = req.params.nombre.toLowerCase();  // recoge el parámetro de la URL en minúsculas
 
  if (nombre === "cubalitro" || nombre === "el cubalitro") {// si pide el cubalitro
    return res.json({
      ...CUBALITRO,
      precio_formato: formatearPrecio(CUBALITRO.precio),
      es_especialidad: true, // lo marca como especialidad
    });
  }
 
  const bebida = BEBIDAS.find((b) => b.nombre.toLowerCase() === nombre);// busca en el array
 
  if (!bebida) {// si no la encuentra
    return res.status(404).json({
      error: `No encontramos "${req.params.nombre}" en la carta.`,
    });
  }
 
  res.json({ ...bebida, precio_formato: formatearPrecio(bebida.precio) });// devuelve la bebida
});


// POST /bebida — añade una bebida nueva a la carta
app.post("/bebida", (req, res) => { // ruta para añadir una bebida nueva
  const { cate, nombre, desc, precio, marca } = req.body; // recoge los campos del body
 
  if (!cate || !nombre || !desc || !precio || !marca) { // comprueba que no falte ningún campo
    return res.status(400).json({ error: "Faltan campos. Necesito: cate, nombre, desc, precio, marca." });
  }
 
  const categorias = ["chupito", "cubata", "cerveza"]; // categorías válidas
  if (!categorias.includes(cate)) { // comprueba que la categoría sea válida
    return res.status(400).json({ error: `Categoría no válida. Usa: ${categorias.join(", ")}` });
  }
 
  const yaExiste = BEBIDAS.find((b) => b.nombre.toLowerCase() === nombre.toLowerCase()); // comprueba que no exista ya
  if (yaExiste) { // si ya existe devuelve error
    return res.status(409).json({ error: `"${nombre}" ya existe en la carta.` });
  }
 
  const nuevaBebida = { cate, nombre, desc, precio: Number(precio), marca }; // crea el objeto de la bebida
  BEBIDAS.push(nuevaBebida); // la añade al array
 
  res.status(201).json({ mensaje: `"${nombre}" añadida a la carta.`, bebida: nuevaBebida }); // responde con la bebida creada
});

// PUT /bebida/:nombre — edita una bebida existente
app.put("/bebida/:nombre", (req, res) => { // ruta para editar una bebida
  const nombre = req.params.nombre.toLowerCase(); // recoge el nombre de la URL
  const index = BEBIDAS.findIndex((b) => b.nombre.toLowerCase() === nombre); // busca su posición en el array
 
  if (index === -1) { // si no la encuentra
    return res.status(404).json({ error: `No encontramos "${req.params.nombre}" en la carta.` });
  }
 
  const { cate, desc, precio, marca } = req.body; // recoge los campos que quiere cambiar
 
  if (cate) { // si manda categoría la actualiza
    const categorias = ["chupito", "cubata", "cerveza"];
    if (!categorias.includes(cate)) { // valida que sea una categoría válida
      return res.status(400).json({ error: `Categoría no válida. Usa: ${categorias.join(", ")}` });
    }
    BEBIDAS[index].cate = cate;
  }
  if (desc)   BEBIDAS[index].desc  = desc; // si manda descripción la actualiza
  if (precio) BEBIDAS[index].precio = Number(precio); // si manda precio lo actualiza
  if (marca)  BEBIDAS[index].marca  = marca; // si manda marca la actualiza
 
  res.json({ mensaje: `"${BEBIDAS[index].nombre}" actualizada.`, bebida: BEBIDAS[index] }); // devuelve la bebida actualizada
});

// DELETE /bebida/:nombre — elimina una bebida de la carta
 app.delete("/bebida/:nombre", (req, res) => { // ruta para eliminar una bebida
  const nombre = req.params.nombre.toLowerCase(); // recoge el nombre de la URL
  const index = BEBIDAS.findIndex((b) => b.nombre.toLowerCase() === nombre); // busca su posición en el array
 
  if (index === -1) { // si no la encuentra
    return res.status(404).json({ error: `No encontramos "${req.params.nombre}" en la carta.` });
  }
 
  const eliminada = BEBIDAS.splice(index, 1)[0]; // la elimina del array y guarda cuál era
  res.json({ mensaje: `"${eliminada.nombre}" eliminada de la carta.`, bebida: eliminada }); // confirma la eliminación
});

app.post("/pedido", (req, res) => { // ruta para calcular un pedido
  const { bebidas } = req.body; // recoge el array de bebidas del body
 
  if (!bebidas || !Array.isArray(bebidas) || bebidas.length === 0) { // valida que el body sea correcto
    return res.status(400).json({
      error: 'Body inválido. Envía { "bebidas": ["nombre1", "nombre2"] }', // error 400
    });
  }
 
  const resultado = calcularPedido(bebidas);  // calcula el pedido
  const noEncontradas = resultado.lineas.filter((l) => l.error);// filtra las que no existen
 
  res.status(noEncontradas.length > 0 ? 207 : 200).json({ // 207 si hay advertencias, 200 si todo ok
    ...resultado,
    advertencias: noEncontradas.length > 0
      ? noEncontradas.map((l) => `"${l.nombre}" no está en la carta.`)
      : [],// array vacío si no hay advertencias
  });
});
 
app.use((req, res) => {  // middleware para rutas que no existen
  res.status(404).json({ error: `Ruta ${req.url} no existe.` });
});
 
app.use((err, req, res, _next) => {// middleware para errores internos
  console.error("Error interno:", err.message);// imprime el error en consola
  res.status(500).json({ error: "Error interno del servidor." });// error 500
});
app.listen(PORT, () => {
  console.log(`El Cubalitro API corriendo en http://localhost:${PORT}`);
  console.log("  GET  /carta               → Toda la carta");
  console.log("  GET  /carta?cate=chupito  → Filtrar por cateegoría");
  console.log("  GET  /carta/buscar?q=ron  → Buscar bebida");
  console.log("  GET  /cubalitro           → Especialidad de la casa");
  console.log("  GET  /horario             → Horario semanal");
  console.log("  GET  /estado              → ¿Abierto ahora mismo?");
  console.log("  GET  /bebida/:nombre      → Detalle de una bebida");
  console.log("  POST /bebida              → Añadir bebida nueva");
  console.log("  PUT  /bebida/:nombre      → Editar una bebida");
  console.log("  DELETE /bebida/:nombre    → Eliminar una bebida");
  console.log("  POST /pedido              → Calcular total de una ronda");
});