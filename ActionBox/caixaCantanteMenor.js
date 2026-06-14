class CaixaCantanteMenor{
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
       <button class ="f drum">1</button>
       <button class ="g drum">2</button>
       <button class ="h drum">3</button>
       <button class ="j drum">4</button>
       <button class ="k drum">5</button>
       <button class ="l drum">6</button>
       <button class ="z drum">7</button>
       <button class ="x drum">8</button>
       <button class ="c drum">9</button>
       <button class ="v drum">10</button>
       <button class ="b drum">11</button>
     </div>
        `)
        let inventory = uiStack.find(ui => ui instanceof Inventory);

if (inventory) {
    inventory.done();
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


        

        var tomMenor = 
        ["Em",
        "Fm",
        "F#m",
        "Gm",
        "G#m",
        "Am",
        "A#m",
        "Bm",
        "Cm",
        "C#m",
        "Dm",
        "D#m",];
        let currentIndex = 1;
        var currentTom = tomMenor[currentIndex]

        function PlusTom() {
         console.log(currentIndex)
         currentIndex = (currentIndex + 1) % tomMenor.length;
         screen.innerHTML = tomMenor[currentIndex];
         console.log(currentIndex)
         console.log(tomMenor[currentIndex])
         let novoTom = tomMenor[currentIndex]
          updateTom(novoTom)
       }
       
       function LessTom() {
         console.log(currentIndex)
         currentIndex = (currentIndex - 1 + tomMenor.length) % tomMenor.length;
         screen.innerHTML = tomMenor[currentIndex];
         console.log(currentIndex)
          console.log(tomMenor[currentIndex])
          let novoTom = tomMenor[currentIndex]
          updateTom(novoTom)
       }
       
       const less = this.element.querySelector('.less');
       const screen = this.element.querySelector('.screen');
       const plus = this.element.querySelector('.plus');
       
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
            const nota2 = new Audio(notas[currentIndex+1]); // Create a new Audio element with the sound file path
            nota2.currentTime = 0;
            nota2.play();
         })
         this.dListener = new KeyPressListener("KeyD", () => {
            const nota3 = new Audio(notas[currentIndex+3]); // Create a new Audio element with the sound file path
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
            const nota6 = new Audio(notas[currentIndex+8]); // Create a new Audio element with the sound file path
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
            const nota9 = new Audio(notas[currentIndex+13]); // Create a new Audio element with the sound file path
            nota9.currentTime = 0;
            nota9.play();  
         })
         this.scListener = new KeyPressListener("Semicolon", () => {
            const nota10 = new Audio(notas[currentIndex+15]); // Create a new Audio element with the sound file path
            nota10.currentTime = 0;
            nota10.play(); 
         })
         this.quoListener = new KeyPressListener("Quote", () => {
            const nota11 = new Audio(notas[currentIndex+17]); // Create a new Audio element with the sound file path
            nota11.currentTime = 0;
            nota11.play();  
            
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