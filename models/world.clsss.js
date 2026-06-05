class World{

    character = new Character();
    enemies = [
    new Chicken(),
    new Chicken(),
    new Chicken()
];

    backgroundObjects = [
        new BackgroundObject("img_pollo_locco/img/5_background/layers/air.png", 0, 0),
        new BackgroundObject("img_pollo_locco/img/5_background/layers/3_third_layer/1.png",0),
        new BackgroundObject("img_pollo_locco/img/5_background/layers/2_second_layer/1.png",0),
        new BackgroundObject("img_pollo_locco/img/5_background/layers/1_first_layer/1.png",0)
        
    ];
    clouds = [
        new Cloud()
    ];
    canvas;
    ctx;
    keyboard;

    constructor(canvas, keyboard){
        this.ctx = canvas.getContext("2d");
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.setWorld();
        this.draw();

    }
    setWorld(){
        this.character.world = this;
    }
    draw(){

        this.ctx.clearRect(0,0, this.canvas.width, this.canvas.height );


        this.addObjectsToMap(this.backgroundObjects);
        this.ctx.drawImage(this.character.img, this.character.x, this.character.y, this.character.width,this.character.height);

        this.addObjectsToMap(this.enemies);
        this.addObjectsToMap(this.clouds);
        

        let self = this;
        requestAnimationFrame(function() {
            self.draw();
        });
    }

    addObjectsToMap(objects){
        objects.forEach(o => {
            this.ctx.drawImage(o.img, o.x, o.y, o.width, o.height);
        });
    }

}