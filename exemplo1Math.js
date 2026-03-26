var prompt = require("prompt-sync")(); //import da biblioteca
//  funções Matematicas (math) -> Nativas

// SQRT e POW (quadrada e potencia)

//calcuular a raiz quadrada de 25
console.log(Math.sqrt(25)); //5

// potencia de nº pelo outro
console.log(Math.pow(7, 2)); //7² = 49
console.log(Math.pow(4, 3)); //4³ = 64
console.log(Math.pow(27,1/3)); //³ raiz cubica de 27 = 3

//funçoes de arredondamento (round, ceil, floor)
console.log(Math.round(4.7)); //5
console.log(Math.ceil(4.4)); //4
console.log(Math.floor(4.2)); //5
console.log(Math.round(4.7)); //4

//funçoes numero aletorio (Math.random)
console.log(Math.random()); //gera um nº aleatorio entre 0 e 1
//gerar nº entre 0 e 999
console.log(Math.floor(Math.random() * 1000));

//numeros absolutos ( converte negativo em positivo) (Math.abs)
console.log(Math.abs(-10)); //10

//funçoes analiticas minimo e maximo (math.min math.max)
console.log(Math.min(1, 2, 3, 4, 5, 6, 9, 8, 9)); //1
console.log(Math.max(1, 2, 3, 4, 5, 6, 9, 8, 9)); //9

//desafio

//criar um jogo de nº aleatorio

console.log("escolha um nº entre 1 e 100");
console.log("Voce tem apenas 5 tentativas");

primeiraTentativa = Number (prompt("Digite a 1ª Tentativa: "));
segundaTentativa = Number (prompt("Digite a 2ª Tentativa: "));
terceiraTentativa = Number (prompt("Digite a 3ª Tentativa: "));
quartaTentativa = Number (prompt("Digite a 4ª Tentativa: "));
quintaTentativa = Number (prompt("Digite a 5ª Tentativa: "));

let numeroAleatorio = Math.floor(Math.random() * 100) + 1; //gera nº entre 1 e 100

