export class Bird {
    
    x = 50;
    y = 50;
    width = 50;
    height = 50;
    canvas;
    pencil;

    ySpeed = 1;
    maximumYSpeed = 20;

    canFly = true





    constructor(canvas, pencil) {
        this.canvas = canvas;
        this.pencil = pencil;
    }

    draw() {
        //top pipe
        this.pencil.fillStyle = 'black'; 
        this.pencil.fillRect(
            this.x, 
            this.y, 
            this.width, 
            this.height
        ); 
    }

    flap() {
        console.log("Flapped!");

        if(this.canFly) {
            this.ySpeed = -15
        }
    }

    gravity() {
        this.y += this.ySpeed
        this.ySpeed += 2;

        if(this.ySpeed > this.maximumYSpeed) {
            this.ySpeed = this.maximumYSpeed;
        }

    }

   oboveBottom() {
    
    if(this.y >= 600 )
        {
           this.canFly = false
           this.y = 600 - this.height
           this.maximumYSpeed = 0
           return false;
        }
        
         else if (this.y <= 0) {
            
        
           //this. y = 600
           this.canFly = false
           this.y = 0

           return false;
        }
        else {
            this.canFly = true;
            return true;
        }
        
        
   }



 isHit(pipeObstacle) {
       
        let isFarEnoughRight = this.x > pipeObstacle.topPipeTopLeft.x;
        let isLowEnough = this.y > pipeObstacle.topPipeTopLeft.y;
        let isFarEnoughLeft = this.x < pipeObstacle.topPipeBottomRight.x;
        let isHighEnough = this.y < pipeObstacle.topPipeBottomRight.y;

        
        
       
    
        

        if(isFarEnoughRight && isLowEnough && isFarEnoughLeft && isHighEnough)
            return true;
        return false;

        
    }

if 





}



