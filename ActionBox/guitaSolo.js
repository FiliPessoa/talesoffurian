class GuitaSolo{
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
        <div class="spaceDivvv">
        <button class ="less1"></button>
        <button class ="screen">E</button>
        <button class ="plus1"></button>
        </div> 
    
        <div class="cordas">
        <div class="casasOn" style="background-color: ${degreeColors[1]};">1</div>
       <div class="casasOff"></div> 
       <div class="casasOn" style="background-color: ${degreeColors[2]};">3</div>
       <div class="casasOn" style="background-color: ${degreeColors[3]};">4</div>
       <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[4]};">6</div>
       <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[5]};">8</div>
       <div class="casasOff"></div>
     </div>
     <div class="cordas">
     <div class="casasOn" style="background-color: ${degreeColors[4]};">q</div>
      <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[5]};">e</div>
       <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[6]};">t</div>
       <div class="casasOn" style="background-color: ${degreeColors[0]};">y</div>
       <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[1]};">i</div>
       <div class="casasOff"></div>
     </div>
     <div class="cordas">
     <div class="casasOn" style="background-color: ${degreeColors[6]};">a</div>
      <div class="casasOn" style="background-color: ${degreeColors[0]};">s</div>
       <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[1]};">f</div>
       <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[2]};">h</div>
       <div class="casasOn" style="background-color: ${degreeColors[3]};">j</div>
       <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[4]};">l</div>
     </div>
     <div class="cordas">
     <div class="casasOn" style="background-color: ${degreeColors[2]};">z</div>
      <div class="casasOn" style="background-color: ${degreeColors[3]};">x</div>
       <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[4]};">v</div>
       <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[5]};">n</div>
       <div class="casasOff"></div>
       <div class="casasOn" style="background-color: ${degreeColors[6]};">,</div>
       <div class="casasOn" style="background-color: ${degreeColors[0]};">.</div>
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
        ["/sounds/assets-guitar/1.wav",
        "/sounds/assets-guitar/2.wav",
        "/sounds/assets-guitar/3.wav",
        "/sounds/assets-guitar/4.wav",
        "/sounds/assets-guitar/5.wav",
        "/sounds/assets-guitar/6.wav",
        "/sounds/assets-guitar/7.wav",
        "/sounds/assets-guitar/8.wav",
        "/sounds/assets-guitar/9.wav",
        "/sounds/assets-guitar/10.wav",
        "/sounds/assets-guitar/11.wav",
        "/sounds/assets-guitar/12.wav",
        "/sounds/assets-guitar/13.wav",
        "/sounds/assets-guitar/14.wav",
        "/sounds/assets-guitar/15.wav",
        "/sounds/assets-guitar/16.wav",
        "/sounds/assets-guitar/17.wav",
        "/sounds/assets-guitar/18.wav",
        "/sounds/assets-guitar/19.wav",
        "/sounds/assets-guitar/20.wav",
        "/sounds/assets-guitar/21.wav",
        "/sounds/assets-guitar/22.wav",
        "/sounds/assets-guitar/23.wav",
        "/sounds/assets-guitar/24.wav",
        "/sounds/assets-guitar/25.wav",
        "/sounds/assets-guitar/26.wav",
        "/sounds/assets-guitar/27.wav",
        "/sounds/assets-guitar/28.wav",
        "/sounds/assets-guitar/29.wav",
        "/sounds/assets-guitar/30.wav",
        "/sounds/assets-guitar/31.wav",
        "/sounds/assets-guitar/32.wav",
        "/sounds/assets-guitar/33.wav",
        "/sounds/assets-guitar/34.wav",
        "/sounds/assets-guitar/35.wav",
        "/sounds/assets-guitar/36.wav",];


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
        
       
       this.umListener = new KeyPressListener("Digit1", () => {
         const nota1 = new Audio(notas[currentIndex+4+0]); // Create a new Audio element with the sound file path
         nota1.currentTime = 0;
         nota1.play();        
         })
         this.tresListener = new KeyPressListener("Digit3", () => {
         const nota2 = new Audio(notas[currentIndex+4+2]); // Create a new Audio element with the sound file path
         nota2.currentTime = 0;
         nota2.play();
         })
         this.quatroListener = new KeyPressListener("Digit4", () => {
         const nota3 = new Audio(notas[currentIndex+4+3]); // Create a new Audio element with the sound file path
         nota3.currentTime = 0;
         nota3.play();
         })
          this.seisListener = new KeyPressListener("Digit6", () => {
         const nota4 = new Audio(notas[currentIndex+4+5]); // Create a new Audio element with the sound file path
         nota4.currentTime = 0;
         nota4.play();
         })
         this.oitoListener = new KeyPressListener("Digit8", () => {
         const nota5 = new Audio(notas[currentIndex+4+7]); // Create a new Audio element with the sound file path
         nota5.currentTime = 0;
         nota5.play();
         })
           this.qListener = new KeyPressListener("KeyQ", () => {
         const nota6 = new Audio(notas[currentIndex+4+5]); // Create a new Audio element with the sound file path
         nota6.currentTime = 0;
         nota6.play();
         })
         this.oitoListener = new KeyPressListener("KeyE", () => {
         const nota7 = new Audio(notas[currentIndex+4+7]); // Create a new Audio element with the sound file path
         nota7.currentTime = 0;
         nota7.play();
         })
          this.tListener = new KeyPressListener("KeyT", () => {
         const nota8 = new Audio(notas[currentIndex+4+9]); // Create a new Audio element with the sound file path
         nota8.currentTime = 0;
         nota8.play();
         })
         this.yListener = new KeyPressListener("KeyY", () => {
         const nota9 = new Audio(notas[currentIndex+4+10]); // Create a new Audio element with the sound file path
         nota9.currentTime = 0;
         nota9.play();
         })
         this.iListener = new KeyPressListener("KeyI", () => {
         const nota10 = new Audio(notas[currentIndex+4+12]); // Create a new Audio element with the sound file path
         nota10.currentTime = 0;
         nota10.play();
         })
          this.aListener = new KeyPressListener("KeyA", () => {
         const nota11 = new Audio(notas[currentIndex+4+9]); // Create a new Audio element with the sound file path
         nota11.currentTime = 0;
         nota11.play();
         })
         this.sListener = new KeyPressListener("KeyS", () => {
         const nota12 = new Audio(notas[currentIndex+4+10]); // Create a new Audio element with the sound file path
         nota12.currentTime = 0;
         nota12.play();
         })
         this.fListener = new KeyPressListener("KeyF", () => {
         const nota13 = new Audio(notas[currentIndex+4+12]); // Create a new Audio element with the sound file path
         nota13.currentTime = 0;
         nota13.play();
         })
         this.hListener = new KeyPressListener("KeyH", () => {
         const nota14 = new Audio(notas[currentIndex+4+14]); // Create a new Audio element with the sound file path
         nota14.currentTime = 0;
         nota14.play();
         })
         this.jListener = new KeyPressListener("KeyJ", () => {
         const nota15 = new Audio(notas[currentIndex+4+15]); // Create a new Audio element with the sound file path
         nota15.currentTime = 0;
         nota15.play();
         })
         this.lListener = new KeyPressListener("KeyL", () => {
         const nota15 = new Audio(notas[currentIndex+4+17]); // Create a new Audio element with the sound file path
         nota15.currentTime = 0;
         nota15.play();
         })
         this.zListener = new KeyPressListener("KeyZ", () => {
         const nota16 = new Audio(notas[currentIndex+4+14]); // Create a new Audio element with the sound file path
         nota16.currentTime = 0;
         nota16.play();
         })
         this.xListener = new KeyPressListener("KeyX", () => {
         const nota17 = new Audio(notas[currentIndex+4+15]); // Create a new Audio element with the sound file path
         nota17.currentTime = 0;
         nota17.play();
         })
         this.vListener = new KeyPressListener("KeyV", () => {
         const nota18 = new Audio(notas[currentIndex+4+17]); // Create a new Audio element with the sound file path
         nota18.currentTime = 0;
         nota18.play();
         })
         this.nListener = new KeyPressListener("KeyN", () => {
         const nota19 = new Audio(notas[currentIndex+4+19]); // Create a new Audio element with the sound file path
         nota19.currentTime = 0;
         nota19.play();
         })
         this.commaListener = new KeyPressListener("Comma", () => {
         const nota20 = new Audio(notas[currentIndex+4+21]); // Create a new Audio element with the sound file path
         nota20.currentTime = 0;
         nota20.play();
         })
          this.periodListener = new KeyPressListener("Period", () => {
         const nota21 = new Audio(notas[currentIndex+4+22]); // Create a new Audio element with the sound file path
         nota21.currentTime = 0;
         nota21.play();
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