const readline = require("readline-sync");

let matriz = [];
console.log("Informe os valores para a matriz 3x3:");
for (let i = 0; i < 3; i++) {
    let linha = [];
    for (let j = 0; j < 3; j++) {
        let valor = Number(readline.question(`Digite o valor para posição [${i}][${j}]: `));
        linha.push(valor);
    }
    matriz.push(linha);
}

console.log("\nMatriz informada:");
for (let i = 0; i < 3; i++) {
    console.log(matriz[i]);
}

while (true) {
    console.log("\nEscolha uma opcao:");
    console.log("1 - Somatório dos elementos da linha 1");
    console.log("2 - Multiplicação da diagonal da matriz");
    console.log("3 - Quantidade de números pares na matriz");
    console.log("4 - Encerrar o programa");

    let opcao = readline.question("Opcao: ");

    if (opcao === "1") {
        let somaLinha1 = matriz[0].reduce((acc, num) => acc + num, 0);
        console.log(`Somatório da linha 1: ${somaLinha1}`);
    } 
    else if (opcao === "2") {
        let multDiag = matriz[0][0] * matriz[1][1] * matriz[2][2];
        console.log(`Multiplicação da diagonal principal: ${multDiag}`);
    } 
    else if (opcao === "3") {
        let pares = 0;
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (matriz[i][j] % 2 === 0) pares++;
            }
        }
        console.log(`Quantidade de numeros pares: ${pares}`);
    } 
    else if (opcao === "4") {
        console.log("Programa encerrado.");
        break;
    } 
    else {
        console.log("Opcao inválida! Digite apenas 1, 2, 3 ou 4.");
    }
}