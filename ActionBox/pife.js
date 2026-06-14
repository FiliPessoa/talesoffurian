class Pifez{
    constructor({ text, onComplete,tom }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
        this.blocksGameplay = true;
        this.tom = tom; // ✅ agora funciona
    }
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("InventoryPife");
        

        this.element.innerHTML = (`
      
      
        <button class ="pifeScreen">E</button>
<div class="pifeSpace"> </div>
     <div class="pife">
       <button class ="s hole" id="botao1">f</button>
       <button class ="d hole" id="botao2">g</button>
       <button class ="f hole" id="botao3">h</button>
       <button class ="g hole" id="botao4">j</button>
       <button class ="h hole" id="botao5">k</button>
       <button class ="j hole" id="botao6">l</button>
       <button class ="k hole" id="botao7">ç</button>
       <button class ="l hole" id="botao8">~</button>
       <div class="pifeSpace"> </div>
         <div class="blowHole"></div>
     </div>
        `)
        
       while (uiStack.length > 0) {
        const ui = uiStack.pop();
        if (ui && typeof ui.done === "function") {
            ui.done();
        }
    }
        
        this.enterListener = new KeyPressListener("Enter", () => {
         if (getTopUI() !== this) return;
    this.done();
        })
        
        
        var notas = 
        ["/sounds/assetspife/mi.wav",
        "/sounds/assetspife/fa.wav",
        "/sounds/assetspife/fas.wav",
        "/sounds/assetspife/sol.wav",
        "/sounds/assetspife/sols.wav",
        "/sounds/assetspife/la.wav",
        "/sounds/assetspife/las.wav",
        "/sounds/assetspife/si.wav",
        "/sounds/assetspife/do.wav",
        "/sounds/assetspife/dos.wav",
        "/sounds/assetspife/re.wav",
        "/sounds/assetspife/res.wav",
        "/sounds/assetspife/mi2.wav",
        "/sounds/assetspife/fa2.wav",
        "/sounds/assetspife/fas2.wav",
        "/sounds/assetspife/sol2.wav",
        "/sounds/assetspife/sols2.wav",
        "/sounds/assetspife/la2.wav",
        "/sounds/assetspife/las2.wav",
        "/sounds/assetspife/si2.wav",
        "/sounds/assetspife/do2.wav",
        "/sounds/assetspife/dos2.wav",
        "/sounds/assetspife/re2.wav",
        "/sounds/assetspife/res2.wav",];


         this.audioCache = {};

notas.forEach(nota => {
    const audio = new Audio(nota);
    audio.preload = "auto";
    audio.load();

    this.audioCache[nota] = audio;
});

        var tomLetter = 
        ["E",
        "F",
        "F#",
        "G",
        "G#",
        "A",
        "A#",
        "B",
        "C",
        "C#",
        "D",
        "D#",];
        let currentIndex = this.tom;
        var currentTom = tomLetter[currentIndex]
        console.log(this.tom)
        console.log(currentTom)
    
       
 
       const screen = this.element.querySelector('.pifeScreen');
       screen.innerHTML = tomLetter[currentIndex];
    
       
  
       
       //PlusTom();
       //LessTom();
      const btn1 = this.element.querySelector("#botao1");
      const btn2 = this.element.querySelector("#botao2");
      const btn3 = this.element.querySelector("#botao3");
      const btn4 = this.element.querySelector("#botao4");
      const btn5 = this.element.querySelector("#botao5");
      const btn6 = this.element.querySelector("#botao6");
      const btn7 = this.element.querySelector("#botao7");
      const btn8 = this.element.querySelector("#botao8");

   
        
       
       
         this.fListener = new KeyPressListener("KeyF", () => {
            const nota4 = this.audioCache[notas[currentIndex+0]].cloneNode(); // Create a new Audio element with the sound file path
            
            nota4.play();
         })
       
         btn1.addEventListener("click", () => {
    const nota4 = this.audioCache[notas[currentIndex]].cloneNode();
    
    nota4.play();
});
       
         this.gListener = new KeyPressListener("KeyG", () => {
            const nota5 = this.audioCache[notas[currentIndex+2]].cloneNode(); // Create a new Audio element with the sound file path
            nota5.play();
         })
            btn2.addEventListener("click", () => {
    const nota5 = this.audioCache[notas[currentIndex+2]].cloneNode(); // Create a new Audio element with the sound file path
            nota5.play();
});
         this.hListener = new KeyPressListener("KeyH", () => {
            const nota6 = this.audioCache[notas[currentIndex+4]].cloneNode(); // Create a new Audio element with the sound file path
            nota6.play();
         })
             btn3.addEventListener("click", () => {
    const nota6 = this.audioCache[notas[currentIndex+4]].cloneNode(); // Create a new Audio element with the sound file path
            nota6.play();
});
         this.jListener = new KeyPressListener("KeyJ", () => {
            const nota7 = this.audioCache[notas[currentIndex+5]].cloneNode(); // Create a new Audio element with the sound file path
            nota7.play(); 
         })
             btn4.addEventListener("click", () => {
   const nota7 = this.audioCache[notas[currentIndex+5]].cloneNode(); // Create a new Audio element with the sound file path
            nota7.play(); 
});
         this.kListener = new KeyPressListener("KeyK", () => {
            const nota8 = this.audioCache[notas[currentIndex+7]].cloneNode(); // Create a new Audio element with the sound file path
            nota8.play();  
         })
             btn5.addEventListener("click", () => {
   const nota8 = this.audioCache[notas[currentIndex+7]].cloneNode(); // Create a new Audio element with the sound file path
            nota8.play();  
});
         this.lListener = new KeyPressListener("KeyL", () => {
            const nota9 = this.audioCache[notas[currentIndex+9]].cloneNode(); // Create a new Audio element with the sound file path
            nota9.play();  
         })
             btn6.addEventListener("click", () => {
   const nota9 = this.audioCache[notas[currentIndex+9]].cloneNode(); // Create a new Audio element with the sound file path
            nota9.play();  
});
         this.scListener = new KeyPressListener("Semicolon", () => {
            const nota10 = this.audioCache[notas[currentIndex+11]].cloneNode(); // Create a new Audio element with the sound file path
            nota10.play(); 
         })
             btn7.addEventListener("click", () => {
   const nota10 = this.audioCache[notas[currentIndex+11]].cloneNode(); // Create a new Audio element with the sound file path
            nota10.play(); 
});
         this.quoListener = new KeyPressListener("Quote", () => {
            const nota11 = this.audioCache[notas[currentIndex+12]].cloneNode(); // Create a new Audio element with the sound file path
            nota11.play();  
            
         })
             btn8.addEventListener("click", () => {
   const nota11 = this.audioCache[notas[currentIndex+12]].cloneNode(); // Create a new Audio element with the sound file path
            nota11.play(); 
});
        
         updateMusicxp(15)
         updateStamina(-15)
    }
  done() {
    // 🔒 evita rodar duas vezes
    if (!this.element) return;

    // 🔥 desbind dos listeners
       if (this.fListener) this.fListener.unbind();
          if (this.gListener) this.gListener.unbind();
             if (this.hListener) this.hListener.unbind();
                if (this.jListener) this.jListener.unbind();
                   if (this.kListener) this.kListener.unbind();
                      if (this.lListener) this.lListener.unbind();
                         if (this.scListener) this.scListener.unbind();
                            if (this.quoListener) this.quoListener.unbind();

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
        const violaos = new Flores({
               tom: this.tom,
        });
         violaos.init(document.querySelector(".game-container"));
    }
}
//rgb(67, 153, 80);