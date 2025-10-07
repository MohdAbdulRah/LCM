// Load score and level from localStorage
let score = parseInt(localStorage.getItem('score')) || 0;
let level = parseInt(localStorage.getItem('level')) || 1;
let num1, num2, correctAnswer;
let timer;
let timeLeft = 10;

let previousLevel = level;
const questionEl = document.getElementById('question');
const balloonsContainer = document.getElementById('balloons-container');
const scoreEl = document.getElementById('score');
const nextBtn = document.getElementById('next-btn');
const timerEl = document.getElementById('timer');

const popSound = document.getElementById('pop-sound');
const correctSound = document.getElementById('correct-sound');
const wrongSound = document.getElementById('wrong-sound');

function launchConfetti() {
    const container = document.getElementById('confetti-container');
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.backgroundColor = `hsl(${Math.random()*360}, 70%, 60%)`;
        confetti.style.width = confetti.style.height = Math.random() * 8 + 6 + 'px';
        container.appendChild(confetti);

        // Remove confetti after animation
        confetti.addEventListener('animationend', () => {
            confetti.remove();
        });
    }
}


// Generate random number based on level
function randomNumber() {
    return Math.floor(Math.random() * (10 + level * 2)) + 2;
}

// Calculate LCM
function lcm(a, b) {
    let max = Math.max(a, b);
    while (true) {
        if (max % a === 0 && max % b === 0) return max;
        max++;
    }
}

// Generate question and balloons
function generateQuestion() {
    clearInterval(timer);
    timeLeft = 10;
    timerEl.textContent = `Time Left: ${timeLeft}s`;
    startTimer();

    balloonsContainer.innerHTML = '';
    num1 = randomNumber();
    num2 = randomNumber();
    correctAnswer = lcm(num1, num2);
    questionEl.textContent = `Find the LCM of ${num1} and ${num2}`;

    let options = [correctAnswer];
    while (options.length < 3) {
        let option = randomNumber() * randomNumber();
        if (!options.includes(option)) options.push(option);
    }
    options.sort(() => Math.random() - 0.5);

    options.forEach(opt => {
        const balloon = document.createElement('div');
        balloon.className = 'balloon';
        balloon.textContent = opt;
        balloon.addEventListener('click', () => checkAnswer(opt, balloon));
        balloonsContainer.appendChild(balloon);
    });

    updateScore(); // Update display on new question
}

// Check answer
function checkAnswer(selected, balloon) {
    popSound.play();
    clearInterval(timer);

    if (selected === correctAnswer) {
        correctSound.play();
        score++;
        if (score % 5 === 0) level++;
        balloon.style.background = '#90ee90';
        launchConfetti();
    } else {
        wrongSound.play();
        balloon.style.background = '#ff4c4c';
    }

    // Save score & level to localStorage
    localStorage.setItem('score', score);
    localStorage.setItem('level', level);

    updateScore();

    if(level > previousLevel) {
        const scoreEl = document.getElementById('score');
        scoreEl.classList.add('level-up');
        setTimeout(() => scoreEl.classList.remove('level-up'), 600);
        previousLevel = level; // update previousLevel
    }
}

// Update score display
function updateScore() {
    scoreEl.textContent = `Score: ${score} | Level: ${level}`;
}

// Timer countdown
function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timerEl.textContent = `Time Left: ${timeLeft}s`;
        if (timeLeft <= 0) {
            clearInterval(timer);
            alert(`Time's up! Correct answer was ${correctAnswer}`);
            generateQuestion();
        }
    }, 1000);
}

// Next question button
nextBtn.addEventListener('click', generateQuestion);

// Initialize first question
generateQuestion();
