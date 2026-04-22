let   random=parseInt(Math.floor((Math.random()*100)+1))
const submit=document.querySelector("#subt")
const userInput= document.querySelector("#textField");
const guessSlot=document.querySelector(".guesses")
const remaining=document.querySelector(".lastResult")
const loworhig=document.querySelector(".lowOrHi");
const startover=document.querySelector(".resultParas");
console.log(random);
const p =document.createElement("p")

let prevGuess=[];
let numGuess=1 
let palyGame=true;
if(palyGame)
{
submit.addEventListener('click',function(e){
    e.preventDefault()
   const guess=parseInt(userInput.value)
   console.log(guess)
   ValidateGuess(guess);
})
}

function ValidateGuess(guess)
{
        if( isNaN(guess))
        {
                alert("Enter the valid Number")
        }
        else if(guess<1)
        {
                alert("Enter Number between 1 to 100")  
        }
        else if(guess>100)
        {
            alert("Enter Number between 1 to 100") 
        }
        else
        {
            prevGuess.push(guess)
            if(numGuess===11)
            {
                displayGuess(guess)
                loworhig.style.color="red"
                 displayMessage(`game over . Random Number was ${random}`)
                Endgame()
                
            }
            else
            {
                displayGuess(guess)
                checkGuess(guess)

            }
        }

}

function checkGuess(guess)
{
    if(guess===random)
    {
        loworhig.style.color="green"
        displayMessage(`You guess it right`)
        Endgame();
    } 
    else if(guess <random)
    {
        loworhig.style.color="white"
        displayMessage(`Number is Tooo Low...`)

    }
    else
    {
        loworhig.style.color="white"
        displayMessage(`Number is Tooo Higer...`)

    }

}

function displayMessage(message)
{
loworhig.innerHTML=`<h2>${message}</h2>`

}

function displayGuess(guess)
{
    userInput.value='';
guessSlot.innerHTML+=`${guess},`
numGuess++;
remaining.innerHTML=`${11-numGuess}`;


}

function Endgame()
{
   userInput.value=""
   userInput.setAttribute('disabled','') 
   p.classList.add('button'); 
   p.innerHTML=`<h2 id="newgame">  Start new game</h2>`
   
   startover.appendChild(p)
   palyGame=false;
   newgame();
}
function newgame()
{
const newGameBtn = document.querySelector('#newgame')
    newGameBtn.addEventListener('click', function (e) {
        random = parseInt(Math.floor((Math.random() * 100) + 1))
        
        prevGuess = []
        numGuess = 1

        guessSlot.innerHTML = ''
        remaining.innerHTML = '10'
        loworhig.innerHTML=" "
        userInput.removeAttribute('disabled')
        loworhig.style="white"
        startover.removeChild(p)

        playGame = true
    })

}