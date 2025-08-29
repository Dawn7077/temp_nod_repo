//board dimensions 32pxby32px 21 tiles row 19 tiles column
let board 
const rowCount = 21
const coloumnCount = 19
const tileSize =32;
const boardWidth = coloumnCount * tileSize
const boardHeigth = rowCount * tileSize
let context;
//images
let blueGhostImg;
let redGhostImg;
let pinkGhostImg;
let orangeGhostImg;
let pacmanUpImg;
let pacmanDownImg;
let pacmanleftImg;
let pacmanRightImg;
let wallImg;

//X = wall, O = skip, P = pac man, ' ' = food
//Ghosts: b = blue, o = orange, p = pink, r = red
const tileMap = [
    "XXXXXXXXXXXXXXXXXXX",
    "X        X        X",
    "X XX XXX X XXX XX X",
    "X                 X",
    "X XX X XXXXX X XX X",
    "X    X       X    X",
    "XXXX XXXX XXXX XXXX",
    "OOOX X       X XOOO",
    "XXXX X XXrXX X XXXX",
    "O       bpo       O",
    "XXXX X XXXXX X XXXX",
    "OOOX X       X XOOO",
    "XXXX X XXXXX X XXXX",
    "X        X        X",
    "X XX XXX X XXX XX X",
    "X  X     P     X  X",
    "XX X X XXXXX X X XX",
    "X    X   X   X    X",
    "X XXXXXX X XXXXXX X",
    "X                 X",
    "XXXXXXXXXXXXXXXXXXX" 
];

const walls =new Set();
const foods =new Set();
const ghosts =new Set();
let pacman;

const directions = ['U','D','L','R']

window.onload = function(){
    board = document.getElementById("board")
    board.height = boardHeigth
    board.width = boardWidth
    context = board.getContext("2d")//used for drawing that is a paintbrush

    loadImages()
    loadMap()
    // console.log(walls.size)
    // console.log(foods.size)
    // console.log(ghosts.size)
    for(let ghost of ghosts.values()){
        const newDirection = directions[Math.floor(Math.random()*4)]
    }
    update()
    document.addEventListener("keyup",movePacman)
}

function loadMap(){
    walls.clear()
    foods.clear()
    ghosts.clear()

    for(let r = 0; r<rowCount;r++){
        for(let c=0;c<coloumnCount;c++){
            const row = tileMap[r]
            const tileMapChar = row[c]

            const x = c*tileSize
            const y = r*tileSize

            if(tileMapChar=="X"){ //block wall
                const wall = new Block(wallImg,x,y,tileSize,tileSize)
                walls.add(wall)
            }else if(tileMapChar=="b"){ //block wall
                const ghost = new Block(blueGhostImg,x,y,tileSize,tileSize)
                ghosts.add(ghost)
            }else if(tileMapChar=="o"){ //block wall
                const ghost = new Block(orangeGhostImg,x,y,tileSize,tileSize)
                ghosts.add(ghost)
            }else if(tileMapChar=="p"){ //block wall
                const ghost = new Block(pinkGhostImg,x,y,tileSize,tileSize)
                ghosts.add(ghost)
            }else if(tileMapChar=="r"){ //block wall
                const ghost = new Block(redGhostImg,x,y,tileSize,tileSize)
                ghosts.add(ghost)
            }
            else if(tileMapChar=="P"){ //block wall
               pacman = new Block(pacmanRightImg,x,y,tileSize,tileSize)
                 
            }else if(tileMapChar==" "){ //block wall
                const food =new Block(null,x+14,y+14,4,4)
                foods.add(food)
            }
        }
    }
}

function update(){
    move()
    draw()
    setTimeout(update,50)
}

function draw(){
    context.clearRect(0,0,board.width,board.height)
    context.drawImage(pacman.image,pacman.x,pacman.y,pacman.width,pacman.height)
    for(let ghost of ghosts.values()){
       context.drawImage(ghost.image,ghost.x,ghost.y,ghost.width,ghost.height)
    }
    
    for(let wall of walls.values()){
       context.drawImage(wall.image,wall.x,wall.y,wall.width,wall.height)
    }
    context.fillStyle ="white"
    for(let food of foods.values()){
       context.fillRect(food.x,food.y,food.width,food.height)
   }

}

function move(){
    pacman.x += pacman.velocityX
    pacman.y += pacman.velocityY
    //check wall collision
    for(let wall of walls.values()){
        if(collision(pacman,wall)){
            pacman.x -= pacman.velocityX
            pacman.y -= pacman.velocityY
            break;
        }
    }
}

function movePacman(e){
    if(e.code == "ArrowUp" || e.code == "KeyW"){
        pacman.updateDirection('U')
    }
    else if(e.code == "ArrowDown" || e.code == "KeyS"){
        pacman.updateDirection('D')
    }
    else if(e.code == "ArrowLeft" || e.code == "KeyA"){
        pacman.updateDirection('L')
    }
    else if(e.code == "ArrowRight" || e.code == "KeyD"){
        pacman.updateDirection('R')
    }
    //update pacman images
    if(pacman.direction =='U'){
        pacman.image = pacmanUpImg
    }
    else if(pacman.direction =='D'){
        pacman.image = pacmanDownImg
    }
    else if(pacman.direction =='L'){
        pacman.image = pacmanleftImg
    }
    else if(pacman.direction =='R'){
        pacman.image = pacmanRightImg
    }
}

function collision(a,b){
    return  a.x < b.x + b.width && 
            a.x + a.width > b.x && 
            a.y < b.y + b.height && 
            a.y + a.height > b.y


}

function loadImages(){
    wallImg = new Image();
    wallImg.src="./images/wall.png"

    blueGhostImg= new Image()
    blueGhostImg.src="./images/blueGhost.png"

    orangeGhostImg= new Image()
    orangeGhostImg.src="./images/orangeGhost.png"
    
    pinkGhostImg= new Image()
    pinkGhostImg.src="./images/pinkGhost.png"
    
    redGhostImg= new Image()
    redGhostImg.src="./images/redGhost.png"

    pacmanDownImg= new Image()
    pacmanDownImg.src="./images/pacmanDown.png"
    
    pacmanUpImg= new Image()
    pacmanUpImg.src="./images/pacmanUp.png"

    pacmanRightImg= new Image()
    pacmanRightImg.src="./images/pacmanRight.png"
    
    pacmanleftImg= new Image()
    pacmanleftImg.src="./images/pacmanLeft.png"
}
class Block{
    constructor(image,x,y,width,height){
        this.image = image
        this.width = width
        this.height = height
        this.x = x
        this.y = y

        this.startx = x
        this.starty = y

        this.direction ='R'
        this.velocityX =0
        this.velocityY =0
    }
    updateDirection(direction){
        const prevDirection = this.direction
        this.direction =direction
        this.updateVelocity()
        this.x += this.velocityX
        this.y += this.velocityY
        for(let wall of walls.values()){
            if (collision(this,wall)){
                this.x -= this.velocityX
                this.y -= this.velocityY
                this.direction = prevDirection
                this.updateVelocity()
                return;
            }
        }
    }
    updateVelocity(){
        if ( this.direction =='U'){
            this.velocityX =0
            this.velocityY = -tileSize/4
        }
        else if ( this.direction =='D'){
            this.velocityX =0
            this.velocityY =  tileSize/4
        }
        else if ( this.direction =='L'){
            this.velocityX =-tileSize/4
            this.velocityY = 0 
        }
        else if ( this.direction =='R'){
            this.velocityX = tileSize/4
            this.velocityY = 0 
        }
    }
}