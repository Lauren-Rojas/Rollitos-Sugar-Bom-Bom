"use strict";

function enviar(){

    const nom = document.getElementById("nombre").value;
    const ced = document.getElementById("cedula").value;

    const rollito = document.getElementById("tipo-rollito").value;
    const toppings = document.getElementById("toppings").value;
    const formato = document.getElementById("formato").value;
    const cantidad = document.getElementById("cantidad").value;
    const envio = document.getElementById("tipo-envio").value;

    const resumen = document.getElementById("resumen");

    if (nom ==="" ||ced ==="" ||rollito ==="" ||toppings ==="" ||formato ==="" ||cantidad ==="" ||envio ===""){
        alert("¡Por favor no dejar espacios en blanco!")
        return;
    }

    let precioRollo = 0;
    let precioTopping = 0;
    let precioPaquete = 0;

    switch(rollito){
        case "Clásico":
        precioRollo = 3000;
        break;
        case "Chocolate":
        precioRollo = 3500;
        break;
        case "Manzana":
        precioRollo = 2500;
        break;
        case "Red Velvet":
        precioRollo = 3200;
        break;
    }

    switch(toppings){
        case "Glaseado de vainilla":
        precioTopping = 300;
        break;
        case "Queso crema":
        precioTopping = 400;
        break;
        case "Frutas":
        precioTopping = 200;
        break;
        case "Glaseado de chocolate":
        precioTopping = 500;
        break;
    }

    switch(formato){
        case "Individual":
        precioPaquete = 0;
        break;
        case "Paquete de 6":
        precioPaquete = (precioRollo + precioTopping) * 5;
        break;
        case "Paquete de 12":
        precioPaquete = (precioRollo + precioTopping) * 11;
        break;
    }

    let total = (precioRollo + precioTopping + precioPaquete) * cantidad;

 
        resumen.innerHTML =
            `Su nombre es: ${nom} <br>Su cedula es: ${ced} <br>Su sabor de rollito es: ${rollito} <br>Su seleccion de topping fue: ${toppings}
            <br>Su seleccion de formato fue: ${formato}<br>Ademas la cantidad seleccionada es: ${cantidad} <br>Y deseas un envio:${envio}<br> Su total es de:${total}`;
           
}

