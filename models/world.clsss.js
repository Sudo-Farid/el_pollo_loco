class World{

    character = new Character();
    level = level1;
    // enemies = level1.enemies;

    // clouds = level1.clouds;

    // // TO-DO:  Hier passt eine Forschleife. 
    // backgroundObjects = level1.backgroundObjects;

    
    canvas;
    ctx;
    keyboard;
    camera_x = 0;

    constructor(canvas, keyboard){
        this.ctx = canvas.getContext("2d");
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.setWorld();
        this.draw();

    }
    // Damit Character zugriff auf Keyboard hat. 
    setWorld(){
        this.character.world = this;
    }
    draw(){

        this.ctx.clearRect(0,0, this.canvas.width, this.canvas.height );
        this.ctx.translate(this.camera_x, 0);

        this.addObjectsToMap(this.level.backgroundObjects);
        this.addObjectToMap();  // Character

        this.addObjectsToMap(this.level.enemies);
        this.addObjectsToMap(this.level.clouds);
        
        this.ctx.translate(-this.camera_x, 0);

        let self = this;
        requestAnimationFrame(function() {
            self.draw();
        });
    }

    addObjectToMap() {

        if(this.character.otherDirection) {
            this.ctx.save(); // save current state
            this.ctx.scale(-1,1); // rotate
            this.ctx.drawImage(this.character.img, -this.character.x, this.character.y, -this.character.width,this.character.height);
        }
        if(this.character.otherDirection) {
            this.ctx.restore(); // restore original states (no rotation etc)
        }
        if(!this.character.otherDirection) {
            this.ctx.drawImage(this.character.img, this.character.x, this.character.y, this.character.width,this.character.height);
        }

    }

    addObjectsToMap(objects){
        objects.forEach(o => {
            this.ctx.drawImage(o.img, o.x, o.y, o.width, o.height);
        });
    }

}