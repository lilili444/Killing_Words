class mosquito{
    constructor(x,y,text,sound){
        this.x = x;
        this.y = y;
        this.text = text;
        this.sound = sound;
        
    
    }

    move(){
        this.x += random(-25,25);
        this.y += random(-25,25);

        //limit edge
        if(this.x< -60){
            this.x = -60;
        }

        if(this.y< -0){
            this.y = -40;
        }

        if(this.x > 1500){
            this.x = 1500;
        }

        if(this.y > 940){
            this.y = 940;
        }


    }

    show(){
        textAlign(CENTER,CENTER);
        textSize(10);
        fill(0,0,0,100);
        text(this.text, this.x, this.y);
    }

  
}