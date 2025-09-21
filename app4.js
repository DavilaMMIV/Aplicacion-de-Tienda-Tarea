//Aplicacion

var productos = [
    {nombre: `camisa`, precio: 300},
    {nombre: `pantalon`, precio: 500},
    {nombre: `zapatos`, precio: 400},
    {nombre: `sombrero`, precio: 200}
];

var carrito = []

//Menu
function mostrarMenu (){
    var menu = "Seleccioneel producto que quiera agregar al carrito:\n";
    for(var i = 0; i < productos.length; i++){
        menu += (i + 1) + "." + productos[i].nombre + " -$" + productos[i].precio + "\n";
    }

    menu += (productos.length + 1) + ". Ver Carrito y Total\n";
    menu += (productos.length + 2) + ". Eliminar productos del carrito\n";
    menu += (productos.length + 3) + ". Actualizar cantidad del carrito\n";
    menu += (productos.length + 4) + ". Menu  de administrador\n";
    menu += (productos.length + 5) + ". Salir\n";

    return menu;
}

//Menu del Administrador
function menuAdministrador (){
    var opcion;
        do{
            opcion = prompt(
                "Menu del administrador:\n"+
                "1. Agregar producto:\n"+
                "2. Modificar producto:\n"+
                "3. Eliminar prodcuto:\n"+
                "4. Ver lista de productos:\n"+
                "5. Salir del menu de administrador"
            );
            opcion = Number(opcion);

            if(opcion === 1){
                var nombre = prompt("Ingrese el nombre del nuevo producto: ");
                var precio = prompt("Ingrese el precio: ");
                productos.push({nombre, precio});
                console.log("El nuevo producto a sido agregago correctamente.");
            }else if(opcion === 2){
                for(var i = 0;i < productos.length;i++){
                    console.log((i+1) + ". " + productos[i].nombre + " - $" + productos[1].precio);
                }
                var index = Number(prompt("Ingrese el producto a modificar:"))-1;
                if(index >= 0 && index < productos.length){
                    productos[index].nombre = prompt("Nuevo nombre:");
                    productos[index].precio = Number(prompt("Nuevo precio:"));
                    console.log("Producto modificado.");
                }
            }else if (opcion === 3){
                for(var i = 0; i < productos.length; i++){
                console.log((i+1) + ". " + productos[i].nombre + " - $" + productos[i].precio);
                }
                var index = Number(prompt("Ingrese el numero del producto a eliminar"))-1;
                 if(index >= 0 && index < productos.length){
                    var eliminado = productos.splice(index, 1);
                    console.log("Producto " + eliminado[0].nombre + " eliminado.");
                }
            }else if (opcion === 4){
                console.log("Lista de prodcutos agregados:");
                for(var i = 0;i < productos[i].length;i++){
                    console.log((i+1)+ ". " + productos[i].nombre + " - $" + productos[i].precio);
                }
            }
        }while(opcion !== 5);
        return;

    }

//Agregar al carrito 
function agregarAlCarrito(index){
    var productoSeleccionado = productos[index];
    var existe = carrito.find(item => item.nombre === productoSeleccionado.nombre);
    
    if(existe){
        existe.cantidad += 1;
    } else {
        carrito.push({...productoSeleccionado, cantidad: 1});
    }
    console.log("Producto " + productoSeleccionado.nombre + " agregado al carrito.");
}


//Eliminar del carrito
function eliminarDelCarrito(index){
    if(index >= 0 && index < carrito.length){
        var eliminado = carrito.splice(index, 1)[0];
        console.log("Producto " + eliminado.nombre + " eliminado del carrito.");
    } else {
        console.log("Índice inválido, no se pudo eliminar el producto.");
    }
}


//Actualizar cantidad de un producto en el carrito
function actualizarCantidad(index, nuevaCantidad){
    if(index >= 0 && index < carrito.length){
        if(nuevaCantidad <= 0){
            eliminarDelCarrito(index); // si ponen 0, se elimina
        } else {
            carrito[index].cantidad = nuevaCantidad;
            console.log("La cantidad de " + carrito[index].nombre + " actualizada a " + nuevaCantidad);
        }
    } else {
        console.log("Índice inválido.");
    }
}

//Mostrar carrito y total
function mostrarCarritoYTotal(){
    if(carrito.length == 0){
        console.log("El carrito está vacío.");
    } else {
        var mensajeCarrito = "Carrito de compras:\n";
        var total = 0;
        for(var i = 0; i < carrito.length; i++){
            mensajeCarrito += (i + 1) + ". " + carrito[i].nombre + " - $" + carrito[i].precio + " x" + carrito[i].cantidad + "\n";
            total += carrito[i].precio * carrito[i].cantidad;
        }
        mensajeCarrito += "\nTotal: $" + total;
        console.log(mensajeCarrito);
    }
}


//Bucle de la tienda
var opcion;
do {
    opcion = prompt(mostrarMenu());
    opcion = Number(opcion);

    if (opcion >= 1 && opcion <= productos.length) {
        agregarAlCarrito(opcion - 1);

    } else if (opcion === productos.length + 1) {
        mostrarCarritoYTotal();

    } else if (opcion === productos.length + 2) {
        mostrarCarritoYTotal();
        var eliminar = Number(prompt("Ingrese el número del producto a eliminar:")) - 1;
        eliminarDelCarrito(eliminar);

    } else if (opcion === productos.length + 3) {
        mostrarCarritoYTotal();
        var actualizar = Number(prompt("Ingrese el número del producto a actualizar:")) - 1;
        var nuevaCantidad = Number(prompt("Ingrese la nueva cantidad:"));
        actualizarCantidad(actualizar, nuevaCantidad);

    } else if (opcion === productos.length + 4) {
        menuAdministrador();
    }
} while(opcion !== productos.length + 5);

console.log("Gracias por visitar la tienda.");





