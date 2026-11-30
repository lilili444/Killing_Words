let inp;
let Mosq = [];
let mosq1;

let slap;
let mosqSound;

async function setup() {
  createCanvas(1440, 900);

  //Load Sound
  slap = await loadSound('short_punch1.mp3');
  //Blood 

  //Input box
  inp = createInput('');
  inp.position(10,10);
  inp.size(300,18);

  //Input hint
  inp.attribute('placeholder', 'Type a word, press Enter to make a mosquito...');

  //Press enter to add mosquitos
  inp.changed(addMosquito);
  
}

function draw() {
  background(255);

  //hint
  fill(0,0,0,25);
  textSize(25);
  textAlign(CENTER,CENTER);
  text('⚠️Click the mosquito to kill it.', 700, 450);
  fill(0,0,0,100);

  for(let i = 0; i < Mosq.length; i++){
    Mosq[i].move();
    Mosq[i].show();
  }

}

//Add a mosquito
async function addMosquito(){
 
  mosqSound = await loadSound('Mosquito.mp3');

  mosq1 = new mosquito(random(400,1000),random(200,680),inp.value(), mosqSound);

  //Add mosquito to array
  Mosq.push(mosq1);

  mosqSound.play();
  //Clear the input box
  inp.value('');
}

//Kill a mosquito
function mousePressed(){
    for(let i = Mosq.length - 1 ; i >=0 ; i--){
        let d = dist(mouseX, mouseY,Mosq[i].x,Mosq[i].y);

        if(d < 15){
        Mosq[i].sound.stop();
        slap.play();
        Mosq.splice(i,1);
        
        }
    }

}