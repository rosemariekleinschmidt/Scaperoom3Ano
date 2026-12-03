
const salas = [
    {
        titulo: "CÂMARA 01 - ESTEQUIOMETRIA",

        historia: "O reator está prestes a explodir. Descubra o reagente limitante!",

        desafio: `
        Reação: 2 Al + 3 Cl₂ → 2 AlCl₃

        Dados:
        5,4 g de Al
        10,65 g de Cl₂

        Massas molares:
        Al = 27 g/mol
        Cl₂ = 71 g/mol

        Qual é a massa máxima de AlCl₃ produzida?

        Responda em gramas.
        `,

        resposta: ["13,35", "13.35"],

        dica: "Calcule os mols de cada reagente e compare com os coeficientes da equação."
    },

    {
        titulo: "CÂMARA 02 - pH",

        historia: "Uma substância corrosiva ameaça contaminar o laboratório.",

        desafio: `
        Uma solução de ácido forte monoprotônico
        possui concentração de 0,001 mol/L.

        Calcule o pH da solução.
        `,

        resposta: ["3", "3,00", "3.00"],

        dica: "Utilize pH = -log[H+]."
    },

    {
        titulo: "CÂMARA 03 - MATEMÁTICA",

        historia: "O sistema de abertura exige a altura máxima de um projétil.",

        desafio: `
        Considere a função:

        h(t) = -2t² + 12t - 10

        Determine a altura máxima atingida.
        `,

        resposta: ["8", "8,0", "8.0"],

        dica: "Calcule primeiro o tempo do vértice: -b/2a."
    },

    {
        titulo: "CÂMARA 04 - ELETROQUÍMICA",

        historia: "A última porta depende da ativação de uma pilha.",

        desafio: `
        Dados:

        Cu²+ / Cu = +0,34 V
        Zn²+ / Zn = -0,76 V

        Calcule a força eletromotriz padrão da pilha.
        `,

        resposta: ["1,10", "1.10"],

        dica: "Use E° = E°cátodo - E°ânodo."
    }
];

let salaAtual = 0;
let pontos = 1000;
let tempo = 45 * 60;
let intervalo;
let equipe = "";

function iniciarJogo() {

    equipe = document.getElementById("nomeEquipe").value;

    if (equipe.trim() === "") {
        alert("Digite o nome da equipe!");
        return;
    }

    document.getElementById("inicio").classList.add("oculto");
    document.getElementById("jogo").classList.remove("oculto");

    document.getElementById("equipe").textContent = equipe;

    carregarSala();

    intervalo = setInterval(atualizarTempo, 1000);
}

function carregarSala() {

    const sala = salas[salaAtual];

    document.getElementById("tituloSala").textContent = sala.titulo;

    document.getElementById("historia").textContent = sala.historia;

    document.getElementById("desafio").textContent = sala.desafio;

    document.getElementById("resposta").value = "";

    document.getElementById("feedback").textContent = "";

    document.getElementById("dica").textContent = "";
}

function verificarResposta() {

    const resposta = document.getElementById("resposta")
        .value.trim().replace(",", ".");

    const respostas = salas[salaAtual].resposta
        .map(r => r.replace(",", "."));

    if (respostas.includes(resposta)) {

        document.getElementById("feedback").textContent =
            "CORRETO! SETOR DESBLOQUEADO!";

        salaAtual++;

        setTimeout(() => {

            if (salaAtual < salas.length) {
                carregarSala();
            } else {
                finalizarJogo(true);
            }

        }, 1200);

    } else {

        pontos -= 40;

        document.getElementById("pontos").textContent = pontos;

        document.getElementById("feedback").textContent =
            "RESPOSTA INCORRETA! TENTE NOVAMENTE.";

    }
}

function mostrarDica() {

    if (pontos >= 50) {

        pontos -= 50;

        document.getElementById("pontos").textContent = pontos;

        document.getElementById("dica").textContent =
            salas[salaAtual].dica;

    } else {

        alert("Pontuação insuficiente para solicitar uma dica.");

    }
}

function atualizarTempo() {

    tempo--;

    let minutos = Math.floor(tempo / 60);
    let segundos = tempo % 60;

    document.getElementById("tempo").textContent =
        String(minutos).padStart(2, "0") + ":" +
        String(segundos).padStart(2, "0");

    if (tempo <= 0) {
        finalizarJogo(false);
    }
}

function finalizarJogo(vitoria) {

    clearInterval(intervalo);

    document.getElementById("jogo").classList.add("oculto");

    document.getElementById("final").classList.remove("oculto");

    if (vitoria) {

        document.getElementById("resultado").textContent =
            equipe + " escapou do laboratório! Pontuação final: " +
            pontos + " pontos.";

    } else {

        document.getElementById("resultado").textContent =
            "O tempo acabou! Pontuação: " + pontos + " pontos.";

    }
}
