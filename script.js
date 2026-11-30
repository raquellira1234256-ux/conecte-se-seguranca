console.log("Conecte-se com Segurança carregado!");

function mostrarDica(tipo) {

    const dicas = {

        pix: "Nunca confie apenas em um comprovante. Confira se o dinheiro realmente entrou na sua conta pelo aplicativo oficial do banco.",

        whatsapp: "Confirme a identidade da pessoa por uma ligação ou outro contato conhecido antes de enviar dinheiro. Não compartilhe códigos de verificação.",

        phishing: "Não clique em links suspeitos. Confira o endereço do site e procure acessar serviços diretamente pelos aplicativos ou páginas oficiais."
    };

    document.getElementById(tipo).textContent = dicas[tipo];

}

function verificarSenha() {

    const senha = document.getElementById("senhaTeste").value;
    const resultado = document.getElementById("resultadoSenha");

    if (senha.length === 0) {
        resultado.textContent = "Digite uma senha fictícia para testar.";
        return;
    }

    let pontos = 0;

    if (senha.length >= 12) pontos++;
    if (/[A-Z]/.test(senha)) pontos++;
    if (/[a-z]/.test(senha)) pontos++;
    if (/[0-9]/.test(senha)) pontos++;
    if (/[^A-Za-z0-9]/.test(senha)) pontos++;

    if (pontos <= 2) {
        resultado.textContent = "⚠️ Senha com poucos critérios de segurança. Tente melhorá-la.";
    } else if (pontos <= 4) {
        resultado.textContent = "🟡 Senha com alguns critérios de segurança. Ainda pode melhorar.";
    } else {
        resultado.textContent = "🟢 Sua senha atende aos critérios avaliados!";
    }

}

function mostrarDicaCelular(tipo) {

    const dicas = {

        aplicativos: "Instale aplicativos somente de lojas oficiais, confira o nome do desenvolvedor e desconfie de aplicativos que pedem permissões sem necessidade.",

        atualizacoes: "Mantenha o sistema operacional e os aplicativos atualizados. As atualizações podem corrigir vulnerabilidades de segurança.",

        bloqueio: "Utilize uma senha, PIN ou biometria para bloquear a tela. Evite sequências fáceis, como 1234.",

        whatsappCelular: "Ative a confirmação em duas etapas nas configurações do WhatsApp. Nunca compartilhe códigos de verificação recebidos por SMS."
    };

    document.getElementById(tipo).textContent = dicas[tipo];

}

const perguntas = [

    {
        pergunta: "1. Você recebeu um link suspeito pelo WhatsApp. O que deve fazer?",
        alternativas: [
            "Clicar para descobrir o que é",
            "Não clicar e verificar a origem da mensagem",
            "Encaminhar para todos os contatos"
        ],
        correta: 1,
        explicacao: "Links suspeitos podem levar a páginas falsas que roubam informações."
    },

    {
        pergunta: "2. Como deve ser uma senha segura?",
        alternativas: [
            "123456",
            "Sua data de nascimento",
            "Uma senha longa, única e difícil de adivinhar"
        ],
        correta: 2,
        explicacao: "Senhas longas e exclusivas ajudam a proteger suas contas."
    },

    {
        pergunta: "3. Uma pessoa desconhecida pede dinheiro fingindo ser seu familiar. O que fazer?",
        alternativas: [
            "Enviar imediatamente",
            "Confirmar a identidade por outro meio",
            "Compartilhar seus dados bancários"
        ],
        correta: 1,
        explicacao: "Sempre confirme a identidade da pessoa antes de enviar dinheiro."
    },

    {
        pergunta: "4. Onde é mais seguro baixar aplicativos?",
        alternativas: [
            "Em lojas oficiais",
            "Em qualquer link recebido",
            "Em sites desconhecidos"
        ],
        correta: 0,
        explicacao: "Lojas oficiais oferecem mecanismos de verificação, embora não garantam risco zero."
    },

    {
        pergunta: "5. Você recebeu um código de verificação por SMS. O que deve fazer?",
        alternativas: [
            "Enviar para quem pedir",
            "Publicar nas redes sociais",
            "Nunca compartilhar o código"
        ],
        correta: 2,
        explicacao: "Códigos de verificação são privados e podem permitir acesso às suas contas."
    }

];

let indicePergunta = 0;
let pontuacao = 0;
let respondeu = false;

function carregarPergunta() {

    respondeu = false;

    const perguntaAtual = perguntas[indicePergunta];

    document.getElementById("perguntaQuiz").textContent =
        perguntaAtual.pergunta;

    document.getElementById("feedbackQuiz").textContent = "";

    document.getElementById("alternativasQuiz").innerHTML = "";

    document.getElementById("proximaPergunta").style.display = "none";

    perguntaAtual.alternativas.forEach((alternativa, indice) => {

        const botao = document.createElement("button");

        botao.textContent = alternativa;
        botao.className = "alternativa";

        botao.onclick = () => verificarResposta(indice);

        document.getElementById("alternativasQuiz").appendChild(botao);

    });

}

function verificarResposta(escolha) {

    if (respondeu) return;

    respondeu = true;

    const perguntaAtual = perguntas[indicePergunta];

    const botoes = document.querySelectorAll(".alternativa");

    if (escolha === perguntaAtual.correta) {

        pontuacao++;

        document.getElementById("feedbackQuiz").textContent =
            "✅ Resposta correta! " + perguntaAtual.explicacao;

    } else {

        document.getElementById("feedbackQuiz").textContent =
            "❌ Resposta incorreta. " + perguntaAtual.explicacao;

    }

    botoes.forEach(botao => botao.disabled = true);

    document.getElementById("proximaPergunta").style.display = "inline-block";

}

function proxima() {

    indicePergunta++;

    if (indicePergunta < perguntas.length) {

        carregarPergunta();

    } else {

        mostrarResultado();

    }

}

function mostrarResultado() {

    document.getElementById("perguntaQuiz").textContent = "";

    document.getElementById("alternativasQuiz").innerHTML = "";

    document.getElementById("feedbackQuiz").textContent = "";

    document.getElementById("proximaPergunta").style.display = "none";

    document.getElementById("resultadoQuiz").textContent =
        "Você acertou " + pontuacao + " de 5 perguntas! " +
        (pontuacao === 5
            ? "Excelente! Você aprendeu bastante sobre segurança digital!"
            : "Continue estudando para aprender a se proteger ainda mais!");

    document.getElementById("reiniciarQuiz").style.display = "inline-block";

}

function reiniciar() {

    indicePergunta = 0;
    pontuacao = 0;

    document.getElementById("resultadoQuiz").textContent = "";

    document.getElementById("reiniciarQuiz").style.display = "none";

    carregarPergunta();

}

carregarPergunta();

let tamanhoTexto = 16;

function alterarTexto(valor) {

    tamanhoTexto += valor * 2;

    tamanhoTexto = Math.max(12, Math.min(28, tamanhoTexto));

    document.querySelector("main").style.fontSize =
        tamanhoTexto + "px";

}

function resetarTexto() {

    tamanhoTexto = 16;

    document.querySelector("main").style.fontSize =
        "16px";

}

function mostrarGuia(tipo) {

    const conteudo = {

        celular: `
            <h4>📱 Aulas de celular</h4>

            <p><strong>1. Conectar ao Wi-Fi</strong></p>
            <ol>
                <li>Abra as configurações do celular.</li>
                <li>Procure a opção Wi-Fi.</li>
                <li>Escolha sua rede.</li>
                <li>Digite a senha da rede, se necessário.</li>
            </ol>

            <p><strong>2. Instalar aplicativos</strong></p>
            <ol>
                <li>Abra a Play Store.</li>
                <li>Pesquise o aplicativo desejado.</li>
                <li>Confira o desenvolvedor e as avaliações.</li>
                <li>Toque em Instalar.</li>
            </ol>

            <p><strong>3. Aumentar as letras</strong></p>
            <ol>
                <li>Abra as configurações.</li>
                <li>Procure Tela ou Acessibilidade.</li>
                <li>Entre em Tamanho da fonte.</li>
                <li>Ajuste o tamanho como preferir.</li>
            </ol>

            <p><strong>4. Tirar uma foto</strong></p>
            <ol>
                <li>Abra o aplicativo Câmera.</li>
                <li>Enquadre o que deseja fotografar.</li>
                <li>Toque no botão de captura.</li>
                <li>Veja a foto na galeria.</li>
            </ol>
        `,

        notebook: `
            <h4>💻 Aulas de notebook</h4>

            <p><strong>1. Conhecendo o teclado</strong></p>
            <ul>
                <li>Enter: confirma ou pula uma linha.</li>
                <li>Backspace: apaga caracteres.</li>
                <li>Espaço: separa palavras.</li>
                <li>Shift: permite digitar letras maiúsculas.</li>
            </ul>

            <p><strong>2. Acessar a internet</strong></p>
            <ol>
                <li>Abra um navegador, como Chrome ou Edge.</li>
                <li>Clique na barra de endereço.</li>
                <li>Digite o endereço de um site.</li>
                <li>Pressione Enter.</li>
            </ol>

            <p><strong>3. Criar uma pasta</strong></p>
            <ol>
                <li>Abra o Explorador de Arquivos.</li>
                <li>Escolha onde deseja criar a pasta.</li>
                <li>Clique com o botão direito.</li>
                <li>Escolha Novo e depois Pasta.</li>
                <li>Digite um nome para ela.</li>
            </ol>

            <p><strong>4. Baixar arquivos</strong></p>
            <ol>
                <li>Acesse um site confiável.</li>
                <li>Escolha o arquivo desejado.</li>
                <li>Clique em Baixar.</li>
                <li>Confira o arquivo antes de abri-lo.</li>
            </ol>
        `
    };

    document.getElementById(tipo).innerHTML = conteudo[tipo];

}