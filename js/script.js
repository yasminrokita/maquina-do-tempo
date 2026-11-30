
const personalidades = [
    {
        nome: "Hipócrates",
        epoca: "Antiguidade",
        area: "Medicina",
        emoji: "🩺",
        resumo: "Conhecido como um dos nomes mais importantes da medicina, defendia que as doenças tinham causas naturais.",
        bio: "Hipócrates foi um médico da Grécia Antiga que contribuiu para o desenvolvimento da medicina. Ele defendia que as doenças deveriam ser compreendidas por meio da observação e da investigação, e não apenas por explicações sobrenaturais. Seu pensamento ajudou a estabelecer bases para a medicina como uma área de conhecimento."
    },
    {
        nome: "Arquimedes",
        epoca: "Antiguidade",
        area: "Matemática e Engenharia",
        emoji: "📐",
        resumo: "Um inventor e matemático que usava a criatividade e o raciocínio para resolver problemas.",
        bio: "Arquimedes foi um matemático, físico e inventor da Grécia Antiga. Ele contribuiu para a matemática, a física e a engenharia, sendo conhecido por estudos sobre alavancas, equilíbrio e empuxo. Suas descobertas influenciaram diversas áreas da ciência."
    },
    {
        nome: "Hildegarda de Bingen",
        epoca: "Idade Média",
        area: "Ciência, Música e Cultura",
        emoji: "🌿",
        resumo: "Uma mulher que explorou diferentes áreas do conhecimento, como música, natureza, medicina e escrita.",
        bio: "Hildegarda de Bingen foi uma religiosa, escritora, compositora e estudiosa da Idade Média. Produziu trabalhos sobre natureza, saúde, música e espiritualidade. Sua atuação demonstra como o conhecimento podia reunir diferentes áreas e como mulheres também contribuíram para a história intelectual."
    },
    {
        nome: "Gutenberg",
        epoca: "Idade Média",
        area: "Tecnologia",
        emoji: "📚",
        resumo: "Contribuiu para transformar a maneira como os livros eram produzidos e como o conhecimento circulava.",
        bio: "Johannes Gutenberg foi responsável pelo desenvolvimento da prensa de tipos móveis na Europa, no século XV. Sua inovação facilitou a reprodução de textos e contribuiu para ampliar a circulação de livros, informações e conhecimentos."
    },
    {
        nome: "Ada Lovelace",
        epoca: "Revolução Industrial",
        area: "Computação",
        emoji: "💻",
        resumo: "Uma matemática que imaginou possibilidades para máquinas muito além de simples cálculos.",
        bio: "Ada Lovelace foi uma matemática que estudou as possibilidades da máquina analítica de Charles Babbage. Ela elaborou um algoritmo que é frequentemente reconhecido como um dos primeiros destinados a ser executados por uma máquina. Seus estudos anteciparam ideias importantes para a computação."
    },
    {
        nome: "Michael Faraday",
        epoca: "Revolução Industrial",
        area: "Física e Eletricidade",
        emoji: "⚡",
        resumo: "Um cientista curioso que realizou importantes descobertas sobre eletricidade e magnetismo.",
        bio: "Michael Faraday foi um cientista que contribuiu significativamente para o estudo do eletromagnetismo e da eletroquímica. Seus experimentos ajudaram no desenvolvimento de tecnologias relacionadas à geração de energia elétrica e aos motores."
    },
    {
        nome: "Nelson Mandela",
        epoca: "Século XX",
        area: "Direitos Humanos",
        emoji: "✊",
        resumo: "Um líder que lutou contra o racismo e pela igualdade, justiça e liberdade.",
        bio: "Nelson Mandela foi um líder sul-africano que lutou contra o apartheid, sistema de segregação racial da África do Sul. Ele se tornou uma importante referência na luta por direitos humanos, igualdade e democracia, sendo também presidente de seu país."
    },
    {
        nome: "Albert Einstein",
        epoca: "Século XX",
        area: "Física",
        emoji: "🧠",
        resumo: "Um cientista que revolucionou a física e ficou conhecido por suas ideias sobre espaço, tempo e energia.",
        bio: "Albert Einstein foi um físico conhecido por desenvolver a teoria da relatividade. Seus estudos transformaram a compreensão científica sobre espaço, tempo, gravidade e energia. Ele também se tornou uma figura importante na divulgação científica."
    }
];

// ELEMENTOS

const cards = document.getElementById("cards");
const busca = document.getElementById("busca");
const filtroEpoca = document.getElementById("filtroEpoca");
const mensagemVazia = document.getElementById("mensagemVazia");
const quizConteudo = document.getElementById("quizConteudo");

// CARDS

function criarCards(lista) {

    cards.innerHTML = "";

    lista.forEach(personagem => {

        const card = document.createElement("div");

        card.className = "card bg-white rounded-2xl p-6 shadow-md border border-[#E8D9DF]";

        card.innerHTML = `
            <div class="text-4xl mb-4">${personagem.emoji}</div>

            <h3 class="text-xl font-bold mb-2 text-[#713B50]">
                ${personagem.nome}
            </h3>

            <p class="text-sm text-[#8D5369] font-semibold mb-3">
                ${personagem.epoca} • ${personagem.area}
            </p>

            <p class="text-[#655563] leading-relaxed mb-5">
                ${personagem.resumo}
            </p>

            <button
                class="botao px-4 py-3 rounded-xl w-full"
                onclick="abrirModal('${personagem.nome}')">
                Saiba mais
            </button>
        `;

        cards.appendChild(card);

    });

    if (lista.length === 0) {
        mensagemVazia.classList.remove("hidden");
    } else {
        mensagemVazia.classList.add("hidden");
    }

}

// BUSCA E FILTRO

function filtrar() {

    const texto = busca.value.toLowerCase();
    const epocaSelecionada = filtroEpoca.value;

    const listaFiltrada = personalidades.filter(personagem => {

        const combinaTexto =
            personagem.nome.toLowerCase().includes(texto) ||
            personagem.area.toLowerCase().includes(texto) ||
            personagem.resumo.toLowerCase().includes(texto);

        const combinaEpoca =
            epocaSelecionada === "" ||
            personagem.epoca === epocaSelecionada;

        return combinaTexto && combinaEpoca;

    });

    criarCards(listaFiltrada);

}

busca.addEventListener("input", filtrar);
filtroEpoca.addEventListener("change", filtrar);

// MODAL

function abrirModal(nome) {

    const personagem = personalidades.find(p => p.nome === nome);

    if (!personagem) return;

    document.getElementById("modalEpoca").textContent =
        personagem.epoca + " • " + personagem.area;

    document.getElementById("modalNome").textContent =
        personagem.emoji + " " + personagem.nome;

    document.getElementById("modalBio").textContent =
        personagem.bio;

    document.getElementById("modal").classList.remove("hidden");

}

function fecharModal() {

    document.getElementById("modal").classList.add("hidden");

}

document.getElementById("fecharModal").addEventListener("click", fecharModal);

document.getElementById("modal").addEventListener("click", function(event) {

    if (event.target === this) {
        fecharModal();
    }

});

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        fecharModal();
    }

});

// QUIZ

const perguntas = [

    {
        pergunta: "1. Quando aparece um problema difícil, o que você costuma fazer?",
        respostas: [
            { texto: "Tento entender o problema observando todos os detalhes.", pontos: { "Hipócrates": 2, "Michael Faraday": 1 } },
            { texto: "Procuro uma solução lógica e faço cálculos se necessário.", pontos: { "Arquimedes": 2, "Albert Einstein": 1 } },
            { texto: "Imagino possibilidades diferentes e penso em como criar algo.", pontos: { "Ada Lovelace": 2, "Gutenberg": 1 } },
            { texto: "Penso em como esse problema afeta outras pessoas.", pontos: { "Nelson Mandela": 2, "Hildegarda de Bingen": 1 } }
        ]
    },

    {
        pergunta: "2. Qual atividade você mais gostaria de fazer?",
        respostas: [
            { texto: "Descobrir como o corpo humano e a natureza funcionam.", pontos: { "Hipócrates": 2, "Hildegarda de Bingen": 1 } },
            { texto: "Construir, inventar ou testar alguma coisa.", pontos: { "Arquimedes": 2, "Michael Faraday": 1 } },
            { texto: "Criar um programa, projeto ou ideia tecnológica.", pontos: { "Ada Lovelace": 2, "Gutenberg": 1 } },
            { texto: "Participar de uma ação que ajude a sociedade.", pontos: { "Nelson Mandela": 2, "Hildegarda de Bingen": 1 } }
        ]
    },

    {
        pergunta: "3. Qual dessas características mais combina com você?",
        respostas: [
            { texto: "Sou observador(a) e gosto de compreender as coisas.", pontos: { "Hipócrates": 2, "Albert Einstein": 1 } },
            { texto: "Sou criativo(a) e gosto de inventar.", pontos: { "Arquimedes": 1, "Ada Lovelace": 2 } },
            { texto: "Sou curioso(a) e gosto de experimentar.", pontos: { "Michael Faraday": 2, "Arquimedes": 1 } },
            { texto: "Sou persistente e acredito que mudanças são possíveis.", pontos: { "Nelson Mandela": 2, "Gutenberg": 1 } }
        ]
    },

    {
        pergunta: "4. Se você pudesse deixar uma contribuição para o mundo, qual seria?",
        respostas: [
            { texto: "Ajudar a melhorar a saúde e a qualidade de vida.", pontos: { "Hipócrates": 2, "Hildegarda de Bingen": 1 } },
            { texto: "Criar uma descoberta científica ou invenção.", pontos: { "Michael Faraday": 1, "Arquimedes": 2, "Albert Einstein": 1 } },
            { texto: "Desenvolver algo tecnológico que facilite a vida.", pontos: { "Ada Lovelace": 2, "Gutenberg": 1 } },
            { texto: "Lutar por um mundo mais justo para todos.", pontos: { "Nelson Mandela": 2, "Hildegarda de Bingen": 1 } }
        ]
    },

    {
        pergunta: "5. O que mais desperta sua curiosidade?",
        respostas: [
            { texto: "O funcionamento do universo e seus mistérios.", pontos: { "Albert Einstein": 2, "Arquimedes": 1 } },
            { texto: "Como as máquinas, computadores e tecnologias funcionam.", pontos: { "Ada Lovelace": 2, "Michael Faraday": 1 } },
            { texto: "A natureza, os seres vivos e suas relações.", pontos: { "Hildegarda de Bingen": 2, "Hipócrates": 1 } },
            { texto: "A história, as pessoas e as transformações sociais.", pontos: { "Nelson Mandela": 2, "Gutenberg": 1 } }
        ]
    },

    {
        pergunta: "6. Em um trabalho em grupo, qual papel você provavelmente assumiria?",
        respostas: [
            { texto: "Pesquisar informações e organizar tudo.", pontos: { "Gutenberg": 1, "Hipócrates": 2 } },
            { texto: "Pensar nas ideias e propor soluções diferentes.", pontos: { "Ada Lovelace": 2, "Albert Einstein": 1 } },
            { texto: "Testar as ideias na prática e descobrir o que funciona.", pontos: { "Michael Faraday": 2, "Arquimedes": 1 } },
            { texto: "Organizar o grupo e garantir que todos sejam ouvidos.", pontos: { "Nelson Mandela": 2, "Hildegarda de Bingen": 1 } }
        ]
    },

    {
        pergunta: "7. Qual frase mais combina com seu jeito de pensar?",
        respostas: [
            { texto: "Sempre existe algo novo para aprender.", pontos: { "Albert Einstein": 2, "Michael Faraday": 1 } },
            { texto: "Uma boa ideia pode mudar o mundo.", pontos: { "Ada Lovelace": 2, "Gutenberg": 1 } },
            { texto: "Conhecimento também serve para ajudar as pessoas.", pontos: { "Hipócrates": 1, "Nelson Mandela": 2 } },
            { texto: "Não precisamos pensar igual para encontrar soluções.", pontos: { "Arquimedes": 1, "Hildegarda de Bingen": 2 } }
        ]
    }

];

// PONTUAÇÃO

let perguntaAtual = 0;
let pontuacao = {};

function iniciarQuiz() {

    perguntaAtual = 0;
    pontuacao = {};

    personalidades.forEach(personagem => {
        pontuacao[personagem.nome] = 0;
    });

    mostrarPergunta();

}

// MOSTRAR PERGUNTAS

function mostrarPergunta() {

    if (perguntaAtual >= perguntas.length) {
        mostrarResultado();
        return;
    }

    const pergunta = perguntas[perguntaAtual];

    quizConteudo.innerHTML = "";

    const titulo = document.createElement("h3");

    titulo.className = "text-2xl font-bold text-[#713B50] mb-6";

    titulo.textContent = pergunta.pergunta;

    quizConteudo.appendChild(titulo);

    pergunta.respostas.forEach(resposta => {

        const botao = document.createElement("button");

        botao.className =
            "resposta-quiz block w-full text-left p-4 mb-4 rounded-xl border border-[#E3C3CE] bg-white transition";

        botao.textContent = resposta.texto;

        botao.addEventListener("click", function() {

            for (let nome in resposta.pontos) {
                pontuacao[nome] += resposta.pontos[nome];
            }

            perguntaAtual++;

            mostrarPergunta();

        });

        quizConteudo.appendChild(botao);

    });

    const progresso = document.createElement("p");

    progresso.className = "text-sm text-[#857587] mt-6";

    progresso.textContent =
        "Pergunta " + (perguntaAtual + 1) + " de " + perguntas.length;

    quizConteudo.appendChild(progresso);

}

// RESULTADO

function mostrarResultado() {

    let maiorPontuacao = -1;
    let resultado = "";

    for (let nome in pontuacao) {

        if (pontuacao[nome] > maiorPontuacao) {

            maiorPontuacao = pontuacao[nome];
            resultado = nome;

        }

    }

    const personagem = personalidades.find(p => p.nome === resultado);

    const motivos = {

        "Hipócrates":
        "Você se identifica com a observação, o cuidado e a busca por compreender as pessoas e o mundo. Assim como Hipócrates, valoriza a investigação e o conhecimento que pode ajudar a vida de outras pessoas.",

        "Arquimedes":
        "Você tem um lado lógico, criativo e gosta de encontrar soluções para desafios. Assim como Arquimedes, seu jeito de pensar combina raciocínio, curiosidade e criatividade.",

        "Hildegarda de Bingen":
        "Você tem curiosidade por diferentes áreas, valoriza a criatividade e gosta de enxergar conexões entre assuntos. Assim como Hildegarda, seu conhecimento pode ir muito além de uma única área.",

        "Gutenberg":
        "Você acredita que ideias e informações podem transformar o mundo. Assim como Gutenberg, valoriza a comunicação, a criatividade e a possibilidade de compartilhar conhecimentos.",

        "Ada Lovelace":
        "Você tem imaginação, gosta de pensar no futuro e enxergar possibilidades onde outras pessoas talvez não vejam. Assim como Ada, combina criatividade com pensamento lógico.",

        "Michael Faraday":
        "Você tem espírito investigativo e gosta de descobrir como as coisas funcionam. Assim como Faraday, aprender, testar e explorar novas ideias fazem parte do seu jeito de pensar.",

        "Nelson Mandela":
        "Você valoriza a justiça, a igualdade e acredita que suas atitudes podem fazer diferença na vida das pessoas. Assim como Mandela, tem um lado persistente e preocupado com a sociedade.",

        "Albert Einstein":
        "Você é curioso(a), questionador(a) e gosta de explorar ideias que vão além do óbvio. Assim como Einstein, seu jeito de pensar busca compreender os mistérios e possibilidades do mundo."

    };

    quizConteudo.innerHTML = `

        <div class="text-center">

            <div class="text-7xl mb-5">
                ${personagem.emoji}
            </div>

            <p class="text-[#8D5369] font-semibold mb-3">
                SEU RESULTADO
            </p>

            <h2 class="text-3xl font-bold text-[#713B50] mb-4">
                Você se identifica com ${personagem.nome}!
            </h2>

            <p class="text-[#8D5369] mb-5">
                ${personagem.area}
            </p>

            <div class="bg-[#F3E2E7] rounded-2xl p-6 text-left mb-6">

                <p class="text-[#443541] leading-relaxed">
                    ${motivos[personagem.nome]}
                </p>

            </div>

            <div class="bg-[#FBF7F2] border border-[#E8D9DF] rounded-2xl p-6 text-left mb-6">

                <h3 class="text-xl font-bold text-[#713B50] mb-4">
                    Um pouco sobre ${personagem.nome}
                </h3>

                <p class="text-[#655563] leading-relaxed mb-4">
                    ${personagem.resumo}
                </p>

                <p class="text-[#443541] leading-relaxed">
                    ${personagem.bio}
                </p>

            </div>

            <button
                id="refazerQuiz"
                class="botao px-6 py-3 rounded-xl">

                Refazer quiz

            </button>

        </div>

    `;

    document.getElementById("refazerQuiz").addEventListener("click", iniciarQuiz);

}

// INICIALIZAÇÃO

criarCards(personalidades);

iniciarQuiz();