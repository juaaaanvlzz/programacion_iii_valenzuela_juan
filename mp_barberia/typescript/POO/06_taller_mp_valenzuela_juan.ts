const citas = [
    {
        ticket: "BRB-1234",
        barbero: "Carlos",
        tipo: "corte",
        horas: 1,
        productos: 10
    },
    {
        ticket: "BRB-5678",
        barbero: "Mateo",
        tipo: "combo",
        horas: 2,
        productos: 25
    },
    {
        ticket: "BRB-9012",
        barbero: "Andres",
        tipo: "corte",
        horas: 1,
        productos: 5
    },
    {
        ticket: "BRB-3456",
        barbero: "Juan",
        tipo: "combo",
        horas: 3,
        productos: 40
    },
    {
        ticket: "BRB-7890",
        barbero: "Esteban",
        tipo: "barba",
        horas: 1,
        productos: 0
    }
];

class ServicioBarberia {
    public ticket: string;
    public barbero: string;
    public tipo: string;
    public horas: number;
    public productos: number;

    constructor(
        ticket: string,
        barbero: string,
        tipo: string,
        horas: number,
        productos: number
    ) {
        this.ticket = ticket;
        this.barbero = barbero;
        this.tipo = tipo;
        this.horas = horas;
        this.productos = productos;
    }

    calcularManoObra(): number {
        let tarifa: number = 0;
        switch (this.tipo) {
            case "corte":
                tarifa = 15;
                break;
            case "combo":
                tarifa = 25;
                break;
            case "barba":
                tarifa = 12;
                break;
            default:
                throw new Error("Servicio de barbería no válido");
        }

        return this.horas * tarifa;
    }

    calcularSubtotal(): number {
        return this.productos + this.calcularManoObra();
    }

    calculaDescuento(): number {
        const subtotal = this.calcularSubtotal();
        if (subtotal >= 100) {
            return subtotal * 0.15;
        } else if (subtotal >= 50) {
            return subtotal * 0.1;
        } else {
            return 0;
        }
    }

    calcularIva(): number {
        const baseImponible = this.calcularSubtotal() - this.calculaDescuento();
        return baseImponible * 0.15;
    }

    calcularTotal(): number {
        return this.calcularSubtotal() - this.calculaDescuento() + this.calcularIva();
    }
}

const ordenes: ServicioBarberia[] = citas.map(
    (cita) => new ServicioBarberia(
        cita.ticket,
        cita.barbero,
        cita.tipo,
        cita.horas,
        cita.productos
    )
);

const facturas = ordenes.map((orden) => ({
    ticket: orden.ticket,
    barbero: orden.barbero,
    productos: orden.productos,
    manoObra: orden.calcularManoObra(),
    subTotal: orden.calcularSubtotal(),
    descuento: orden.calculaDescuento(),
    iva: orden.calcularIva(),
    total: orden.calcularTotal()
}));

console.table(facturas);
let contador: number = 1;
let totalFacturasFor: number = 0;
let objetoMayor: any = null;

for (let factura of facturas) {
    console.log("Número: ", contador);
    console.log("Ticket: ", factura.ticket);
    console.log("Barbero: ", factura.barbero);
    console.log("Productos: ", factura.productos);
    console.log("Mano de Obra: ", factura.manoObra);
    console.log("SubTotal: ", factura.subTotal);
    console.log("Descuento: ", factura.descuento);
    console.log("IVA: ", factura.iva);
    console.log("Total: ", factura.total);
    contador++;
    totalFacturasFor += factura.total;
    if ((objetoMayor && factura.total > objetoMayor.total) || !objetoMayor) {
        objetoMayor = factura;
    }
}

const totalFacturas = facturas.reduce((acumulador, factura) => acumulador + factura.total, 0);
console.log("Total Facturas: ", totalFacturas.toFixed(2));
console.log("Total de Facturas con el For: ", totalFacturasFor.toFixed(2));

const promedioFacturacion: number = totalFacturas / facturas.length;
console.log(`Promedio de facturas: ${promedioFacturacion.toFixed(2)}`);
console.log("Promedio de facturas: " + promedioFacturacion.toFixed(2));
console.log("Promedio de facturas: ", promedioFacturacion.toFixed(2));

const mayorFactura = facturas.reduce((mayor, actual) => {
    if (actual.total > mayor.total) {
        return actual;
    } else {
        return mayor;
    }
});

console.log("Factura con mayor Monto: Ticket: ", mayorFactura.ticket, "Barbero: ", mayorFactura.barbero);
console.log("Factura con mayor Monto for: Ticket: ", objetoMayor.ticket, "Barbero: ", objetoMayor.barbero);

let contadorCorte: number = 0;
let contadorCombo: number = 0;
let contadorBarba: number = 0;

for (let cita of citas) {
    if (cita.tipo === "corte") {
        contadorCorte++;
    } else if (cita.tipo === "combo") {
        contadorCombo++;
    } else if (cita.tipo === "barba") {
        contadorBarba++;
    }
}

console.log("Contador Barba", contadorBarba);
console.log("Contador Corte", contadorCorte);
console.log("Contador Combo", contadorCombo);

const clientesDescuentos: any[] = facturas.filter((factura) => factura.descuento > 0);
const reporteDescuento: any[] = clientesDescuentos.map(
    (factura) => ({
        ticket: factura.ticket,
        barbero: factura.barbero,
        descuento: factura.descuento
    })
);

console.table(reporteDescuento);
