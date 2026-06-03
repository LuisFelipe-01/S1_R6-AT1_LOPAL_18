let produtosAlimenticios = [];
let soma = 0;

alert(" --- INSIRA PRODUTOS ALIMENTÍCIOS ---");

for (let i = 0; i < 5; i++) {

    let produtosInseridos;

    while (true) {

        produtosInseridos = prompt((i + 1) + "º Produto:");

        if (produtosInseridos.trim() == "") {
            alert("Insira um produtos!!");
        } else {
            break;
        }
    }

    let precoProdutos;

    while (true) {

        precoProdutos = Number(prompt("Informe o valor do " + (i + 1) + "º produto:"));

        if (isNaN(precoProdutos)) {
            alert("Digite algo válido!!");
        } else {
            soma = soma + precoProdutos;
            break;
        }
    }

    produtosAlimenticios[i] =

    {
        nomeProdutos: produtosInseridos,
        precoDosProdutos: precoProdutos
    };

}

let maiorValor = produtosAlimenticios[0];
let menorValor = produtosAlimenticios[0];

for (let i = 0; i < produtosAlimenticios.length; i++) {
    if (produtosAlimenticios[i].precoDosProdutos > maiorValor.precoDosProdutos) {
        maiorValor = produtosAlimenticios[i];
    }
    if (produtosAlimenticios[i].precoDosProdutos < menorValor.precoDosProdutos) {
        menorValor = produtosAlimenticios[i];
    }
}



let mensagem = "--- PRODUTOS ALIMENTÍCIOS ---- \n\n";

for (let i = 0; i < produtosAlimenticios.length; i++) {
    mensagem += (i + 1) + "º Produto: " + produtosAlimenticios[i].nomeProdutos + "\n";
    mensagem += "Preço: R$ " + produtosAlimenticios[i].precoDosProdutos + "\n";
    mensagem += "---------------------------\n";

}
mensagem += "Valor final: R$ " + soma.toFixed(2);

let valorFinalMaior = "---- PRODUTO COM MAIOR PREÇO --- \n";
valorFinalMaior += "Produto: " + maiorValor.nomeProdutos + "\n";
valorFinalMaior += "Preço: R$ " + maiorValor.precoDosProdutos.toFixed(2) + "\n";

let valorFinalMenor = "--- PRODUTO COM MENOR PREÇO --- \n";
valorFinalMenor += "Produto: " + menorValor.nomeProdutos + "\n";
valorFinalMenor += "Preço: R$ " + menorValor.precoDosProdutos.toFixed(2) + "\n";

alert(mensagem);
alert(`${valorFinalMaior} ${valorFinalMenor}`);