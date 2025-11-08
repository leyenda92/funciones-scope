// Sistema de gestion de tareas con closures
function crearGestorTareas() {
  let tareas = [];
  let idCounter = 1;

  return {
    agregar: function(titulo, ...etiquetas) {
      const tarea = {
        id: idCounter++,
        titulo: titulo,
        completada: false,
        etiquetas: etiquetas,
        fechaCreacion: new Date().toLocaleString()
      };
      
      tareas.push(tarea);
      console.log(`Tarea agregada: ${titulo} (ID: ${tarea.id})`);
      return tarea.id;
    },

    completar: function(id) {
      const tarea = tareas.find(t => t.id === id);
      
      if (!tarea) {
        console.log(`Error: Tarea ${id} no encontrada`);
        return false;
      }
      
      tarea.completada = true;
      console.log(`Tarea ${id} marcada como completada`);
      return true;
    },

    eliminar: function(id) {
      const index = tareas.findIndex(t => t.id === id);
      
      if (index === -1) {
        console.log(`Error: Tarea ${id} no encontrada`);
        return false;
      }
      
      const eliminada = tareas.splice(index, 1)[0];
      console.log(`Tarea ${id} eliminada: ${eliminada.titulo}`);
      return true;
    },

    filtrar: function(estado) {
      switch(estado) {
        case "completadas":
          return tareas.filter(t => t.completada);
        case "pendientes":
          return tareas.filter(t => !t.completada);
        case "todas":
        default:
          return [...tareas];
      }
    },

    buscarPorEtiqueta: function(etiqueta) {
      return tareas.filter(t => t.etiquetas.includes(etiqueta));
    },

    obtenerEstadisticas: () => {
      const total = tareas.length;
      const completadas = tareas.filter(t => t.completada).length;
      const pendientes = total - completadas;
      const porcentaje = total > 0 ? ((completadas / total) * 100).toFixed(1) : 0;

      return {
        total,
        completadas,
        pendientes,
        porcentajeCompletado: porcentaje
      };
    },

    listar: function() {
      if (tareas.length === 0) {
        console.log("No hay tareas");
        return;
      }

      console.log("\n=== LISTA DE TAREAS ===");
      tareas.forEach(t => {
        const estado = t.completada ? "[X]" : "[ ]";
        const etiquetas = t.etiquetas.length > 0 ? ` #${t.etiquetas.join(" #")}` : "";
        console.log(`${estado} ${t.id}. ${t.titulo}${etiquetas}`);
      });
    }
  };
}

// Pruebas del sistema
console.log("=== SISTEMA DE GESTION DE TAREAS ===\n");
const gestor = crearGestorTareas();

// Agregar tareas
console.log("--- Agregando tareas ---");
gestor.agregar("Estudiar JavaScript", "estudio", "urgente");
gestor.agregar("Hacer ejercicio", "salud");
gestor.agregar("Comprar comida", "hogar", "urgente");
gestor.agregar("Llamar al dentista", "salud");
gestor.agregar("Terminar proyecto", "trabajo", "urgente");
// Listar todas
gestor.listar();

// Completar alguna tarea
console.log("\n--- Completando tareas ---");
gestor.completar(1);
gestor.completar(3);
gestor.completar(10); // No existe
// Listar despues de completar
gestor.listar();

// Filtrar estado
console.log("\n--- Tareas completadas ---");
const completadas = gestor.filtrar("completadas");
completadas.forEach(t => console.log(`- ${t.titulo}`));
console.log("\n--- Tareas pendientes ---");
const pendientes = gestor.filtrar("pendientes");
pendientes.forEach(t => console.log(`- ${t.titulo}`));

// Buscar etiqueta
console.log("\n--- Tareas urgentes ---");
const urgentes = gestor.buscarPorEtiqueta("urgente");
urgentes.forEach(t => console.log(`- ${t.titulo} [${t.completada ? "Completada" : "Pendiente"}]`));
console.log("\n--- Tareas de salud ---");
const salud = gestor.buscarPorEtiqueta("salud");
salud.forEach(t => console.log(`- ${t.titulo}`));

// Eliminar tarea
console.log("\n--- Eliminando tarea ---");
gestor.eliminar(2);
gestor.listar();

// Estadisticas
console.log("\n--- Estadisticas ---");
const stats = gestor.obtenerEstadisticas();
console.log(`Total: ${stats.total}`);
console.log(`Completadas: ${stats.completadas}`);
console.log(`Pendientes: ${stats.pendientes}`);
console.log(`Progreso: ${stats.porcentajeCompletado}%`);

// Demostracion de privacidad del closure
console.log("\n--- Intentando acceder al estado privado ---");
console.log("gestor.tareas:", gestor.tareas); // indefinido
console.log("El array de tareas es privado y solo accesible mediante los metodos publicos");
