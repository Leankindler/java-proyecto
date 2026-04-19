   const prompt = require ("prompt-sync")({ sigint: true});
   // array para almacenar las tarea
   let tareas = []
   let categoriasNombres = [
    "Trabajo",
    "Personal",
   ];

   // funcion que muestra todas las categorias
   function mostrarTodasLasCategorias(){
    console.log("Categorias Existentes: ");
    categoriasNombres.forEach(Function(categoria, indice){
        console.log(indice + ":" + categoria);

    });
   }
   
   // funcion que sirve para cargar nuevas categorias
   function agregarNuevasCategoriaPorElUsuario(nombreCategoria){
    categoriasNombres.push(nombreCategoria);
    console.log("categoria" + nombreCategoria + "agregada correctamente!")
   }

   // funcion para agregar una nueva tarea al array
   function agregarTarea(nombreRecibido, fechaLimiteRecibida = null) {

    mostrarTodasLasCategorias();

    let numeroCategoria = parseInt(prompt("Ingrese el numero de la categoria para la nueva tarea: "));
    if(numeroCategoria >= 0 && numeroCategoria < categoriasNombres.length){

        tareas.push({ nombre : nombreRecibido , completada : false , fechaLimite : fechaLimiteRecibida, categoria});
        console.log("Tarea agregada con exito!");
    }else{
        console.log("Numero de categoria incorrecto");
    }

    
   }

   // Eliminar una tarea
   function eliminarTarea(indice) {
    
    if (indice >= 0 && indice < tareas.length) {
        tareas.splice(indice, 1);
        console.log("trea eliminada correctamente");
    } else {
        console.log("Indice de tarea invalido");
    }

   }

   // Funcion para marcar tarea como completada
   function completarTarea(indice) {
    
    if (indice >=0 && indice < tarea.length) {
        tareas[indice].completada = true;
        console.log("Tarea marcada como correcta!");
    } else {
        console.log("indice de tarea invalido");
        
    }
   }

   // Funcion para modificar una tarea especifica
   function modificarTarea(indice, nuevoNombre, nuevaFechaLimite = null, nuevoNumeroCategoria) {
    
    if (indice >= 0 && indice < tareas.length) {
       tareas[indice].nombre = nuevoNombre !== undefined ? nuevoNombre : tareas[indice].nombre;
       tareas[indice].fechaLimite = nuevaFechaLimite !== undefined ? nuevaFechaLimite : tareas[indice].fechaLimite;
       tareas[indice].categoria = nuevoNumeroCategoria !== undefined ? nuevoNumeroCategoria : tarea[indice].categoria;
       console.log("modificacion correcta!");
    }else{
        console.log("Indice de tareae invalido");
    }
   }

   //funcion que filtra tareas por categoria
   function filtrarTareasPorCategoria(numeroCategoria){
    let tareaFiltradas = tareas.filter(function(tarea){
        return tarea.categoria === numeroCategoria
    });
    return tareasFiltradas;
   }

   // funcion que muestra cantidad de tareas completadas
   function contraTareasCompletadasPorCategoria(numeroCategoria){

    let tareasCategoria = filtrarTareasPorCategoria(numeroCategoria);
    let tareasCompletadas = tareasCategoria.reduce(function(contador, tarea){
        return tarea.completada ? contador + 1 : contador;
    }, 0);

    let tareasEnTotal = tareasCategoria.length;

    console.log("Tareas completadas de la categoria " + numeroCategori + ":" + tareasCompletadas + "de" + tareasEnTotal + "tareas!");

   }

   //funcion para mostrar todas las tareas no completadas
   function mostrarTareasNoCompletadas(){
    console.log("Tareas no completadas: ");
    tareas.forEach(funtion(tarea){
        if(!tarea.completada){
            console.log("- Nombre:" + tarea.nombre + ", Categoria: " + categoriasNombres[tareas.categoria]);
        }
    });
   }


   // Funcion para mostrar el menu de opciones
   function mostrarMenu() {
    console.log("--- Menu ---");
    console.log("1. Agregar tarea");
    console.log("2. Eliminar tarea");
    console.log("3. Marcar tarea como completad");
    console.log("4. Modificar una tarea");
    console.log("5. Mostrar todas las tareas");
    console.log("6. Ver todas las categorias");
    console.log("7. Agregar una nueva categoria");
    console.log("8. Filtrar tareas por categoria");
    console.log("9. Visualizar cantidad de tareas completadas por categoria: ")
    console.log("10. Visualizar todas las tareas no completadas")
    console.log("0. Salir");
   }

   // Funcion para intereactuar con el usuario
   function interactuarConUsuario() {
    let opcion = -1;

    while (opcion != 0) {
        mostrarMenu();
        opcion = parseInt(prompt("Ingrese la opcion seleccionada: "))

        switch (opcion) {
            case 1:
                let nombreTareaNueva = prompt("Ingrese el nombre de la tarea a cargar: ")
                agregarTarea(nombreTareaNueva);
                break;

            case 2:
                let indiceAEliminar = parseInt(prompt("Ingrese el indice de la tarea a eliminar: "))
                eliminarTarea(indiceAEliminar);
                break;

            case 3:
                let indiceACompletar = parseInt(prompt("Ingrese el indice de la tarea a completar: "))
                completarTarea(indiceACompletar);
                break;

            case 4:
                let indice = parseInt(prompt("infrese el indice a modificar: "))
               
                if(indice >= 0 && indice < tareas.length){

                    let opcion = parseInt(prompt("¿Que propiedad desea modificar? 1. Para modificar el nombre. 2. Para modificar la fecha limite, 3. Numero de categoria"))

                    switch (Option) {
                        case 1:
                            let nombreNombre = prompt("Inglrese el nombre de la tarea: ")
                            modificarTarea(indice, nombreNombre);
                            break;
                        
                        case 2:
                            let nuevaFechaLimite = prompt("Ingrese nueva fecha limite para su tarea: ")
                            modificarTarea(indice, undefine, nuevaFechaLimite);
                            break;

                        case 3:
                            let nuevoNumDeCategoria = parseInt
                        (prompt("Ingrese el nuevo numero de categoria: "))
                            if(nuevoNumDeCategoria >= 0 && nuevoNumDeCategoria < categoriasNombres.length)
                                modificarTarea(indice, undefined, undefined, nuevoNumDeCategoria);
                            break;
                    }


                }else{
                    console.log("Indice de tareas incorrecto!")
                }

                break;

            case 5:
               console.log("--- LISTA DE TAREAS ---");
               console.log(tareas);
                break;
            
             case 6:
               mostrarTodasLasCategorias();
                break;

             case 7:
               let nuevaCategoria = prompt("Ingrese el nombre de la nueva categoria a ingresar: ")
               agregarNuevasCategoriaPorElUsuario(nuevaCategoria);
                break;
            
            case 8:
                mostrarTodasLasCategorias();
                let nroCategoria = parseInt(prompt("Ingrese el numero de la categoria a filtrar: "));
                let tareasCategoria = filtrarTareasPorCategoria(nroCategoria);

                console.log("Tareas de la categoria seleccionada: ");
                console.log(tareasCategoria);
                break;
        
            case 9:
                mostrarTodasLasCategorias();
                let nroCateg = parseInt(prompt("Ingrese el numero de categoria a visualizar: "));
                contraTareasCompletadasPorCategoria(nroCateg);
                break;
            
            case 10:
                mostrarTareasNoCompletadas();
                break;
            default:
                console.log("Opcion invalida!");
                
                break;
        }
    }
   }

   interactuarConUsuario()