// Usado "[]" para a variável ser uma array, para que em apenas uma variável armazene vários valores.
let numbers = [];

for (let i = 0; i < 5; i++) {
    let numInseridos;

    while (true) {
        numInseridos = Number(prompt("Digite um número [" + (i + 1) + "]:"));

        if (isNaN(numInseridos)) {
            alert("Digite um número!!");
        } else {
            // BREAK irá parar o looping.
            break;
        }
    }
    
    numbers[i] = numInseridos;
}

// "\n" quebra a linha no alert.
let mensagem = "--- NÚMEROS DIGITADOS ---\n\n";
for (let i = 0; i < numbers.length; i++) {
    mensagem += (i + 1) + "º Número: " + numbers[i] + "\n";
    mensagem += "---------------------\n";
    
}
alert(mensagem);