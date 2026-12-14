// ==========================================
// 1. CHARADAS + CONFIRMAÇÃO APÓS A 4ª CHARADA
// ==========================================
const charadas = [
    {
        titulo: "Charada 1",
        pergunta: "O que a Sophia Gatti fez na Julia que todo mundo pegou ?",
        dica: "Gazim.",
        respostas: ["Fofuchinha", "fofuchinha"]
    },
    {
        titulo: "Charada 2",
        pergunta: "Qual o meme que a Sophia conseguiu saturar.",
        dica: "Denise.",
        respostas: [
            "O Denise sai da live",
            "o denise sai da live",
            "O Denise sai da live.",
            "o denise sai da live.",
            "O Denise sai da live!",
            "o denise sai da live!",
            "Denise sai da live",
            "denise sai da live",
            "O Denise vai sair da live",
            "o denise vai sair da live",
            "O Denise saindo da live",
            "o denise saindo da live"
        ]
    },
    {
        titulo: "Charada 3",
        pergunta: "Não tenho quatro patas, mas vivo soltando um 'au-au' do nada e tenho a mania de deixar marca de dente nos outros. Quem sou eu ?",
        dica: "Olha para o espelho.",
        respostas: ["Sophia", "sophia"]
    },
    {
        titulo: "Ultima Charada",
        pergunta: "Eu fiz o Fac, toco vários instrumentos e mandei um vídeo andando de moto. Quem sou eu?",
        dica: "Fama.",
        respostas: [
            "Félix", "félix",
            "Matheus", "matheus",
            "coiso", "coisinho",
            "amor", "namo", "namorado",
            "Coiso", "Coisinho",
            "Amor", "Namo", "Namorado"
        ]
    }
];

let indiceCharada = 0;

const gateScreen = document.getElementById('gate-screen');
const bookWrapper = document.getElementById('book-wrapper');
const riddleStep = document.getElementById('riddle-step');
const riddleBox = document.getElementById('riddle-box');
const confirmLastBox = document.getElementById('confirm-last-box');

const riddleTitle = document.getElementById('riddle-title');
const riddleQuestion = document.getElementById('riddle-question');
const riddleHint = document.getElementById('riddle-hint');
const btnToggleHint = document.getElementById('btn-toggle-hint');
const riddleInput = document.getElementById('riddle-input');
const btnSubmitRiddle = document.getElementById('btn-submit-riddle');
const riddleFeedback = document.getElementById('riddle-feedback');

const btnConfirmYes = document.getElementById('btn-confirm-yes');
const btnConfirmNo = document.getElementById('btn-confirm-no');

const bgMusic = document.getElementById('bg-music');
const btnMusicToggle = document.getElementById('btn-music-toggle');

function normalizar(texto) {
    return String(texto ?? "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

function renderizarCharada() {
    const atual = charadas[indiceCharada];
    riddleStep.textContent = `Charada ${indiceCharada + 1} de ${charadas.length}`;
    riddleTitle.textContent = atual.titulo;
    riddleQuestion.textContent = atual.pergunta;
    riddleHint.textContent = `Dica: ${atual.dica}`;
    riddleHint.classList.add('hidden');
    btnToggleHint.textContent = "Ver dica";
    riddleInput.value = "";
    riddleFeedback.textContent = "";
    riddleInput.focus();
}

btnToggleHint.addEventListener('click', () => {
    const escondida = riddleHint.classList.contains('hidden');
    riddleHint.classList.toggle('hidden');
    btnToggleHint.textContent = escondida ? "Esconder dica" : "Ver dica";
});

function avancarCharadas() {
    const proximo = indiceCharada + 1;

    if (proximo < charadas.length) {
        indiceCharada = proximo;
        renderizarCharada();
    } else {
        riddleStep.textContent = "Tudo pronto!";
        riddleBox.classList.add('hidden');
        confirmLastBox.classList.remove('hidden');
    }
}

btnSubmitRiddle.addEventListener('click', () => {
    const resposta = normalizar(riddleInput.value);
    if (!resposta) {
        riddleFeedback.textContent = "Digite uma resposta antes de enviar.";
        return;
    }

    const atual = charadas[indiceCharada];
    const respostasValidas = (atual.respostas || [])
        .map((item) => normalizar(item))
        .filter((item) => item.length > 0);

    const aceitaQualquer = respostasValidas.length === 0;
    const acertou = aceitaQualquer || respostasValidas.some((alvo) =>
        resposta.includes(alvo)
    );

    if (acertou) {
        avancarCharadas();
    } else {
        riddleFeedback.textContent = "Ainda não é isso. Tente de novo ou veja a dica!";
    }
});

riddleInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') btnSubmitRiddle.click();
});

// Botão "Sim" entra na hora
btnConfirmYes.addEventListener('click', abrirPresente);

// Botão "Calma" mostra a frase, dá tempo de ler e entra
btnConfirmNo.addEventListener('click', () => {
    confirmLastBox.innerHTML = `
        <p class="wait-message">Pra que esperar mais?</p>
    `;

    setTimeout(() => {
        abrirPresente();
    }, 2600);
});

function abrirPresente() {
    bgMusic.volume = 0.6;
    bgMusic.play().catch(() => { });
    gateScreen.classList.add('hidden');
    bookWrapper.classList.remove('hidden');
    iniciarAutoplaySlider();
}

btnMusicToggle.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play();
        btnMusicToggle.textContent = "🔊 Música tocando";
    } else {
        bgMusic.pause();
        btnMusicToggle.textContent = "🔇 Música pausada";
    }
});

// ==========================================
// 2. SLIDER DAS FOTOS EM CIMA DO JORNAL (94 FOTOS)
// ==========================================
const arquivosFotosSlider = [
    "Foto1.jpg", "Foto2.jpeg", "Foto3.jpeg", "Foto4.jpeg", "Foto5.jpeg",
    "Foto6.jpeg", "Foto7.jpeg", "Foto8.jpeg", "Foto9.jpeg", "Foto10.jpeg",
    "Foto11.jpeg", "Foto12.jpeg", "Foto13.jpeg", "Foto14.jpeg", "Foto15.jpeg",
    "Foto16.jpeg", "Foto17.jpeg", "Foto19.jpeg", "Foto20.jpeg", "Foto21.jpeg",
    "Foto22.jpeg", "Foto23.jpeg", "Foto24.jpeg", "Foto25.jpeg", "Foto26.jpeg",
    "Foto27.jpeg", "Foto28.jpeg", "Foto29.jpeg", "Foto30.jpeg", "Foto31.jpeg",
    "Foto32.jpeg", "Foto33.jpeg", "Foto34.jpeg", "Foto35.jpeg", "Foto36.jpeg",
    "Foto37.jpeg", "Foto38.jpeg", "Foto39.jpeg", "Foto40.jpeg", "Foto41.jpeg",
    "Foto42.jpeg", "Foto44.jpeg", "Foto45.jpeg", "Foto46.jpeg", "Foto47.jpeg",
    "Foto48.jpeg", "Foto49.jpeg", "Foto60.jpeg", "Foto61.jpeg", "Foto62.jpeg",
    "Foto63.jpeg", "Foto64.jpeg", "Foto65.jpeg", "Foto66.jpeg", "Foto67.jpeg",
    "Foto68.jpeg", "Foto69.jpeg", "Foto70.jpeg", "Foto71.jpeg", "Foto72.jpeg",
    "Foto73.jpeg", "Foto74.jpeg", "Foto75.jpeg", "Foto76.jpeg", "Foto81.jpeg",
    "Foto82.jpeg", "Foto83.jpeg", "Foto84.jpeg", "Foto85.jpeg", "Foto86.jpeg",
    "Foto87.jpeg", "Foto88.jpeg", "Foto89.jpeg", "Foto90.jpeg", "Foto91.jpeg",
    "Foto92.jpeg", "Foto93.jpeg", "Foto94.jpeg", "Foto95.jpeg", "Foto96.jpeg",
    "Foto97.jpeg", "Foto98.jpeg", "Foto99.jpeg", "Foto100.jpeg", "Foto101.jpeg",
    "Foto102.jpeg", "Foto103.jpeg", "Foto104.jpeg", "Foto105.jpeg", "Foto106.jpg",
    "Foto107.jpg", "Foto108.jpg", "Foto109.jpg", "Foto110.jpg"
];

const listaFotosSlider = arquivosFotosSlider.map((arquivo, i) => ({
    numero: i + 1,
    src: arquivo
}));

const sliderTrack = document.getElementById('slider-track');
const sliderCounter = document.getElementById('slider-counter');
const btnSliderPrev = document.getElementById('btn-slider-prev');
const btnSliderNext = document.getElementById('btn-slider-next');
const btnSliderAutoplay = document.getElementById('btn-slider-autoplay');
const btnSliderRandom = document.getElementById('btn-slider-random');

if (sliderCounter) {
    sliderCounter.textContent = `${listaFotosSlider.length} lembranças`;
}

let sliderAutoplayAtivo = true;
let intervaloSlider = null;

function renderizarSlider() {
    sliderTrack.innerHTML = listaFotosSlider.map((foto, idx) => `
        <div class="slider-item" data-idx="${idx}" title="Clique para ampliar (${foto.src})">
            <img
                src="${foto.src}"
                alt="Lembrança ${foto.numero}"
                loading="lazy"
            >
            <span class="slider-num">#${foto.numero}</span>
        </div>
    `).join("");

    sliderTrack.querySelectorAll('.slider-item').forEach((item) => {
        item.addEventListener('click', () => {
            abrirLightbox(Number(item.dataset.idx));
        });
    });
}

function rolarSlider(direcao) {
    const passo = Math.max(260, Math.floor(sliderTrack.clientWidth * 0.75));
    const fimDoScroll = sliderTrack.scrollLeft + sliderTrack.clientWidth >= sliderTrack.scrollWidth - 8;

    if (direcao > 0 && fimDoScroll) {
        sliderTrack.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (direcao < 0 && sliderTrack.scrollLeft <= 8) {
        sliderTrack.scrollTo({ left: sliderTrack.scrollWidth, behavior: 'smooth' });
    } else {
        sliderTrack.scrollBy({ left: direcao * passo, behavior: 'smooth' });
    }
}

function iniciarAutoplaySlider() {
    pararAutoplaySlider();
    if (!sliderAutoplayAtivo) return;
    intervaloSlider = setInterval(() => {
        rolarSlider(1);
    }, 3500);
}

function pararAutoplaySlider() {
    if (intervaloSlider) {
        clearInterval(intervaloSlider);
        intervaloSlider = null;
    }
}

btnSliderPrev.addEventListener('click', () => {
    rolarSlider(-1);
    iniciarAutoplaySlider();
});

btnSliderNext.addEventListener('click', () => {
    rolarSlider(1);
    iniciarAutoplaySlider();
});

btnSliderAutoplay.addEventListener('click', () => {
    sliderAutoplayAtivo = !sliderAutoplayAtivo;
    btnSliderAutoplay.textContent = sliderAutoplayAtivo ? "Auto: ON" : "Auto: OFF";
    btnSliderAutoplay.classList.toggle('active', sliderAutoplayAtivo);
    if (sliderAutoplayAtivo) {
        iniciarAutoplaySlider();
    } else {
        pararAutoplaySlider();
    }
});

btnSliderRandom.addEventListener('click', () => {
    const sorteada = Math.floor(Math.random() * listaFotosSlider.length);
    abrirLightbox(sorteada);
});

sliderTrack.addEventListener('mouseenter', pararAutoplaySlider);
sliderTrack.addEventListener('mouseleave', iniciarAutoplaySlider);

// --- LIGHTBOX ---
const photoLightbox = document.getElementById('photo-lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCounter = document.getElementById('lightbox-counter');
const btnLightboxClose = document.getElementById('btn-lightbox-close');
const btnLightboxPrev = document.getElementById('btn-lightbox-prev');
const btnLightboxNext = document.getElementById('btn-lightbox-next');

let indiceLightboxAtual = 0;

function atualizarLightbox() {
    const foto = listaFotosSlider[indiceLightboxAtual];
    if (!foto) return;

    lightboxImg.src = foto.src;
    lightboxImg.alt = `Lembrança ${foto.numero}`;
    lightboxCounter.textContent = `Foto ${foto.numero} de ${listaFotosSlider.length}`;
}

function abrirLightbox(idx) {
    indiceLightboxAtual = idx;
    atualizarLightbox();
    photoLightbox.classList.remove('hidden');
    pararAutoplaySlider();
}

function fecharLightbox() {
    photoLightbox.classList.add('hidden');
    lightboxImg.src = "";
    iniciarAutoplaySlider();
}

btnLightboxClose.addEventListener('click', fecharLightbox);

photoLightbox.addEventListener('click', (e) => {
    if (e.target === photoLightbox) fecharLightbox();
});

btnLightboxPrev.addEventListener('click', () => {
    indiceLightboxAtual = (indiceLightboxAtual - 1 + listaFotosSlider.length) % listaFotosSlider.length;
    atualizarLightbox();
});

btnLightboxNext.addEventListener('click', () => {
    indiceLightboxAtual = (indiceLightboxAtual + 1) % listaFotosSlider.length;
    atualizarLightbox();
});

document.addEventListener('keydown', (e) => {
    if (photoLightbox.classList.contains('hidden')) return;
    if (e.key === 'Escape') fecharLightbox();
    if (e.key === 'ArrowLeft') btnLightboxPrev.click();
    if (e.key === 'ArrowRight') btnLightboxNext.click();
});

// ==========================================
// 3. CONTEÚDO SEPARADO POR PÁGINA
// ==========================================

// PÁGINA 1: Manchete principal sobre ela
const paginaMancheteEla = {
    edicao: "EDIÇÃO DE ANIVERSÁRIO • 15 ANOS",
    dataEdicao: "ESPECIAL DO DIA",
    manchete: "15 anos da Sophia: A garota que ilumina nossos caminhos por onde passa",
    subtitulo: "Entre risadas, acolhimento e um coração gigante, ela marca a vida de todo mundo ao redor.",
    foto: "Foto62.jpeg",
    legenda: "A estrela dessa edição de hoje comemorando seus 15 anos.",
    textoPrincipal: "Hoje a edição inteira é dedicada a celebrar os 15 anos da Sophia!! Alguém capaz de transformar qualquer momento simples em uma lembrança engraçada, seja com uma risada espontânea, um conselho(as vezes péssimo mas é um conselho) na hora certa(ou não) ou um abraço que acolhe.",
    segundoParagrafo: "Quem convive com ela sabe: por trás desse seu jeito divertida, às vezes brava e cheia de piadas(que as vezes ninguém entende), existe uma amiga leal, cheia de fé e impossível de substituir por outra pessoa, pois tinha melhores mas não chegam perto de você.",
    destaqueLateral: "Nota da redação: 15 anos é só o começo de uma fase linda, que Deus guie cada passo seu."
};

// PÁGINA 2: Jornal (o porquê desse presente + foto dela)
const paginaJornal = {
    edicao: "EDITORIAL • PÁGINA 2",
    manchete: "Por que fizemos este presente para você?",
    foto: "Foto32.jpeg",
    legenda: "Um registro especial para abrir as páginas deste livro.",
    motivoPresente: "Porque 15 anos não passam em branco e as palavras soltas no dia a dia nem sempre conseguem representar o tamanho da importância que você tem para tanta gente.",
    contextoExtra: "Reunimos aqui um pedacinho de cada pessoa que se importa com você, para que sempre que quiser lembrar o quanto é querida, você possa abrir estas páginas e ler tudo de novo até não aguentar mais.",
    destaqueRodape: "De todos de quem te ama: feliz 15 anos, So! Aproveite cada segundo do seu dia."
};

// PÁGINAS 3+: Uma página por pessoa (foto + pessoa + descrição)
const paginasPorPessoa = [
    {
        pessoa: "Beatriz Martins",
        subtitulo: "Um pedacinho do carinho por você",
        foto: "Foto93.jpeg",
        descricao: "Feliz 15 minha princesa! Vc é uma das melhores pessoas que eu poderia conhecer, obrigada por fazer parte da minha vida. Que Papai do céu te abençoe e que Maria te cubra com o seu manto de amor. Continue sempre sendo essa menina incrível!! Te amo muitoo🤍"
    },
    {
        pessoa: "Julia Diniz",
        subtitulo: "Um pedacinho do carinho por você",
        foto: "Foto106.jpg",
        descricao: "Feliz seus 15 sophii!! Obrigada por transformar qualquer momento nosso incrível, mesmo quando não tem nada demais acontecendo, acho que isso nos resume mto. Você é mais que especial na minha vidaa e sou mto grata a Deus por ter dado essa companhia incrívell. Pode contar cmg smp que precisar. Te amo muitão!!🧡"
    },
    {
        pessoa: "Mari Prado",
        subtitulo: "Um pedacinho do carinho por você",
        foto: "Foto19.jpeg",
        descricao: "Feliz dia, sophiii. Que sua vida seja sempre repleta de amizades, alegrias e momentos muuuito bons. Voce e uma pessoa incrivel, e eu gosto muuito de ter você por perto e compartilhar todos os nossos momentos juntas. Te amo, irmã 🍊💗"
    },
    {
        pessoa: "Ana Gama",
        subtitulo: "Um pedacinho do carinho por você",
        foto: "Foto21.jpeg",
        descricao: "Parabéns So, que Deus te proteja, te abençoe e te ilumine sempre e que a Virgem Maria te cubra com o seu manto sagrado. Que esse novo ciclo seja cheio de momentos felizes, conquistas e muitas bençãos, e que vc continue sendo essa menina carinhosa, meiga, e cheia do Espírito Santo. Vc pode contar comigo pra tudo que vc precisar. Eu te amo muitoooo ❤️"
    },
    {
        pessoa: "Juliana Sampaio",
        subtitulo: "Um pedacinho do carinho por você",
        foto: "Foto67.jpeg",
        descricao: "Sooo os seus 15 anos chegaram, e eu não poderia estar mais feliz em dizer que eu tenho mt orgulho de ter vc como minha melhor amg. Eu te agradeço por todas as risadas, os momentos, os conselhos, as ajudas e tudo aquilo que nos já vivemos juntas. Vc é uma das minha maiores inspirações, pq eu vejo em vc uma pessoa gentil, alegre, carinhosa, sorridente, um pouco brava e as vezes chata, mas nada disso muda o meu amor por vc. Desde aquele dia no 6 ano quando vc virou para trás para me dizer que eu era sua melhor amg, o meu coração ficou cheio de alegria, e desde ent ele guardou um lugar especial para vc. Sei que muitas vezes brigamos, mas sempre que eu estou passando por uma difícil é vc em quem eu penso contar primeiro. Eu só quero que saiba o quanto eu te amo e o quanto eu tenho orgulho de vc. E lembre de nunca deixar de ser essa menina perfeita que vc é. Eu te amo soo, feliz 15 anos💗🤍"
    },
    {
        pessoa: "Barbara Lopes",
        subtitulo: "Um pedacinho do carinho por você",
        foto: "Foto4.jpeg",
        descricao: "Feliz seu dia So!!! Queria agradecer por todos os nossos momentos juntas,saiba q todos eles foram incríveis, espero q vc continue sendo meu xuxu e meu bb pra sempre. Que Deus te abençoe imensamente, realize todos os seus sonhos meu amor,te amo até a lua ida e volta🤍"
    },
    {
        pessoa: "Maria Klara",
        subtitulo: "Um pedacinho do carinho por você",
        foto: "Foto61.jpeg",
        descricao: "Feliz aniversário soo 🤍!! Parabéns princesa! Q seu dia seja maravilhoso e q vc possa continuar com esse seu brilho especial e esse sorriso lindo q só vc tem, q Deus te abençoe e ilumine sempre, vc é muito especial pra mim e pra todos ao seu redor. Eu te amoo 🤍🤍🤍"
    },
    {
        pessoa: "Larissa Manuela",
        subtitulo: "Um pedacinho do carinho por você",
        foto: "Foto61.jpeg",
        descricao: "Feliz aniversário sophii!! Obgda por ser essa amg incrível,risonha(até dms),alegre,q deixa um pedacinho seu por onde passa com esse carisma que só vc tem, às vezes estressada,mas mto gentil. Eu te amo muitao,conta cmg sempre🧡"
    },
    {
        pessoa: "Benjamin",
        subtitulo: "Um pedacinho do carinho por você",
        foto: "Foto1.jpg",
        descricao: "Parabéns Soso!!! So vc é uma pessoa incrível q eu conheço a 5 anos e no começo a gnt nem se dava tão bem mas dps vc se tornou uma grande amiga minha q eu amo demais e vou guardar pra sempre comigo, espero q vc aproveite mt seu dia e te desejo tudo de bom Feliz 15 ! Te amoooo 💗💗 Com amor Ben Ben"
    },
    {
        pessoa: "Maria Clara",
        subtitulo: "Um pedacinho do carinho por você",
        foto: "Foto107.jpg",
        descricao: "Feliz aniversárioo sophia, mesmo não sendo mttt próximas sei q vc é uma pessoa incrível e extremamente especial para tooodos q te conhecem. Q Deus possa te abençoar nessa sua nova jornada de vida e q Maria possa sempre te guiar no melhor caminhooo, continue sendo a menina maravilhosa q vc é e sempre foi, vc é uma inspiração para toodos e te admiro demaaaiss!! Aproveita seu diiiaa!! te amooo"
    },
    {
        pessoa: "Kathellyn",
        subtitulo: "Um pedacinho do carinho por você",
        foto: "Foto1.jpg",
        descricao: "Feliz aniversário Sophia, muitos anos de vida, saúde e felicidades sempre. Mesmo nos conhecendo a pouco tempo(assim como todo mundo😭) eu já te considero uma amiga, não apenas uma colega, te considero uma das melhores, por você ser diferente, você tem um coração humilde, gentil e acolhedor. Muito obrigada por tudo oque vc fez em tão pouco tempo So, guardo sempre os momentos em que você conversou comigo e me escutou, no dia da igreja quando eu chorei e você me acolheu antes da Maria chegar… parece que conheci vocês há anos( ou vcs sao só pessoas boas msm🙄). Mas enfim, que nunca falte felicidade e Deus na sua vida, que vc sempre esteja sorrindo como sempre, aproveita seu dia! Que Deus, Nossa Senhora e todos os Santos estejam com você.🩷🩵💕"
    },
    {
        pessoa: "Feh Lopes",
        subtitulo: "Um pedacinho do carinho por você",
        foto: "Foto61.jpeg",
        descricao: "Feliz aniversário Colgattiiii!!! Que Deus te abençoe sempre e, que Nossa Senhora te cubra com seu manto sagrado! Muita paz, saúde e realizações em sua vida!! Conta conta comigo pra tudo!! Tudo de bomm smp cuiuda, felicidades👏🏻🧡🍰🎂🥳🐥"
    },
    {
        pessoa: "Lara",
        subtitulo: "Um pedacinho do carinho por você",
        foto: "Foto61.jpeg",
        descricao: "Feliz aniversário Sophia!!!🎉 Queria desejar tudo de bom pra você e agradecer por todos os momentos incríveis que nós tivemos juntas, saiba que você sempre será uma amiga muito especial❤️"
    },
    {
        pessoa: "Paula",
        subtitulo: "Um pedacinho do carinho por você",
        foto: "Foto108.jpg",
        descricao: "Feliz Aniversário princesa, desejo tudo de bom para você, que Deus sempre te abençoe e Maria te cubra com seu manto sagrado, saiba que você é muito importante para mim e sempre vai ser, sou muito grata por te você na minha vida, obrigada por todos os momentos e risadas juntas, pode sempre contar comigo, feliz 15, aproveita essa nova fase, eu te amo muito so🤍"
    },
    {
        pessoa: "Lins",
        subtitulo: "Um pedacinho do carinho por você",
        foto: "Foto109.jpg",
        descricao: "Feliz Aniversário Sophiaaa, desejo o melhor para você do fundo do meu coração, que Deus te abençoe e Maria te cubra com seu manto sagrado, você é muito importante para mim, obrigado por sempre estar aqui quando me sentia perdido, conta csempre cmg. Te amo Sophiaa!!"
    },
    {
        pessoa: "Maria Isabela",
        subtitulo: "Um pedacinho do carinho por você",
        foto: "Foto105.jpeg",
        descricao: " Feliz aniversário Sosooo!! Chegou seu diaa e eu sou muuito grata por nós termos se aproximado mais esse ano, e por todos os momentos! Que Deus te abençoe sempre e Maria te cubra com seu Manto Sagrado, continue sendo essa fofucha que vc é, eu amo vccc parceira 🩵"
    },
    {
        pessoa: "Julia Clemente",
        subtitulo: "Um pedacinho do carinho por você",
        foto: "Foto110.jpg",
        descricao: "Parabéns Sophia! Estou muito feliz e orgulhosa de estar ao seu lado nos tão esperados quinze anos. Espero q vc já saiba q pode contar comigo pra tudo e sempre. Te amooo muitoooo💗💗"
    }
];

const paginas = [
    {
        badge: "Página 1 • Manchete",
        titulo: "Edição Especial: Sobre Você",
        desc: "A manchete de abertura dedicada à aniversariante.",
        render: () => `
            <article class="newspaper-sheet">
                <div class="newspaper-bar">
                    <span>${paginaMancheteEla.edicao}</span>
                    <span>${paginaMancheteEla.dataEdicao}</span>
                </div>

                <div class="newspaper-layout">
                    <div class="newspaper-story">
                        <span class="badge">MANCHETE PRINCIPAL</span>
                        <h3>${paginaMancheteEla.manchete}</h3>
                        <p class="newspaper-lead">${paginaMancheteEla.subtitulo}</p>
                        <p>${paginaMancheteEla.textoPrincipal}</p>
                        <p>${paginaMancheteEla.segundoParagrafo}</p>
                        <div class="newspaper-note">
                            ${paginaMancheteEla.destaqueLateral}
                        </div>
                    </div>

                    <figure class="newspaper-photo-card">
                        <img src="${paginaMancheteEla.foto}" alt="${paginaMancheteEla.legenda}">
                        <figcaption>${paginaMancheteEla.legenda}</figcaption>
                    </figure>
                </div>
            </article>
        `
    },
    {
        badge: "Página 2 • Editorial",
        titulo: "Por Que Este Presente?",
        desc: "O motivo por trás de cada página deste livro.",
        render: () => `
            <article class="newspaper-sheet">
                <div class="newspaper-bar">
                    <span>${paginaJornal.edicao}</span>
                    <span>BASTIDORES DA HOMENAGEM</span>
                </div>

                <div class="newspaper-layout">
                    <div class="newspaper-story">
                        <span class="badge">EDITORIAL</span>
                        <h3>${paginaJornal.manchete}</h3>
                        <p>${paginaJornal.motivoPresente}</p>
                        <p>${paginaJornal.contextoExtra}</p>
                        <div class="newspaper-note">
                            ${paginaJornal.destaqueRodape}
                        </div>
                    </div>

                    <figure class="newspaper-photo-card">
                        <img src="${paginaJornal.foto}" alt="${paginaJornal.legenda}">
                        <figcaption>${paginaJornal.legenda}</figcaption>
                    </figure>
                </div>
            </article>
        `
    },
    ...paginasPorPessoa.map((pessoaObj, index) => ({
        badge: `Página ${index + 3} • ${pessoaObj.pessoa}`,
        titulo: "Recados Especiais",
        desc: "Palavras de quem faz parte da sua história.",
        render: () => `
            <div class="person-page-grid">
                <div class="person-photo-box">
                    <img src="${pessoaObj.foto}" alt="Foto de ${pessoaObj.pessoa}">
                </div>

                <div class="person-content">
                    <h3>${pessoaObj.pessoa}</h3>
                    <p class="person-subtitle">${pessoaObj.subtitulo}</p>
                    <p class="person-description">${pessoaObj.descricao}</p>
                </div>
            </div>
        `
    }))
];

let paginaAtual = 0;

const bookPage = document.getElementById('book-page');
const pageCounter = document.getElementById('page-counter');
const pageDots = document.getElementById('page-dots');
const btnPrevPage = document.getElementById('btn-prev-page');
const btnNextPage = document.getElementById('btn-next-page');

function renderDots() {
    pageDots.innerHTML = "";
    paginas.forEach((p, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `dot ${idx === paginaAtual ? 'active' : ''}`;
        dot.setAttribute('aria-label', `Ir para ${p.badge}`);
        dot.addEventListener('click', () => {
            paginaAtual = idx;
            renderPage();
        });
        pageDots.appendChild(dot);
    });
}

function renderPage() {
    const p = paginas[paginaAtual];
    bookPage.classList.remove('page-anim');
    void bookPage.offsetWidth;
    bookPage.classList.add('page-anim');

    bookPage.innerHTML = `
        <div class="page-header">
            <span class="badge">${p.badge}</span>
            <h2>${p.titulo}</h2>
            <p class="page-desc">${p.desc}</p>
        </div>
        ${p.render()}
    `;

    pageCounter.textContent = `Página ${paginaAtual + 1} de ${paginas.length}`;
    btnPrevPage.disabled = paginaAtual === 0;
    btnNextPage.textContent = paginaAtual === paginas.length - 1 ? "Voltar ao início ↻" : "Próxima página ❯";

    renderDots();
}

btnPrevPage.addEventListener('click', () => {
    if (paginaAtual > 0) {
        paginaAtual--;
        renderPage();
    }
});

btnNextPage.addEventListener('click', () => {
    paginaAtual = (paginaAtual + 1) % paginas.length;
    renderPage();
});

renderizarCharada();
renderizarSlider();
renderPage();