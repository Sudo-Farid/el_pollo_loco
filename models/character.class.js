class Character extends MovableObject {
    
   width = 150;
   height = 200;
    y = 230;

    IDLE_IMAGES =  [
        "img_pollo_locco/img/2_character_pepe/1_idle/idle/I-1.png", 
        "img_pollo_locco/img/2_character_pepe/1_idle/idle/I-2.png", 
        "img_pollo_locco/img/2_character_pepe/1_idle/idle/I-3.png", 
        "img_pollo_locco/img/2_character_pepe/1_idle/idle/I-4.png", 
        "img_pollo_locco/img/2_character_pepe/1_idle/idle/I-5.png", 
        "img_pollo_locco/img/2_character_pepe/1_idle/idle/I-6.png", 
        "img_pollo_locco/img/2_character_pepe/1_idle/idle/I-7.png", 
        "img_pollo_locco/img/2_character_pepe/1_idle/idle/I-8.png", 
        "img_pollo_locco/img/2_character_pepe/1_idle/idle/I-9.png", 
        "img_pollo_locco/img/2_character_pepe/1_idle/idle/I-10.png"

     ];
     world;
    constructor(){
        super().loadImage("img_pollo_locco/img/2_character_pepe/1_idle/idle/I-1.png");
        this.loadImages(this.IDLE_IMAGES);
        this.animate();
    }

    animate() {
        setInterval(() => {
            let path = this.IDLE_IMAGES[this.currentImage];
            this.img = this.imageCache[path];
             this.currentImage++;
             if (this.currentImage ==9) { // alternativ: let index = currentImage % this.IDLE_IMAGES.length
                this.currentImage = 0;
             }
        }, 500); 
    }

    jump(){
         
    }
}