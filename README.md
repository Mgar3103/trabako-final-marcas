# El Cubalitro — API REST
API REST de un bar desarrollada con Node.js y Express. Gestiona la carta de bebidas, el horario del bar y el cálculo de pedidos. La especialidad de la casa es el **Cubalitro**. 
---
## Instalación y arranque
```bash
npm install express
node index.js
```
El servidor arranca en `http://localhost:7777`
---
## Estructura del proyecto
```
tabajo_final_marcas/
├── index.js          → Código principal (datos + funciones + API)
├── package.json      → Dependencias del proyecto
└── README.md         → Este archivo
```
---
## Datos
El proyecto maneja tres bloques de datos:
- **BEBIDAS** — Array con 18 bebidas divididas en chupitos, cubatas y cervezas. Cada bebida tiene categoría, nombre, descripción, precio y marca.
- **CUBALITRO** — Objeto aparte con la especialidad de la casa, sus ingredientes y precio.
- **horario** — Array con los 7 días de la semana y sus horas de apertura y cierre.
---
## Funciones
| Función | Qué hace |
|---|---|
| `filtrarBebidas(categoria)` | Devuelve las bebidas de una categoría concreta |
| `buscarBebida(termino)` | Busca bebidas por nombre o marca |
| `formatearPrecio(precio)` | Convierte un número a formato euros |
| `calcularPedido(pedido)` | Suma el total de una ronda de bebidas |
| `estaAbierto()` | Comprueba si el bar está abierto en este momento |
---
## Endpoints de la API
### GET `/carta`
Devuelve toda la carta. Se puede filtrar por categoría con el parámetro `?cat=`.
```
GET /carta
GET /carta?cat=chupito
GET /carta?cat=cubata
GET /carta?cat=cerveza
```
---
### GET `/carta/buscar`
Busca bebidas por nombre o marca.
```
GET /carta/buscar?q=ron
GET /carta/buscar?q=heineken
```
---
### GET `/cubalitro`
Devuelve la información de la especialidad de la casa.
```
GET /cubalitro
```
---
### GET `/horario`
Devuelve el horario semanal completo con el día de hoy marcado.
```
GET /horario
```
---
### GET `/estado`
Devuelve si el bar está abierto o cerrado en este momento.
```
GET /estado
```
---
### GET `/bebida/:nombre`
Devuelve el detalle de una bebida concreta por su nombre.
```
GET /bebida/Cruzcampo
GET /bebida/Gin%20Tonic
GET /bebida/cubalitro
```
---
### POST `/pedido`
Calcula el total de una ronda. Hay que enviar un array de nombres en el body.
```
POST /pedido
```
Body:
```json
{
  "bebidas": ["Cruzcampo", "Gin Tonic", "Cubalitro"]
}
```
Respuesta:
```json
{
  "lineas": [
    { "nombre": "Cruzcampo", "precio": 2.50 },
    { "nombre": "Gin Tonic", "precio": 6.00 },
    { "nombre": "El Cubalitro", "precio": 9.00 }
  ],
  "total": "17,50 €",
  "advertencias": []
}
```
---
## Carta completa

### Chupitos
| Nombre | Marca | Precio |
|---|---|---|
| Jägermeister | Jägermeister | 2,00 € |
| Tequila Reposado | José Cuervo | 2,00 € |
| Manzana Verde | DeKuyper | 2,00 € |
| Limoncello | Artesanal | 2,00 € |
| Fireball | Fireball | 2,50 € |

### Cubatas
| Nombre | Marca | Precio |
|---|---|---|
| Ron con Cola | Barceló | 5,00 € |
| Gin Tonic | Bombay Sapphire | 6,00 € |
| Vodka Arándanos | Absolut | 5,00 € |
| Whisky Cola | Jack Daniel's | 6,00 € |
| Vodka Naranja | Smirnoff | 5,00 € |
| Malibu con Piña | Malibu | 5,00 € |

### Cervezas
| Nombre | Marca | Precio |
|---|---|---|
| Cruzcampo | Cruzcampo | 2,50 € |
| Estrella Damm | Estrella Damm | 3,00 € |
| Voll-Damm | Voll-Damm | 3,50 € |
| Heineken | Heineken | 3,00 € |
| Victoria | Victoria | 2,50 € |
| Guinness | Guinness | 4,00 € |
 
### ⭐ Especialidad de la casa
| Nombre | Precio |
|---|---|
| El Cubalitro | 9,00 € |
 
> Un litro entero de nuestro combinado estrella. Perfecto para compartir... o no. 
---
## Horario
| Día | Apertura | Cierre |
|---|---|---|
| Lunes | 19:00 | 02:00 |
| Martes | 19:00 | 02:00 |
| Miércoles | 19:00 | 03:00 |
| Jueves | 19:00 | 03:00 |
| Viernes | 17:00 | 04:00 |
| Sábado | 17:00 | 04:00 |
| Domingo | 18:00 | 02:00 |
---
## Tecnologías
- **Node.js** — Entorno de ejecución
- **Express** — Framework para la API REST
- **Bruno** — Cliente para probar los endpoints
---
## Autor
Proyecto echo por Mario Garcia Zamora.

