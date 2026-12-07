// PERSONALIDADES

const personalidades = [
    {
        nome: "Hipócrates",
        ingles: "Hippocrates",
        epoca: "Antiguidade",
        area: "Medicina",
        data: "460 a.C. – 370 a.C.",
        emoji: "🩺",
        imagem: "https://commons.wikimedia.org/wiki/Special:FilePath/Hippocrates.jpg",
        resumo: "Conhecido como um dos nomes mais importantes da medicina, defendia que as doenças tinham causas naturais.",
        resumoEN: "Known as one of the most important figures in medicine, he believed diseases had natural causes.",
        bio: "Hipócrates foi um médico da Grécia Antiga, considerado uma das figuras mais importantes da história da medicina. Ele defendia que as doenças deveriam ser compreendidas por meio da observação e da investigação, e não apenas por explicações sobrenaturais. Seus estudos ajudaram a desenvolver a medicina como uma área de conhecimento. Também é associado ao famoso Juramento de Hipócrates, relacionado à ética médica.",
        bioEN: "Hippocrates was a physician from Ancient Greece, considered one of the most important figures in the history of medicine. He believed diseases should be understood through observation and investigation rather than supernatural explanations. His ideas helped develop medicine as a field of knowledge. He is also associated with the Hippocratic Oath, related to medical ethics."
    },
    {
        nome: "Arquimedes",
        ingles: "Archimedes",
        epoca: "Antiguidade",
        area: "Matemática e Engenharia",
        data: "287 a.C. – 212 a.C.",
        emoji: "📐",
        imagem: "https://commons.wikimedia.org/wiki/Special:FilePath/Archimedes.jpg",
        resumo: "Um inventor e matemático que usava a criatividade e o raciocínio para resolver problemas.",
        resumoEN: "An inventor and mathematician who used creativity and reasoning to solve problems.",
        bio: "Arquimedes foi um matemático, físico e inventor da Grécia Antiga. Ele contribuiu para a matemática, a física e a engenharia, sendo conhecido por seus estudos sobre alavancas, equilíbrio e empuxo. Uma de suas descobertas mais conhecidas é o princípio de Arquimedes, que explica o comportamento dos corpos quando estão mergulhados em líquidos. Suas ideias influenciaram diversas áreas da ciência.",
        bioEN: "Archimedes was a mathematician, physicist and inventor from Ancient Greece. He contributed to mathematics, physics and engineering, becoming known for his studies on levers, balance and buoyancy. One of his most famous discoveries is the Archimedes' principle, which explains how objects behave when immersed in liquids. His ideas influenced many areas of science."
    },
    {
        nome: "Hildegarda de Bingen",
        ingles: "Hildegard of Bingen",
        epoca: "Idade Média",
        area: "Ciência, Música e Cultura",
        data: "1098 – 1179",
        emoji: "🌿",
        imagem: "https://commons.wikimedia.org/wiki/Special:FilePath/Hildegard_von_Bingen.jpg",
        resumo: "Uma mulher que explorou diferentes áreas do conhecimento, como música, natureza, medicina e escrita.",
        resumoEN: "A woman who explored different areas of knowledge, including music, nature, medicine and writing.",
        bio: "Hildegarda de Bingen foi uma religiosa, escritora, compositora e estudiosa alemã da Idade Média. Produziu trabalhos sobre natureza, saúde, música e espiritualidade. Também escreveu livros e compôs músicas religiosas. Sua atuação demonstra como o conhecimento podia reunir diferentes áreas e como as mulheres também contribuíram para a história intelectual, mesmo enfrentando limitações na sociedade da época.",
        bioEN: "Hildegard of Bingen was a German religious leader, writer, composer and scholar from the Middle Ages. She produced works about nature, health, music and spirituality. She also wrote books and composed religious music. Her work shows how knowledge could connect different fields and how women contributed to intellectual history despite the limitations of society at the time."
    },
    {
        nome: "Gutenberg",
        ingles: "Johannes Gutenberg",
        epoca: "Idade Média",
        area: "Tecnologia",
        data: "c. 1400 – 1468",
        emoji: "📚",
        imagem: "https://commons.wikimedia.org/wiki/Special:FilePath/Johannes_Gutenberg.jpg",
        resumo: "Contribuiu para transformar a maneira como os livros eram produzidos e como o conhecimento circulava.",
        resumoEN: "He helped transform the way books were produced and knowledge was shared.",
        bio: "Johannes Gutenberg foi um inventor alemão responsável pelo desenvolvimento da prensa de tipos móveis na Europa, no século XV. Essa tecnologia permitiu produzir livros em maior quantidade e com mais rapidez do que a cópia manual. Sua invenção facilitou a circulação de informações, ampliou o acesso à leitura e contribuiu para transformações culturais e educacionais na sociedade.",
        bioEN: "Johannes Gutenberg was a German inventor responsible for developing the movable-type printing press in Europe during the 15th century. This technology made it possible to produce books in greater quantities and faster than copying them by hand. His invention helped information circulate, expanded access to reading and contributed to cultural and educational changes."
    },
    {
        nome: "Ada Lovelace",
        ingles: "Ada Lovelace",
        epoca: "Revolução Industrial",
        area: "Computação",
        data: "1815 – 1852",
        emoji: "💻",
        imagem: "https://commons.wikimedia.org/wiki/Special:FilePath/Ada_Lovelace_portrait.jpg",
        resumo: "Uma matemática que imaginou possibilidades para máquinas muito além de simples cálculos.",
        resumoEN: "A mathematician who imagined machines doing much more than simple calculations.",
        bio: "Ada Lovelace foi uma matemática inglesa que estudou as possibilidades da máquina analítica de Charles Babbage. Ela elaborou um algoritmo que é frequentemente reconhecido como um dos primeiros destinados a ser executados por uma máquina. Ada percebeu que essas máquinas poderiam trabalhar com informações além dos números, antecipando ideias importantes para o desenvolvimento da computação. Por isso, é considerada uma pioneira da programação.",
        bioEN: "Ada Lovelace was an English mathematician who studied the possibilities of Charles Babbage's Analytical Engine. She developed an algorithm often recognized as one of the first intended to be carried out by a machine. Ada understood that these machines could work with information beyond numbers, anticipating important ideas for the development of computing. She is considered a pioneer of programming."
    },
    {
        nome: "Michael Faraday",
        ingles: "Michael Faraday",
        epoca: "Revolução Industrial",
        area: "Física e Eletricidade",
        data: "1791 – 1867",
        emoji: "⚡",
        imagem: "https://commons.wikimedia.org/wiki/Special:FilePath/Michael_Faraday.jpg",
        resumo: "Um cientista curioso que realizou importantes descobertas sobre eletricidade e magnetismo.",
        resumoEN: "A curious scientist who made important discoveries about electricity and magnetism.",
        bio: "Michael Faraday foi um cientista inglês que contribuiu significativamente para o estudo do eletromagnetismo e da eletroquímica. Uma de suas descobertas mais importantes foi a indução eletromagnética, fundamental para o funcionamento de geradores elétricos. Mesmo tendo tido uma educação formal limitada, tornou-se um dos cientistas mais importantes de sua época por meio de estudos e experimentos.",
        bioEN: "Michael Faraday was an English scientist who made important contributions to electromagnetism and electrochemistry. One of his most important discoveries was electromagnetic induction, which is essential to the operation of electric generators. Despite having limited formal education, he became one of the most important scientists of his time through research and experiments."
    },
    {
        nome: "Nelson Mandela",
        ingles: "Nelson Mandela",
        epoca: "Século XX",
        area: "Direitos Humanos",
        data: "1918 – 2013",
        emoji: "✊",
        imagem: "https://commons.wikimedia.org/wiki/Special:FilePath/Nelson_Mandela.jpg",
        resumo: "Um líder que lutou contra o racismo e pela igualdade, justiça e liberdade.",
        resumoEN: "A leader who fought against racism and for equality, justice and freedom.",
        bio: "Nelson Mandela foi um líder sul-africano que lutou contra o apartheid, sistema de segregação racial que existia na África do Sul. Por sua atuação política, passou 27 anos preso. Após ser libertado, participou das negociações que ajudaram a encerrar o apartheid e, em 1994, tornou-se o primeiro presidente negro eleito democraticamente no país. Recebeu o Prêmio Nobel da Paz em 1993 e tornou-se uma referência mundial na luta pelos direitos humanos.",
        bioEN: "Nelson Mandela was a South African leader who fought against apartheid, a system of racial segregation in South Africa. Because of his political activities, he spent 27 years in prison. After his release, he took part in negotiations that helped end apartheid and, in 1994, became the first Black president democratically elected in the country. He received the Nobel Peace Prize in 1993 and became a worldwide symbol of human rights."
    },
    {
        nome: "Albert Einstein",
        ingles: "Albert Einstein",
        epoca: "Século XX",
        area: "Física",
        data: "1879 – 1955",
        emoji: "🧠",
        imagem: "https://commons.wikimedia.org/wiki/Special:FilePath/Einstein_1921_by_F_Schmutzer.jpg",
        resumo: "Um cientista que revolucionou a física e ficou conhecido por suas ideias sobre espaço, tempo e energia.",
        resumoEN: "A scientist who revolutionized physics with his ideas about space, time and energy.",
        bio: "Albert Einstein foi um físico alemão que desenvolveu a teoria da relatividade, uma das ideias mais importantes da física moderna. Sua famosa equação E = mc² mostrou a relação entre massa e energia. Em 1921, recebeu o Prêmio Nobel de Física por sua explicação do efeito fotoelétrico. Seus estudos transformaram a compreensão científica sobre o universo e continuam influenciando a ciência até hoje.",
        bioEN: "Albert Einstein was a German physicist who developed the theory of relativity, one of the most important ideas in modern physics. His famous equation E = mc² showed the relationship between mass and energy. In 1921, he received the Nobel Prize in Physics for his explanation of the photoelectric effect. His studies transformed scientific understanding of the universe and continue to influence science today."
    }
];


// ELEMENTOS

const cards = document.getElementById("cards");
const busca = document.getElementById("busca");
const filtroEpoca = document.getElementById("filtroEpoca");
const mensagemVazia = document.getElementById("mensagemVazia");
const quizConteudo = document.getElementById("quizConteudo");

let idiomaAtual = "pt";


// TRADUÇÃO

function atualizarIdioma() {

    document.querySelectorAll("[data-pt]").forEach(elemento => {
        elemento.textContent = elemento.dataset[idiomaAtual];
    });

    busca.placeholder = idiomaAtual === "pt"
        ? "🔎 Pesquise por nome, área ou assunto..."
        : "🔎 Search by name, area or subject...";

    document.getElementById("idioma").textContent =
        idiomaAtual === "pt" ? "English" : "Português";

    document.documentElement.lang =
        idiomaAtual === "pt" ? "pt-BR" : "en";

    criarCards(personalidades);
    iniciarQuiz();
}

document.getElementById("idioma").addEventListener("click", () => {

    idiomaAtual = idiomaAtual === "pt" ? "en" : "pt";

    atualizarIdioma();

});


// CARDS

function criarCards(lista) {

    cards.innerHTML = "";

    lista.forEach(personagem => {

        const card = document.createElement("div");

        card.className = "card bg-white rounded-2xl p-6 shadow-md border border-[#E8D9DF]";

        const nome = idiomaAtual === "pt"
            ? personagem.nome
            : personagem.ingles;

        const resumo = idiomaAtual === "pt"
            ? personagem.resumo
            : personagem.resumoEN;

        card.innerHTML = `

            <img
                src="${personagem.imagem}"
                alt="${nome}"
                class="imagem-pessoa"
                loading="lazy"
                onerror="this.style.display='none'">

            <h3 class="text-xl font-bold mb-2 text-[#713B50]">
                ${nome}
            </h3>

            <p class="text-sm text-[#8D5369] font-semibold mb-2">
                ${personagem.data}
            </p>

            <p class="text-sm text-[#8D5369] font-semibold mb-3">
                ${personagem.epoca} • ${personagem.area}
            </p>

            <p class="text-[#655563] leading-relaxed mb-5">
                ${resumo}
            </p>

            <button
                class="botao botao-saiba"
                onclick="abrirModal('${personagem.nome}')">

                ${idiomaAtual === "pt" ? "Saiba mais" : "Learn more"}

            </button>

        `;

        cards.appendChild(card);

    });

    mensagemVazia.classList.toggle("hidden", lista.length !== 0);

}


// BUSCA E FILTRO

function filtrar() {

    const texto = busca.value.toLowerCase();
    const epocaSelecionada = filtroEpoca.value;

    const listaFiltrada = personalidades.filter(personagem => {

        const combinaTexto =
            personagem.nome.toLowerCase().includes(texto) ||
            personagem.ingles.toLowerCase().includes(texto) ||
            personagem.area.toLowerCase().includes(texto) ||
            personagem.resumo.toLowerCase().includes(texto) ||
            personagem.resumoEN.toLowerCase().includes(texto);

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
        personagem.data + " • " + personagem.epoca + " • " + personagem.area;

    document.getElementById("modalNome").textContent =
        personagem.emoji + " " +
        (idiomaAtual === "pt" ? personagem.nome : personagem.ingles);

    document.getElementById("modalImagem").src =
        personagem.imagem;

    document.getElementById("modalImagem").alt =
        personagem.nome;

    document.getElementById("modalBio").textContent =
        idiomaAtual === "pt" ? personagem.bio : personagem.bioEN;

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
        pergunta: {
            pt: "1. Quando aparece um problema difícil, o que você costuma fazer?",
            en: "1. When a difficult problem appears, what do you usually do?"
        },
        respostas: [
            {
                texto: { pt: "Tento entender o problema observando todos os detalhes.", en: "I try to understand the problem by observing every detail." },
                pontos: { "Hipócrates": 2, "Michael Faraday": 1 }
            },
            {
                texto: { pt: "Procuro uma solução lógica e faço cálculos se necessário.", en: "I look for a logical solution and calculate if necessary." },
                pontos: { "Arquimedes": 2, "Albert Einstein": 1 }
            },
            {
                texto: { pt: "Imagino possibilidades diferentes e penso em como criar algo.", en: "I imagine different possibilities and think about creating something." },
                pontos: { "Ada Lovelace": 2, "Gutenberg": 1 }
            },
            {
                texto: { pt: "Penso em como esse problema afeta outras pessoas.", en: "I think about how this problem affects other people." },
                pontos: { "Nelson Mandela": 2, "Hildegarda de Bingen": 1 }
            }
        ]
    },

    {
        pergunta: {
            pt: "2. Qual atividade você mais gostaria de fazer?",
            en: "2. Which activity would you most like to do?"
        },
        respostas: [
            {
                texto: { pt: "Descobrir como o corpo humano e a natureza funcionam.", en: "Discover how the human body and nature work." },
                pontos: { "Hipócrates": 2, "Hildegarda de Bingen": 1 }
            },
            {
                texto: { pt: "Construir, inventar ou testar alguma coisa.", en: "Build, invent or test something." },
                pontos: { "Arquimedes": 2, "Michael Faraday": 1 }
            },
            {
                texto: { pt: "Criar um programa, projeto ou ideia tecnológica.", en: "Create a program, project or technological idea." },
                pontos: { "Ada Lovelace": 2, "Gutenberg": 1 }
            },
            {
                texto: { pt: "Participar de uma ação que ajude a sociedade.", en: "Take part in an activity that helps society." },
                pontos: { "Nelson Mandela": 2, "Hildegarda de Bingen": 1 }
            }
        ]
    },

    {
        pergunta: {
            pt: "3. Qual dessas características mais combina com você?",
            en: "3. Which of these characteristics describes you best?"
        },
        respostas: [
            {
                texto: { pt: "Sou observador(a) e gosto de compreender as coisas.", en: "I am observant and like understanding things." },
                pontos: { "Hipócrates": 2, "Albert Einstein": 1 }
            },
            {
                texto: { pt: "Sou criativo(a) e gosto de inventar.", en: "I am creative and like inventing." },
                pontos: { "Arquimedes": 1, "Ada Lovelace": 2 }
            },
            {
                texto: { pt: "Sou curioso(a) e gosto de experimentar.", en: "I am curious and like experimenting." },
                pontos: { "Michael Faraday": 2, "Arquimedes": 1 }
            },
            {
                texto: { pt: "Sou persistente e acredito que mudanças são possíveis.", en: "I am persistent and believe change is possible." },
                pontos: { "Nelson Mandela": 2, "Gutenberg": 1 }
            }
        ]
    },

    {
        pergunta: {
            pt: "4. Se você pudesse deixar uma contribuição para o mundo, qual seria?",
            en: "4. If you could make a contribution to the world, what would it be?"
        },
        respostas: [
            {
                texto: { pt: "Ajudar a melhorar a saúde e a qualidade de vida.", en: "Help improve health and quality of life." },
                pontos: { "Hipócrates": 2, "Hildegarda de Bingen": 1 }
            },
            {
                texto: { pt: "Criar uma descoberta científica ou invenção.", en: "Create a scientific discovery or invention." },
                pontos: { "Michael Faraday": 1, "Arquimedes": 2, "Albert Einstein": 1 }
            },
            {
                texto: { pt: "Desenvolver algo tecnológico que facilite a vida.", en: "Develop technology that makes life easier." },
                pontos: { "Ada Lovelace": 2, "Gutenberg": 1 }
            },
            {
                texto: { pt: "Lutar por um mundo mais justo para todos.", en: "Fight for a fairer world for everyone." },
                pontos: { "Nelson Mandela": 2, "Hildegarda de Bingen": 1 }
            }
        ]
    },

    {
        pergunta: {
            pt: "5. O que mais desperta sua curiosidade?",
            en: "5. What makes you most curious?"
        },
        respostas: [
            {
                texto: { pt: "O funcionamento do universo e seus mistérios.", en: "How the universe works and its mysteries." },
                pontos: { "Albert Einstein": 2, "Arquimedes": 1 }
            },
            {
                texto: { pt: "Como as máquinas, computadores e tecnologias funcionam.", en: "How machines, computers and technology work." },
                pontos: { "Ada Lovelace": 2, "Michael Faraday": 1 }
            },
            {
                texto: { pt: "A natureza, os seres vivos e suas relações.", en: "Nature, living beings and their relationships." },
                pontos: { "Hildegarda de Bingen": 2, "Hipócrates": 1 }
            },
            {
                texto: { pt: "A história, as pessoas e as transformações sociais.", en: "History, people and social transformations." },
                pontos: { "Nelson Mandela": 2, "Gutenberg": 1 }
            }
        ]
    },

    {
        pergunta: {
            pt: "6. Em um trabalho em grupo, qual papel você provavelmente assumiria?",
            en: "6. In a group project, which role would you probably take?"
        },
        respostas: [
            {
                texto: { pt: "Pesquisar informações e organizar tudo.", en: "Research information and organize everything." },
                pontos: { "Gutenberg": 1, "Hipócrates": 2 }
            },
            {
                texto: { pt: "Pensar nas ideias e propor soluções diferentes.", en: "Think of ideas and suggest different solutions." },
                pontos: { "Ada Lovelace": 2, "Albert Einstein": 1 }
            },
            {
                texto: { pt: "Testar as ideias na prática e descobrir o que funciona.", en: "Test ideas in practice and find out what works." },
                pontos: { "Michael Faraday": 2, "Arquimedes": 1 }
            },
            {
                texto: { pt: "Organizar o grupo e garantir que todos sejam ouvidos.", en: "Organize the group and make sure everyone is heard." },
                pontos: { "Nelson Mandela": 2, "Hildegarda de Bingen": 1 }
            }
        ]
    },

    {
        pergunta: {
            pt: "7. Qual frase mais combina com seu jeito de pensar?",
            en: "7. Which sentence best matches your way of thinking?"
        },
        respostas: [
            {
                texto: { pt: "Sempre existe algo novo para aprender.", en: "There is always something new to learn." },
                pontos: { "Albert Einstein": 2, "Michael Faraday": 1 }
            },
            {
                texto: { pt: "Uma boa ideia pode mudar o mundo.", en: "A good idea can change the world." },
                pontos: { "Ada Lovelace": 2, "Gutenberg": 1 }
            },
            {
                texto: { pt: "Conhecimento também serve para ajudar as pessoas.", en: "Knowledge can also help people." },
                pontos: { "Hipócrates": 1, "Nelson Mandela": 2 }
            },
            {
                texto: { pt: "Não precisamos pensar igual para encontrar soluções.", en: "We do not need to think alike to find solutions." },
                pontos: { "Arquimedes": 1, "Hildegarda de Bingen": 2 }
            }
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

    titulo.textContent = pergunta.pergunta[idiomaAtual];

    quizConteudo.appendChild(titulo);

    pergunta.respostas.forEach(resposta => {

        const botao = document.createElement("button");

        botao.className =
            "resposta-quiz block w-full text-left p-4 mb-4 rounded-xl border border-[#E3C3CE] bg-white transition";

        botao.textContent = resposta.texto[idiomaAtual];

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
        idiomaAtual === "pt"
            ? "Pergunta " + (perguntaAtual + 1) + " de " + perguntas.length
            : "Question " + (perguntaAtual + 1) + " of " + perguntas.length;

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

        "Hipócrates": {
            pt: "Você se identifica com a observação, o cuidado e a busca por compreender as pessoas e o mundo. Assim como Hipócrates, valoriza a investigação e o conhecimento que pode ajudar outras pessoas.",
            en: "You identify with observation, care and the search to understand people and the world. Like Hippocrates, you value research and knowledge that can help others."
        },

        "Arquimedes": {
            pt: "Você tem um lado lógico, criativo e gosta de encontrar soluções para desafios. Assim como Arquimedes, seu jeito de pensar combina raciocínio, curiosidade e criatividade.",
            en: "You are logical and creative and enjoy finding solutions to challenges. Like Archimedes, your way of thinking combines reasoning, curiosity and creativity."
        },

        "Hildegarda de Bingen": {
            pt: "Você tem curiosidade por diferentes áreas, valoriza a criatividade e gosta de enxergar conexões entre assuntos. Assim como Hildegarda, seu conhecimento pode ir muito além de uma única área.",
            en: "You are curious about different fields, value creativity and enjoy connecting different subjects. Like Hildegard, your knowledge can go beyond a single area."
        },

        "Gutenberg": {
            pt: "Você acredita que ideias e informações podem transformar o mundo. Assim como Gutenberg, valoriza a comunicação, a criatividade e a possibilidade de compartilhar conhecimentos.",
            en: "You believe ideas and information can transform the world. Like Gutenberg, you value communication, creativity and sharing knowledge."
        },

        "Ada Lovelace": {
            pt: "Você tem imaginação, gosta de pensar no futuro e enxergar possibilidades onde outras pessoas talvez não vejam. Assim como Ada, combina criatividade com pensamento lógico.",
            en: "You have imagination, enjoy thinking about the future and seeing possibilities others may not notice. Like Ada, you combine creativity with logical thinking."
        },

        "Michael Faraday": {
            pt: "Você tem espírito investigativo e gosta de descobrir como as coisas funcionam. Assim como Faraday, aprender, testar e explorar novas ideias fazem parte do seu jeito de pensar.",
            en: "You have an investigative spirit and enjoy discovering how things work. Like Faraday, learning, testing and exploring new ideas are part of your way of thinking."
        },

        "Nelson Mandela": {
            pt: "Você valoriza a justiça, a igualdade e acredita que suas atitudes podem fazer diferença na vida das pessoas. Assim como Mandela, tem um lado persistente e preocupado com a sociedade.",
            en: "You value justice and equality and believe your actions can make a difference in people's lives. Like Mandela, you are persistent and care about society."
        },

        "Albert Einstein": {
            pt: "Você é curioso(a), questionador(a) e gosta de explorar ideias que vão além do óbvio. Assim como Einstein, seu jeito de pensar busca compreender os mistérios e possibilidades do mundo.",
            en: "You are curious, questioning and enjoy exploring ideas beyond the obvious. Like Einstein, your way of thinking seeks to understand the mysteries and possibilities of the world."
        }

    };

    const nome = idiomaAtual === "pt"
        ? personagem.nome
        : personagem.ingles;

    const motivo = motivos[personagem.nome][idiomaAtual];

    quizConteudo.innerHTML = `

        <div class="text-center">

            <div class="text-7xl mb-5">
                ${personagem.emoji}
            </div>

            <p class="text-[#8D5369] font-semibold mb-3">
                ${idiomaAtual === "pt" ? "SEU RESULTADO" : "YOUR RESULT"}
            </p>

            <h2 class="text-3xl font-bold text-[#713B50] mb-4">
                ${idiomaAtual === "pt"
                    ? "Você se identifica com " + nome + "!"
                    : "You identify with " + nome + "!"}
            </h2>

            <p class="text-[#8D5369] mb-5">
                ${personagem.area}
            </p>

            <div class="bg-[#F3E2E7] rounded-2xl p-6 text-left mb-6">

                <p class="text-[#443541] leading-relaxed">
                    ${motivo}
                </p>

            </div>

            <div class="bg-[#FBF7F2] border border-[#E8D9DF] rounded-2xl p-6 text-left mb-6">

                <h3 class="text-xl font-bold text-[#713B50] mb-4">
                    ${idiomaAtual === "pt"
                        ? "Um pouco sobre " + nome
                        : "A little about " + nome}
                </h3>

                <p class="text-[#655563] leading-relaxed mb-4">
                    ${idiomaAtual === "pt"
                        ? personagem.resumo
                        : personagem.resumoEN}
                </p>

                <p class="text-[#443541] leading-relaxed">
                    ${idiomaAtual === "pt"
                        ? personagem.bio
                        : personagem.bioEN}
                </p>

            </div>

            <button
                id="refazerQuiz"
                class="botao px-6 py-3 rounded-xl">

                ${idiomaAtual === "pt" ? "Refazer quiz" : "Retake quiz"}

            </button>

        </div>

    `;

    document.getElementById("refazerQuiz").addEventListener("click", iniciarQuiz);

}


// INICIALIZAÇÃO

criarCards(personalidades);

iniciarQuiz();
