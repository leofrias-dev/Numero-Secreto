alert("Boas vindas ao jogo do número secreto!");
let numeroMaximo = 5000; // define o número máximo para o número secreto
let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1); // gera um número aleatório entre 1 e 5000
let chute;
let tentativas = 1;

// enquanto o chute for diferente do número secreto, continue pedindo um novo chute
while (chute != numeroSecreto) {
    chute = prompt(`Digite um número entre 1 e ${numeroMaximo}:`);

    //se chute for igual ao número secreto
    if(chute == numeroSecreto) {
        break; // para sair do loop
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

// tentativas é maior do que 1? se sim, pluraliza a palavra "tentativa"
let palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa";

alert(`Parabéns! Você acertou o número secreto ${numeroSecreto} com ${tentativas} ${palavraTentativa}!`);
