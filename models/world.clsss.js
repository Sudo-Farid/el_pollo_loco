class World{

    character = new Character();
    enemies = [
    new Chicken(),
    new Chicken(),
    new Chicken()
];
    clouds = [
        new Cloud()
    ];
    canvas;
    ctx;

    constructor(canvas){
        this.ctx = canvas.getContext("2d");
        this.canvas = canvas;
        this.draw();

    }

    draw(){

        this.ctx.clearRect(0,0, this.canvas.width, this.canvas.height );

        this.ctx.drawImage(this.character.img, this.character.x, this.character.y, 100,100);

        this.enemies.forEach(c => {
            this.ctx.drawImage(c.img, c.x, c.y, 100,100);
        });
        
        this.clouds.forEach(c => {
            this.ctx.drawImage(c.img, c.x, c.y, c.width, c.height);
        });

        let self = this;
        requestAnimationFrame(function() {
            self.draw();
        });
    }

}