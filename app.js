alert("Boas vindas ao jogo do número secreto!");

let numeroSecreto = 2;
let chute;
let tentativas = 1;

// enquanto o chute for diferente do número secreto, continue pedindo um novo chute
while (chute != numeroSecreto) {
    chute = prompt("Digite um número entre 0 e 10:");

    //se chute for igual ao número secreto
    if(chute == numeroSecreto) {
        alert(`Parabéns, você acertou o número secreto ${numeroSecreto} com ${tentativas} tentativas!`);
    } else {
        // para saber se o número secreto é maior ou menor do que o chute
        if (numeroSecreto > chute) {
            alert(`O número secreto é maior do que ${chute}.`);
        } else {
                alert(`O número secreto é menor do que ${chute}.`);
        }
        //tentativas = tentativas + 1;
        tentativas++;
    }
}
