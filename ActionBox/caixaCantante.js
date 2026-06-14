class CaixaCantante{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
        this.blocksGameplay = true;
        
    }
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("CaixaCantante");
        

        this.element.innerHTML = (`
        <div class="top">
        <button class ="less"></button>
        <button class ="screen">E</button>
        <button class ="plus"></button>
     </div>
     <div class="bottom">
       <button class ="q drum" id="botao1">1</button>
       <button class ="w drum" id="botao2">2</button>
       <button class ="a drum" id="botao3">3</button>
       <button class ="s drum" id="botao4">4</button>
       <button class ="d drum" id="botao5">5</button>
       <button class ="f drum" id="botao6">6</button>
       <button class ="g drum" id="botao7">7</button>
       <button class ="h drum" id="botao8">8</button>
       <button class ="j drum" id="botao9">9</button>
       <button class ="k drum" id="botao10">10</button>
       <button class ="l drum" id="botao11">11</button>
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
        ["/sounds/assetscaixa/1.wav",
        "/sounds/assetscaixa/2.wav",
        "/sounds/assetscaixa/3.wav",
        "/sounds/assetscaixa/4.wav",
        "/sounds/assetscaixa/5.wav",
        "/sounds/assetscaixa/6.wav",
        "/sounds/assetscaixa/7.wav",
        "/sounds/assetscaixa/8.wav",
        "/sounds/assetscaixa/9.wav",
        "/sounds/assetscaixa/10.wav",
        "/sounds/assetscaixa/11.wav",
        "/sounds/assetscaixa/12.wav",
        "/sounds/assetscaixa/13.wav",
        "/sounds/assetscaixa/14.wav",
        "/sounds/assetscaixa/15.wav",
        "/sounds/assetscaixa/16.wav",
        "/sounds/assetscaixa/17.wav",
        "/sounds/assetscaixa/18.wav",
        "/sounds/assetscaixa/19.wav",
        "/sounds/assetscaixa/20.wav",
        "/sounds/assetscaixa/21.wav",
        "/sounds/assetscaixa/22.wav",
        "/sounds/assetscaixa/23.wav",
        "/sounds/assetscaixa/24.wav",
        "/sounds/assetscaixa/25.wav",
        "/sounds/assetscaixa/26.wav",
        "/sounds/assetscaixa/27.wav",
        "/sounds/assetscaixa/28.wav",
        "/sounds/assetscaixa/29.wav",];


         this.audioCache = {};

notas.forEach(nota => {
    const audio = new Audio(nota);
    audio.preload = "auto";
    audio.load();

    this.audioCache[nota] = audio;
});


        

        var tom = 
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
        updateTom(currentIndex)
        var currentTom = tom[currentIndex]

        function PlusTom() {
         console.log(currentIndex)
         currentIndex = (currentIndex + 1) % tom.length;
         screen.innerHTML = tom[currentIndex];
         console.log(currentIndex)
         console.log(tom[currentIndex])
         let novoTom = tom[currentIndex]
          updateTom(currentIndex)
          document.dispatchEvent(
    new CustomEvent("tomChanged", { detail: Tom })
  );
       }
       
       function LessTom() {
         console.log(currentIndex)
         currentIndex = (currentIndex - 1 + tom.length) % tom.length;
         screen.innerHTML = tom[currentIndex];
         console.log(currentIndex)
          console.log(tom[currentIndex])
          let novoTom = tom[currentIndex]
          updateTom(currentIndex)
          document.dispatchEvent(
    new CustomEvent("tomChanged", { detail: Tom })
  );
       }
       
       const less = this.element.querySelector('.less');
       const screen = this.element.querySelector('.screen');
       const plus = this.element.querySelector('.plus');
       
       plus.addEventListener('click', PlusTom);
       less.addEventListener('click', LessTom);
       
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
      const btn9 = this.element.querySelector("#botao9");
      const btn10 = this.element.querySelector("#botao10");
      const btn11 = this.element.querySelector("#botao11");
        
       
        this.aListener = new KeyPressListener("KeyA", () => {
         const nota1 = this.audioCache[notas[currentIndex+0]].cloneNode();
       
nota1.play();
            
         })
          btn1.addEventListener("touchstart", () => {
    const nota1 = this.audioCache[notas[currentIndex+0]].cloneNode();
nota1.play();
});
         this.sListener = new KeyPressListener("KeyS", () => {
           const nota2 = this.audioCache[notas[currentIndex+2]].cloneNode();
nota2.play();
         })
           btn2.addEventListener("touchstart", () => {
   const nota2 = this.audioCache[notas[currentIndex+2]].cloneNode();
nota2.play();
});
         this.dListener = new KeyPressListener("KeyD", () => {
           const nota3 = this.audioCache[notas[currentIndex+4]].cloneNode();
nota3.play();
         })
          btn3.addEventListener("touchstart", () => {
  const nota3 = this.audioCache[notas[currentIndex+4]].cloneNode();
nota3.play();
});
         this.fListener = new KeyPressListener("KeyF", () => {
            const nota4 = this.audioCache[notas[currentIndex+5]].cloneNode();
nota4.play();
         })
          btn4.addEventListener("touchstart", () => {
   const nota4 = this.audioCache[notas[currentIndex+5]].cloneNode();
nota4.play();
});
         this.gListener = new KeyPressListener("KeyG", () => {
           const nota5 = this.audioCache[notas[currentIndex+7]].cloneNode();
nota5.play();
         })
          btn5.addEventListener("touchstart", () => {
   const nota5 = this.audioCache[notas[currentIndex+7]].cloneNode();
nota5.play();
});
         this.hListener = new KeyPressListener("KeyH", () => {
           const nota6 = this.audioCache[notas[currentIndex+9]].cloneNode();
nota6.play();
         })
          btn6.addEventListener("touchstart", () => {
   const nota6 = this.audioCache[notas[currentIndex+9]].cloneNode();
nota6.play();
});
         this.jListener = new KeyPressListener("KeyJ", () => {
           const nota7 = this.audioCache[notas[currentIndex+10]].cloneNode();
nota7.play();
         })
          btn7.addEventListener("touchstart", () => {
  const nota7 = this.audioCache[notas[currentIndex+10]].cloneNode();
nota7.play();
});
         this.kListener = new KeyPressListener("KeyK", () => {
          const nota8 = this.audioCache[notas[currentIndex+12]].cloneNode();
nota8.play();
         })
          btn8.addEventListener("touchstart", () => {
   const nota8 = this.audioCache[notas[currentIndex+12]].cloneNode();
nota8.play(); 
});
         this.lListener = new KeyPressListener("KeyL", () => {
           const nota9 = this.audioCache[notas[currentIndex+14]].cloneNode();
nota9.play();
         })
          btn9.addEventListener("touchstart", () => {
  const nota9 = this.audioCache[notas[currentIndex+14]].cloneNode();
nota9.play(); 
});
         this.scListener = new KeyPressListener("Semicolon", () => {
            const nota10 = this.audioCache[notas[currentIndex+16]].cloneNode();
nota10.play();
         })
          btn10.addEventListener("touchstart", () => {
  const nota10 = this.audioCache[notas[currentIndex+16]].cloneNode();
nota10.play();
});
         this.quoListener = new KeyPressListener("Quote", () => {
            const nota11 = this.audioCache[notas[currentIndex+17]].cloneNode();
nota11.play();
            
         })
          btn11.addEventListener("touchstart", () => {
   const nota11 = this.audioCache[notas[currentIndex+17]].cloneNode();
nota11.play();
});
         this.dListener = new KeyPressListener("KeyO", () => {
            const violaos = new Flores({
            onComplete: () => resolve(),
           // tom : Tom
             tom : () =>Tom,
            
        });
console.log(typeof violaos.tom);
        violaos.init(document.querySelector(".game-container"));
         })
         this.leftListener = new KeyPressListener("ArrowLeft", () => {
          LessTom();
         })
         this.rightListener = new KeyPressListener("ArrowRight", () => {
        PlusTom();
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
    if (this.dListener) this.dListener.unbind();
       if (this.fListener) this.fListener.unbind();
          if (this.gListener) this.gListener.unbind();
             if (this.hListener) this.hListener.unbind();
                if (this.jListener) this.jListener.unbind();
                   if (this.kListener) this.kListener.unbind();
                      if (this.lListener) this.lListener.unbind();
                         if (this.scListener) this.scListener.unbind();
                            if (this.quoListener) this.quoListener.unbind();
                             if (this.leftListener) this.leftListener.unbind();
                              if (this.rightListener) this.rightListener.unbind();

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
//rgb(97, 218, 75);