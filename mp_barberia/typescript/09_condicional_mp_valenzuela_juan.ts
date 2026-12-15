const cortesManana: number = 8;
const cortesTarde: number = 10;
const cortesNoche: number = 5;

const totalTurnos: number = cortesManana + cortesTarde + cortesNoche;

let demanda: "Baja" | "Media" | "Alta" | "Crítica";

if (totalTurnos < 10) {
    demanda = "Baja";
} else if (totalTurnos >= 10 && totalTurnos < 20) {
    demanda = "Media";
} else if (totalTurnos >= 20 && totalTurnos < 30) {
    demanda = "Alta";
} else {
    demanda = "Crítica";
}

console.log("Total de turnos:", totalTurnos, "Demanda:", demanda);

const sillasTotales: number = 7;
const sillasOcupadas: number = 3;
const sillasReserva: number = 1;

const estadoBarberia: string = sillasTotales - sillasOcupadas >= sillasReserva
    ? "Atención disponible"
    : "Alerta: sillas llenas";
console.log("Estado de la barbería:", estadoBarberia);

const citasApp: number | null = null;
const citasPresenciales: number = 12;

const citasEstimadas: number = citasApp ?? citasPresenciales;
console.log("Citas estimadas:", citasEstimadas);
