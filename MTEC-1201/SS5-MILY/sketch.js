//SS5_MILY
//Guide: Scroll down to display 1/1 in batches.
let myFont

function preload() {
  myFont = loadFont("Kalam-Regular.ttf");
    img = loadImage('images/zoo.jpg');

}

function setup() {
  createCanvas(700, 600);
  textFont(myFont);
}

function draw() {
  background(207, 208, 255);


  fill(255)
    rect(20, 20, 640, 570)

  let i = 1;
  while (i < 6) {
    fill(255);
    rect(60 , 105 * i, 40, 40);
    i = i + 1;

    
  
  }

 for ( i = 1; i <= 5; i = i + 1) {
  line(120, i * 105 + 40, 290, i * 105 + 40);//this means line1 at y=140, line2 at y=240, line3 at y=340, line4 at y=440, line5 at y=540
  line(120, i * 105, 290, i * 105);//this means line will be drawn from x=120, y=105 to x=290, y=105 and so on for the next lines
  
}

//dash lines


  let y = 125
while (y < 300) {
  line(y, 125, y + 10, 125);
    line(y, 230, y + 10, 230);
      line(y, 335, y + 10, 335);
      line(y, 440, y + 10, 440);
      line(y, 545, y + 10, 545);


  y = y + 30;
 }
  image(img, 330, 200, 300, 200);


 
  fill(255, 246, 115)
  rect(20, 20, 640, 60)
  textSize(30)

  
  fill(0)
  stroke(0)
  strokeWeight(1)
  textFont('Georgia')
  text("Zoo Animals", 400, 190)
  textSize(20)
  text("Name the animals in the picture", 340, 430)
  text("Name: ___xxx__", 30, 60)
  text("Date: ___11/15/26__", 420, 60)

textSize(30)
textFont(myFont)
  text('Hippopotamus', 120, 143)
  text('Kangaroo', 140, 249)
  text('Panda', 160, 355)
  text('Giraffe', 160, 460)
  textSize(36)
  text('Fox', 170, 565)
  
  fill(225, 0, 0)
  textSize(100)
  text("A+", 500, 520)

  for(let i = 50; i <= 50; i = i + 1) {
for(let j = 0; j <= mouseY; j = j + 105) {
  textSize(30)
fill(225, 0, 0);
text("1/1", i + 10, j + 140);
}}}
