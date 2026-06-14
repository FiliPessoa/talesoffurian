class Metronomo{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
        this.blocksGameplay = true;
    }
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("Metronomo");
        

        this.element.innerHTML = (`

        <div class=left5>
        <input type ="number" min="40" max="218" value="80" id=" bpm"/>
        <button id="minima">Minima</button>
        <button id="seminima">Seminima</button>
        <button id="colcheia">Colcheia</button>
        <button id="semicolcheia">Semicolcheia</button>
        </div>
        <div class=up>
        <button class="bipc1"></button>
      
        <button class="bipc3"></button>
  
        <button class="bipc5"></button>
     
        <button class="bipc7"></button>

        <button class="bipc9"></button>
     
        <button class="bipc11"></button>
     
        <button class="bipc13"></button>

        <button class="bipc15"></button>
   
        </div>
        
        
        <div class=right5>
        <button class="play">Play</button>
        <button class="bum">a</button>
        <button class="pa">s</button>
        <button class="fechado">k</button>
        <button class="aberto">l</button>
        
        
        </div>
        
        <audio src="/sounds/drums/chocalho1.wav"></audio>
        <audio src="/sounds/drums/bum.wav"></audio>
        <audio src="/sounds/drums/pa.wav"></audio>
        <audio src="/sounds/drums/chocalho1.wav"></audio>
        <button id="play">Play</button>
       
        <script>
        const bpm = document.getElementById(' bpm');
        const h1 = document.querySelector('h1')
        const play = document.getElementById('play')
        const minima = document.getElementById('minima')
        const seminima = document.getElementById('seminima')
        const colcheia = document.getElementById('colcheia')
        const semicolcheia = document.getElementById('semicolcheia')   
        const audio = document.getElementById('audio')
        const bum = document.getElementById('bum')
        const tum = document.getElementById('tum')
        const pa = document.getElementById('pa')
        const pe = document.getElementById('pe')
        const ta = document.getElementById('ta')
  
        
        let currentBpm= 80
        let isPlaying = false
        let isSeminima = false
        let tempo = 0
        let time = false
        let timer = null


        function tick(){     
            audio.currentTime = 0
            audio.play()
        }
        function pes(){     
            pe.currentTime = 0
            pe.play()
        }
        function dum(){     
            tum.currentTime = 0
            tum.play()
        }

        bpm.addEventListener('change', function(){
            h1.innerHTML = this.value + ' bpm'
            currentBpm = parseInt(this.value)
            if (isPlaying){
            clearInterval(timer)
            timer = setInterval(tick,(60*1000)/currentBpm)
        }
        })
        play.addEventListener('click',function(){
            if (isPlaying){
                play.innerHTML = 'Play'
                clearInterval(timer)
            }else{
                play.innerHTML = 'Stop'
                tick()
                pes()
                if(tempo===0){
            timer = setInterval(pes,((60*1000)/currentBpm*2))}
                if(tempo===1){
            timer = setInterval(tick,((60*1000)/currentBpm))
            timer = setInterval(pes,((60*1000)/currentBpm*4))}
            if(tempo===2){
            timer = setInterval(tick,((60*1000)/currentBpm/2))
            timer = setInterval(pes,((60*1000)/currentBpm*4))}
            if(tempo===3){
            timer = setInterval(tick,((60*1000)/currentBpm/4))
          //  timer = setInterval(pes,((60*1000)/currentBpm*2))
          timer = setInterval(pes,((60*1000)/currentBpm*4))}
        }
    isPlaying=!isPlaying
})
minima.addEventListener('click', function(){
    tempo=0
    clearInterval(timer)
    isPlaying= false
    play.innerHTML = 'Play'
        })

seminima.addEventListener('click', function(){
    tempo=1
    clearInterval(timer)
    isPlaying= false
    play.innerHTML = 'Play'
        })

colcheia.addEventListener('click', function(){
    tempo=2
    clearInterval(timer)
    isPlaying= false
    play.innerHTML = 'Play'
        })

semicolcheia.addEventListener('click', function(){
    tempo=3
    clearInterval(timer)
    isPlaying= false
    play.innerHTML = 'Play'
        })

bum.addEventListener('click', function(){
    tum.currentTime = 0
            tum.play()
        })
        pa.addEventListener('click', function(){
    ta.currentTime = 0
            ta.play()
        })
        


    </script>
        `)
        const bum = new Audio('/sounds/drums/bum.wav');
        const pa = new Audio('/sounds/drums/pa.wav');
        const chocalho1 = new Audio("/sounds/drums/tchi.wav");
        const chocalho2 = new Audio("/sounds/drums/ti.wav");
        
         let inventory = uiStack.find(ui => ui instanceof Inventory);

if (inventory) {
    inventory.done();
} 
 
        
        this.enterListener = new KeyPressListener("Enter", () => {
               if (getTopUI() !== this) return;
    this.done();
        })
        this.aListener = new KeyPressListener("KeyA", () => {
            bum.currentTime = 0;
            bum.play();  
         })
         this.sListener = new KeyPressListener("KeyS", () => {
            pa.currentTime = 0;
            pa.play();  
         })
         this.kListener = new KeyPressListener("KeyK", () => {
            chocalho1.currentTime = 0;
            chocalho1.play();  
         })
         this.lListener = new KeyPressListener("KeyL", () => {
            chocalho2.currentTime = 0;
            chocalho2.play();   
         })
      
         updateMusicxp(15)
         updateStamina(-15)
    }
   done() {
    // 🔒 evita rodar duas vezes
    if (!this.element) return;

    // 🔥 desbind dos listeners
    if (this.enterListener) this.enterListener.unbind();
    if (this.aListener) this.aListener.unbind();
    if (this.sListener) this.sListener.unbind();
    if (this.kListener) this.kListener.unbind();
    if (this.lListener) this.lListener.unbind();
                       
    // 🔥 remove do DOM
    this.element.remove();
    this.element = null;

    // 🔥 remove ESTA instância da stack (não o topo)
    removeUI(this);

    if (this.onComplete) this.onComplete();

   // console.log("STACK:", uiStack.map(ui => ui.constructor.name));
}

    
 

    init(container) {
        this.createElement();
        container.appendChild(this.element)
        pushUI(this);
    }
}
//rgb(67, 153, 80);

