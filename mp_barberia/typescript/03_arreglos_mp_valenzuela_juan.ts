const turnos: number[]= [1,2,3,4,5];
console.log(`Arreglo con turnos: ${turnos}`);

const barberos: string[]= ["Juan", "Esteban", "Valenzuela"];
console.log(`Arreglo con nuestros barberos ${barberos}`);

const sillasDisponibles: boolean[] = [true, true, false];
console.log(`Arreglo con las sillas disponibles en nuestra barberia: ${sillasDisponibles}`);

// mostrar arreglos de forma individual
console.log("El primer turno es: ", turnos[0]);
console.log("El segundo barbero es: ", barberos[1]);

// modifcar un arreglo 
turnos[2]= 50;
console.log("Turno modificado a :", turnos);

// añadir un nuevo elemento a un arreglo con push
barberos.push("Encalada");
console.log("Arreglo de barberos con nuevo integrante", barberos);

// .pop elimina el ultimo registro de un arreglo
sillasDisponibles.pop();
console.log("Arreglo de sillas disponible modificada: ", sillasDisponibles);

console.log("La longitud del arreglo de turnos  es: ", turnos.length);
console.log("La longitud del arreglo de barbeos es: ", barberos.length);
console.log("La longitud del arreglo de sillas disponibles es de: ", sillasDisponibles.length);

type Servicios = {
    id: number,
    nombre: string,
    precio: number,
    disponible: boolean;
};

const catalogo: Servicios[] = [
    {
        id: 1,
        nombre: "Corte clasico",
        precio: 15,
        disponible: true 
    },
    {
        id: 2,
        nombre: "Corte moderno",
        precio: 20,
        disponible: true 
    },
    {
        id: 3,
        nombre: "Corte escolar",
        precio: 10,
        disponible: false 
    }
];

console.log("Nuestro catalogo es: ", catalogo );

const catalogoAlternativo: Array<Servicios> = [
    {
        id: 1,
        nombre: "Corte clasico 2",
        precio: 17.50,
        disponible: true 
    },
    {
        id: 2,
        nombre: "Corte clasico 3",
        precio: 15.25,
        disponible: false 
    }
];

console.log("Catalogo alternativo: ", catalogoAlternativo);

console.log("El primer servicio es: ", catalogo[0]);
console.log("El Nombre del primer servicio es: ", catalogo[0]?.nombre);
console.log("El precio del segundo corte es de: ", catalogo[1]?.precio);

const serviciosDisponibles = catalogo.filter(servicio => servicio.disponible);
console.log("Servicios disponibles: ", serviciosDisponibles);

const serviciosNombres = catalogo.filter(servicio => servicio.nombre);
console.log("El nombre de nuestros servicios son: ", serviciosNombres);