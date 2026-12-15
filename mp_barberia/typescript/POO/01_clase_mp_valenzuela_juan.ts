class MaquinaBarberia {
    nombre: string;
    bateria: number;

    constructor(nombre: string, bateria: number) {
        this.nombre = nombre;
        this.bateria = bateria;
    }

    realizarCorte(consumo: number, reserva: number): void {
        if (consumo > this.bateria) {
            throw new Error("El consumo no puede ser mayor que la batería disponible");
        }
        this.bateria -= consumo + reserva;
        console.log(`${this.nombre} ha realizado el corte. Batería restante: ${this.bateria}`);
    }
}

const wahlMagic = new MaquinaBarberia("Wahl Magic Clip", 7000);
const babylissPro = new MaquinaBarberia("BaBylissPRO Gold", 5000);
const andisMaster = new MaquinaBarberia("Andis Master", 6000);

console.log("Nombre de la máquina:", wahlMagic.nombre);
console.log("Batería máquina:", wahlMagic.bateria);

wahlMagic.realizarCorte(3000, 1000);

class SillaBarberia {
    codigo: string;
    cargaBateria: number;
    temperaturaMotor: number;
    barbero?: string | null;

    constructor(
        codigo: string,
        cargaBateria: number = 40,
        temperaturaMotor: number = 48,
        barbero?: string
    ) {
        this.codigo = codigo;
        this.cargaBateria = cargaBateria;
        this.temperaturaMotor = temperaturaMotor;
        this.barbero = barbero ?? null;
    }

    puedeAtender(): void {
        if (this.cargaBateria > 80 && this.temperaturaMotor < 50) {
            console.log("Estación preparada para atender");
        }
    }

    obtenerBarbero(): string {
        return this.barbero ?? "Sin barbero asignado";
    }
}

const silla1 = new SillaBarberia("Silla-01", 100, 45, "Carlos");
silla1.puedeAtender();
console.log(silla1.obtenerBarbero());

const silla2 = new SillaBarberia("Silla-02");
silla2.puedeAtender();
console.log(silla2.obtenerBarbero());
