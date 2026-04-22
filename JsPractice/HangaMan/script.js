const hangmanImage=document.querySelector(".hangman-box .img")
const keyboardDiv = document.querySelector(".word-display");
const guessesText=document.querySelector(".guesses-text b");
const wordDisplay = document.querySelector(".keyboard");
const gameModal=document.querySelector(".game-modal");

let currentWord,correctLetters=[],wrongGuessCount=0;
const maxGuesses=6;
const getRandomword = () => {

    //Selecting a random word and hint from the wordList
    const { word, hint } = wordList[Math.floor(Math.random() * wordList.length)];
    currentWord = word;
    console.log(word);
    document.querySelector(".hint-text b").innerText = hint;
    wordDisplay.innerHTML = word.split("").map(() => `<li class="letter"></li>`).join("");


}

const gameOver = (isVictory) => {
    setTimeout(() => {
        const modalText = isVictory ? `You found the word:`:`The correct word was:`;
        gameModal.querySelector("img").src=`images/${isVictory ? 'victory' : 'lost'}.gif`;
        gameModal.querySelector("h4").innerText=`images/${isVictory ? 'congrates' : 'Game Over'}`;
        gameModal.querySelector("p").innerHTML=`${modalTex} <b>${currentWord}</b>`;


        gameModal.classList.add("show");
    }, 300);
}

const initGame = (button, clickedLetter) => {
    // console.log(button,clickedLetter);
    //Checking if clickedLetter is exist on the currentWord

    if (currentWord.includes(clickedLetter)) {
        [...currentWord].forEach((letter,index)=>{
            if(letter === clickedLetter)
            {
                correctLetters.push(letter);
                wordDisplay.querySelectorAll("li")[index].innerText=letter;
                wordDisplay.querySelectorAll("li")[index].classList.add("guessed");
            }
        });

    }
    else {
        //if clicked letter doesn't exist then upadte the wrongGuessCount and hangaman image
         wrongGuessCount++;
         hangmanImage.src=`images/hangman-${wrongGuessCount}.svg`;

    }
    button.disabled=true;

    guessesText.innerText=`${wrongGuessCount} / ${maxGuesses}`;

    //Calling gameover function if any of these conditions meets
    if(wrongGuessCount === maxGuesses) return gameOver(false);
    if(correctLetters.length === currentWord.length) return gameOver(true);

}


//Creating keyboard buttons and adding event listeners
for (let i = 97; i <= 122; i++) {
    const button = document.createElement("button");
    button.innerText = String.fromCharCode(i);
    keyboardDiv.appendChild(button);
    button.addEventListener("click", e => initGame(e.target, String.fromCharCode(i)));

}

getRandomword();