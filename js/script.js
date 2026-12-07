
// MÁQUINA DO TEMPO — JavaScript
// Este arquivo deve ficar dentro da pasta "js".

const personalidades = [
  {
    nome: "Hipócrates", en: "Hippocrates", epoca: "Antiguidade", epocaEn: "Ancient History",
    area: "Medicina", areaEn: "Medicine", data: "c. 460–370 a.C.", dataEn: "c. 460–370 BC", emoji: "🩺",
    foto: "https://commons.wikimedia.org/wiki/Special:FilePath/Portrait%20of%20Hippocrates%20Wellcome%20L0046422.jpg",
    resumo: "Conhecido como um dos nomes mais importantes da medicina, defendia que as doenças tinham causas naturais.",
    resumoEn: "One of the most important figures in medicine, he argued that diseases had natural causes.",
    bio: "Hipócrates foi um médico da Grécia Antiga, frequentemente chamado de pai da medicina. Defendia que as doenças deveriam ser compreendidas por meio da observação e da investigação, e não apenas por explicações sobrenaturais. A tradição hipocrática valorizou a ética médica e influenciou a prática da medicina por muitos séculos.",
    bioEn: "Hippocrates was an Ancient Greek physician, often called the father of medicine. He argued that illnesses should be understood through observation and investigation rather than supernatural explanations. The Hippocratic tradition valued medical ethics and influenced medical practice for centuries."
  },
  {
    nome: "Arquimedes", en: "Archimedes", epoca: "Antiguidade", epocaEn: "Ancient History",
    area: "Matemática e Engenharia", areaEn: "Mathematics and Engineering", data: "c. 287–212 a.C.", dataEn: "c. 287–212 BC", emoji: "📐",
    foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAqsW_3bg7Q4DzCVzYvHDl2AKLBSODgBmFAwg6aeBAYk8QGPA4Kgpo_OE&s=10",
    resumo: "Matemático e inventor que usava a criatividade e o raciocínio para resolver problemas.",
    resumoEn: "A mathematician and inventor who used creativity and reasoning to solve problems.",
    bio: "Arquimedes foi um matemático, físico e inventor da Grécia Antiga. Contribuiu para a geometria, a mecânica e a engenharia. É conhecido por estudos sobre alavancas, equilíbrio e empuxo, princípio relacionado ao comportamento dos corpos em líquidos. Suas descobertas influenciaram diversas áreas da ciência.",
    bioEn: "Archimedes was an Ancient Greek mathematician, physicist and inventor. He contributed to geometry, mechanics and engineering. He is known for his studies of levers, balance and buoyancy. His discoveries influenced many areas of science."
  },
  {
    nome: "Hildegarda de Bingen", en: "Hildegard of Bingen", epoca: "Idade Média", epocaEn: "Middle Ages",
    area: "Ciência, Música e Cultura", areaEn: "Science, Music and Culture", data: "1098–1179", dataEn: "1098–1179", emoji: "🌿",
    foto: "https://commons.wikimedia.org/wiki/Special:FilePath/Hildegard%20von%20Bingen.jpg",
    resumo: "Mulher que explorou diferentes áreas do conhecimento, como música, natureza, medicina e escrita.",
    resumoEn: "A woman who explored many fields, including music, nature, medicine and writing.",
    bio: "Hildegarda de Bingen foi uma abadessa, escritora, compositora e estudiosa alemã. Produziu textos sobre natureza, saúde e espiritualidade, compôs músicas e registrou suas ideias em obras ilustradas. Sua trajetória mostra a participação de mulheres na produção intelectual medieval e a conexão entre diferentes áreas do conhecimento.",
    bioEn: "Hildegard of Bingen was a German abbess, writer, composer and scholar. She wrote about nature, health and spirituality, composed music and recorded her ideas in illustrated works. Her life shows women's participation in medieval intellectual culture and the connections between different fields of knowledge."
  },
  {
    nome: "Johannes Gutenberg", en: "Johannes Gutenberg", epoca: "Idade Média", epocaEn: "Middle Ages",
    area: "Tecnologia e Impressão", areaEn: "Technology and Printing", data: "c. 1400–1468", dataEn: "c. 1400–1468", emoji: "📚",
    foto: "https://commons.wikimedia.org/wiki/Special:FilePath/Anonymous%20portrait%20of%20Johannes%20Gutenberg%20dated%201440%2C%20Gutenberg%20Museum.JPG",
    resumo: "Contribuiu para transformar a produção de livros e a circulação do conhecimento.",
    resumoEn: "He helped transform book production and the spread of knowledge.",
    bio: "Johannes Gutenberg foi um inventor e gráfico alemão associado à difusão da prensa de tipos móveis na Europa, no século XV. A técnica permitiu produzir livros em maior quantidade e com mais rapidez do que a cópia manual. Isso favoreceu a circulação de textos, ideias e conhecimentos.",
    bioEn: "Johannes Gutenberg was a German inventor and printer associated with the spread of movable-type printing in Europe in the 15th century. This method made it possible to produce books faster and in greater quantities than copying by hand, helping ideas and knowledge circulate."
  },
  {
    nome: "Ada Lovelace", en: "Ada Lovelace", epoca: "Revolução Industrial", epocaEn: "Industrial Revolution",
    area: "Computação", areaEn: "Computing", data: "1815–1852", dataEn: "1815–1852", emoji: "💻",
    foto: "https://commons.wikimedia.org/wiki/Special:FilePath/Ada%20Lovelace%20portrait%20circa%201840.jpg",
    resumo: "Matemática que imaginou possibilidades para máquinas muito além de simples cálculos.",
    resumoEn: "A mathematician who imagined machines doing far more than simple calculations.",
    bio: "Ada Lovelace foi uma matemática britânica que estudou a máquina analítica projetada por Charles Babbage. Em suas anotações, descreveu um método para calcular números de Bernoulli, frequentemente considerado um dos primeiros algoritmos destinados a uma máquina. Também percebeu que máquinas poderiam manipular símbolos e não apenas números, antecipando ideias da computação.",
    bioEn: "Ada Lovelace was a British mathematician who studied Charles Babbage's Analytical Engine. In her notes, she described a method for calculating Bernoulli numbers, often considered one of the first algorithms intended for a machine. She also understood that machines could manipulate symbols, not just numbers, anticipating ideas in computing."
  },
  {
    nome: "Michael Faraday", en: "Michael Faraday", epoca: "Revolução Industrial", epocaEn: "Industrial Revolution",
    area: "Física e Eletricidade", areaEn: "Physics and Electricity", data: "1791–1867", dataEn: "1791–1867", emoji: "⚡",
    foto: "https://commons.wikimedia.org/wiki/Special:FilePath/Portrait%20of%20Michael%20Faraday%20%281791-1867%29%20Wellcome%20M0011250.jpg",
    resumo: "Cientista que realizou importantes descobertas sobre eletricidade e magnetismo.",
    resumoEn: "A scientist who made important discoveries about electricity and magnetism.",
    bio: "Michael Faraday foi um físico e químico britânico. Suas pesquisas sobre eletromagnetismo levaram à descoberta da indução eletromagnética, princípio fundamental para geradores elétricos. Também contribuiu para a eletroquímica e ficou conhecido por seus experimentos e pela divulgação científica.",
    bioEn: "Michael Faraday was a British physicist and chemist. His research on electromagnetism led to the discovery of electromagnetic induction, a key principle behind electric generators. He also contributed to electrochemistry and became known for his experiments and science communication."
  },
  {
    nome: "Nelson Mandela", en: "Nelson Mandela", epoca: "Século XX", epocaEn: "20th Century",
    area: "Direitos Humanos", areaEn: "Human Rights", data: "1918–2013", dataEn: "1918–2013", emoji: "✊",
    foto: "https://commons.wikimedia.org/wiki/Special:FilePath/Nelson%20Mandela%201994.jpg",
    resumo: "Líder que lutou contra o racismo e pela igualdade, justiça e liberdade.",
    resumoEn: "A leader who fought racism and stood for equality, justice and freedom.",
    bio: "Nelson Mandela foi um advogado e líder sul-africano que combateu o apartheid, sistema de segregação racial da África do Sul. Passou 27 anos preso e, após sua libertação, participou das negociações que encerraram o regime. Em 1994, tornou-se o primeiro presidente negro do país eleito em uma eleição democrática inclusiva e tornou-se referência mundial na defesa dos direitos humanos.",
    bioEn: "Nelson Mandela was a South African lawyer and leader who fought apartheid, the country's system of racial segregation. He spent 27 years in prison and, after his release, took part in negotiations that ended the regime. In 1994, he became South Africa's first Black president elected in an inclusive democratic election and a global symbol of human rights."
  },
  {
    nome: "Albert Einstein", en: "Albert Einstein", epoca: "Século XX", epocaEn: "20th Century",
    area: "Física", areaEn: "Physics", data: "1879–1955", dataEn: "1879–1955", emoji: "🧠",
    foto: "https://commons.wikimedia.org/wiki/Special:FilePath/Albert%20Einstein%20Head.jpg",
    resumo: "Cientista que revolucionou a física com suas ideias sobre espaço, tempo e energia.",
    resumoEn: "A scientist who revolutionized physics with ideas about space, time and energy.",
    bio: "Albert Einstein foi um físico teórico nascido na Alemanha. Desenvolveu a teoria da relatividade especial e, depois, a teoria da relatividade geral, que transformaram a compreensão do espaço, do tempo e da gravidade. Recebeu o Prêmio Nobel de Física de 1921 por sua explicação do efeito fotoelétrico.",
    bioEn: "Albert Einstein was a German-born theoretical physicist. He developed the special theory of relativity and later the general theory of relativity, transforming our understanding of space, time and gravity. He received the 1921 Nobel Prize in Physics for his explanation of the photoelectric effect."
  }
];

let ingles = false;

const $ = (id) => document.getElementById(id);
const cards = $('cards');
const busca = $('busca');
const filtro = $('filtroEpoca');
const quizConteudo = $('quizConteudo');

function criarCards(lista = personalidades) {
  cards.innerHTML = '';

  lista.forEach((p) => {
    const card = document.createElement('article');
    card.className = 'card bg-white rounded-2xl p-5 shadow-md border border-[#E8D9DF]';

    const imagem = document.createElement('img');
    imagem.className = 'foto';
    imagem.src = p.foto;
    imagem.alt = ingles ? p.en : p.nome;
    imagem.loading = 'lazy';

    imagem.onerror = () => {
      imagem.onerror = null;
      imagem.src = 'https://placehold.co/600x420/F3E2E7/713B50?text=' + encodeURIComponent(ingles ? 'Image unavailable' : 'Imagem indisponível');
      imagem.style.objectFit = 'contain';
    };

    const titulo = document.createElement('h3');
    titulo.className = 'text-xl font-bold mb-2 text-[#713B50]';
    titulo.textContent = ingles ? p.en : p.nome;

    const periodo = document.createElement('p');
    periodo.className = 'text-sm text-[#8D5369] font-semibold mb-2';
    periodo.textContent = `${ingles ? p.epocaEn : p.epoca} • ${ingles ? p.dataEn : p.data}`;

    const area = document.createElement('p');
    area.className = 'text-sm text-[#655563] font-semibold mb-3';
    area.textContent = ingles ? p.areaEn : p.area;

    const resumo = document.createElement('p');
    resumo.className = 'text-[#655563] leading-relaxed mb-5';
    resumo.textContent = ingles ? p.resumoEn : p.resumo;

    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'botao saiba rounded-xl px-4 py-3';
    botao.textContent = ingles ? 'Learn more' : 'Saiba mais';
    botao.addEventListener('click', () => abrirModal(p));

    card.append(imagem, titulo, periodo, area, resumo, botao);
    cards.appendChild(card);
  });

  $('mensagemVazia').classList.toggle('hidden', lista.length > 0);
}

function filtrar() {
  const termo = busca.value.trim().toLocaleLowerCase();
  const epocaSelecionada = filtro.value;

  const lista = personalidades.filter((p) => {
    const conteudo = [
      p.nome, p.en, p.area, p.areaEn,
      p.resumo, p.resumoEn, p.bio, p.bioEn
    ].join(' ').toLocaleLowerCase();

    return conteudo.includes(termo) &&
      (!epocaSelecionada || p.epoca === epocaSelecionada);
  });

  criarCards(lista);
}

busca.addEventListener('input', filtrar);
filtro.addEventListener('change', filtrar);

let pessoaNoModal = null;

function abrirModal(p) {
  pessoaNoModal = p;

  $('modalEpoca').textContent =
    `${ingles ? p.epocaEn : p.epoca} • ${ingles ? p.dataEn : p.data} • ${ingles ? p.areaEn : p.area}`;

  $('modalNome').textContent = `${p.emoji} ${ingles ? p.en : p.nome}`;

  $('modalFoto').onerror = () => {
    $('modalFoto').onerror = null;
    $('modalFoto').src = 'https://placehold.co/600x420/F3E2E7/713B50?text=' +
      encodeURIComponent(ingles ? 'Image unavailable' : 'Imagem indisponível');
    $('modalFoto').style.objectFit = 'contain';
  };

  $('modalFoto').style.objectFit = 'cover';
  $('modalFoto').src = p.foto;
  $('modalFoto').alt = ingles ? p.en : p.nome;
  $('modalBio').textContent = ingles ? p.bioEn : p.bio;

  $('modal').classList.remove('hidden');
}

function fecharModal() {
  $('modal').classList.add('hidden');
}

$('fecharModal').addEventListener('click', fecharModal);

$('modal').addEventListener('click', (event) => {
  if (event.target === $('modal')) fecharModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') fecharModal();
});

// PERGUNTAS DO QUIZ

const perguntas = [
  {
    pt: 'Quando aparece um problema difícil, o que você costuma fazer?',
    en: 'When you face a difficult problem, what do you usually do?',
    respostas: [
      ['Tento entender o problema observando os detalhes.', 'I try to understand it by observing the details.', 'Hipócrates', 'Michael Faraday'],
      ['Procuro uma solução lógica e faço cálculos.', 'I look for a logical solution and do calculations.', 'Arquimedes', 'Albert Einstein'],
      ['Imagino possibilidades e penso em criar algo.', 'I imagine possibilities and think about creating something.', 'Ada Lovelace', 'Johannes Gutenberg'],
      ['Penso em como o problema afeta outras pessoas.', 'I think about how the problem affects other people.', 'Nelson Mandela', 'Hildegarda de Bingen']
    ]
  },
  {
    pt: 'Qual atividade você mais gostaria de fazer?',
    en: 'Which activity would you most like to do?',
    respostas: [
      ['Descobrir como o corpo humano e a natureza funcionam.', 'Discover how the human body and nature work.', 'Hipócrates', 'Hildegarda de Bingen'],
      ['Construir, inventar ou testar alguma coisa.', 'Build, invent or test something.', 'Arquimedes', 'Michael Faraday'],
      ['Criar um programa ou projeto tecnológico.', 'Create a program or technology project.', 'Ada Lovelace', 'Johannes Gutenberg'],
      ['Participar de uma ação que ajude a sociedade.', 'Take part in an action that helps society.', 'Nelson Mandela', 'Hildegarda de Bingen']
    ]
  },
  {
    pt: 'Qual característica mais combina com você?',
    en: 'Which characteristic describes you best?',
    respostas: [
      ['Sou observador(a) e gosto de compreender as coisas.', 'I am observant and like understanding things.', 'Hipócrates', 'Albert Einstein'],
      ['Sou criativo(a) e gosto de inventar.', 'I am creative and like inventing.', 'Ada Lovelace', 'Arquimedes'],
      ['Sou curioso(a) e gosto de experimentar.', 'I am curious and like experimenting.', 'Michael Faraday', 'Arquimedes'],
      ['Sou persistente e acredito que mudanças são possíveis.', 'I am persistent and believe change is possible.', 'Nelson Mandela', 'Johannes Gutenberg']
    ]
  },
  {
    pt: 'Se pudesse deixar uma contribuição para o mundo, qual seria?',
    en: 'If you could make a contribution to the world, what would it be?',
    respostas: [
      ['Melhorar a saúde e a qualidade de vida.', 'Improve health and quality of life.', 'Hipócrates', 'Hildegarda de Bingen'],
      ['Criar uma descoberta científica ou invenção.', 'Make a scientific discovery or invention.', 'Arquimedes', 'Albert Einstein'],
      ['Desenvolver algo tecnológico que facilite a vida.', 'Develop technology that makes life easier.', 'Ada Lovelace', 'Michael Faraday'],
      ['Lutar por um mundo mais justo.', 'Fight for a fairer world.', 'Nelson Mandela', 'Hildegarda de Bingen']
    ]
  },
  {
    pt: 'O que mais desperta sua curiosidade?',
    en: 'What makes you most curious?',
    respostas: [
      ['O funcionamento do universo e seus mistérios.', 'How the universe works and its mysteries.', 'Albert Einstein', 'Arquimedes'],
      ['Como máquinas e computadores funcionam.', 'How machines and computers work.', 'Ada Lovelace', 'Michael Faraday'],
      ['A natureza e os seres vivos.', 'Nature and living things.', 'Hildegarda de Bingen', 'Hipócrates'],
      ['A história e as transformações sociais.', 'History and social changes.', 'Nelson Mandela', 'Johannes Gutenberg']
    ]
  },
  {
    pt: 'Em um trabalho em grupo, qual papel você provavelmente assumiria?',
    en: 'In a group project, which role would you probably take?',
    respostas: [
      ['Pesquisar informações e organizar tudo.', 'Research information and organize everything.', 'Hipócrates', 'Johannes Gutenberg'],
      ['Pensar nas ideias e propor soluções diferentes.', 'Think of ideas and suggest different solutions.', 'Ada Lovelace', 'Albert Einstein'],
      ['Testar as ideias na prática.', 'Test ideas in practice.', 'Michael Faraday', 'Arquimedes'],
      ['Organizar o grupo e ouvir todos.', 'Organize the group and listen to everyone.', 'Nelson Mandela', 'Hildegarda de Bingen']
    ]
  },
  {
    pt: 'Qual frase mais combina com seu jeito de pensar?',
    en: 'Which sentence best matches your way of thinking?',
    respostas: [
      ['Sempre existe algo novo para aprender.', 'There is always something new to learn.', 'Albert Einstein', 'Michael Faraday'],
      ['Uma boa ideia pode mudar o mundo.', 'A good idea can change the world.', 'Ada Lovelace', 'Johannes Gutenberg'],
      ['Conhecimento também serve para ajudar as pessoas.', 'Knowledge can also help people.', 'Hipócrates', 'Nelson Mandela'],
      ['Não precisamos pensar igual para encontrar soluções.', 'We do not need to think alike to find solutions.', 'Arquimedes', 'Hildegarda de Bingen']
    ]
  }
];

// CONTROLE DO QUIZ

let perguntaAtual = 0;
let pontuacao = {};
let respostaSelecionada = null;

function iniciarQuiz() {
  perguntaAtual = 0;
  respostaSelecionada = null;
  pontuacao = {};

  personalidades.forEach((p) => {
    pontuacao[p.nome] = 0;
  });

  mostrarPergunta();
}

function mostrarPergunta() {
  if (perguntaAtual >= perguntas.length) {
    mostrarResultado();
    return;
  }

  respostaSelecionada = null;

  const pergunta = perguntas[perguntaAtual];
  quizConteudo.innerHTML = '';

  const titulo = document.createElement('h3');
  titulo.className = 'text-2xl font-bold text-[#713B50] mb-6';
  titulo.textContent = `${perguntaAtual + 1}. ${ingles ? pergunta.en : pergunta.pt}`;
  quizConteudo.appendChild(titulo);

  pergunta.respostas.forEach((resposta) => {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'resposta-quiz block w-full text-left p-4 mb-4 rounded-xl border border-[#E3C3CE] bg-white transition';
    botao.textContent = ingles ? resposta[1] : resposta[0];

    botao.addEventListener('click', () => {
      respostaSelecionada = resposta;

      document.querySelectorAll('.resposta-quiz').forEach((b) => {
        b.classList.remove('bg-[#F3E2E7]', 'border-[#713B50]');
      });

      botao.classList.add('bg-[#F3E2E7]', 'border-[#713B50]');
      proxima.disabled = false;
      proxima.classList.remove('opacity-50', 'cursor-not-allowed');
    });

    quizConteudo.appendChild(botao);
  });

  const progresso = document.createElement('p');
  progresso.className = 'text-sm text-[#857587] mt-6 mb-4';
  progresso.textContent = ingles
    ? `Question ${perguntaAtual + 1} of ${perguntas.length}`
    : `Pergunta ${perguntaAtual + 1} de ${perguntas.length}`;

  quizConteudo.appendChild(progresso);

  const proxima = document.createElement('button');
  proxima.type = 'button';
  proxima.className = 'botao px-6 py-3 rounded-xl opacity-50 cursor-not-allowed';
  proxima.textContent = ingles ? 'Next question' : 'Próxima pergunta';
  proxima.disabled = true;

  proxima.addEventListener('click', () => {
    if (!respostaSelecionada) return;

    pontuacao[respostaSelecionada[2]] += 2;
    pontuacao[respostaSelecionada[3]] += 1;

    perguntaAtual++;
    mostrarPergunta();
  });

  quizConteudo.appendChild(proxima);
}

// RESULTADO DO QUIZ

function mostrarResultado() {
  const nomeResultado = Object.keys(pontuacao)
    .sort((a, b) => pontuacao[b] - pontuacao[a])[0];

  const p = personalidades.find((item) => item.nome === nomeResultado);
  quizConteudo.innerHTML = '';

  const container = document.createElement('div');
  container.className = 'text-center';

  const imagem = document.createElement('img');
  imagem.src = p.foto;
  imagem.alt = ingles ? p.en : p.nome;
  imagem.className = 'w-40 h-40 object-cover object-top rounded-full mx-auto mb-5';
  imagem.onerror = () => {
    imagem.style.display = 'none';
  };

  const subtitulo = document.createElement('p');
  subtitulo.className = 'text-[#8D5369] font-semibold mb-3';
  subtitulo.textContent = ingles ? 'YOUR RESULT' : 'SEU RESULTADO';

  const titulo = document.createElement('h2');
  titulo.className = 'text-3xl font-bold text-[#713B50] mb-4';
  titulo.textContent = ingles
    ? `You identify with ${p.en}!`
    : `Você se identifica com ${p.nome}!`;

  const area = document.createElement('p');
  area.className = 'text-[#8D5369] mb-5';
  area.textContent = ingles ? p.areaEn : p.area;

  const bio = document.createElement('p');
  bio.className = 'text-left leading-relaxed bg-[#F3E2E7] rounded-2xl p-6 mb-6';
  bio.textContent = ingles ? p.bioEn : p.bio;

  const repetir = document.createElement('button');
  repetir.type = 'button';
  repetir.id = 'refazerQuiz';
  repetir.className = 'botao px-6 py-3 rounded-xl';
  repetir.textContent = ingles ? 'Try again' : 'Refazer quiz';
  repetir.addEventListener('click', iniciarQuiz);

  container.append(imagem, subtitulo, titulo, area, bio, repetir);
  quizConteudo.appendChild(container);
}

// TRADUÇÃO DA PÁGINA

function traduzirPagina() {
  ingles = !ingles;
  document.documentElement.lang = ingles ? 'en' : 'pt-BR';

  document.querySelectorAll('[data-pt][data-en]').forEach((elemento) => {
    elemento.textContent = ingles ? elemento.dataset.en : elemento.dataset.pt;
  });

  $('idioma').textContent = ingles ? '🇧🇷 Português' : '🇺🇸 English';

  busca.placeholder = ingles
    ? '🔎 Search by name, field or topic...'
    : '🔎 Pesquise por nome, área ou assunto...';

  const nomesEpocas = ingles
    ? ['', 'Ancient History', 'Middle Ages', 'Industrial Revolution', '20th Century']
    : ['Todas as épocas', 'Antiguidade', 'Idade Média', 'Revolução Industrial', 'Século XX'];

  Array.from(filtro.options).forEach((opcao, indice) => {
    opcao.textContent = nomesEpocas[indice];
  });

  filtrar();
  iniciarQuiz();

  if (!$('modal').classList.contains('hidden') && pessoaNoModal) {
    abrirModal(pessoaNoModal);
  }
}

// INICIALIZAÇÃO

$('idioma').addEventListener('click', traduzirPagina);

criarCards();
iniciarQuiz();
