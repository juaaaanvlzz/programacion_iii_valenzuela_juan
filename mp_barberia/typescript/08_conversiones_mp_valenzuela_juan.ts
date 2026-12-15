const precioCorteTexto = "15";
const servicioBarba: number = 10;

// Conversión de string a número usando parseInt
const totalServicio = parseInt(precioCorteTexto) + servicioBarba;
console.log("Total servicio:", totalServicio);

// Otra forma de conversión usando Number()
const totalServicio1 = Number(precioCorteTexto) + servicioBarba;
console.log("Total servicio 1:", totalServicio1);

// Otra forma de conversión usando el operador unario +
const totalServicio2 = +precioCorteTexto + servicioBarba;
console.log("Total servicio 2:", totalServicio2);

// Conversión de número a string
const totalServicioString = totalServicio.toString();
console.log("Total servicio string:", totalServicioString);

const precioProductoTexto = "12.5";
const totalConProducto = parseFloat(precioProductoTexto) + servicioBarba;
console.log("Total con producto float:", totalConProducto);
