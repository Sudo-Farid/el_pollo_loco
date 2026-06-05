class Chicken extends MovableObject {
 
    y = 340;
    
    height = 75;
    width = 75;
    WALKING_IMAGES = [
        "img_pollo_locco/img/3_enemies_chicken/chicken_normal/1_walk/1_w.png",
        "img_pollo_locco/img/3_enemies_chicken/chicken_normal/1_walk/2_w.png",
        "img_pollo_locco/img/3_enemies_chicken/chicken_normal/1_walk/3_w.png"
    ];

    constructor(){
        super().loadImage("img_pollo_locco/img/3_enemies_chicken/chicken_normal/1_walk/1_w.png");
        this.loadImages(this.WALKING_IMAGES);
        this.x = 150 + Math.random() * 500;
        this.speed = 0.15 + Math.random() * 0.3;
        this.animate();

    }

    animate() {
        this.moveLeft();
        setInterval(() => {
            let path = this.WALKING_IMAGES[this.currentImage];
            this.img = this.imageCache[path];
             this.currentImage++;
             if (this.currentImage ==2) {  
                this.currentImage = 0;
             }
        },300); 
    }

}