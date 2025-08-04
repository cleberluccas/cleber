function responderPergunta(pergunta) {
    let resposta;
    
    if (pergunta === 1) {
        resposta = prompt("Qual é a capital do Brasil?");
        verificarResposta(resposta, "Brasília", pergunta);
    } else if (pergunta === 2) {
        resposta = prompt("Qual é o maior planeta do sistema solar?");
        verificarResposta(resposta, "Júpiter", pergunta);
    } else if (pergunta === 3) {
        resposta = prompt("Em que ano o homem pisou na Lua?");
        verificarResposta(resposta, "1969", pergunta);
    }
}

function verificarResposta(respostaUsuario, respostaCorreta, pergunta) {
    let card = document.querySelectorAll('.card')[pergunta - 1];
    
    if (respostaUsuario && respostaUsuario.trim().toLowerCase() === respostaCorreta.toLowerCase()) {
        card.classList.add('correct');
        setTimeout(() => alert("Resposta correta!"), 100);
    } else {
        card.classList.add('incorrect');
        setTimeout(() => alert("Resposta incorreta. Tente novamente!"), 100);
    }

    setTimeout(() => {
        // Remover o feedback após 2 segundos
        card.classList.remove('correct', 'incorrect');
    }, 2000);
}