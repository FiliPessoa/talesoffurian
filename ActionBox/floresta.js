class Flores{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("Flor");
        

        this.element.innerHTML = (`
      
        <canvas id="myCanvas" width="384" height="160";">
</canvas>
<div >
<input type ="range" min="1" max="6" value="1" id="setTempo8"/>
<input type ="range" min="1" max="6"  value="4" id="setTempo1"/>
</div>
<div ></div>
<input type ="range" min="1" max="6"  value="5" id="setTempo7"/>
<input type ="range" min="1" max="6"  value="1" id="setTempo2"/>
</div>
<div >
    <input type ="range" min="1" max="6" value="1" id="setTempo6"/>
    <input type ="range" min="1" max="6"  value="5" id="setTempo3"/>
</div>
    <div class=""></div>
    <input type ="range" min="1" max="6"  value="4" id="setTempo5"/>
    <input type ="range" min="1" max="6"  value="1" id="setTempo4"/>
    </div>
    
    <button id="print">print</button>
        <script>
const c = document.getElementById("ConsoleLog");
  const ctx = c.getContext("2d");

  const color1 = "yellow";
  const color2 = "orange";
  const color3 = "purple";
  const color4 = "green";
  const color5 = "red";
  const color6 = "blue";

  // Drawing the flower petals using triangles
  ctx.beginPath();
  ctx.fillStyle = color4;
  ctx.moveTo(150, 150);
  ctx.lineTo(150, 18);
  ctx.lineTo(243, 57);
  ctx.closePath();
  ctx.fill();                  

  ctx.beginPath();
  ctx.fillStyle = color4;
  ctx.moveTo(150, 150);
  ctx.lineTo(243, 57);
  ctx.lineTo(281, 150);
  ctx.closePath();
  ctx.fill();                

  ctx.beginPath();
  ctx.fillStyle = color1;
  ctx.moveTo(150, 150);
  ctx.lineTo(281, 150);
  ctx.lineTo(243, 229);
  ctx.closePath();
  ctx.fill();              

  ctx.beginPath();
  ctx.fillStyle = color1;
  ctx.moveTo(150, 150);
  ctx.lineTo(243, 229);
  ctx.lineTo(150, 281);
  ctx.closePath();
  ctx.fill();           

  ctx.beginPath();
  ctx.fillStyle = color5;
  ctx.moveTo(150, 150);
  ctx.lineTo(150, 281);
  ctx.lineTo(57, 229);
  ctx.closePath();
  ctx.fill();          

  ctx.beginPath();
  ctx.fillStyle = color5;
  ctx.moveTo(150, 150);
  ctx.lineTo(57, 229);
  ctx.lineTo(18, 150);
  ctx.closePath();
  ctx.fill();        

  ctx.beginPath();
  ctx.fillStyle = color1;
  ctx.moveTo(150, 150);
  ctx.lineTo(18, 150);
  ctx.lineTo(57, 57);
  ctx.closePath();
  ctx.fill();      

  ctx.beginPath();  
  ctx.fillStyle = color1;
  ctx.moveTo(150, 150);
  ctx.lineTo(57, 57);
  ctx.lineTo(150, 18);
  ctx.closePath();
  ctx.fill();   

</script>

   
        `)
       
      
        this.actionListener = new KeyPressListener("Enter", () => {
           this.actionListener.unbind();
           this.done();
        })
        updateMusicxp(15)
         updateStamina(-15)
    }
    done() {
        this.element.remove();
        this.onComplete();

    

    }
 

    init(container) {
        this.createElement();
        container.appendChild(this.element)
       
    }
}
//rgb(67, 153, 80);