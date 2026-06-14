class Estudio {
  constructor({ text, onComplete, savedData } = {}) {
    this.text = text;
    this.onComplete = onComplete;
     this.savedData = savedData;
    this.element = null;
    this.blocksGameplay = true;
    this.hotkey = "P";
     this.audioContext = new AudioContext({
    latencyHint: "playback"})
     console.log("Estudio recebeu:", savedData);
  }

 async createElement() {

        var notas = 
        [["/sounds/assetspifecaixa/1.wav",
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
        "/sounds/assetspifecaixa/29.wav",],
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
        "/sounds/assetscaixa/29.wav",],
        ["/sounds/guitar/1.wav",
        "/sounds/guitar/2.wav",
        "/sounds/guitar/3.wav",
        "/sounds/guitar/4.wav",
        "/sounds/guitar/5.wav",
        "/sounds/guitar/6.wav",
        "/sounds/guitar/7.wav",
        "/sounds/guitar/8.wav",
        "/sounds/guitar/9.wav",
        "/sounds/guitar/10.wav",
        "/sounds/guitar/11.wav",
        "/sounds/guitar/12.wav",
        "/sounds/guitar/13.wav",
        "/sounds/guitar/14.wav",
        "/sounds/guitar/15.wav",
        "/sounds/guitar/16.wav",
        "/sounds/guitar/17.wav",
        "/sounds/guitar/18.wav",
        "/sounds/guitar/19.wav",
        "/sounds/guitar/20.wav",
        "/sounds/guitar/21.wav",
        "/sounds/guitar/22.wav",
        "/sounds/guitar/23.wav",
        "/sounds/guitar/24.wav",
        "/sounds/guitar/25.wav",
        "/sounds/guitar/26.wav",
        "/sounds/guitar/27.wav",
        "/sounds/guitar/28.wav",
        "/sounds/guitar/29.wav",]
      ];

            window.currentIndex = Tom;

                document.addEventListener("tomChanged", (e) => {
  const novoTom = e.detail;

  currentIndex= novoTom;
});

  // container principal
  this.element = document.createElement("div");
  this.element.classList.add("Estudio");

  // ===== cria os slots =====
  

  this.violaoSlot = document.createElement("div");
  this.violaoSlot.classList.add("slot-violao");

    this.caixaSlot = document.createElement("div");
  this.caixaSlot.classList.add("slot-caixa");

    window.bateriaSlot = document.createElement("div");
  window.bateriaSlot.classList.add("slot-bateria");

  // adiciona slots ao estudio
  this.element.appendChild(this.violaoSlot);


  // const playAllBtn = document.createElement("button");
//playAllBtn.textContent = "Play Tudo";
//playAllBtn.addEventListener("click", () => this.playAll());
//this.element.appendChild(playAllBtn);

   this.element.appendChild(window.bateriaSlot);

   this.element.appendChild(this.caixaSlot);

  this.caixaSlot.innerHTML = `
       <button class ="q drum"></button>
       <button class ="w drum"></button>
       <button class ="a drum"></button>
       <button class ="s drum"></button>
       <button class ="d drum"></button>
       <button class ="f drum"></button>
       <button class ="g drum"></button>
       <button class ="h drum"></button>
       <button class ="j drum"></button>
       <button class ="k drum"></button>
       <button class ="l drum"></button>
<select class="timbre">
    <option value="0">flauta</option>
    <option value="1">caixa</option>
    <option value="2">guitarra</option>
  </select>
    <button id="playToggle">Play Master</button>
    <button id="RecBtn">Rec</button>
`;
 


  // ===== cria instrumentos =====
  this.violao = new Violaoz(this.audioContext);
window.bateria = new Bateria(this.audioContext);

  await this.violao.createElement();
  await window.bateria.createElement();

  // ===== adiciona dentro dos slots =====
    this.violaoSlot.appendChild(this.violao.element);
  window.bateriaSlot.appendChild(window.bateria.element);

     if (this.savedData) {
    this.loadSavedData();
  }


  const timbreSelect = this.element.querySelector(".timbre");
       let timbre = timbreSelect.value;

       timbreSelect.addEventListener("change", () => {
        timbre = timbreSelect.value;})

  this.isPlaying = false;
 const playBtn = this.element.querySelector("#playToggle");
 const RecBtn = this.element.querySelector("#RecBtn");



RecBtn.addEventListener("click", () => {

  this.openTapePopup();
});

playBtn.addEventListener("click", () => {

  if (!this.isPlaying) {

    this.playAll();
    playBtn.textContent = "Pause Master";
    this.isPlaying = true;

  } else {

    this.stopAll();
    playBtn.textContent = " Play Master ";
    this.isPlaying = false;

  }

});






        this.aListener = new KeyPressListener("KeyA", () => {
         const nota1 = new Audio(notas[timbre][currentIndex+0]); // Create a new Audio element with the sound file path
         nota1.currentTime = 0;
         nota1.play();
            
         })
         this.sListener = new KeyPressListener("KeyS", () => {
            const nota2 = new Audio(notas[timbre][currentIndex+2]); // Create a new Audio element with the sound file path
            nota2.currentTime = 0;
            nota2.play();
         })
         this.dListener = new KeyPressListener("KeyD", () => {
            const nota3 = new Audio(notas[timbre][currentIndex+4]); // Create a new Audio element with the sound file path
            nota3.currentTime = 0;
            nota3.play();
         })
         this.fListener = new KeyPressListener("KeyF", () => {
            const nota4 = new Audio(notas[timbre][currentIndex+5]); // Create a new Audio element with the sound file path
            nota4.currentTime = 0;
            nota4.play();
         })
         this.gListener = new KeyPressListener("KeyG", () => {
            const nota5 = new Audio(notas[timbre][currentIndex+7]); // Create a new Audio element with the sound file path
            nota5.currentTime = 0;
            nota5.play();
         })
         this.hListener = new KeyPressListener("KeyH", () => {
            const nota6 = new Audio(notas[timbre][currentIndex+9]); // Create a new Audio element with the sound file path
            nota6.currentTime = 0;
            nota6.play();
         })
         this.jListener = new KeyPressListener("KeyJ", () => {
            const nota7 = new Audio(notas[timbre][currentIndex+10]); // Create a new Audio element with the sound file path
            nota7.currentTime = 0;
            nota7.play(); 
         })
         this.kListener = new KeyPressListener("KeyK", () => {
            const nota8 = new Audio(notas[timbre][currentIndex+12]); // Create a new Audio element with the sound file path
            nota8.currentTime = 0;
            nota8.play();  
         })
         this.lListener = new KeyPressListener("KeyL", () => {
            const nota9 = new Audio(notas[timbre][currentIndex+14]); // Create a new Audio element with the sound file path
            nota9.currentTime = 0;
            nota9.play();  
         })
         this.scListener = new KeyPressListener("Semicolon", () => {
            const nota10 = new Audio(notas[timbre][currentIndex+16]); // Create a new Audio element with the sound file path
            nota10.currentTime = 0;
            nota10.play(); 
         })
         this.quoListener = new KeyPressListener("Quote", () => {
            const nota11 = new Audio(notas[timbre][currentIndex+17]); // Create a new Audio element with the sound file path
            nota11.currentTime = 0;
            nota11.play();  
            
         })
         
        this.aListener = new KeyPressListener("KeyQ", () => {
         const nota1 = new Audio(notas[timbre][9+currentIndex+0]); // Create a new Audio element with the sound file path
         nota1.currentTime = 0;
         nota1.play();
            
         })
         this.sListener = new KeyPressListener("KeyW", () => {
            const nota2 = new Audio(notas[timbre][9+currentIndex+1]); // Create a new Audio element with the sound file path
            nota2.currentTime = 0;
            nota2.play();
         })
         this.dListener = new KeyPressListener("KeyE", () => {
            const nota3 = new Audio(notas[timbre][9+currentIndex+3]); // Create a new Audio element with the sound file path
            nota3.currentTime = 0;
            nota3.play();
         })
         this.fListener = new KeyPressListener("KeyR", () => {
            const nota4 = new Audio(notas[timbre][9+currentIndex+5]); // Create a new Audio element with the sound file path
            nota4.currentTime = 0;
            nota4.play();
         })
         this.gListener = new KeyPressListener("KeyT", () => {
            const nota5 = new Audio(notas[timbre][9+currentIndex+7]); // Create a new Audio element with the sound file path
            nota5.currentTime = 0;
            nota5.play();
         })
         this.hListener = new KeyPressListener("KeyY", () => {
            const nota6 = new Audio(notas[timbre][9+currentIndex+8]); // Create a new Audio element with the sound file path
            nota6.currentTime = 0;
            nota6.play();
         })
         this.jListener = new KeyPressListener("KeyU", () => {
            const nota7 = new Audio(notas[timbre][9+currentIndex+10]); // Create a new Audio element with the sound file path
            nota7.currentTime = 0;
            nota7.play(); 
         })
         this.kListener = new KeyPressListener("KeyI", () => {
            const nota8 = new Audio(notas[timbre][9+currentIndex+12]); // Create a new Audio element with the sound file path
            nota8.currentTime = 0;
            nota8.play();  
         })
         this.lListener = new KeyPressListener("KeyO", () => {
            const nota9 = new Audio(notas[timbre][9+currentIndex+13]); // Create a new Audio element with the sound file path
            nota9.currentTime = 0;
            nota9.play();  
         })
         this.scListener = new KeyPressListener("KeyP", () => {
            const nota10 = new Audio(notas[timbre][9+currentIndex+15]); // Create a new Audio element with the sound file path
            nota10.currentTime = 0;
            nota10.play(); 
         })
         this.quoListener = new KeyPressListener("KeyBracketRight", () => {
            const nota11 = new Audio(notas[timbre][9+currentIndex+17]); // Create a new Audio element with the sound file path
            nota11.currentTime = 0;
            nota11.play();  
            
         })

}

 openTapePopup() {


  const container = document.createElement("div");
  container.className = "tape-popup";

  container.innerHTML = `
    <div class="tape-window">
      <h3>Salvar Fita</h3>

      <input class="tape-name" placeholder="Nome da música"/>

      <div class="tape-color-picker">
        <div class="color-box selected" data-color="purple"></div>
        <div class="color-box" data-color="red"></div>
        <div class="color-box" data-color="blue"></div>
        <div class="color-box" data-color="green"></div>
        <div class="color-box" data-color="yellow"></div>
        <div class="color-box" data-color="black"></div>
      </div>

      <button class="save-btn">Salvar</button>
    </div>
  `;

  document.querySelector(".game-container").appendChild(container);

let selectedColor = "purple";

container.querySelectorAll(".color-box").forEach(box => {
  box.addEventListener("click", () => {

    container.querySelectorAll(".color-box")
      .forEach(b => b.classList.remove("selected"));

    box.classList.add("selected");
    selectedColor = box.dataset.color;
  });
});
container.querySelector(".save-btn")
  .addEventListener("click", () => {

    const nome =
      container.querySelector(".tape-name").value.trim();

    if (!nome) return;

    this.saveFullTrack(nome, selectedColor);

    container.remove();
});

}


async playAll() {
console.log("🔥 playAll chamado");

  const baseTime =
    this.audioContext.currentTime + 0.15;

  const bateriaOffset = 0.0; 
  const violaoOffset  = 0.05;
  //const violaoOffset  = 0.05; 

  window.bateria.playMaster(
    baseTime + bateriaOffset,
  );

  this.violao.playMaster(
    baseTime + violaoOffset,
  );
}

stopAll() {
  window.bateria.sequencer.stop();
  this.violao.sequencer.stop();
}

saveFullTrack(nome, color) {

console.log(currentIndex)
console.log(window.currentIndex)
console.log(Tom)

  const musicData = {
    guitar: {
      tom: window.currentIndex,
      sequence: [...this.violao.sequence],
      loop: this.violao.loopToggle.checked
    },

    drums: {
      sequences: window.bateria.sequences.map(seq =>
        seq.map(step => ({
          beat: step.beat,
          duration: step.duration
        }))
      ),
      loop: window.bateria.loopToggle.checked
    }
  };

  const tape = new Tape({
    musicData,
    displayName: nome,
    color
  });

inv.push(tape)
 showFloatText("Fita Criada", 500, 150, "rgb(120, 60, 173)");
saveInventory()
      const studio = uiStack.find(ui => ui instanceof Estudio);
    if (studio) studio.done();

      console.log("Tape musicData:", this.musicData);

  const inve = new Inventory({
  });

  inve.init(document.querySelector(".game-container"));
}


loadSavedData() {
     console.log("LOAD START");
  console.log("violao:", this.violao);
  console.log("bateria:", window.bateria);
  console.log("savedData:", this.savedData);

  if (!this.savedData) return;

  // 🎸 Violão
  this.violao.sequence = [
    ...this.savedData.guitar.sequence
  ];

  this.violao.currentIndex =
    this.savedData.guitar.tom;

  this.violao.loopToggle.checked =
    this.savedData.guitar.loop;

// 🥁 Bateria
const bateria = window.bateria;
bateria.loadFromData(this.savedData.drums);

  this.violao.renderSequence?.();
  window.bateria.renderSequence?.();



}

 async init(container) {
    this.createElement();

    container.appendChild(this.element);

    pushUI(this);
  console.log("Vai carregar save:", this.savedData);
     acccct.textContent = `Fazer Ação (${this.hotkey})`;

    this.actionListener = new KeyPressListener("Enter", () => {
      while (uiStack.length > 0) {
        const ui = uiStack.pop();
        if (ui?.done) ui.done();
      }
    });
  }

  confirm(){
if (!this.isPlaying) {

    this.playAll();
    playBtn.textContent = "Pause Master";
    this.isPlaying = true;

  } else {

    this.stopAll();
    playBtn.textContent = " Play Master ";
    this.isPlaying = false;

  }
  }

  done() {
    if (!this.element) return;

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

    this.element.remove();
    this.element = null;

    removeUI(this);

    this.onComplete?.();
    this.stopAll();
  }
}