class Cloud extends MovableObject{

    y = 10;
    height = 300;
    width = 500;

    constructor(){
       super().loadImage("img_pollo_locco/img/5_background/layers/4_clouds/1.png");
     
       this.x = Math.random() * 265;
    }

}