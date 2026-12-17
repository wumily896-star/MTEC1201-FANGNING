//MTEC-1201/Final-WIP1_MILY
//Low-resolution display style, detective story-driven game
//You can click on the white hint box to view clues

let x2 = -100
let y = 700

let game = 0
let click = ""

let tk1 = ["You are now in the living room. You can hear the crying sounds from the corridor.","After some investigation, it was found that the house had a nanny, a housekeeper, the male homeowner Mr. T, and his children."]


function preload(){

Yu = loadImage("images/Yu.png")
smoke = loadImage("images/smoke.png")
magnifier = loadImage("images/magnifier.png")
detective = loadImage("images/detective.png")
house = loadImage("images/house.png")
corridorimg = loadImage("images/corridor.png")
childrenR = loadImage("images/childrenR.png")
desk = loadImage("images/desk.png")
paper = loadImage("images/paper.png")
bedroom1img = loadImage("images/bedroom1.png")
bedroom2img = loadImage("images/bedroom2.png")
livingroomimg = loadImage("images/livingR.png")

}

function setup(){
  createCanvas(950,600)

  c = color(255)
  a = color(0)
}


function draw(){
  background(0)

  
 if(game === 0){
    startpage()
  }
  else if(game === 1){
    introduce()
  }
  else if (game === 2){
    corridor()
  }
  else if (game === 3){
    childroom()
  }
  else if (game === 4){
    bedroom1()
  }
  else if (game === 5){
    bedroom2()
  }
  else if (game === 6){
    livingroom()
  }
  

  
}

function startpage(){
strokeWeight(7)
    fill(204, 141, 63)
    rect(40, 90, 530, 350)

    image(detective, x2, 178, 200, 300)
    if( x2 < 200){
    x2 = x2 + 2.5}

    noStroke()
    fill(0)
    rect(0, 0, 40, 600)
    rect(560, 0, 40 ,600)

    fill(204, 141, 63)
    rect(600, 90, 300, 350)

    //Presenting photos in this specific function
    image(smoke, 600, y, 300, 300)
    if(y > 190){
    y = y - 1
    }

    fill(0)
    stroke(0)
    strokeWeight(5)
        textFont('Georgia')

    textSize(40)
    text("THE TRUTH", 635, y)
    if(y > 170){
      y = y - 1
    }

    fill(0)
    noStroke()
    rect(600, 440, 350, 300)

    stroke(204, 141, 63)
    strokeWeight(1)
    fill(204, 141, 63)
    text("----START----", 340, 540)
}


function introduce(){

  image(house, 0, 0, 950,600)


  c.setAlpha(178)
  fill(c)
  rect(0, 470, 600, 200)
    rect(0, 0, 600, 600)

    textFont('Georgia')
    textSize(15)
    stroke(0)
    strokeWeight(1)
    fill(0)
    text("1.You are a detective hired to investigate the mysterious sounds coming from a house.",20, 50)
    text("2.Your client is the homeowner, Mr. T. He claims that every night at midnight",20, 80)
    text("he hears the sound of someone crying.", 20, 110)
    text("4.You suspect that someone may be behind these strange events", 20, 210)
    text("so you decide to stay overnight at the house to investigate.", 20, 240)
    text("3.So far, you know that the crying sounds come from three different voices", 20, 140)
    text("a child, a man, and a woman. However, the sounds seem to be inconsistent.", 20, 170)

    a.setAlpha(229)
    fill(a)
    rect(600, 0, 350, 600)
    
    image(detective, 10, 350, 200, 300)

    fill(255)
    rect (680, 90, 200, 200)
    rect(680, 400, 200, 40)
    rect(680, 480, 200, 40)

    fill(0)
    textSize(20)
    text("Start",755, 428)

}

function corridor(){
  background(255)

  image(corridorimg, 0, 0, 950, 600)
  
  fill(c)
  rect(0, 470, 950, 200)
  image(detective, 10, 350, 200, 300)
  text(" You are now in the living room. You can hear the crying sounds from the corridor.", 20, 50)

  fill(255)
  rect(800, 300, 80, 80)
  rect(200, 300, 80, 80)
  rect(600, 200, 80, 80)
  textSize(20)
  fill(0)
  text("1", 835, 345)
  text("2", 235, 345)
  text("3", 635, 245)

}

function childroom(){
  background(255)
  image(childrenR, 0, 0, 950, 600)

  fill(255)
  rect(700, 300, 20, 20)
  fill(0)
  textSize(15)
  text("1", 707, 315)

  fill(255)
  rect(400, 550, 200, 40)
  fill(0)
  textSize(20)
  text("go back", 460, 580)

  if(mouseX > 700 && mouseX < 720 && mouseY > 300 && mouseY < 320){
    image(desk, 0, 0, 950, 600)

    c.setAlpha(178)
    fill(c)
    rect(0, 470, 950, 200)
    image(detective, 10, 350, 200, 300)
    fill(0)
    textSize(20)
    stroke(0)
    text("This looks like a child's final assignment.", 300, 540)

    for (let i = 0; i < 4; i++){
    image(paper, 30 + i * 210, 30, 200, 200)
    }
  }

  
}

function bedroom1(){
  background(255)
  image(bedroom1img, 0, 0, 950, 600)

  
  fill(255)
  rect(400, 550, 200, 40)
  fill(0)
  textSize(20)
  text("go back", 460, 580)
}

function bedroom2(){
  background(255)
  image(bedroom2img, 0, 0, 950, 600)

  
  fill(255)
  rect(400, 550, 200, 40)
  fill(0)
  textSize(20)
  text("go back", 460, 580)
}

function livingroom(){
  background(255)
  image(livingroomimg, 0, 0, 950, 600)

  
  fill(255)
  rect(400, 550, 200, 40)
  fill(0)
  textSize(20)
  text("go back", 460, 580)
}

function end1(){
  background(0)


}

function mousePressed(){

  if (game === 0){

    if (mouseX > 320 && mouseX < 600 && mouseY > 510 && mouseY < 540){
      game = 1
    }
  }
  else if (game === 1){

    click = ""

  if(mouseX > 680 && mouseX < 880 && mouseY > 400 && mouseY < 440){
    click = "start"
  }

  if (click === "start"){
    game = 2
  }
}
else if (game === 2){

  if(mouseX > 800 && mouseX < 880 && mouseY > 300 && mouseY < 380){
    game = 3
  }
  if(mouseX > 200 && mouseX < 280 && mouseY > 300 && mouseY < 380){
    game = 6
  }
  if(mouseX > 600 && mouseX < 680 && mouseY > 200 && mouseY < 280){
    game = 5
  }
}
else if (game === 3){

  if(mouseX > 400 && mouseX < 600 && mouseY > 550 && mouseY < 590){
    game = 2
  }

}
else if (game === 4){

  if(mouseX > 400 && mouseX < 600 && mouseY > 550 && mouseY < 590){
    game = 2
  }

}
else if (game === 5){

  if(mouseX > 400 && mouseX < 600 && mouseY > 550 && mouseY < 590){
    game = 2
  }
}
else if (game === 6){

  if(mouseX > 400 && mouseX < 600 && mouseY > 550 && mouseY < 590){
    game = 2
  }
}
}