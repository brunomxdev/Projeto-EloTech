// ===================================
// MENU DE NAVEGAÇÃO
// ===================================

const botaoMenu = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu-principal');

if (botaoMenu && menu) {

    botaoMenu.addEventListener('click', () => {

        const aberto = menu.classList.toggle('open');

        botaoMenu.setAttribute('aria-expanded', String(aberto));

        botaoMenu.setAttribute(
            'aria-label',
            aberto ? 'Fechar menu' : 'Abrir menu'
        );

        botaoMenu.textContent = aberto ? '✕' : '☰';

    });

    // Fecha o menu ao selecionar um link

    menu.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {

            menu.classList.remove('open');

            botaoMenu.setAttribute('aria-expanded', 'false');
            botaoMenu.setAttribute('aria-label', 'Abrir menu');

            botaoMenu.textContent = '☰';

        });

    });

}

// ===================================
// ACESSIBILIDADE - TAMANHO DO TEXTO
// ===================================

const botaoFonte = document.querySelector('#fonte');

let fonteAmpliada =
    localStorage.getItem('elo-fonte-ampliada') === 'true';

// Atualiza o tamanho do texto

function atualizarFonte() {

    document.documentElement.style.setProperty(
        '--scale',
        fonteAmpliada ? '1.15' : '1'
    );

    if (botaoFonte) {

        botaoFonte.innerHTML = fonteAmpliada
            ? 'Texto normal <span aria-hidden="true">A−</span>'
            : 'Aumentar texto <span aria-hidden="true">A+</span>';

        botaoFonte.setAttribute(
            'aria-label',
            fonteAmpliada
                ? 'Voltar ao tamanho normal do texto'
                : 'Aumentar tamanho do texto'
        );

    }

}

// Altera e salva a preferência do usuário

if (botaoFonte) {

    botaoFonte.addEventListener('click', () => {

        fonteAmpliada = !fonteAmpliada;

        localStorage.setItem(
            'elo-fonte-ampliada',
            String(fonteAmpliada)
        );

        atualizarFonte();

    });

}

// Aplica a preferência salva

atualizarFonte();

// ===================================
// ACESSIBILIDADE - NAVEGAÇÃO POR TECLADO
// ===================================

document.addEventListener('keydown', (evento) => {

    if (
        evento.key === 'Escape' &&
        botaoMenu &&
        menu &&
        menu.classList.contains('open')
    ) {

        menu.classList.remove('open');

        botaoMenu.setAttribute('aria-expanded', 'false');
        botaoMenu.setAttribute('aria-label', 'Abrir menu');

        botaoMenu.textContent = '☰';

        botaoMenu.focus();

    }

});