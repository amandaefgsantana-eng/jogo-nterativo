let cardsArray = [
    'kitty1', 'kitty1', 'kitty2', 'kitty2',
    'kitty3', 'kitty3', 'kitty4', 'kitty4',
    'kitty5', 'kitty5', 'kitty6', 'kitty6',
    'kitty7', 'kitty7', 'kitty8', 'kitty8'
];
let flippedCards = [];
let matchedCards = [];
let score = 0;
let timer;
let seconds = 0;
let minutes = 0;
let gameStarted = false;

const cardImages = {
    'kitty1': 'Hello_Kitty.webp',
    'kitty2': 'Hello_Kitty.webp',
    'kitty3': 'kkk.jpg',
    'kitty4': 'kkk.jpg',
    'kitty5': 'bibi.webp',
    'kitty6': 'bibi.webp',
    'kitty7': 'images.png',
    'kitty8': 'images.png'
};

function startGame() {
    if (gameStarted) return; // Impede o reinício do jogo se já tiver começado

    // Embaralha as cartas
    cardsArray = shuffle(cardsArray);
    matchedCards = [];
    flippedCards = [];
    score = 0;
    seconds = 0;
    minutes = 0;
    gameStarted = true;

    document.getElementById('score').textContent = `Pontos: ${score}`;
    document.getElementById('timer').textContent = `Tempo: 00:00`;

    const gameBoard = document.getElementById('game-board');
    gameBoard.innerHTML = ''; // Limpa o tabuleiro

    // Cria as cartas no jogo
    cardsArray.forEach(card => {
        const cardElement = document.createElement('div');
        cardElement.classList.add('card');
        cardElement.dataset.card = card;

        const imgElement = document.createElement('img');
        imgElement.src = cardImages[card];
        cardElement.appendChild(imgElement);

        cardElement.addEventListener('click', flipCard);
        gameBoard.appendChild(cardElement);
    });

    // Inicia o temporizador
    startTimer();
}

function shuffle(array) {
    let currentIndex = array.length, randomIndex, tempValue;

    // Enquanto houver elementos para embaralhar...
    while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;

        // Troca os elementos
        tempValue = array[currentIndex];
        array[currentIndex] = array[randomIndex];
        array[randomIndex] = tempValue;
    }

    return array;
}

function flipCard() {
    if (flippedCards.length === 2 || this.classList.contains('flipped')) return;

    this.classList.add('flipped');
    flippedCards.push(this);

    // Verifica se as cartas viradas formam um par
    if (flippedCards.length === 2) {
        setTimeout(checkMatch, 800);  // Aguarda 800ms antes de verificar
    }
}

function checkMatch() {
    const [firstCard, secondCard] = flippedCards;

    if (firstCard.dataset.card === secondCard.dataset.card) {
        score += 10;  // Incrementa a pontuação
        matchedCards.push(firstCard.dataset.card); // Adiciona o par no array de matchedCards
        document.getElementById('score').textContent = `Pontos: ${score}`;

        // Se todas as cartas foram combinadas, o jogo acaba
        if (matchedCards.length === cardsArray.length / 2) {
            setTimeout(() => alert('Parabéns! Você completou o jogo!'), 200);
            gameStarted = false;  // Reseta o status do jogo
        }
    } else {
        firstCard.classList.remove('flipped');
        secondCard.classList.remove('flipped');
    }

    flippedCards = []; // Limpa as cartas viradas
}

function startTimer() {
    timer = setInterval(() => {
        seconds++;
        if (seconds === 60) {
            minutes++;
            seconds = 0;
        }

        const formattedTime = `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
        document.getElementById('timer').textContent = `Tempo: ${formattedTime}`;
    }, 1000);
}
