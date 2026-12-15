class BarberoProfesional {
    constructor(
        public nombre: string,
        protected energia: number
    ) {}

    obtenerEnergia(): number {
        return this.energia;
    }

    descansar(cantidad: number = 2000): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Tiempo de descanso inválido");
        }
        this.energia += cantidad;
    }

    atenderServicio(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Consumo de energía inválido");
        }
        if (cantidad > this.energia) {
            throw new Error("Energía insuficiente para atender");
        }
        this.energia -= cantidad;
    }
}

class BarberoFade extends BarberoProfesional {
    constructor(energia: number) {
        super("Carlos Fade", energia);
    }

    corteDegradado(): number {
        const consumo = 3200;
        this.atenderServicio(consumo);
        return 18;
    }

    perfiladoNavaja(): number {
        this.atenderServicio(1000);
        return 10;
    }
}

class BarberoBarba extends BarberoProfesional {
    constructor(energia: number) {
        super("Mateo Barba", energia);
    }

    ritualToallaCaliente(): number {
        this.atenderServicio(1500);
        return 15;
    }
}

const barbero1 = new BarberoFade(15000);
const barbero2 = new BarberoBarba(8000);

console.log(barbero1.corteDegradado());
console.log(barbero2.ritualToallaCaliente());
