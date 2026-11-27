// ===================================
// BANCO DE PERGUNTAS DO ELO
// ===================================

const bancoPerguntas = {

    // WHATSAPP

    whatsapp: {

        titulo: 'WhatsApp',

        perguntas: [

            {
                pergunta: 'O que você deve fazer para enviar uma mensagem pelo WhatsApp?',
                alternativas: [
                    'Desligar a internet.',
                    'Abrir uma conversa, escrever e tocar em enviar.',
                    'Abrir a câmera do celular.',
                    'Alterar a senha do aplicativo.'
                ],
                correta: 1,
                explicacao: 'Para enviar uma mensagem, abra uma conversa, escreva o texto e toque no botão de enviar.'
            },

            {
                pergunta: 'Qual ícone é utilizado para gravar uma mensagem de áudio?',
                alternativas: [
                    'Uma estrela.',
                    'Uma lupa.',
                    'Um microfone.',
                    'Uma câmera.'
                ],
                correta: 2,
                explicacao: 'O ícone de microfone permite gravar mensagens de voz para seus contatos.'
            },

            {
                pergunta: 'Como você pode enviar uma foto para um familiar?',
                alternativas: [
                    'Abrir a conversa e selecionar uma foto da galeria.',
                    'Desinstalar o aplicativo.',
                    'Desligar o celular.',
                    'Alterar o nome do contato.'
                ],
                correta: 0,
                explicacao: 'Abra a conversa e utilize a opção de anexar ou adicionar uma imagem para escolher uma foto da galeria.'
            },

            {
                pergunta: 'Qual ícone permite realizar uma chamada de vídeo?',
                alternativas: [
                    'Uma lupa.',
                    'Um relógio.',
                    'Um clipe.',
                    'Uma câmera de vídeo.'
                ],
                correta: 3,
                explicacao: 'O ícone de câmera de vídeo permite conversar com outra pessoa utilizando imagem e som.'
            },

            {
                pergunta: 'O que fazer antes de encaminhar uma notícia recebida pelo WhatsApp?',
                alternativas: [
                    'Compartilhar imediatamente.',
                    'Verificar se a informação é verdadeira.',
                    'Enviar para todos os contatos.',
                    'Alterar o conteúdo da notícia.'
                ],
                correta: 1,
                explicacao: 'Verificar a informação antes de compartilhar ajuda a evitar a divulgação de notícias falsas.'
            }

        ]

    },

    // REDES SOCIAIS

    redes: {

        titulo: 'Redes sociais',

        perguntas: [

            {
                pergunta: 'Como encontrar uma pessoa conhecida no Facebook?',
                alternativas: [
                    'Utilizar a ferramenta de pesquisa.',
                    'Desligar a internet.',
                    'Excluir sua conta.',
                    'Abrir a calculadora.'
                ],
                correta: 0,
                explicacao: 'A ferramenta de pesquisa permite encontrar pessoas pelo nome.'
            },

            {
                pergunta: 'O que significa seguir alguém no Instagram?',
                alternativas: [
                    'Descobrir a senha da pessoa.',
                    'Controlar o celular da pessoa.',
                    'Excluir suas publicações.',
                    'Acompanhar os conteúdos publicados por ela.'
                ],
                correta: 3,
                explicacao: 'Seguir um perfil permite acompanhar suas publicações, respeitando as configurações de privacidade.'
            },

            {
                pergunta: 'Qual informação você deve evitar publicar abertamente?',
                alternativas: [
                    'Uma foto de uma paisagem.',
                    'Seu endereço e número de documentos.',
                    'Uma receita de bolo.',
                    'Uma mensagem de bom dia.'
                ],
                correta: 1,
                explicacao: 'Endereços, documentos e outras informações pessoais podem ser utilizados por pessoas mal-intencionadas.'
            },

            {
                pergunta: 'Onde você pode controlar quem visualiza suas publicações?',
                alternativas: [
                    'Na calculadora.',
                    'Na previsão do tempo.',
                    'Nas configurações de privacidade.',
                    'No volume do celular.'
                ],
                correta: 2,
                explicacao: 'As configurações de privacidade permitem controlar quem pode acessar determinados conteúdos do seu perfil.'
            },

            {
                pergunta: 'Uma pessoa desconhecida envia um pedido de amizade. O que você deve fazer?',
                alternativas: [
                    'Verificar o perfil e aceitar apenas se desejar e confiar.',
                    'Enviar seus documentos.',
                    'Informar sua senha.',
                    'Aceitar obrigatoriamente.'
                ],
                correta: 0,
                explicacao: 'Você não é obrigado a aceitar pedidos de amizade. Verifique o perfil e tenha cuidado com desconhecidos.'
            }

        ]

    },

    // SEGURANÇA DIGITAL

    seguranca: {

        titulo: 'Segurança digital',

        perguntas: [

            {
                pergunta: 'Você recebeu uma mensagem dizendo que ganhou um prêmio. O que deve fazer?',
                alternativas: [
                    'Clicar imediatamente no link.',
                    'Enviar seus dados pessoais.',
                    'Não clicar e verificar a origem da mensagem.',
                    'Compartilhar com todos os amigos.'
                ],
                correta: 2,
                explicacao: 'Promessas de prêmios inesperados podem ser golpes. Confirme a informação por canais oficiais.'
            },

            {
                pergunta: 'Qual destas opções representa uma senha mais segura?',
                alternativas: [
                    '123456.',
                    'Uma senha longa, exclusiva e difícil de adivinhar.',
                    'Sua data de nascimento.',
                    'Seu primeiro nome.'
                ],
                correta: 1,
                explicacao: 'Senhas longas, exclusivas e difíceis de adivinhar ajudam a proteger suas contas.'
            },

            {
                pergunta: 'Um desconhecido solicita sua senha bancária. O que você deve fazer?',
                alternativas: [
                    'Enviar a senha.',
                    'Enviar apenas metade da senha.',
                    'Publicar a senha na internet.',
                    'Não compartilhar nenhuma informação.'
                ],
                correta: 3,
                explicacao: 'Senhas bancárias são pessoais e não devem ser compartilhadas por mensagens ou ligações.'
            },

            {
                pergunta: 'Um familiar pede dinheiro por um número desconhecido. Qual é a atitude mais segura?',
                alternativas: [
                    'Ligar para o número que você já conhece e confirmar.',
                    'Transferir imediatamente.',
                    'Pedir apenas a chave Pix.',
                    'Enviar seus dados bancários.'
                ],
                correta: 0,
                explicacao: 'Confirme a identidade do familiar por um contato conhecido antes de realizar qualquer transferência.'
            },

            {
                pergunta: 'O que você deve conferir antes de confirmar um Pix?',
                alternativas: [
                    'A cor do aplicativo.',
                    'O papel de parede do celular.',
                    'O nome do destinatário e o valor da transferência.',
                    'O volume do aparelho.'
                ],
                correta: 2,
                explicacao: 'Confira os dados do destinatário e o valor antes de confirmar uma transferência.'
            }

        ]

    },

    // SERVIÇOS DIGITAIS

    servicos: {

        titulo: 'Serviços digitais',

        perguntas: [

            {
                pergunta: 'Como consultar a previsão do tempo pela internet?',
                alternativas: [
                    'Abrir a calculadora.',
                    'Desligar o celular.',
                    'Alterar a senha do Wi-Fi.',
                    'Pesquisar a previsão do tempo e o nome da cidade.'
                ],
                correta: 3,
                explicacao: 'Você pode utilizar um navegador ou aplicativo de pesquisa para consultar a previsão do tempo da sua cidade.'
            },

            {
                pergunta: 'Qual ferramenta permite acessar sites e pesquisar informações?',
                alternativas: [
                    'O navegador de internet.',
                    'O despertador.',
                    'A câmera.',
                    'A lanterna.'
                ],
                correta: 0,
                explicacao: 'Navegadores, como o Chrome e o Firefox, permitem acessar páginas e pesquisar informações na internet.'
            },

            {
                pergunta: 'Qual é a forma mais segura de acessar serviços bancários pelo celular?',
                alternativas: [
                    'Utilizar links recebidos de desconhecidos.',
                    'Informar a senha em qualquer site.',
                    'Utilizar o aplicativo oficial do banco.',
                    'Pedir que desconhecidos acessem sua conta.'
                ],
                correta: 2,
                explicacao: 'Utilize o aplicativo oficial do seu banco, obtido por uma fonte confiável.'
            },

            {
                pergunta: 'Onde você deve procurar informações para agendar uma consulta médica pela internet?',
                alternativas: [
                    'Em mensagens de desconhecidos.',
                    'No site ou aplicativo oficial do serviço de saúde.',
                    'Em qualquer anúncio recebido.',
                    'Em páginas que prometem prêmios.'
                ],
                correta: 1,
                explicacao: 'Procure os canais oficiais do serviço de saúde e verifique se o agendamento digital está disponível.'
            },

            {
                pergunta: 'O que devemos fazer ao encontrar uma informação importante na internet?',
                alternativas: [
                    'Acreditar imediatamente.',
                    'Compartilhar sem ler.',
                    'Ignorar a origem da informação.',
                    'Verificar se a fonte é confiável.'
                ],
                correta: 3,
                explicacao: 'Verificar a origem das informações ajuda a evitar notícias falsas e possíveis fraudes.'
            }

        ]

    }

};