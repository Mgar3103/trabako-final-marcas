//dia 1 Datos de las bebidas
const BEBIDAS = [
  // --- Chupitos ---
  { cate: "chupito", nombre: "Jägermeister",   desc: "Licor de hierbas alemán, frío del congelador.",   precio: "2.00€", marca: "Jägermeister" },
  { cate: "chupito", nombre: "Tequila Reposado",desc: "Suave con sal y limón.",                         precio: "2.00€", marca: "José Cuervo" },
  { cate: "chupito", nombre: "Manzana Verde",   desc: "Schnapps dulce y refrescante.",                  precio: "2.00€", marca: "DeKuyper"    },
  { cate: "chupito", nombre: "Limoncello",       desc: "Limoncello artesanal helado.",                  precio: "2.00€", marca: "Artesanal"  },
  { cate: "chupito", nombre: "Fireball",         desc: "Whisky con canela picante.",                    precio: "2.50€", marca: "Fireball"   },
 
  // --- Cubatas ---
  { cate: "cubata", nombre: "Ron con Cola",     desc: "Ron oscuro con Coca-Cola.",           precio: "5.00€", marca: "Barceló"         },
  { cate: "cubata", nombre: "Gin Tonic",        desc: "Gin con tónica Fever-Tree.",          precio: "6.00€", marca: "Bombay Sapphire" },
  { cate: "cubata", nombre: "Vodka Arándanos",  desc: "Absolut Berri con Sprite.",           precio: "5.00€", marca: "Absolut"         },
  { cate: "cubata", nombre: "Whisky Cola",      desc: "Jack Daniel's con Coca-Cola Zero.",   precio: "6.00€", marca: "Jack Daniel's"   },
  { cate: "cubata", nombre: "Vodka Naranja",    desc: "Smirnoff con zumo de naranja.",       precio: "5.00€", marca: "Smirnoff"        },
  { cate: "cubata", nombre: "Malibu con Piña",  desc: "Malibu coco con zumo de piña.",       precio: "5.00€", marca: "Malibu"          },
 
  // --- Cervezas ---
  { cate: "cerveza", nombre: "Cruzcampo",     desc: "La clásica andaluza, bien fría.",          precio: "2.50€", marca: "Cruzcampo"    },
  { cate: "cerveza", nombre: "Estrella Damm", desc: "Lager mediterránea premium.",              precio: "3.00€", marca: "Estrella Damm"},
  { cate: "cerveza", nombre: "Voll-Damm",     desc: "Doble malta. Robusta y con carácter.",     precio: "3.50€", marca: "Voll-Damm"    },
  { cate: "cerveza", nombre: "Heineken",      desc: "Lager internacional icónica.",             precio: "3.00€", marca: "Heineken"     },
  { cate: "cerveza", nombre: "Victoria",      desc: "Cerveza malagueña, ligera y fresca.",      precio: "2.50€", marca: "Victoria"     },
  { cate: "cerveza", nombre: "Guinness",      desc: "Stout irlandesa, cremosa y oscura.",       precio: "4.00€", marca: "Guinness"     },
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
