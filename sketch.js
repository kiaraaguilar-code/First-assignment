
let posX, posY, d;


function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(400, 400);

background('orange');

posX = width /2;
posY = height /2;
d = 100;

}

function draw() {

background(222,90,22,35);


stroke('red');
strokeWeight(4);
fill('yellow');

circle(posX, posY, d);

noStroke();
fill('green');
circle(posX, posY, d/2);

stroke('blue');
rectMode(CENTER);
rect(posX, posY, d/4);


posX+=0.2;
posY+=0.2;

//increase spead by making the number bigger

//posX=posX+1; this is too long
}
