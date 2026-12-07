console.log("Enumeracion en TypeScript");
enum EstiloCorte {
    Fade = "Fade",
    Clasico = "Clasico",
    Mullet = "Mullet"
};

const corteFavorito: EstiloCorte = EstiloCorte.Mullet;
console.log("Mi corte favorito es: ", corteFavorito);

enum EstadoReserva {
    Confirmada = 1,
    Cancelada,
    Pendiente
};

const estadoActual: EstadoReserva = EstadoReserva.Confirmada;
console.log("El estado de su cita es", estadoActual);

console.log("Uniones en TupeScript: ")
type CodigoTurno = number | string;

const turno1: CodigoTurno = 123;
console.log("Turno 1: ", turno1);

const turno2: CodigoTurno = "ABC";
console.log("Turno 2: ", turno2);

type ResultadoPago = "Exitoso" | "Error";
const pago1: ResultadoPago = "Exitoso";
const pago99: ResultadoPago = "Error";

console.log("Resultado del PAGO 1: ", pago1, " Resultado del PAGO 99: ", pago99);
