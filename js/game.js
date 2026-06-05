let canvas;
let ctx;
let world;
let keyboard = new Keyboard();

function startGame() {
    canvas = document.getElementById("canvas");
    world = new World(canvas, keyboard);
    
    console.log("My Character is ", world.character)
    console.log("My Enemies are ", world.enemies );

}

window.addEventListener("keydown" , (e) => {
    console.log(e);
    console.log(e.key);
    if(e.key == "ArrowUp") {
        keyboard.up = true;
    }
    if(e.key == "ArrowDown") {
        keyboard.down = true;
    }
    if(e.key == "ArrowLeft") {
        keyboard.left = true;
    }
    if(e.key == "ArrowRight") {
        keyboard.right = true;
    }
    if(e.key == " ") {
        keyboard.space = true;
    }
});

window.addEventListener("keyup" , (e) => {
     
    if(e.key == "ArrowUp") {
        keyboard.up = false;
    }
    if(e.key == "ArrowDown") {
        keyboard.down = false;
    }
    if(e.key == "ArrowLeft") {
        keyboard.left = false;
    }
    if(e.key == "ArrowRight") {
        keyboard.right = false;
    }
    if(e.key == " ") {
        keyboard.space = false;
    }
});