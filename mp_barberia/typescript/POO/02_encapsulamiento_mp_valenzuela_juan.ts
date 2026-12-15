class MaquinaInalambrica {
    private bateria: number;
    private capacidadMaxima: number;

    constructor(bateria: number, capacidadMaxima: number) {
        if (
            !Number.isFinite(capacidadMaxima) ||
            capacidadMaxima <= 0 ||
            !Number.isFinite(bateria) ||
            bateria < 0 ||
            bateria > capacidadMaxima
        ) {
            throw new Error("Configuración de batería inválida");
        }
        this.capacidadMaxima = capacidadMaxima;
        this.bateria = bateria;
    }

    obtenerBateria(): number {
        return this.bateria;
    }

    cargarBateria(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("La cantidad a cargar debe ser mayor a 0");
        }
        if (this.bateria + cantidad > this.capacidadMaxima) {
            throw new Error("Capacidad máxima de batería superada");
        }
        this.bateria += cantidad;
    }

    usarBateria(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("La cantidad a consumir debe ser mayor a 0");
        }
        if (cantidad > this.bateria) {
            throw new Error("Batería insuficiente para el corte");
        }
        this.bateria -= cantidad;
    }
}

const maquinaPrincipal = new MaquinaInalambrica(10000, 15000);

try {
    maquinaPrincipal.cargarBateria(3000);
    maquinaPrincipal.usarBateria(4000);
    console.log(maquinaPrincipal.obtenerBateria());
} catch (error) {
    if (error instanceof Error) {
        console.error("Error:", error.message);
    }
}
