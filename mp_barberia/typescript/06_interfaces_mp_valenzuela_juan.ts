type Barbero = {
  nombre: string;
  edad: number;
  correo: string;
  activo: boolean;
};

const barbero1: Barbero = {
  nombre: "Juan",
  edad: 30,
  correo: "juan.barbero@cortefino.com",
  activo: true
};
console.log("Barbero 1:", `${barbero1.nombre}`, `${barbero1.edad}`, `${barbero1.correo}`, `${barbero1.activo}`);

interface Servicio {
  id: number;
  nombre: string;
  precio: number;
  disponible: boolean;
}

const servicio1: Servicio = {
  id: 1,
  nombre: "Corte Degradado Fade",
  precio: 15,
  disponible: true
};
console.log("Servicio 1:", `${servicio1.nombre}`, `Precio: $${servicio1.precio}`, `Disponible: ${servicio1.disponible}`);

const servicio2: Servicio = {
  id: 2,
  nombre: "Ritual de Barba y Vapor",
  precio: 12,
  disponible: false
};
console.log("Servicio 2:", `${servicio2.nombre}`, `Precio: $${servicio2.precio}`, `Disponible: ${servicio2.disponible}`);

const servicios: Array<Servicio> = [servicio1, servicio2];
console.log("Arreglo de servicios:", servicios);
servicios.forEach((servicio) => {
    console.log(`Servicio: ${servicio.nombre}, Precio: $${servicio.precio}, Disponible: ${servicio.disponible}`);
});