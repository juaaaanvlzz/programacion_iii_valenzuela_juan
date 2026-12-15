const registroCobros: number[] = [15, -5, 0, 25, 30, 40, -10, 18];

let cortesPremium: number = 0;
let cortesEstandar: number = 0;
let cobrosInvalidos: number = 0;

for (const monto of registroCobros) {
    if (monto <= 0) {
        cobrosInvalidos++;
        console.log("Cobro inválido:", monto);
    } else if (monto <= 20) {
        cortesEstandar++;
        console.log("Corte estándar:", monto);
    } else {
        cortesPremium++;
        console.log("Corte premium:", monto);
    }
}

console.log("Total de cortes premium:", cortesPremium);
console.log("Total de cortes estándar:", cortesEstandar);
console.log("Total de cobros inválidos:", cobrosInvalidos);
