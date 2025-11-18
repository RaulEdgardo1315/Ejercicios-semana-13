//Calculo de area

import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function calcularArea(base, altura){
    let calculo = parseFloat(base * altura);
    return calculo;
}

rl.question('Ingrese la base del rectangulo: ', Base => {
    rl.question('Ingrese la altura del rectangulo: ', Altura => {

        let result = calcularArea(Base, Altura);
        console.log(`El area del rectangulo es: ${result}`);

        rl.close();
    });
});

//Calculo de descuento
import readline from 'readline'

constrl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});

function calcularDescuento(precio,descuento){
    precio= parseFloat(precio);
    descuento = parseFloat(descuento);

    let des= precio* descuento;

    let totalPagar = precio - des;

    console.log(`El descuento del producto obtenido es de $: ${des} \n Total a pagar es de $: ${totalPagar}`)
}

rl.question('Ingrese el precio del producto: ', precio=>{
    rl.question('Ingrese el descuento a aplicar, expresado en decimales Ej: 0.20 para el 20%: ', desc=>{
        calcularDescuento(precio,desc);
        rl.close();
    })
})

//Saludo
import readline from 'readline'

constrl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function saludar(nombre){
    console.log(`Hola ${nombre}, bienvenido a JavaScript`);
}

let resta = (n1, n2) => {
    let res = n1 - n2;
    return res;
}

rl.question("Ingrese su nombre para saludarlo: ", (nom) => {
    rl.question("Ingrese el primer numero: ", (num1) => {
        rl.question("Ingrese el numero dos: ", (num2) => {
            saludar(nom);
            console.log('La resta de ambos números es: ', resta(num1, num2));
            rl.close();
        });
    });
});