abstract class EstacionBarberia {
    constructor(
        public nombre: string,
        protected capacidadClientes: number,
        protected eficiencia: number
    ) {}

    abstract generarIngreso(horas: number): number;
    abstract calcularCostoInsumos(horas: number): number;

    mostrarInformacion(): void {
        console.log(`Estación: ${this.nombre}`);
        console.log(`Capacidad: ${this.capacidadClientes}`);
        console.log(`Eficiencia: ${this.eficiencia}%`);
    }
}

class EstacionCorte extends EstacionBarberia {
    override generarIngreso(horas: number): number {
        return horas * 30;
    }

    override calcularCostoInsumos(horas: number): number {
        return horas * 5;
    }
}

class EstacionBarba extends EstacionBarberia {
    override generarIngreso(horas: number): number {
        return horas * 25;
    }

    override calcularCostoInsumos(horas: number): number {
        return horas * 8;
    }
}

const estacionCorte = new EstacionCorte("Estación Corte Clásico", 12, 90);
const estacionBarba = new EstacionBarba("Estación Ritual de Barba", 8, 75);

estacionCorte.generarIngreso(8);
estacionCorte.calcularCostoInsumos(8);
estacionCorte.mostrarInformacion();

estacionBarba.generarIngreso(8);
estacionBarba.calcularCostoInsumos(8);
estacionBarba.mostrarInformacion();

const estacionVip = new EstacionBarba("Estación VIP Vlzz", 6, 95);
estacionVip.generarIngreso(8);
estacionVip.calcularCostoInsumos(8);
estacionVip.mostrarInformacion();
