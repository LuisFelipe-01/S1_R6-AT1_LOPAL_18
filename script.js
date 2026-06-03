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

let mensagem = "--- PRODUTOS ALIMENTÍCIOS ---- \n\n";

for (let i = 0; i < produtosAlimenticios.length; i++) {
    mensagem += (i + 1) + "º Produto: " + produtosAlimenticios[i].nomeProdutos + "\n";
    mensagem += "Preço: R$ " + produtosAlimenticios[i].precoDosProdutos + "\n";
    mensagem += "---------------------------\n";

}
mensagem += "Valor final: R$ " + soma.toFixed(2);
alert(mensagem);