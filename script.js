let gameBtn = document.querySelectorAll(".main-button");
let winAlert = document.querySelector(".win-para");
let usrPara = document.querySelector(".usr-display");
let sysPara = document.querySelector(".sys-display");
let oppChoice = "";

const sysChoice = () => {
    let randomNum = Math.floor(Math.random() *10);
    if(randomNum >= 0 && randomNum <= 3){
        console.log(randomNum);
        oppChoice = "Rock";
    }else if(randomNum >= 4 && randomNum <= 6){
        console.log(randomNum);
        oppChoice = "Paper";
    }else{
        console.log(randomNum);
        oppChoice = "Scissor";
    }
}
gameBtn.forEach(btn => {
    btn.addEventListener("click", () =>{
    sysChoice();

    let userChoice = btn.innerText.replace(/[^a-zA-Z]/g, "").trim(); // strip emoji
    usrPara.innerText = userChoice;
    sysPara.innerText = oppChoice;

    if(userChoice === oppChoice){
            winAlert.innerText = "It's a Draw!";
        } else if(
            (userChoice === "Rock" && oppChoice === "Scissor") ||
            (userChoice === "Paper" && oppChoice === "Rock") ||
            (userChoice === "Scissor" && oppChoice === "Paper")
        ){
            winAlert.innerText = "You Win!";
        } else {
            winAlert.innerText = "Computer Wins!";
        }
});
});
