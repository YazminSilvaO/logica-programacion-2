//Agregue html, pero lo corri con prompt sync en la terminal de VSC


const prompt = require('prompt-sync')();

let gradosC 
let gradosF
let gradosK

gradosC = prompt("Introduce los grados celsius que quieras convertir: ")

gradosC = parseFloat(gradosC);

gradosF = (gradosC *1.8) + 32
gradosK = (gradosC + 273.15)

console.log( gradosC+"°C" + " son iguales a " + gradosF+"°F" + " y " +gradosK+"°K")