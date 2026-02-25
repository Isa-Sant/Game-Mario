const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const audioJump = document.querySelector('.audiojump');
const gameOver = document.querySelector('.gameover');
const textStart = document.querySelector('#text-start');
const startButton = document.querySelector('#start-button');

let loop;
let gameStarted = false;

// Função que inicia o jogo
function startGame() {
    if (gameStarted) return;

    gameStarted = true;

    startButton.style.display = 'none';
    textStart.innerHTML = "Pressione ESPAÇO para pular";

    pipe.style.animation = 'pipe-animation 3.1s infinite linear';

    loop = setInterval(() => {
        const pipePosition = pipe.offsetLeft;
        const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

        if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80) {
            pipe.style.animation = 'none';
            pipe.style.left = `${pipePosition}px`;

            mario.style.animation = 'none';
            mario.style.bottom = `${marioPosition}px`;

            mario.src = 'img/game-over.png';
            mario.style.width = '75px';
            mario.style.marginLeft = '50px';

            gameOver.currentTime = 0.1;
            gameOver.volume = 0.2;
            gameOver.play();

            textStart.innerHTML = "<strong>GAME OVER</strong>";

            clearInterval(loop);
        }
    }, 10);
}

// Pulo
const rotinapular = () => {
    if (!gameStarted) return;

    mario.classList.add('jump');
    audioJump.currentTime = 0.1;
    audioJump.volume = 0.1;
    audioJump.play();

    setTimeout(() => {
        mario.classList.remove('jump');
    }, 500);
};

// Eventos
startButton.addEventListener('click', startGame);
document.addEventListener('keydown', (e) => {
    if (e.code === "Space") {
        rotinapular();
    }
});



