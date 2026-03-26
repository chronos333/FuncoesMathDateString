console.log("Bem Vindo ao Corretor de Nomes");

console.log("Esses seguintes nomes estão errados: João, mariA, NicolaS, SocoRRo, zuLeiCa");

var nome1 = "João";
var nome2 = "mariA";
var nome3 = "NicolaS";
var nome4 = "SocoRRo";
var nome5 = "zuLeiCa";

var nome1Correto = nome1[0].toUpperCase() + nome1.substring(1).toLowerCase();
var nome2Correto = nome2[0].toUpperCase() + nome2.substring(1).toLowerCase();
var nome3Correto = nome3[0].toUpperCase() + nome3.substring(1).toLowerCase();
var nome4Correto = nome4[0].toUpperCase() + nome4.substring(1).toLowerCase();
var nome5Correto = nome5[0].toUpperCase() + nome5.substring(1).toLowerCase();

console.log("Esses são os nomes corrigidos: " + nome1Correto + ", " + nome2Correto + ", " + nome3Correto + ", " + nome4Correto + ", " + nome5Correto);