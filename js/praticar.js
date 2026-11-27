// ===================================
// ELEMENTOS DO HTML
// ===================================

const telaSelecao = document.getElementById('selecao');
const telaQuiz = document.getElementById('quiz');
const telaResultado = document.getElementById('resultado');

const categoriaQuiz = document.getElementById('quiz-categoria');
const contadorQuiz = document.getElementById('quiz-contador');
const barraProgresso = document.getElementById('progresso');

const elementoPergunta = document.getElementById('pergunta');
const elementoAlternativas = document.getElementById('alternativas');

const feedback = document.getElementById('feedback');
const feedbackTitulo = document.getElementById('feedback-titulo');
const feedbackTexto = document.getElementById('feedback-texto');

const botaoProxima = document.getElementById('proxima');

const botoesIniciar = document.querySelectorAll('.start-quiz');

// ===================================
// ESTADO DO QUIZ
// ===================================

let categoriaAtual = '';
let perguntasAtuais = [];
let perguntaAtual = 0;
let acertos = 0;
let respondida = false;

// ===================================
// CONTROLE DAS TELAS
// ===================================

function mostrarTela(tela) {

    telaSelecao.hidden = true;
    telaQuiz.hidden = true;
    telaResultado.hidden = true;

    tela.hidden = false;

    tela.scrollIntoView({
        block: 'start'
    });

}

// ===================================
// INICIAR QUIZ
// ===================================

function iniciarQuiz(categoria) {

    if (!Object.hasOwn(bancoPerguntas, categoria)) {
        return;
    }

    categoriaAtual = categoria;
    perguntasAtuais = bancoPerguntas[categoria].perguntas;

    perguntaAtual = 0;
    acertos = 0;

    categoriaQuiz.textContent =
        bancoPerguntas[categoria].titulo;

    mostrarTela(telaQuiz);

    exibirPergunta();

}

// ===================================
// EXIBIR PERGUNTA
// ===================================

function exibirPergunta() {

    respondida = false;

    const dados = perguntasAtuais[perguntaAtual];

    contadorQuiz.textContent =
        `Pergunta ${perguntaAtual + 1} de ${perguntasAtuais.length}`;

    barraProgresso.max = perguntasAtuais.length;
    barraProgresso.value = perguntaAtual + 1;

    elementoPergunta.textContent = dados.pergunta;

    elementoAlternativas.innerHTML = '';

    feedback.hidden = true;
    botaoProxima.hidden = true;

    const letras = ['A', 'B', 'C', 'D'];

    dados.alternativas.forEach((alternativa, indice) => {

        const botao = document.createElement('button');

        botao.type = 'button';
        botao.className = 'answer-button';

        const letra = document.createElement('span');

        letra.className = 'answer-letter';
        letra.textContent = letras[indice];

        const texto = document.createElement('span');

        texto.textContent = alternativa;

        botao.append(letra, texto);

        botao.addEventListener('click', () => {

            verificarResposta(indice);

        });

        elementoAlternativas.appendChild(botao);

    });

    elementoPergunta.focus({
        preventScroll: true
    });

}

// ===================================
// VERIFICAR RESPOSTA
// ===================================

function verificarResposta(indiceSelecionado) {

    if (respondida) {
        return;
    }

    respondida = true;

    const dados = perguntasAtuais[perguntaAtual];

    const botoes =
        elementoAlternativas.querySelectorAll('.answer-button');

    botoes.forEach((botao, indice) => {

        botao.disabled = true;

        if (indice === dados.correta) {

            botao.classList.add('correct');

            adicionarStatus(botao, 'Correta');

        } else if (indice === indiceSelecionado) {

            botao.classList.add('incorrect');

            adicionarStatus(botao, 'Incorreta');

        }

    });

    if (indiceSelecionado === dados.correta) {

        acertos++;

        feedbackTitulo.textContent =
            'Muito bem! Você acertou.';

    } else {

        feedbackTitulo.textContent =
            'Tudo bem! Vamos aprender.';

    }

    feedbackTexto.textContent = dados.explicacao;

    feedback.hidden = false;

    botaoProxima.textContent =
        perguntaAtual === perguntasAtuais.length - 1
            ? 'Ver resultado →'
            : 'Próxima pergunta →';

    botaoProxima.hidden = false;

    botaoProxima.focus({
        preventScroll: true
    });

}

// Adiciona uma indicação textual à alternativa

function adicionarStatus(botao, mensagem) {

    const status = document.createElement('span');

    status.className = 'answer-status';
    status.textContent = mensagem;

    botao.appendChild(status);

}

// ===================================
// PRÓXIMA PERGUNTA
// ===================================

botaoProxima.addEventListener('click', () => {

    if (!respondida) {
        return;
    }

    perguntaAtual++;

    if (perguntaAtual < perguntasAtuais.length) {

        exibirPergunta();

        telaQuiz.scrollIntoView({
            block: 'start'
        });

    } else {

        finalizarQuiz();

    }

});

// ===================================
// FINALIZAR QUIZ
// ===================================

function finalizarQuiz() {

    const total = perguntasAtuais.length;

    const porcentagem = (acertos / total) * 100;

    document.getElementById('pontuacao').textContent =
        `${acertos}/${total}`;

    document.getElementById('resultado-categoria').textContent =
        bancoPerguntas[categoriaAtual].titulo;

    let mensagem;

    if (porcentagem === 100) {

        mensagem =
            'Excelente! Você acertou todas as perguntas. Continue colocando seus conhecimentos em prática.';

    } else if (porcentagem >= 60) {

        mensagem =
            'Muito bem! Você demonstrou bons conhecimentos. Continue praticando para aprender ainda mais.';

    } else {

        mensagem =
            'Cada tentativa é uma oportunidade de aprender. Revise os tutoriais e tente novamente quando desejar.';

    }

    document.getElementById('resultado-mensagem').textContent =
        mensagem;

    document.getElementById('revisar').href =
        `aprender.html?categoria=${categoriaAtual}`;

    salvarResultado(total);

    mostrarTela(telaResultado);

    document.getElementById('resultado-titulo').focus({
        preventScroll: true
    });

}

// ===================================
// ARMAZENAMENTO DO RESULTADO
// ===================================

function salvarResultado(total) {

    const resultado = {

        categoria: bancoPerguntas[categoriaAtual].titulo,
        acertos: acertos,
        total: total

    };

    try {

        localStorage.setItem(
            'elo-ultimo-resultado',
            JSON.stringify(resultado)
        );

    } catch (erro) {

        console.warn('Não foi possível salvar o resultado.');

    }

}

function carregarResultado() {

    const historico = document.getElementById('historico');

    historico.hidden = true;

    try {

        const dados = localStorage.getItem('elo-ultimo-resultado');

        if (!dados) {
            return;
        }

        const resultado = JSON.parse(dados);

        if (!resultado || typeof resultado.categoria !== 'string') {
            return;
        }

        document.getElementById('ultimo-resultado').textContent =
            `${resultado.categoria}: ${resultado.acertos} de ${resultado.total} perguntas corretas.`;

        historico.hidden = false;

    } catch (erro) {

        console.warn('Não foi possível carregar o resultado.');

    }

}

// ===================================
// RETORNAR ÀS CATEGORIAS
// ===================================

function voltarCategorias() {

    carregarResultado();

    mostrarTela(telaSelecao);

    const botao = Array.from(botoesIniciar).find(item => {

        return item.dataset.quiz === categoriaAtual;

    });

    if (botao) {

        botao.focus({
            preventScroll: true
        });

    }

}

// ===================================
// EVENTOS DOS BOTÕES
// ===================================

botoesIniciar.forEach(botao => {

    botao.addEventListener('click', () => {

        iniciarQuiz(botao.dataset.quiz);

    });

});

document.getElementById('refazer').addEventListener('click', () => {

    iniciarQuiz(categoriaAtual);

});

document.getElementById('outra-categoria').addEventListener('click', () => {

    voltarCategorias();

});

document.getElementById('sair-quiz').addEventListener('click', () => {

    const confirmar = window.confirm(
        'Deseja sair do quiz? O progresso desta tentativa será perdido.'
    );

    if (confirmar) {

        voltarCategorias();

    }

});

// ===================================
// INICIALIZAÇÃO
// ===================================

carregarResultado();