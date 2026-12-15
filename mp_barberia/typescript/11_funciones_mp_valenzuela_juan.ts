function calcularIngresoCortes(precioCorte: number, cantidadCortes: number): number {
  return precioCorte * cantidadCortes;
}

const precioCorte: number = 15;
const cantidadCortes: number = 8;
const ingresoTotal: number = calcularIngresoCortes(precioCorte, cantidadCortes);

console.log(`El ingreso por cortes es: $${ingresoTotal}`);

function calcularIngresoNeto(ingresoBruto: number, porcentajeBarbero: number, gastosInsumos: number): number {
  return ingresoBruto * porcentajeBarbero - gastosInsumos;
}

const ingresoBruto: number = 200;
const porcentajeBarbero: number = 0.85;
const gastosInsumos: number = 10;

const ingresoNeto: number = calcularIngresoNeto(ingresoBruto, porcentajeBarbero, gastosInsumos);
console.log(`El ingreso neto es: $${ingresoNeto}`);

function puedeAtenderCliente(sillas: number, ocupadas: number, reserva: number, clientesEsperando: number, tiempoPorCliente: number): boolean {
  const sillasDisponibles: number = sillas - ocupadas - reserva;
  const capacidadRequerida: number = clientesEsperando * tiempoPorCliente;

  return sillasDisponibles >= capacidadRequerida;
}

const autorizado: boolean = puedeAtenderCliente(10, 2, 1, 3, 1.5);
console.log(`¿Se puede atender sin demora? ${autorizado ? "Sí" : "No"}`);

function calcularBalance(ingresos: number, gastos: number, dias: number): {
  balancePorDia: number;
  balanceTotal: number;
  superavit: boolean;
  observaciones: string;
} {
  const balancePorDia: number = ingresos - gastos;
  const balanceTotal: number = balancePorDia * dias;
  const superavit: boolean = ingresos > gastos;
  return {
    balancePorDia,
    balanceTotal,
    superavit,
    observaciones: superavit ? "Ingresos exceden los gastos" : "Gastos exceden los ingresos"
  };
}

const balance = calcularBalance(500, 300, 5);
console.log(balance);
console.log(`Balance por día: $${balance.balancePorDia}`);
console.log(`Balance total: $${balance.balanceTotal}`);
console.log(`¿Ingresos superiores a los gastos? ${balance.superavit ? "Sí" : "No"}`);

interface EstadoBarberia {
  sillas: number;
  ocupadas: number;
  reserva: number;
  temperaturaLocal: number;
  factorCapacidad: number;
}

function evaluarEstadoBarberia(estado: EstadoBarberia): string {
  const { sillas, ocupadas, reserva, temperaturaLocal, factorCapacidad } = estado;
  const puedeAtender = sillas - ocupadas >= reserva && temperaturaLocal <= 25 * factorCapacidad;

  if (puedeAtender) {
    return "La barbería está en condiciones óptimas de atención.";
  } else {
    return "La barbería no está en condiciones óptimas de atención.";
  }
}

const estadoActual: EstadoBarberia = {
  sillas: 8,
  ocupadas: 3,
  reserva: 2,
  temperaturaLocal: 22,
  factorCapacidad: 1.2
};

const resultadoEvaluacion: string = evaluarEstadoBarberia(estadoActual);
console.log(resultadoEvaluacion);

const mensajeEstado = evaluarEstadoBarberia(estadoActual);
console.log(mensajeEstado);

let stockVitrina: number = 70;
let stockBodega: number = 50;
const capacidadMaximaVitrina: number = 100;
const reservaBodega: number = 10;

function reabastecerVitrina(cantidadSolicitada: number): void {
  if (!Number.isInteger(cantidadSolicitada) || cantidadSolicitada <= 0) {
    console.log("Cantidad solicitada inválida. Debe ser un número entero positivo.");
    return;
  } else {
    const espacioDisponible: number = capacidadMaximaVitrina - stockVitrina;
    if (cantidadSolicitada > espacioDisponible) {
      console.log(`No se puede reabastecer. Solo hay espacio para ${espacioDisponible} pomadas.`);
      return;
    } else if (stockBodega - cantidadSolicitada < reservaBodega) {
      console.log(`No se puede reabastecer. La bodega necesita mantener una reserva de ${reservaBodega} pomadas.`);
      return;
    } else {
      stockVitrina += cantidadSolicitada;
      stockBodega -= cantidadSolicitada;
      console.log(`Reabastecimiento exitoso. Stock en vitrina: ${stockVitrina} pomadas, Stock en bodega: ${stockBodega} pomadas.`);
    }
    console.log(`Stock en vitrina: ${stockVitrina} pomadas`);
  }
}

reabastecerVitrina(20);
reabastecerVitrina(40);

console.table({ stockVitrina, stockBodega });

function calcularPrecioConCombo(precioBase: number, descuento: number, recargoEstilo?: number): number {
  let precioFinal: number = precioBase * descuento;
  if (recargoEstilo) {
    precioFinal *= recargoEstilo;
  }
  return precioFinal;
}

const precioBase: number = 20;
const descuento: number = 0.85;
const precioConRecargo: number = calcularPrecioConCombo(precioBase, descuento, 1.2);
console.log(`Precio con diseño especial: $${precioConRecargo}`);

const precioSinRecargo: number = calcularPrecioConCombo(precioBase, descuento);
console.log(`Precio estándar: $${precioSinRecargo}`);

function calcularCitasAtendibles(tiempoJornada: number, cortesPorHora: number, consumoMinuto: number = 30, reservaMinutos: number = 60): number {
  const tiempoUtilizable: number = Math.max(0, tiempoJornada - reservaMinutos);
  const turnosDisponibles: number = tiempoUtilizable / consumoMinuto;
  const horasEfectivas: number = turnosDisponibles / 60;
  return horasEfectivas * cortesPorHora;
}

const tiempoDisponible: number = 480;
const ritmoAtencion: number = 3;
const citasMaximas: number = calcularCitasAtendibles(tiempoDisponible, ritmoAtencion);
console.log(`Citas máximas en la jornada: ${citasMaximas.toFixed(2)}`);
const citasMaximasConReserva: number = calcularCitasAtendibles(tiempoDisponible, ritmoAtencion, 25, 90);
console.log(`Citas máximas con reserva de limpieza: ${citasMaximasConReserva.toFixed(2)}`);
