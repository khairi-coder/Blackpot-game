let card = [];
let sum = 0;
let hasBlackJack = false;
let isAlive = false;
let message = "";

console.log(card);

let messageEl = document.getElementById("message-el");
//let sumEl = document.getElementById("sum-el");
let sumEl = document.querySelector("#sum-el");
let cardEl = document.getElementById("card-el");
let startGameButton = document.getElementById("start-game");
let newCardButton = document.getElementById("new-card");
let player = {
  name: "Ummulkhairi",
  chips: 149,
};
let playerEl = document.getElementById("player-el");
playerEl.textContent = player.name + " $" + player.chips;

function getRandomCard() {
  let randomNumber = Math.floor(Math.random() * 13) + 1;
  if (randomNumber > 10) {
    return 10;
  } else if (randomNumber === 1) {
    return 11;
  } else {
    return randomNumber;
  }
}

function startGame() {
  isAlive = true;
  hasBlackJack = false;
  let firstCard = getRandomCard();
  let secondCard = getRandomCard();
  card = [firstCard, secondCard];
  sum = firstCard + secondCard;
  return renderGame();
}

function renderGame() {
  sumEl.textContent = `sum: ${sum}`;

  cardEl.textContent = `card: `;
  for (let i = 0; i < card.length; i++) {
    cardEl.textContent += card[i] + " ";
  }

  if (sum <= 20) {
    message = "Do u want to draw a new card?";
  } else if (sum === 21) {
    message = "Whoo! you've got a Blackjack!";
    hasBlackJack = true;
  } else {
    message = "u are out of the game";
    isAlive = false;
  }
  messageEl.textContent = message;
}

function newCard() {
  if (!isAlive || hasBlackJack) {
    return;
  }

  let Card = getRandomCard();
  sum += Card;
  card.push(Card);
  renderGame();
}

startGameButton.addEventListener("click", startGame);
newCardButton.addEventListener("click", newCard);
