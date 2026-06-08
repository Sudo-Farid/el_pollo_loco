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

     WALKING_IMAGES = [
        "img_pollo_locco/img/2_character_pepe/2_walk/W-21.png",
        "img_pollo_locco/img/2_character_pepe/2_walk/W-22.png",
        "img_pollo_locco/img/2_character_pepe/2_walk/W-23.png",
        "img_pollo_locco/img/2_character_pepe/2_walk/W-24.png",
        "img_pollo_locco/img/2_character_pepe/2_walk/W-25.png",
        "img_pollo_locco/img/2_character_pepe/2_walk/W-26.png"
     ];
     world;
    constructor(){
        super().loadImage("img_pollo_locco/img/2_character_pepe/1_idle/idle/I-1.png");
        this.loadImages(this.IDLE_IMAGES);
        this.loadImages(this.WALKING_IMAGES);
        this.animate();
    }


    animate() {

        setInterval(() => {
            if(this.world.keyboard.right && this.x < this.world.level.end_x ){
                 this.x += 10;
                 this.otherDirection = false;
              } else if(this.world.keyboard.left && this.x > 0)  {
                this.x -= 10;
                this.otherDirection = true;
              }
              this.world.camera_x = -this.x +75;
        }, 1000/60);

        setInterval(() => {
        
        if(this.world.keyboard.right || this.world.keyboard.left)  {
        let path = this.WALKING_IMAGES[this.currentImage];
        this.img = this.imageCache[path];
        this.currentImage++;
        if (this.currentImage ==5) {
               this.currentImage = 0;
        }
    }
        }, 100); 
    }

    moveRight() {
        // let path = this.WALKING_IMAGES[this.currentImage];
        // this.img = this.imageCache[path];
        // this.currentImage++;
        // if (this.currentImage ==5) {
        //        this.currentImage = 0;
        // }
        this.x += 10;
    }

    moveLeft() {
        // let path = this.WALKING_IMAGES[this.currentImage];
        // this.img = this.imageCache[path];
        // this.currentImage++;
        // if (this.currentImage ==5) {
        //        this.currentImage = 0;
        // }
        this.x -= 10;
    }

    jump(){
         
    }
}

// let path = this.IDLE_IMAGES[this.currentImage];
//             this.img = this.imageCache[path];
//             this.currentImage++;
//              if (this.currentImage ==9) { // alternativ: let index = currentImage % this.IDLE_IMAGES.length
//                 this.currentImage = 0;
//              }