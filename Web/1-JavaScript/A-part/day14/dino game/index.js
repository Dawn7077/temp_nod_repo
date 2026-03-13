var character =document.getElementById("character");
var block =document.getElementById("block");
var restartBtn =document.getElementById("restartBtn");

let checkDead; 

function jump(){
    if(character.classList !="animate"){
    character.classList.add("animate")
    }
    setTimeout(function (){
        character.classList.remove("animate")
    },500)
}

function startGame(){
    block.style.display="block"
    block.style.left="480px"
    block.style.animation="block 1s infinite"

    restartBtn.style.display="none"
    
    if (checkDead) {
        clearInterval(checkDead); // ✅ stop old interval
    }
    
     checkDead = setInterval(()=>{
        var characterTop = parseInt(window.getComputedStyle(character).getPropertyValue("top"));
        var blockLeft = parseInt(window.getComputedStyle(block).getPropertyValue("left"));
        
        if(blockLeft<20 && blockLeft>0 && characterTop >=130){
            block.style.display="none";
            block.style.animation="none";
            // alert("game over")
            clearInterval(checkDead); 
            restartBtn.style.display="inline"
        }
    },10)
}

startGame();
restartBtn.addEventListener("click",()=>{
    startGame();
})