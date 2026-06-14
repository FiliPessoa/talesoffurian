class PifezLendário{
    constructor({ text, onComplete,tom }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
        this.blocksGameplay = true;
        this.hotkey = "Tocar (P)";
    }
   async createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("PifeLLendario");
        

        this.element.innerHTML = (`
         <div class="slot-violao"> </div> 
      <button class ="less1"></button>
        <button class ="pifeScreen">E</button>
        <button class ="plus1"></button>
<div class="pifeSpace"> </div>
     <div class="pifeLendario">
       <button class ="h hole" id="botao1">k</button>
       <button class ="j hole" id="botao2">l</button>
       <button class ="k hole" id="botao3">ç</button>
       <button class ="s hole" id="botao4">f</button>
       <button class ="d hole" id="botao5">g</button>
       <button class ="f hole" id="botao6">h</button>
       <button class ="g hole" id="botao7">j</button>
       <button class ="h hole" id="botao8">k</button>
       <button class ="j hole" id="botao9">l</button>
       <button class ="k hole" id="botao10">ç</button>
       <button class ="l hole" id="botao11">~</button>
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
        ["/sounds/assetspifecaixa/1.wav",
        "/sounds/assetspifecaixa/2.wav",
        "/sounds/assetspifecaixa/3.wav",
        "/sounds/assetspifecaixa/4.wav",
        "/sounds/assetspifecaixa/5.wav",
        "/sounds/assetspifecaixa/6.wav",
        "/sounds/assetspifecaixa/7.wav",
        "/sounds/assetspifecaixa/8.wav",
        "/sounds/assetspifecaixa/9.wav",
        "/sounds/assetspifecaixa/10.wav",
        "/sounds/assetspifecaixa/11.wav",
        "/sounds/assetspifecaixa/12.wav",
        "/sounds/assetspifecaixa/13.wav",
        "/sounds/assetspifecaixa/14.wav",
        "/sounds/assetspifecaixa/15.wav",
        "/sounds/assetspifecaixa/16.wav",
        "/sounds/assetspifecaixa/17.wav",
        "/sounds/assetspifecaixa/18.wav",
        "/sounds/assetspifecaixa/19.wav",
        "/sounds/assetspifecaixa/20.wav",
        "/sounds/assetspifecaixa/21.wav",
        "/sounds/assetspifecaixa/22.wav",
        "/sounds/assetspifecaixa/23.wav",
        "/sounds/assetspifecaixa/24.wav",
        "/sounds/assetspifecaixa/25.wav",
        "/sounds/assetspifecaixa/26.wav",
        "/sounds/assetspifecaixa/27.wav",
        "/sounds/assetspifecaixa/28.wav",
        "/sounds/assetspifecaixa/29.wav",];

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
        let currentIndex = 0;
        var currentTom = tomLetter[currentIndex]

        
    
         function PlusTom() {
         console.log(currentIndex)
         currentIndex = (currentIndex + 1) % tomLetter.length;
         screen.innerHTML = tomLetter[currentIndex];
         console.log(currentIndex)
         console.log(tomLetter[currentIndex])
         let novoTom = tomLetter[currentIndex]
          updateTom(currentIndex)
          document.dispatchEvent(
    new CustomEvent("tomChanged", { detail: Tom })
  );
       }
       
       function LessTom() {
         console.log(currentIndex)
         currentIndex = (currentIndex - 1 + tomLetter.length) % tomLetter.length;
         screen.innerHTML = tomLetter[currentIndex];
         console.log(currentIndex)
          console.log(tomLetter[currentIndex])
          let novoTom = tomLetter[currentIndex]
          updateTom(currentIndex)
          document.dispatchEvent(
    new CustomEvent("tomChanged", { detail: Tom })
  );
       }
       
       const less1 = this.element.querySelector('.less1');
       const plus1 = this.element.querySelector('.plus1');
       const screen = this.element.querySelector('.pifeScreen');
       screen.innerHTML = tomLetter[currentIndex];
    
       
       plus1.addEventListener('click', PlusTom);
       less1.addEventListener('click', LessTom);

       const btn1 = this.element.querySelector("#botao1");
      const btn2 = this.element.querySelector("#botao2");
      const btn3 = this.element.querySelector("#botao3");
      const btn4 = this.element.querySelector("#botao4");
      const btn5 = this.element.querySelector("#botao5");
      const btn6 = this.element.querySelector("#botao6");
      const btn7 = this.element.querySelector("#botao7");
      const btn8 = this.element.querySelector("#botao8");
      const btn9 = this.element.querySelector("#botao9");
      const btn10 = this.element.querySelector("#botao10");
      const btn11 = this.element.querySelector("#botao11");
        
       
        this.aListener = new KeyPressListener("KeyA", () => {
            const nota1 = this.audioCache[notas[currentIndex+0]].cloneNode(); // Create a new Audio element with the sound file path
            nota1.currentTime = 0;
            nota1.play();
         })
          btn1.addEventListener("click", () => {
    const nota1 = this.audioCache[notas[currentIndex+0]].cloneNode(); // Create a new Audio element with the sound file path
            nota1.currentTime = 0;
            nota1.play();
});
        this.sListener = new KeyPressListener("KeyS", () => {
            const nota2 = this.audioCache[notas[currentIndex+2]].cloneNode(); // Create a new Audio element with the sound file path
            nota2.currentTime = 0;
            nota2.play();
         })
          btn2.addEventListener("click", () => {
    const nota2 = this.audioCache[notas[currentIndex+2]].cloneNode(); // Create a new Audio element with the sound file path
            nota2.currentTime = 0;
            nota2.play();
});
        this.dListener = new KeyPressListener("KeyD", () => {
            const nota3 = this.audioCache[notas[currentIndex+4]].cloneNode(); // Create a new Audio element with the sound file path
            nota3.currentTime = 0;
            nota3.play();
         })
          btn3.addEventListener("click", () => {
    const nota3 = this.audioCache[notas[currentIndex+4]].cloneNode(); // Create a new Audio element with the sound file path
            nota3.currentTime = 0;
            nota3.play();
});
         this.fListener = new KeyPressListener("KeyF", () => {
            const nota4 = this.audioCache[notas[currentIndex+5]].cloneNode(); // Create a new Audio element with the sound file path
            nota4.currentTime = 0;
            nota4.play();
         })
           btn4.addEventListener("click", () => {
    const nota4 = this.audioCache[notas[currentIndex+5]].cloneNode(); // Create a new Audio element with the sound file path
            nota4.currentTime = 0;
            nota4.play();
});
         this.gListener = new KeyPressListener("KeyG", () => {
            const nota5 = this.audioCache[notas[currentIndex+7]].cloneNode(); // Create a new Audio element with the sound file path
            nota5.currentTime = 0;
            nota5.play();
         })
           btn5.addEventListener("click", () => {
    const nota5 = this.audioCache[notas[currentIndex+7]].cloneNode(); // Create a new Audio element with the sound file path
            nota5.currentTime = 0;
            nota5.play();
});
         this.hListener = new KeyPressListener("KeyH", () => {
            const nota6 = this.audioCache[notas[currentIndex+9]].cloneNode(); // Create a new Audio element with the sound file path
            nota6.currentTime = 0;
            nota6.play();
         })
           btn6.addEventListener("click", () => {
    const nota6 = this.audioCache[notas[currentIndex+9]].cloneNode(); // Create a new Audio element with the sound file path
            nota6.currentTime = 0;
            nota6.play();
});
         this.jListener = new KeyPressListener("KeyJ", () => {
            const nota7 = this.audioCache[notas[currentIndex+10]].cloneNode(); // Create a new Audio element with the sound file path
            nota7.currentTime = 0;
            nota7.play(); 
         })
           btn7.addEventListener("click", () => {
    const nota7 = this.audioCache[notas[currentIndex+10]].cloneNode(); // Create a new Audio element with the sound file path
            nota7.currentTime = 0;
            nota7.play(); 
});
         this.kListener = new KeyPressListener("KeyK", () => {
            const nota8 = this.audioCache[notas[currentIndex+12]].cloneNode(); // Create a new Audio element with the sound file path
            nota8.currentTime = 0;
            nota8.play();  
         })
           btn8.addEventListener("click", () => {
    const nota8 = this.audioCache[notas[currentIndex+12]].cloneNode(); // Create a new Audio element with the sound file path
            nota8.currentTime = 0;
            nota8.play();  
});
         this.lListener = new KeyPressListener("KeyL", () => {
            const nota9 = this.audioCache[notas[currentIndex+14]].cloneNode(); // Create a new Audio element with the sound file path
            nota9.currentTime = 0;
            nota9.play();  
         })
           btn9.addEventListener("click", () => {
    const nota9 = this.audioCache[notas[currentIndex+14]].cloneNode(); // Create a new Audio element with the sound file path
            nota9.currentTime = 0;
            nota9.play();
});
         this.scListener = new KeyPressListener("Semicolon", () => {
            const nota10 = this.audioCache[notas[currentIndex+16]].cloneNode(); // Create a new Audio element with the sound file path
            nota10.currentTime = 0;
            nota10.play(); 
         })
           btn10.addEventListener("click", () => {
    const nota10 = this.audioCache[notas[currentIndex+16]].cloneNode(); // Create a new Audio element with the sound file path
            nota10.currentTime = 0;
            nota10.play(); 
});
         this.quoListener = new KeyPressListener("Quote", () => {
            const nota11 = this.audioCache[notas[currentIndex+17]].cloneNode(); // Create a new Audio element with the sound file path
            nota11.currentTime = 0;
            nota11.play();  
            
         })
           btn11.addEventListener("click", () => {
    const nota11 = this.audioCache[notas[currentIndex+17]].cloneNode(); // Create a new Audio element with the sound file path
            nota11.currentTime = 0;
            nota11.play();  
});
          this.violaoSlot = this.element.querySelector(".slot-violao");
   this.uooo = new KeyPressListener("KeyO", () => {
  
  // ===== cria instrumentos =====
  this.violao = new Violaoz(this.audioContext);

   this.violao.createElement();

  // ===== adiciona dentro dos slots =====
    this.violaoSlot.appendChild(this.violao.element);
            
         })
             
        
         updateMusicxp(15)
         updateStamina(-15)
    }

    confirm(){}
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

      if(quest2Progress5==true && quest2Progress6==false){
      const quest1 = new QuestFazerPife({})
                      quest1.init( document.querySelector(".game-container"));
    }

    // 🔥 remove ESTA instância da stack (não o topo)
    removeUI(this);

    if (this.onComplete) this.onComplete();

   // console.log("STACK:", uiStack.map(ui => ui.constructor.name));
    
}
 

    init(container) {
        this.createElement();
        container.appendChild(this.element)
        pushUI(this);
     acccct.textContent = `${this.hotkey}`;
    }
}
//rgb(67, 153, 80);