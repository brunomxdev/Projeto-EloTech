// ===================================
// CATEGORIAS E TUTORIAIS
// ===================================

const botoesCategoria =
    document.querySelectorAll('.category-button');

const paineisTutorial =
    document.querySelectorAll('.tutorial-panel');

// Exibe a categoria selecionada

function mostrarCategoria(categoria, rolarPagina = true) {

    const painelSelecionado =
        document.getElementById(categoria);

    if (!painelSelecionado ||
        !painelSelecionado.classList.contains('tutorial-panel')) {

        return;

    }

    // Oculta todos os tutoriais

    paineisTutorial.forEach(painel => {

        painel.hidden = true;

    });

    // Remove a seleção dos botões

    botoesCategoria.forEach(botao => {

        botao.classList.remove('active');

        botao.setAttribute('aria-expanded', 'false');

    });

    // Exibe a categoria escolhida

    painelSelecionado.hidden = false;

    const botaoSelecionado =
        Array.from(botoesCategoria).find(botao => {

            return botao.dataset.category === categoria;

        });

    if (botaoSelecionado) {

        botaoSelecionado.classList.add('active');

        botaoSelecionado.setAttribute('aria-expanded', 'true');

    }

    // Direciona o usuário aos tutoriais

    if (rolarPagina) {

        const titulo = painelSelecionado.querySelector('h2');

        titulo.focus({ preventScroll: true });

        painelSelecionado.scrollIntoView({

            block: 'start'

        });

    }

}

// ===================================
// SELEÇÃO DE CATEGORIAS
// ===================================

botoesCategoria.forEach(botao => {

    botao.addEventListener('click', () => {

        const categoria = botao.dataset.category;

        mostrarCategoria(categoria);

    });

});

// ===================================
// NAVEGAÇÃO PELA PÁGINA INICIAL
// ===================================

if (botoesCategoria.length > 0) {

    const parametros =
        new URLSearchParams(window.location.search);

    const categoriaInicial = parametros.get('categoria');

    if (categoriaInicial) {

        mostrarCategoria(categoriaInicial);

    }

}