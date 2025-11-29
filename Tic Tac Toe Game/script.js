const gameInfo = document.querySelector("#game-info");
const boxes = document.querySelectorAll(".box");
const newGameBtn = document.querySelector(".btn");

//Jab page load hoga to pura grid empty ho jaye aur button gayab ho jaaye.
//Boxes are representing UI
//Initially we need some things -> currentPlayer koun hai, ek grid jiske upar game khel rhe uska variable, kounsi positions ko winning positions maanni h, ek game ko initialise krne ka fn.

let currentPlayer;
let gameGrid; //Starting m sab empty hoga 

const winningPositions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
]; //const se change nhi hogi

function initGame(){
    currentPlayer = "X";
    gameGrid = ["","","","","","","","",""];

    //Abhi Boxes UI pe empty nhi huye.
    boxes.forEach((box, index) => {
        box.innerText = "";
        boxes[index].style.pointerEvents = "all"; //Ye box ab clickable ho gaya hai. Ispe user dubara click kar sakta hai

        //Green color bhi remove karna hai otherwise it will remain when Start Button will be clicked
        box.classList = `box box${index+1}`; //Boxes pe unki CSS Properties dobara laga di  

    });
    newGameBtn.classList.remove("active");
    gameInfo.innerText = `Current Player - ${currentPlayer}`;
}

initGame();

function swapTurn(){
    if(currentPlayer === "X"){
        currentPlayer = "O";
    }
    else{
        currentPlayer = "X";
    }

    //UI Update

    gameInfo.innerText = `Current Player - ${currentPlayer}`;
}

function checkGameOver(){
    let answer = "";

    winningPositions.forEach((position) => {
        //All 3 boxes should be non-empty and have exactly same value
         if (
            gameGrid[position[0]] !== "" &&
            gameGrid[position[1]] !== "" &&
            gameGrid[position[2]] !== "" &&
            gameGrid[position[0]] === gameGrid[position[1]] &&
            gameGrid[position[1]] === gameGrid[position[2]]
        ){
            //Check if winner is X
            if(gameGrid[position[0]] === "X"){
                answer = "X";
            }
            else{
                answer = "O";
            }

            //Disable Pointer Events for all boxes (otherwise dono jeet rahe)
            boxes.forEach((box) => {
                box.style.pointerEvents = "none";
            })

            //Now we need to update the UI
            boxes[position[0]].classList.add("win");
            boxes[position[1]].classList.add("win");
            boxes[position[2]].classList.add("win");
        }
    })

    if(answer !== ""){ //Mtlb winner mil gya
        newGameBtn.classList.add("active");
        gameInfo.innerText = `Winner Player - ${answer}`;
    }

    //Check if there is a tie
    let fillCount = 0;
    gameGrid.forEach((box) => {
        if(box !== ""){
           fillCount++;
        }
    });

    //If board is filled there is a tie
    if(fillCount === 9){
        gameInfo.innerText = "Game Tied !";
        newGameBtn.classList.add("active");
    }
}

function handleClick(index){ // handleClick fn empty cell ko X ya 0 se fill karega.
    if(gameGrid[index] === ""){ //Index se hume pata chalta hai ki user ne kounse box pe click kiya
        boxes[index].innerText = currentPlayer; //UI mein change kro
        gameGrid[index] = currentPlayer; //Grid mein change kro
        boxes[index].style.pointerEvents = "none"; 

        //Turn ko swap kro
        swapTurn();

        //Check ki koi jeet to nahi gya 
        checkGameOver();
    }
}


boxes.forEach((box,index)=>{
    box.addEventListener("click",()=>{
        handleClick(index); // Kounse box pe click hua h ye pata chalega index se . Also index se hum class find kr lenge like index 0 means class="box 1" isiliye event.target ka use nhi kiya.
    });
});

newGameBtn.addEventListener('click',initGame);