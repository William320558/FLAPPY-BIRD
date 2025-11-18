import { PipeObstacle } from "./pipeObstacle.js";
import { Bird } from "./bird.js";
//let sprite = document.getElementById("sprite");

let canvas = document.getElementById("myCanvas");
let pencil = canvas.getContext("2d"); 


var image = document.getElementById("sprite");

var canFly = true;

function gameLoop() {
    
    
    pencil.clearRect(0, 0, canvas.width, canvas.height);

   
    testPipe.move();
    testPipe.draw();


    if(bird.oboveBottom() == false)
    {
        canFly = false;
    } 
    

    bird.gravity();
    bird.draw();
    let wasHit = bird.isHit(testPipe);
    if(wasHit) {
        score = 0
        let scoreElement = document.getElementById("scoreDisplay");
    scoreElement.innerHTML = "SCORE:" + score;
        console.log("Game over");
        bird.ySpeed = 0
        canFly = false


    } 

    else (testPipe.move)



    pencil.drawImage(image, bird.x, bird.y, bird.width, bird.height)
}

setInterval(gameLoop, 50);

let score = 0;


function raiseScore() {
    score += 1;
    let scoreElement = document.getElementById("scoreDisplay");
    scoreElement.innerHTML = "SCORE:" + score;
}
setInterval(raiseScore, 3550);

function detectClick() {
    if(canFly)
    {
        bird.flap();
    }
}

function detectKey() {
    if(canFly)
    {
            
        bird.flap();
    }

}




canvas.addEventListener("click", detectClick);
document.addEventListener("keypress", detectKey)

let testPipe = new PipeObstacle(canvas, pencil);
testPipe.draw();

let bird = new Bird(canvas, pencil);


