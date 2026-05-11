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
  const DIAS = ["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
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
 
function mostrarCarta() {
  const categorias = ["chupito", "cubata", "cerveza"];
  const etiquetas  = { chupito: "CHUPITOS", cubata: "CUBATAS", cerveza: "CERVEZAS" };

  console.log(" EL CUBALITRO — LA CARTA");
 
  categorias.forEach((cat) => {
    console.log(`\n${etiquetas[cat]}`);
    filtrarBebidas(cat).forEach((b) => {
      console.log(`${b.nombre.padEnd(20)} ${formatearPrecio(b.precio).padStart(8)}[${b.marca}]`);
    });
  });
 
  console.log("ESPECIALIDAD DE LA CASA");
  console.log( `  ${CUBALITRO.nombre.padEnd(20)} ${formatearPrecio(CUBALITRO.precio).padStart(8)}`);
  CUBALITRO.ingredientes.forEach((i) => console.log(`${i}`));
}

function mostrarHorario() {
  const DIAS = ["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
  const hoy  = DIAS[new Date().getDay()];
 
  console.log("HORARIO SEMANAL");
  horario.forEach((h) => {
    const esHoy = h.dia === hoy ? " ← HOY" : "";
    console.log(`  ${h.dia.padEnd(12)}  ${h.abre} — ${h.cierra}${esHoy}`);
  });
}
function main() {
  // Carta completa
  mostrarCarta();
 
  // Horario
  mostrarHorario();
 
  // Estado actual del bar
  const estado = estaAbierto();
  console.log("Estado:", estado.mensaje);
 
  // Ejemplo de pedido
  const pedido = calcularPedido(["Cubalitro", "Jägermeister", "Cruzcampo", "Gin Tonic"]);
  console.log("Pedido de ejemplo:");
  pedido.lineas.forEach((l) =>
    l.precio !== null
      ? console.log(`${l.nombre.padEnd(22)}${formatearPrecio(l.precio).padStart(8)}`)
      : console.log(`${l.nombre.padEnd(22)}${l.error}`)
  );
  console.log(`${"TOTAL".padEnd(22)} ${pedido.total.padStart(8)}`);
 
  // Ejemplo de búsqueda
  console.log(" Buscar 'ron':");
  buscarBebida("ron").forEach((b) =>
    console.log(`${b.nombre} (${b.marca}) — ${formatearPrecio(b.precio)}`)
  );
}
 
main();

if (typeof module !== "undefined") {
  module.exports = {
    BEBIDAS,
    CUBALITRO,
    horario,
    filtrarBebidas,
    buscarBebida,
    formatearPrecio,
    calcularPedido,
    estaAbierto,
    mostrarCarta,
    mostrarHorario,
  };
}