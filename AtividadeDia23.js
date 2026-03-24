const prompt = require("prompt-sync")();


// dia 23 03 2026 
// exercicio 1: Criar uma função chamada saudacao que exiba no console "Olá seja bem vindo!"

// saudacao();

// function saudacao() {
//     console.log("Olá seja bem vindo!")
// }


///////////////////////////////////////////////////////////////////////////////////////
// exercicio 2 : Crie uma função chamada mostrarNome que receba um nome como parâmetro e exiba "Olá, [nome]"

// let nome = prompt("digite seu nome :")
// exibir();
// function exibir() {
// console.log("Olá " + nome)
// }    

//  exercicio 3 :  Crie uma função soma que receba dois números e retorne a soma.

// let N1 =Number(prompt("digite o 1º numero :"));
// let N2 =Number(prompt("digite o 1º numero :"));
// soma();
// function soma() {
//     console.log("\nA soma dos numeros é : " + (N1+N2) )
// }

// exercicio 4: Crie uma função dobro que receba um número e retorne o dobro.

// let Num1 = Number(prompt("digite o numero :"));
// dobro();
// function dobro(){
//     console.log("\nO dobro é : " +  (Num1 * 2))
// }

// exercicio 5 : Crie uma função parOuImpar que receba um número e informe se ele é par ou ímpar.

// let Num1 = Number(prompt("digite o numero :"));
// parOuImpar();
// function parOuImpar() {
//     if (Num1 % 2 === 0) {
//         console.log("\nSeu numero é par")
//     }
//     else if (Num1 == 0)
//         console.log("\nSeu numero é 0")
//     else {
//         console.log("\nSeu numero não é par")
//     }
// }

// exercicio 6 :  Crie uma função maiorNumero que receba dois números e retorne o maior.

// let Num1 = Number(prompt("digite o 1º numero :"));
// let Num2 = Number(prompt("digite o 2º numero :"));
// maiorNumero();
// function maiorNumero() {
//     if (Num1 > Num2) {
//         console.log("o numero " + Num1 + " é maior")
//     }
//     else if (Num1 == Num2) {
//         console.log("o numero " + Num1 + " é igual a " + Num2)
//     }
//     else {
//         console.log("o numero " + Num2 + " é maior")
//     }
// }

// exercicio 7 : Crie uma função media que receba 3 notas e retorne a média.
// let Num1 = Number(prompt("digite o 1º numero :"));
// let Num2 = Number(prompt("digite o 2º numero :"));
// let Num3 = Number(prompt("digite o 3º numero :"));
// media();
// function media() {
//     console.log("\nA media é " + ((Num1 + Num2 + Num3) / 3).toFixed(2))
//  }

// exercicio 8 :Crie uma função converterCelsius que receba uma temperatura em Celsius e retorne em Fahrenheit.

// let Num1 = Number(prompt("digite a temperatura em Celcius:"));
// converterCelsius();
// function converterCelsius() {
//     let temp = (Num1 * 9 / 5) + 32;
//     console.log("\nA temperatura é de :" + temp)
// }

// exercicio 9 : Crie uma função contador que receba um número e imprima de 1 até ele terminar de contar

// let Num1 = Number(prompt("digite o 1º numero :"));
// contador();
// function contador(){
//     for(let i =0; i!=Num1; i++)
//     {
//         console.log("\nNumero " +(i+1))
//     }
// }

// exercicio 10 :   Crie uma função tabuada que receba um número e mostre sua tabuada de 1 a 10.

// let Num1 = Number(prompt("digite o numero :"));
// tabuada();
// function tabuada() {
//     for (let i = 0; i = Num1; i++) {
//         console.log("\n||A tabuada do seu numero :||")
//         console.log(1 * Num1)
//         console.log(2 * Num1)
//         console.log(3 * Num1)
//         console.log(4 * Num1)
//         console.log(5 * Num1)
//         console.log(6 * Num1)
//         console.log(7 * Num1)
//         console.log(8 * Num1)
//         console.log(9 * Num1)
//         console.log(10 * Num1)
//         break
//     }
// }