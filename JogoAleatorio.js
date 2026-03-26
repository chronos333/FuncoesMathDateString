var prompt = require("prompt-sync")(); //import da biblioteca

var numeroAleatorio = Math.floor(Math.random() * 100);

console.log("escolha um nº entre 1 e 100");
console.log("Voce tem apenas 5 tentativas");

for (var i = 0; i < 5; i++) {
    primeiraTentativa = Number (prompt("Digite a 1ª Tentativa: "));
    if (primeiraTentativa < numeroAleatorio) {
    console.log("esse numero continua sendo menor do que o numero sorteado");
    }
    else if (primeiraTentativa > numeroAleatorio) {
        console.log("esse numero continua sendo menor maior do que o nuemro sorteado");
    }


    segundaTentativa = Number (prompt("Digite a 2ª Tentativa: "));
    if (segundaTentativa < numeroAleatorio) {
    console.log("esse numero continua sendo menor do que o numero sorteado");
    }
    else if (segundaTentativa > numeroAleatorio) {
        console.log("esse numero continua sendo maior do que o nuemro sorteado");
}
}
















terceiraTentativa = Number (prompt("Digite a 3ª Tentativa: "));
if (terceiraTentativa < numeroAleatorio) {
console.log("esse numero continua sendo menor do que o numero sorteado");
}
else if (terceiraTentativa > numeroAleatorio) {
    console.log("esse numero continua sendo maior do que o nuemro sorteado");
}


quartaTentativa = Number (prompt("Digite a 4ª Tentativa: "));
if (quartaTentativa < numeroAleatorio) {
console.log("esse numero continua sendo menor do que o numero sorteado");
}
else if (quartaTentativa > numeroAleatorio) {
    console.log("esse numero continua sendo maior do que o nuemro sorteado");
}


quintaTentativa = Number (prompt("Digite a 5ª Tentativa: "));
if (quintaTentativa < numeroAleatorio) {
console.log("esse numero continua sendo menor do que o numero sorteado");
}
else if (quintaTentativa > numeroAleatorio) {
    console.log("esse numero continua sendo maior do que o nuemro sorteado");
}