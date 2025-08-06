let buttons =document.querySelectorAll(".button");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg")

let trunO = true; //playerX , playerO

const winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]

const resetGame = ()=>{
    trunO =true;
    enableButtons();
    msgContainer.classList.add("hide");
};

buttons.forEach((button)=>{
    button.addEventListener("click", ()=>{
        if(trunO){
            button.innerText = "O";
            trunO = false
        } else{
            button.innerText = "X";
            trunO = true
        }
        button.disabled = true;

        checkWinner();
    });
});

const disabledButtones = ()=>{
    for(let button of buttons){
        button.disabled=true;
    }
};

const enableButtons =() =>{
    for(let button of buttons){
        button.disabled=false;
        button.innerText = "";
    }
}

const showWinner = (Winner) =>{
 msg.innerText = `Congratulation, winner is ${Winner}`;
 msgContainer.classList.remove("hide");
 disabledButtones();
};

const checkWinner = () => {
    for(let pattern of winPattern){
        let pos1Val = buttons[pattern[0]].innerText;
        let pos2Val = buttons[pattern[1]].innerText;
        let pos3Val = buttons[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
            if(pos1Val === pos2Val && pos2Val===pos3Val){
                
                showWinner(pos1Val)
            }
        }
    }
}


newGameBtn.addEventListener("click", resetGame)
resetBtn.addEventListener("click", resetGame)