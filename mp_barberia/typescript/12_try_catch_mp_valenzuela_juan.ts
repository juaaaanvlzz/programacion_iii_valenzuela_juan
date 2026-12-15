console.log("Iniciando sistema de citas de Barbería Vlzz...");
try {
    const lectura = '{"barbero": }';
    const datos = JSON.parse(lectura);
    console.log("Datos de cita leídos correctamente:", datos);
} catch (error) {
    console.error("Error al leer los datos de la cita:", error);
} finally {
    console.log("Finalizando sistema de citas de Barbería Vlzz...");
}
console.log("Sistema de citas finalizado.");
