//Screens
const howtoplayBtn = document.getElementById("howtoplay");
const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const howtoplayScreen = document.getElementById("howtoplayScreen");

//Status Bar
const statusBar = document.getElementById("statusBar");
const levelDisplay = document.getElementById("levelDisplay");
const livesDisplay = document.getElementById("livesDisplay");
const shurikensDisplay = document.getElementById("shurikensDisplay");

//Buttons
const goBackBtn = document.getElementById("goBackBtn");
const startGameBtn = document.getElementById("startGame");
const dealCardsBtn = document.getElementById("dealCardsBtn");
const nextLevelBtn = document.getElementById("nextLevel");
const mainMenuBtn = document.getElementById("mainMenu");
const useShurikenBtn = document.getElementById("useShurikenBtn");

//Game Elements
const playerHand = document.getElementById("playerHand");
const computerHand = document.getElementById("computerHand");
const gameMessage = document.getElementById("game-message");
const cardsPlayed = document.getElementById("cardsPlayed");

let level = 1;
let lives = 3;
let shurikens = 1;

// Functions start here --------->

function show(object) {
    object.classList.remove("hidden");
}
function hide(object) {
    object.classList.add("hidden");
}

function onClick(button, handler) {
    button.addEventListener("click", handler);
}

function createCardElement(cardValue, isHidden = false) {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.value = String(cardValue);


    if (isHidden === true) {
        card.textContent = "?";
    } else {
        card.textContent = cardValue;
    }

    function handlePlay(e) {
        playCard(card, isHidden);
        card.removeEventListener("click", handlePlay);
    }

    card.addEventListener("click", handlePlay);
    return card;
}

function dealCardsToPlayer(hand, numCards, hideValue = false) {
    hand.innerHTML = "";
    const deck = [];
    // Create a deck of cards from 0 to 100
    for (let i = 0; i <= 100; i++) {
        deck.push(i);
    }

    // Shuffle the deck
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
     // Step 2: Split the deck
    const playerCards = deck.slice(0, level);
    const computerCards = deck.slice(level, level * 2);

    // Step 3: Deal to hands
    playerHand.innerHTML = "";
    computerHand.innerHTML = "";

for (let i = 0; i < playerCards.length; i++) {
    const cardValue = playerCards[i];
    const cardElement = createCardElement(cardValue, false);
    playerHand.appendChild(cardElement);
}

for (let i = 0; i < computerCards.length; i++) {
    const cardValue = computerCards[i];
    const cardElement = createCardElement(cardValue, true);
    computerHand.appendChild(cardElement);
}
}

function playCard(card, wasHidden = false) {
    if (card.parentElement) card.parentElement.removeChild(card);

    card.classList.add("played");
    card.style.pointerEvents = "none";

    // Reveal value if it was hidden
    if (wasHidden) card.textContent = card.dataset.value;

    cardsPlayed.appendChild(card);

    const playedCards = Array.from(cardsPlayed.children);
    const totalCards = playerHand.children.length + computerHand.children.length + playedCards.length;

    if (playedCards.length === totalCards) {
        // Get all played card values as numbers
        let values = [];
        for (let i = 0; i < playedCards.length; i++) {
            values.push(parseInt(playedCards[i].dataset.value, 10));
        }

        // Check if values are in ascending order
        let isAscending = true;
        for (let i = 1; i < values.length; i++) {
            if (values[i] < values[i - 1]) {
                isAscending = false;
                break;
            }
        }

        if (isAscending) {
            if (gameMessage !== null) {
                gameMessage.textContent = `Congrats! You passed Level ${level}!`;
                show(nextLevelBtn);
            }
        } else {
            // If not ascending, check lives
            lives--;
            document.querySelector('.lives-value').textContent = + lives;
            if (lives > 0) {
                if (gameMessage !== null) gameMessage.textContent = `You Failed! Level ${level} will restart. Lives left: ${lives}`;
                setTimeout(function () {
                    playerHand.innerHTML = "";
                    computerHand.innerHTML = "";
                    cardsPlayed.innerHTML = "";
                    dealCardsToPlayer(playerHand, level, false);
                    dealCardsToPlayer(computerHand, level, true);
                }, 2000);
            } else {
                if (gameMessage !== null) {
                    gameMessage.textContent = "GAME OVER";
                    hide(dealCardsBtn);
                    hide(playerHand);
                    hide(computerHand);
                    show(mainMenuBtn);
                }
            }
        }
    } else {
        const value = card.dataset.value;
        if (gameMessage) gameMessage.textContent = `Played: ${value}`;
    }
}

function levelRewards() {
    if (level === 2 || level === 5 || level === 8) {
        shurikens++;
        document.querySelector('.shurikens-value').textContent = shurikens;
        if (gameMessage) gameMessage.textContent += " You received a Shuriken!";
    } else if (level === 3 || level === 6 || level === 9) {
        lives++;
        document.querySelector('.lives-value').textContent = lives;
        if (gameMessage) gameMessage.textContent += " You received a Life!";
    } else if (level === 12) {
        if (gameMessage) gameMessage.textContent = "CONGRATULATIONS! YOU WIN!";
        hide(dealCardsBtn);
        hide(playerHand);
        hide(computerHand);
        hide(useShurikenBtn);
        hide(statusBar);
        hide(levelDisplay);
        hide(livesDisplay);
        hide(shurikensDisplay);
        show(mainMenuBtn);
    }
}

// Event Listeners start here --------->
onClick(howtoplayBtn, function () {
    hide(startScreen);
    show(howtoplayScreen);
});

onClick(goBackBtn, function () {
    hide(howtoplayScreen);
    show(startScreen);
});
onClick(startGameBtn, function () {
    hide(startScreen);
    show(gameScreen);
    show(statusBar);
    show(levelDisplay);
    show(livesDisplay);
    show(shurikensDisplay);
    document.querySelector('.level-value').textContent = level;
    document.querySelector('.lives-value').textContent = lives;
    document.querySelector('.shurikens-value').textContent = shurikens;
    show(dealCardsBtn);
    show(useShurikenBtn);
});

onClick(dealCardsBtn, function () {
    gameMessage.textContent = "Cards Dealt! Play your lowest card or guess the PC's lowest card.";
    hide(dealCardsBtn);
    show(playerHand);
    show(computerHand);

    const currentLevel = parseInt(levelDisplay.textContent.replace("Level: ", ""));

    dealCardsToPlayer(playerHand, currentLevel, false); // show value
    dealCardsToPlayer(computerHand, currentLevel, true); // hide value
});

onClick(nextLevelBtn, function () {
    level++;
    document.querySelector('.level-value').textContent = level;
    gameMessage.textContent = `Starting Level ${level}. Click "Deal Cards" to begin.`;
    hide(nextLevelBtn);
    show(dealCardsBtn);
    playerHand.innerHTML = "";
    computerHand.innerHTML = "";
    cardsPlayed.innerHTML = "";
    levelRewards();
    updateHighestLevel(level);
});

onClick(mainMenuBtn, function () {
    show(startScreen);
    hide(gameScreen);
    hide(statusBar);
    hide(levelDisplay);
    hide(livesDisplay);
    hide(shurikensDisplay);
    hide(mainMenuBtn);
    hide(playerHand);
    hide(computerHand);
    hide(dealCardsBtn);
    hide(nextLevelBtn);
    hide(useShurikenBtn);
    gameMessage.textContent = "";
    playerHand.innerHTML = "";
    computerHand.innerHTML = "";
    cardsPlayed.innerHTML = "";
    level = 1;
    lives = 3;
    shurikens = 1;
    document.querySelector('.level-value').textContent = level;
    document.querySelector('.lives-value').textContent = lives;
    document.querySelector('.shurikens-value').textContent = shurikens;
});

onClick(useShurikenBtn, function () {
    const shurikenImg = useShurikenBtn.querySelector('img');
    if (shurikenImg) {
        shurikenImg.classList.add('shuriken-spin');
        // Remove the class after animation ends so it can be triggered again
        setTimeout(() => {
            shurikenImg.classList.remove('shuriken-spin');
        }, 600);
    }
    if (!dealCardsBtn.classList.contains("hidden") || !nextLevelBtn.classList.contains("hidden")) {
        gameMessage.textContent = "Deal the cards first!";
        return;
    }
    if (shurikens > 0) {
        shurikens--;
        document.querySelector('.shurikens-value').textContent = shurikens;
        gameMessage.textContent = "Shuriken used! The lowest unrevealed card in the computer's hand is revealed.";

        // Reveal the lowest unrevealed card in the computer's hand
        const computerCards = Array.from(computerHand.children);
        let lowestCard = null;
        let lowestValue = Infinity;
        for (let i = 0; i < computerCards.length; i++) {
            // Only consider cards that are still hidden (textContent is "?")
            if (computerCards[i].textContent === "?") {
                const value = parseInt(computerCards[i].dataset.value, 10);
                if (value < lowestValue) {
                    lowestValue = value;
                    lowestCard = computerCards[i];
                }
            }
        }
        if (lowestCard) {
            lowestCard.textContent = lowestCard.dataset.value;
        } else {
            gameMessage.textContent = "All computer cards are already revealed!";
        }
    } else {
        gameMessage.textContent = "No Shurikens left!";
    }
});


const highestLevelSpan = document.getElementById("highestLevel");
const highestLevelDateSpan = document.getElementById("highestLevelDate");

// Load highest level and date from localStorage
let highestLevel = localStorage.getItem("highestLevel") || 1;
let highestLevelDate = localStorage.getItem("highestLevelDate") || "-";
highestLevelSpan.textContent = highestLevel;
highestLevelDateSpan.textContent = highestLevelDate;

// When player passes a level, update if needed
function updateHighestLevel(currentLevel) {
    if (currentLevel > highestLevel) {
        highestLevel = currentLevel;
        highestLevelSpan.textContent = highestLevel;
        // Save current date/time
        const now = new Date();
        const dateString = now.toLocaleString(); // e.g. "9/7/2025, 14:23:01"
        highestLevelDate = dateString;
        highestLevelDateSpan.textContent = dateString;
        localStorage.setItem("highestLevel", highestLevel);
        localStorage.setItem("highestLevelDate", dateString);
    }
}