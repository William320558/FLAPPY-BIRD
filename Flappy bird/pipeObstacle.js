export class PipeObstacle {

    x = 300;
    y = 100;
    height; 
    width = 100;
    canvas;
    pencil;
    speed = 10;
    gap = 150;

    //pipe parts
    topPipeTopLeft;
    topPipeBottomRight;
    bottomPipeTopLeft;
    bottomPipeBottomRight;

    constructor(canvas, pencil) {
        this.pencil = pencil;
        this.canvas = canvas;

        this.height = canvas.height;
    }

    draw() {

        this.topPipeTopLeft = { 
            x : this.x,
            y : this.y - this.height
        }

        this.topPipeBottomRight = { 
            x : this.x + this.width,
            y : this.y - this.height + this.height
        }

        this.bottomPipeTopLeft = {
            x : this.x,
            y : this.y + this.gap
        }

        this.bottomPipeBottomRight = {
            x : this.x + this.width,
            y : this.y + this.gap + this.height
        }


        //top pipe
        this.pencil.fillStyle = 'green'; 
        this.pencil.fillRect(
            this.x, 
            this.y - this.height, 
            this.width, 
            this.height
        ); 

        //bottom pipe
        this.pencil.fillStyle = 'orange'; 
        this.pencil.fillRect(
            this.x, 
            this.y + this.gap, 
            this.width, 
            this.height
        ); 
    }

    move() {
        this.x -= this.speed;

        
        if(this.x < -this.width) {
            this.x = this.canvas.width;
            this.y = Math.random() * this.canvas.height;
        }



    }


}