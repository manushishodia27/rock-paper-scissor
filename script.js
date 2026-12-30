const MOVES = ['rock', 'paper', 'scissors'];
const BEATS = { rock: 'scissors', paper: 'rock', scissors: 'paper' };
const score = { wins: 0, losses: 0, draws: 0 };

const movesText = document.getElementById('moves');
const resultText = document.getElementById('result');

function computerMove() {
  return MOVES[Math.floor(Math.random() * MOVES.length)];
}

// Returns which counter the round belongs to.
function decide(player, computer) {
  if (player === computer) return 'draws';
  return BEATS[player] === computer ? 'wins' : 'losses';
}

function updateScore() {
  for (const key in score) {
    document.getElementById(key).textContent = score[key];
  }
}

function play(player) {
  const computer = computerMove();
  const outcome = decide(player, computer);
  score[outcome] += 1;
  updateScore();

  const messages = { wins: ['You win!', 'win'], losses: ['You lose!', 'lose'], draws: ["It's a draw!", 'draw'] };
  const [message, style] = messages[outcome];
  movesText.textContent = `You chose ${player}. Computer chose ${computer}.`;
  resultText.textContent = message;
  resultText.className = style;
}

document.querySelectorAll('[data-move]').forEach((button) => {
  button.addEventListener('click', () => play(button.dataset.move));
});

document.getElementById('reset').addEventListener('click', () => {
  score.wins = score.losses = score.draws = 0;
  updateScore();
  movesText.textContent = 'Make your first move.';
  resultText.textContent = '';
});
