const numeros: number[] = [1, 2, 3, 4, 5];
console.log(`Arreglo de números: ${numeros}`);

const nombres: string[] = ["Juan", "María", "Pedro"];
console.log(`Arreglo de nombres: ${nombres}`);

const booleanos: boolean[] = [true, false, true];
console.log(`Arreglo de booleanos: ${booleanos}`);

//Accedienndo a elementos de un arreglo
console.log("Primer numero", numeros[0]);
console.log("Segundo nombre", nombres[1]);

//Modificando elementos de un arreglo
numeros[2] = 10;
console.log(`Arreglo de números modificado: ${numeros}`);

//Incluirndo elementos a un arreglo
nombres.push("Ana");
console.log(`Arreglo de nombres modificado: ${nombres}`);

//Eliminando elementos de un arreglo
booleanos.pop();
console.log(`Arreglo de booleanos modificado: ${booleanos}`);

//longitud de un arreglo
console.log(`Longitud del arreglo de números: ${numeros.length}`);
console.log(`Longitud del arreglo de nombres: ${nombres.length}`);
console.log(`Longitud del arreglo de booleanos: ${booleanos.length}`);

type producto = {
    id: number;
    nombre: string;
    precio: number;
    disponible: boolean;
}

const catalogo: producto[] = [
    {
        id: 1,
        nombre: "Laptop",
        precio: 1000,
        disponible: true
    },
    {
        id: 2,
        nombre: "Mouse",
        precio: 25,
        disponible: false
    }
];

console.log("Catalogo de productos:", catalogo);

const catalogo: Array<producto> = [
    {
        id: 1,
        nombre: "Laptop",
        precio: 1000,
        disponible: true
    },
    {
        id: 2,
        nombre: "Mouse",
        precio: 25,
        disponible: false
    }
];

console.log("Catalogo de productos:", catalogo);

//accediendo a elementos de un arreglo de objetos
console.log("Primer producto:", catalogo[0]);
console.log("Nombre del primer producto:", catalogo[0].nombre);
console.log("Precio del segundo producto:", catalogo[1].precio);

//filtrando elementos de un arreglo de objetos
const productosDisponibles = catalogo.filter(producto => producto.disponible);
console.log("Productos disponibles:", productosDisponibles);

//mapear elementos de un arreglo de objetos
const nombresProductos = catalogo.map(producto => producto.nombre);
console.log("Nombres de los productos:", nombresProductos);