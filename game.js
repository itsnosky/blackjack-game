

let cards = [];
let sum = 0;
let hasBlackJack = false;
let isAlive = false;

let greetingEl = document.getElementById("greeting-el");
let messageEl = document.getElementById("message-el");
  //let sumEl = document.getElementById("sum-el");  //using the getElement method
let sumEl = document.querySelector("#sum-el");  //using the querySelector method
let cardEl = document.querySelector(".card-el");

let player = {
      name: "Sandy",
      chips: 185,
      sayHello: function() {
        console.log("Hello, my name is " + this.name);
      }
}

let playerEl = document.getElementById("player-el");
playerEl.textContent = player.name + ": $" + player.chips;
player.sayHello();

function getRandomNumber() {
  let randomNumber1to13 = Math.floor(Math.random() * 13) + 1;
  if (randomNumber1to13 > 10) {
    return 10;
  } else if (randomNumber1to13 === 1) {
    return 11;
  } else {
    return randomNumber1to13;
  }
}

function startGame() {
  isAlive = true;
  //Generate two random numbers between 1 and 11 and store them in firstCard and secondCard variables
  //Create an array cards that contains firstCard and secondCard
  //Find the sum of firstCard and secondCard and store it in a variable called sum
  let firstCard =  getRandomNumber();
  let secondCard = getRandomNumber();
  cards = [firstCard, secondCard];
  sum = firstCard + secondCard;
  console.log(sum);
  /*let sentence = ["Hello, " + "my " + "name " + "is " + "Sandy."];
  for(let i = 0; i<sentence.length; i++)
    {
      greetingEl.textContent += sentence[i];
  }*/
  renderGame();
}


function renderGame() {
  sumEl.textContent = "Sum: " + sum;
  cardEl.textContent = "Cards: " 
  for(let i = 0; i < cards.length; i++) {
    cardEl.textContent += cards[i] + " ";
  }

  if (sum < 21) {
  messageEl.textContent = "Do you want to draw another card?"
  messageEl.style.color = "white"
} else if (sum === 21) {
  messageEl.textContent = "Hurray! You have got Blackjack!"
  messageEl.style.color = "goldenrod"
  hasBlackJack = true;
} else {
  messageEl.textContent = "You are out of the game."
  messageEl.style.color = "red"
  isAlive = false;
}

console.log(messageEl.textContent);
console.log(hasBlackJack);
console.log(isAlive);
} 


function newCard() {
  if (isAlive === true && hasBlackJack === false) {
  console.log("Drawing a new card from the deck");
  let thirdCard = getRandomNumber();
  sum += thirdCard;
  cards.push(thirdCard);
  renderGame()
  console.log(cards);
  }
}






