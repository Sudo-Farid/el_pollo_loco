class BackgroundObject extends MovableObject {

    // width = 720;
    // height = 400;

    constructor(imagePath, x) {
        super().loadImage(imagePath);
        this.width = 720;
        this.height = 480;
        this.x = x;
       
            this.y = 480 - this.height; 
       
        
    }
     

}