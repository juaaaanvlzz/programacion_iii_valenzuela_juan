type HorarioTurno = [number, number];
const turnoManana: HorarioTurno = [9, 13];
console.log("TURNO MAÑANA: ",turnoManana[0], turnoManana[1]);

const turnoTarde: HorarioTurno = [15, 17];
console.log("Turno de la tarde: ", turnoTarde[0], turnoTarde[1]);

console.log("Hora de inicio: ", turnoManana[0]);
console.log("Hora de cierre: ", turnoTarde[1]);

// turnos modificados

turnoManana[0]= 10;
turnoManana[1]= 12;

console.log("Turno uno modificado a: ", turnoManana[1], " segundo modificado a: ", turnoManana[1] );

//logitud de una tupla con .length

console.log("La longitud de la tupla de Turno tarde es: ", turnoTarde.length);

type PrecioCombo = [number,number,number];
const tarifas: PrecioCombo = [15,20,25];
console.log("TARIFAS (CORTE | BARBA | COMBO): ", tarifas);

console.log("Precio de Corte:", tarifas[0]);
console.log("Precio de Barba:", tarifas[1]);
console.log("Precio de Combo:", tarifas[2]);

const servicio: [string, number] = ["Corte clasico", 15];
console.log("Tupla de servicios: ", servicio);

console.log("Servicio: ", servicio[0]);
console.log("Costo: ", servicio[1]);

// modificacion de la tupla

servicio[0]="Corte pelon";
servicio[1]=5;

console.log("La tupla de servicio se modifico con el nombre de: ", servicio[1], " y con un precio de: ", servicio[1]);

const recaudacionDia: number = 120;
const totalClientes: number = 8;
const preomedioResultado: [number,string] = totalClientes === 0 
    ?[0, "Error: Sin clientes atendidos"]
    :[recaudacionDia/totalClientes, "Exitoso"];

const [ticketPromedio, estado] = preomedioResultado;
if (estado === "Exitoso"){
    console.log("Ticket promedio por cliente: ", ticketPromedio);
}
console.log("Ticket promedio: ", ticketPromedio, " Estado: ", estado);

