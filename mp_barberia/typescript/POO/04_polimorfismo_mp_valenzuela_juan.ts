class BarberoBase {
    constructor(
        public nombre: string,
        protected energia: number
    ) {}

    obtenerEnergia(): number {
        return this.energia;
    }

    descansar(cantidad: number = 2000): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Descanso inválido");
        }
        this.energia += cantidad;
    }

    atenderServicio(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Consumo inválido");
        }
        if (cantidad > this.energia) {
            throw new Error("Energía insuficiente");
        }
        this.energia -= cantidad;
    }

    realizarServicio(): number {
        this.atenderServicio(500);
        return 12;
    }
}

class EspecialistaFade extends BarberoBase {
    constructor(energia: number) {
        super("Carlos Fade", energia);
    }

    perfiladoNavaja(): number {
        this.atenderServicio(1000);
        return 10;
    }

    override realizarServicio(): number {
        this.atenderServicio(4000);
        return 20;
    }
}

class EspecialistaBarba extends BarberoBase {
    constructor(energia: number) {
        super("Mateo Barba", energia);
    }

    ritualVapor(): number {
        this.atenderServicio(1500);
        return 15;
    }

    override realizarServicio(): number {
        this.atenderServicio(3000);
        return 16;
    }
}

const especialista1 = new EspecialistaFade(15000);
const especialista2 = new EspecialistaBarba(8000);
console.log(especialista1.realizarServicio());
console.log(especialista2.realizarServicio());
