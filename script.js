let personagem = {};
let nomePersonagem;
let obraPersonagem;
let tipoDaObra;

while (true) {
    nomePersonagem = prompt("Insira o nome de algum personagem de um filme, jogo ou série:");

    // trim remove os espaços em branco, 
    if (nomePersonagem.trim() == "") {
        alert("Digite o que está pedindo");
    } else {
        break;
    }
}

while (true) {
    obraPersonagem = prompt("Informe o nome do filme, série ou jogo que esse personagem pertence:");

    if (obraPersonagem.trim() == "") {
        alert("Digite o que está pedindo");
    } else {
        break;
    }
}

while (true) {
    tipoDaObra = prompt("A obra que esse personagem pertence é um filme, série ou jogo?:");

    if (tipoDaObra.trim() == "") {
        alert("Digite o que está pedindo");
    } else {
        break;
    }
}

personagem = {
    nomeDoPersonagem: nomePersonagem,
    obraDoPersonagem: obraPersonagem,
    tipoObra: tipoDaObra
};


 alert("--- PERSONAGEM --- \n Nome do seu personagem: " + personagem.nomeDoPersonagem + "\n Obra que ele pertence: " + personagem.obraDoPersonagem + "\n Tipo da obra é um(a): " + personagem.tipoObra);