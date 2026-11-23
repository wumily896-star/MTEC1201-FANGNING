let img=[]
let x = [0, 1200, 0, 0, 0, 0, 0]
let x2 = -220
let speed = [0.3, 5, 0.09, 0.2, 0.01, 0.05, 0.14]
let talk =["Oh dear! Oh dear! I shall be too late!","Wait a minute, why are you here?!","Today is the swimming competition, have you forgotten?","There's no time to lose, come with me!"]
let y = 900
let text1 = 1250
let next = -4000




// function of game
let game = 0
let click = ""
let i = 0



function preload() {

img[0] = loadImage('images/fish.svg');
img[1] = loadImage('images/rabbit.svg');
img[2] = loadImage('images/seal.svg');
img[3] = loadImage('images/shark.svg');
img[4] = loadImage('images/duck.svg');
img[5] = loadImage('images/seaturtle.svg');
img[6] = loadImage('images/dolphin.svg');
human = loadImage('images/human.svg')
winner = loadImage('images/winner.svg')


}

function setup() {
  createCanvas(950, 600);

  
}

function draw(){

 if(game === 0){ 
    startpage() 
  }

  else if (game === 1){
  rabbit()
  }
  else if (game === 2){
  opengame()
}
  else if (game === 3){
    end()
  }
  else if ( game === 4){
    end2()
  }



}

function opengame() {
  background(141, 219, 242);

  for(let i = 0; i < 12; i++){

    fill(255, 111, 89)
    stroke(135, 59, 47)
    strokeWeight(5)
    rect(0, i*50, 1000, 20)
    i++
    

    textSize(20)
    text(">>>", 70, i*50 + 20)

    //fish
    image(img[0], x[0], 40, 60, 50)
    x[0] = x[0] + speed[0]

    //seal
    image(img[2], x[2], 140, 65, 55)
    x[2] = x[2] + speed[2]

    //shark
    image(img[3], x[3], 215, 100, 100)
    x[3] = x[3] + speed[3]

    //duck
    image(img[4], x[4], 330, 60, 50)
    x[4] = x[4] + speed[4]
  

    //seaturtle
    image(img[5], x[5], 420, 100, 80)
    x[5] = x[5] + speed[5]

    //dolphin
    image(img[6], x[6], 535, 60, 50)
    x[6] = x[6] + speed[6]


    
    rect(0, 590, 1000, 10)
    rect(900, 0, 100, 600)

    strokeWeight(3)
    textSize(30)
    fill(0)
    text("E", 915, 200)
    text("N", 915, 300)
    text("D", 915, 400)
     }

     textSize(50)
     text("next =>", next, 320)
     if (next < 400){
      next = next + 2
     }
}

function startpage(){
    background(0);
    strokeWeight(7)
    fill(141, 219, 242)
    rect(40, 90, 530, 350)

    image(human, x2, 178, 300, 300)
    if( x2 < 600){
    x2 = x2 + 2.5}

    noStroke()
    fill(0)
    rect(0, 0, 40, 600)
    rect(560, 0, 40 ,600)

    fill(141, 219, 242)
    rect(600, 90, 300, 350)

    image(winner, 600, y, 300, 300)
    if(y > 190){
    y = y - 1
    }

    fill(0)
    stroke(0)
    strokeWeight(5)
        textFont('Georgia')

    textSize(40)
    text("WIN", 705, y)
    if(y > 170){
      y = y - 1
    }

    stroke(141, 219, 242)
    strokeWeight(1)
    fill(141, 219, 242)
    text("----START----", 340, 540)

}

function rabbit(){

  background(141, 219, 242)

  stroke(0)
  strokeWeight(3)
  fill(183, 235, 198)
  rect(0, 490, 1000, 112)

   image(img[1], x[1], 320, 200, 200)

   if(x[1] > 20){
    x[1] = x[1] - speed[1]
  }


 
  
  textSize(25)
  fill(0)
  rect(670, 0, 300, 600)
   
  fill(255)
    text(talk[i], text1, 560)
    if (text1 > 20){
    text1 = text1 - 4
    }

    
    fill(250, 247, 235)
    rect(700, 370, 200, 50)
    rect(700, 270, 200, 50)

    fill(0)
    text("I'm out", 750, 300)
    text("go go go", 750, 400)


    fill(250, 247, 235)
    rect(740, 80, 120, 120)
    image(img[4], 753, 95, 100, 100)

    textSize(16)
    text("tips: You are a little duckling eager to take part in a swimming competition.", 20, 100)
    text("-You have been training consistently for this year's competition",20 , 160)
    text("-Click the spacebar to increase speed!", 20, 190)

  
}

function end(){
  background(0)

  fill(255)
  textSize(50)
  text("You received a score of 0 for this", 100, 120)
  text("competition due to your absence!!!",80, 200)
  textSize(20)
  text("-this swimming competition takes palce only once a year...-", 200, 400)

}

function end2(){
  background(0)

  fill(255)
  textSize(100)
  text("You did a great job!",20,300)
  textSize(96)
    text("Happy Thanksgiving!", 20, 500)

  textSize(18)
  text("The swimming competition is over. Hope you had a great time.",20, 400)

  image(img[4],450,90, 100, 100)
}
function mousePressed(){

  if (game === 0){

    if (mouseX > 320 && mouseX < 600 && mouseY > 510 && mouseY < 540){
      game = 1
      i = 0
    }

  }

  else if (game === 1){
    
    click = ""

    if (mouseX > 700 && mouseX < 900 && mouseY > 370 && mouseY < 420)
      click = "go go go"

    else if (mouseX > 700 && mouseX < 900 && mouseY > 270 && mouseY < 320)
      click = "I'm out"


    if (click === "go go go"){
      game = 2
    }
    else if (click === "I'm out"){
      game = 3
    }

  }

  else if (game === 2){
    click = ""

 if (mouseX > 400 && mouseX < 500 && mouseY > 300 && mouseY < 380){
      click = "next"
    }

    if (click === "next"){
    game = 4
    }
  }
}
function keyPressed(){

  if(game === 1){
    i = i + 1

    if(i >= talk.length){
      i = 0
    }

  }

  if (game === 2){
    x[4] = x[4] + speed[4] + 25
  }


}



  