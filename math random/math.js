// Generates a whole number from 0 to 9
const randomNum = Math.floor(Math.random() * 10);
//console.log(randomNum);

function getRandomInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Example: Get a number from 5 to 15 (inclusive)
//console.log(getRandomInteger(15, 15));

function rollDice() {
  let randomNumber = Math.floor(Math.random() * 6) + 1;
  return randomNum;
}

console.log(rollDice());
