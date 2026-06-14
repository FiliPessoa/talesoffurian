class Baixoz{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
        this.blocksGameplay = true;
        
    }
    async createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("Estudio");

        const degreeColors = [
  "rgb(236,216,40)", // I
  "rgb(246,144,19)", // ii
  "rgb(143,85,219)", // iii
  "rgb(44,188,75)",  // IV
  "rgb(229,63,63)",  // V
  "rgb(34,113,216)",  // vi
  "rgb(34, 192, 216)"  // vi
];
        

        this.element.innerHTML = (`
         <div class="slot-violao"> </div> 
         <div class="spaceDivv">
        <button class ="less1"></button>
        <button class ="screen">E</button>
        <button class ="plus1"></button>
    </div>
     <div class="cordas">
     <div class="casasOn" style="background-color: ${degreeColors[2]};"></div>
      <div class="casasOn" style="background-color: ${degreeColors[3]};"></div>
       <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[4]};"></div>
       <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[5]};"></div>
       <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[6]};"></div>
       <div class="casasOn" style="background-color: ${degreeColors[0]};"></div>
     </div>
     <div class="cordas">
     <div class="casasOn" style="background-color: ${degreeColors[5]};"></div>
      <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[6]};"></div>
       <div class="casasOn" style="background-color: ${degreeColors[0]};"></div>
       <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[1]};"></div>
       <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[2]};"></div>
       <div class="casasOn" style="background-color: ${degreeColors[3]};"></div>
     </div>
     <div class="cordas">
     <div class="casasOn" style="background-color: ${degreeColors[1]};"></div>
      <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[2]};"></div>
       <div class="casasOn" style="background-color: ${degreeColors[3]};"></div>
       <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[4]};"></div>
       <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[5]};"></div>
       <div class="casasOff"></div>
     </div>
     <div class="cordas">
     <div class="casasOn" style="background-color: ${degreeColors[4]};"></div>
      <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[5]};"></div>
       <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[6]};"></div>
       <div class="casasOn" style="background-color: ${degreeColors[0]};"></div>
       <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[1]};"></div>
       <div class="casasOff"></div>
     </div>
     <div class="littleSpace"> </div> 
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


         this.violaoSlot = this.element.querySelector(".slot-violao");


  // ===== cria instrumentos =====
  this.violao = new Violaoz(this.audioContext);

  await this.violao.createElement();

  // ===== adiciona dentro dos slots =====
    this.violaoSlot.appendChild(this.violao.element);

        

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
       
       const less = this.element.querySelector('.less1');
       const screen = this.element.querySelector('.screen');
       const plus = this.element.querySelector('.plus1');
       
       plus.addEventListener('click', PlusTom);
       less.addEventListener('click', LessTom);
       
       //PlusTom();
       //LessTom();
        
       
        this.aListener = new KeyPressListener("KeyA", () => {
         const nota1 = new Audio(notas[currentIndex+0]); // Create a new Audio element with the sound file path
         nota1.currentTime = 0;
         nota1.play();
            
         })
         this.sListener = new KeyPressListener("KeyS", () => {
            const nota2 = new Audio(notas[currentIndex+2]); // Create a new Audio element with the sound file path
            nota2.currentTime = 0;
            nota2.play();
         })
         this.dListener = new KeyPressListener("KeyD", () => {
            const nota3 = new Audio(notas[currentIndex+4]); // Create a new Audio element with the sound file path
            nota3.currentTime = 0;
            nota3.play();
         })
         this.fListener = new KeyPressListener("KeyF", () => {
            const nota4 = new Audio(notas[currentIndex+5]); // Create a new Audio element with the sound file path
            nota4.currentTime = 0;
            nota4.play();
         })
         this.gListener = new KeyPressListener("KeyG", () => {
            const nota5 = new Audio(notas[currentIndex+7]); // Create a new Audio element with the sound file path
            nota5.currentTime = 0;
            nota5.play();
         })
         this.hListener = new KeyPressListener("KeyH", () => {
            const nota6 = new Audio(notas[currentIndex+9]); // Create a new Audio element with the sound file path
            nota6.currentTime = 0;
            nota6.play();
         })
         this.jListener = new KeyPressListener("KeyJ", () => {
            const nota7 = new Audio(notas[currentIndex+10]); // Create a new Audio element with the sound file path
            nota7.currentTime = 0;
            nota7.play(); 
         })
         this.kListener = new KeyPressListener("KeyK", () => {
            const nota8 = new Audio(notas[currentIndex+12]); // Create a new Audio element with the sound file path
            nota8.currentTime = 0;
            nota8.play();  
         })
         this.lListener = new KeyPressListener("KeyL", () => {
            const nota9 = new Audio(notas[currentIndex+14]); // Create a new Audio element with the sound file path
            nota9.currentTime = 0;
            nota9.play();  
         })
         this.scListener = new KeyPressListener("Semicolon", () => {
            const nota10 = new Audio(notas[currentIndex+16]); // Create a new Audio element with the sound file path
            nota10.currentTime = 0;
            nota10.play(); 
         })
         this.quoListener = new KeyPressListener("Quote", () => {
            const nota11 = new Audio(notas[currentIndex+17]); // Create a new Audio element with the sound file path
            nota11.currentTime = 0;
            nota11.play();  
            
         })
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