let lecturaCaja: any = "150";
lecturaCaja = 150;
lecturaCaja = true;
lecturaCaja = null;

let lecturaCaja2: any = "150";
lecturaCaja2 = 150;
let ingresoCitas: number = 50;
const cajaTotal: number = ingresoCitas + lecturaCaja2;
console.log("Caja total:", cajaTotal);

const lecturaCaja3: unknown = "150";
if (typeof lecturaCaja3 === "string") {
    const cajaTotal3 = parseInt(lecturaCaja3) + ingresoCitas;
    console.log("Caja total 3:", cajaTotal3);
} else {
    console.log("La lectura de caja no es un string válido");
}

function alertaBarberia(mensaje: string): never {
    throw new Error(mensaje);
}

const temperaturaEsterilizador: number = 120;
const limiteCritico: number = 100;
if (temperaturaEsterilizador > limiteCritico) {
    alertaBarberia("Alerta: temperatura crítica en el esterilizador");
}

console.log("La barbería funciona correctamente");
