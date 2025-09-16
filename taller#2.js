// 1 Tipo de variables
let Nombre = "Angy Ariza";
let edad = 23;
let megustaprogramacion = true;

console.log("Nombre:", Nombre);
console.log("Edad:", edad);
console.log("Te Gusta la programación?:", megustaprogramacion);   

// 2 Diferencias entre let, const y var
//let
let ciudad = "Cucuta";
console.log("Ciudad inicial:", ciudad);

ciudad = "Bucaramanga";
console.log("Ciudad cambiada:", ciudad);

//const
const pais = "Colombia";
console.log("País inicial:", pais);

// Si intento cambiar el pais me da error
// pais = "Alemania"; 
// console.log("País cambiado:", pais);

//var
var color = "morado";
console.log("Color inicial:", color);

{
   var color = "blanco";
   console.log("Color dentro del bloque:", color);
}
console.log("Color fuera del bloque:", color);

// Cuando use let, note que la variable se puede cambiar su valor sin problema en consola vi primero "Cucuta" y luego "Bucaramanga" Respeta el bloque en el que se declara

// parte 2
// 3 Condicionales
let años = 20;

if (años >= 18) {
   console.log("Eres mayor de edad");
} else {
   console.log("Eres menor de edad");
}

// 4 switch
// Declaramos la variable con un día de la semana
let dia = "lunes";

switch (dia) {
    case "lunes":
        console.log("Es lunes, inicio de semana");
        break;

    case "viernes":
        console.log("Es viernes, casi fin de semana");
        break;

    case "sábado":
    case "domingo":
        console.log("Es sábado o domingo, fin de semana");
        break;

    default:
        console.log("Es un día entre semana");
}

// parte 3 
// 5 ciclo for
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// 6 ciclo while
let numero = 5;

let i = 1;
while (i <= numero) {
    console.log("Hola");
    i++;
}

