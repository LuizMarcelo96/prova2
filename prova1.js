const readline = require('readline-sync');

const linhas = 4;
const colunas = 4;

let cadeiras = Array.from({ length: linhas }, () => Array(colunas).fill(false));

function mostrarCadeiras() {
    console.log('Layout das cadeiras:');
    for (let i = 0; i < linhas; i++) {
        let linha = '';
        for (let j = 0; j < colunas; j++) {
            linha += cadeiras[i][j] ? '[X]' : '[ ]';
        }
        console.log(`Linha ${i + 1}: ${linha}`);
    }
}

while (true) {
    mostrarCadeiras();

    let linha = readline.questionInt('Informe o numero da linha (1-4): ') - 1;
    let coluna = readline.questionInt('Informe o numero da coluna (1-4): ') - 1;

    if (
        linha >= 0 && linha < linhas &&
        coluna >= 0 && coluna < colunas
    ) {
        if (!cadeiras[linha][coluna]) {
            cadeiras[linha][coluna] = true;
            console.log(`Compra confirmada para a cadeira Linha ${linha + 1}, Coluna ${coluna + 1}!`);
        } else {
            console.log('Cadeira já ocupada! Escolha outra.');
        }
    } else {
        console.log('Posição inválida! Tente novamente.');
    }

    readline.question('Pressione ENTER para continuar...');
    console.clear();
}