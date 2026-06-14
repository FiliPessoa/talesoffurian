

class Flores {
    constructor({ text, onComplete, tom }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
         this.tom = tom; // ✅ agora funciona
         this.blocksGameplay = true;
         this.hotkey = "Tocar (P)";

           this.getTom =
      typeof tom === "function"
        ? tom
        : () => tom;

console.log("tipo:", typeof this.getTom);
console.log("valor:", this.getTom());
        // 6 cores disponíveis (amarelo → azul)
        this.palette = [
            "yellow",
            "orange",
            "purple",
            "green",
            "red",
            "blue"
        ];

        // cores atuais das pétalas
        this.colors = Array(8).fill("grey");

        this.petals = [
            [[80,80],[80,10],[129,31]],
            [[80,80],[129,31],[150,80]],
            [[80,80],[150,80],[129,122]],
            [[80,80],[129,122],[80,150]],
            [[80,80],[80,150],[31,122]],
            [[80,80],[31,122],[10,80]],
            [[80,80],[10,80],[31,31]],
            [[80,80],[31,31],[80,10]],
        ];

        this.acordesAssets = [
  ["/sounds/assetshauxslow/E.wav","/sounds/assetshauxslow/Fsm.wav","/sounds/assetshauxslow/Gsm.wav","/sounds/assetshauxslow/A.wav","/sounds/assetshauxslow/B.wav","/sounds/assetshauxslow/Csm.wav"],
  ["/sounds/assetshauxslow/F.wav","/sounds/assetshauxslow/Gm.wav","/sounds/assetshauxslow/Am.wav","/sounds/assetshauxslow/As.wav","/sounds/assetshauxslow/C.wav","/sounds/assetshauxslow/Dm.wav"],
  ["/sounds/assetshauxslow/Fs.wav","/sounds/assetshauxslow/Gsm.wav","/sounds/assetshauxslow/Asm.wav","/sounds/assetshauxslow/B.wav","/sounds/assetshauxslow/Cs.wav","/sounds/assetshauxslow/Dsm.wav"],
  ["/sounds/assetshauxslow/G.wav","/sounds/assetshauxslow/Am.wav","/sounds/assetshauxslow/Bm.wav","/sounds/assetshauxslow/C.wav","/sounds/assetshauxslow/D.wav","/sounds/assetshauxslow/Em.wav"],
  ["/sounds/assetshauxslow/Gs.wav","/sounds/assetshauxslow/Asm.wav","/sounds/assetshauxslow/Cm.wav","/sounds/assetshauxslow/Cs.wav","/sounds/assetshauxslow/Ds.wav","/sounds/assetshauxslow/Fm.wav"],
  ["/sounds/assetshauxslow/A.wav","/sounds/assetshauxslow/Bm.wav","/sounds/assetshauxslow/Csm.wav","/sounds/assetshauxslow/D.wav","/sounds/assetshauxslow/E.wav","/sounds/assetshauxslow/Fsm.wav"],
  ["/sounds/assetshauxslow/As.wav","/sounds/assetshauxslow/Cm.wav","/sounds/assetshauxslow/Dm.wav","/sounds/assetshauxslow/Ds.wav","/sounds/assetshauxslow/F.wav","/sounds/assetshauxslow/Gm.wav"],
  ["/sounds/assetshauxslow/B.wav","/sounds/assetshauxslow/Csm.wav","/sounds/assetshauxslow/Dsm.wav","/sounds/assetshauxslow/E.wav","/sounds/assetshauxslow/Fs.wav","/sounds/assetshauxslow/Gsm.wav"],
  ["/sounds/assetshauxslow/C.wav","/sounds/assetshauxslow/Dm.wav","/sounds/assetshauxslow/Em.wav","/sounds/assetshauxslow/F.wav","/sounds/assetshauxslow/G.wav","/sounds/assetshauxslow/Am.wav"],
  ["/sounds/assetshauxslow/Cs.wav","/sounds/assetshauxslow/Dsm.wav","/sounds/assetshauxslow/Fm.wav","/sounds/assetshauxslow/Fs.wav","/sounds/assetshauxslow/Gs.wav","/sounds/assetshauxslow/Asm.wav"],
  ["/sounds/assetshauxslow/D.wav","/sounds/assetshauxslow/Em.wav","/sounds/assetshauxslow/Fsm.wav","/sounds/assetshauxslow/G.wav","/sounds/assetshauxslow/A.wav","/sounds/assetshauxslow/Bm.wav"],
  ["/sounds/assetshauxslow/Ds.wav","/sounds/assetshauxslow/Fm.wav","/sounds/assetshauxslow/Gm.wav","/sounds/assetshauxslow/Gs.wav","/sounds/assetshauxslow/As.wav","/sounds/assetshauxslow/Cm.wav"],
];
console.log(this.tom)
console.log(Tom)
this.tomIndex = this.getTom(); // tom musical
this.stepIndex = 0;            // posição da sequência

console.log(this.tomIndex)
 console.log(Tom)
this.sequence = new Array(8).fill(null);
  this.context = new AudioContext({ latencyHint: "playback" });
      
    }

    // =====================
    createElement() {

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

    this.colors [0]= "green"
    this.sequence[0] =this.acordesAssets[this.tomIndex][3];
    this.colors [1]= "yellow"
    this.sequence[1] =this.acordesAssets[this.tomIndex][0];
    this.colors [2]= "red"
    this.sequence[2] =this.acordesAssets[this.tomIndex][4];
    this.colors [3]= "yellow"
    this.sequence[3] =this.acordesAssets[this.tomIndex][0];
    this.colors [4]= "green"
    this.sequence[4] =this.acordesAssets[this.tomIndex][3];
    this.colors [5]= "yellow"
    this.sequence[5] =this.acordesAssets[this.tomIndex][0];
    this.colors [6]= "red"
    this.sequence[6] =this.acordesAssets[this.tomIndex][4];
    this.colors [7]= "yellow"
    this.sequence[7] =this.acordesAssets[this.tomIndex][0];
    

        this.element = document.createElement("div");
        this.element.classList.add("Flor");

        this.element.addEventListener("click", (e) => {
    console.log("CLIQUE EM FLORES:", e.target);
});

        this.element.innerHTML = `
          <div class="flexHorizontally">
              <button id="playBtn">Play</button>
              <div class="florScreen"></div>
              <button id="stopBtn">Stop</button></div>
            <canvas width="160" height="160"></canvas>
            <button id="playBtn">Abrir Biblioteca de Flores</button>
        `;

        const canvas = this.element.querySelector("canvas");
   
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        const playBtn = this.element.querySelector("#playBtn");
        const stopBtn = this.element.querySelector("#stopBtn");
           const screen = this.element.querySelector('.florScreen');
           
       screen.innerHTML = tomLetter[this.tomIndex];

       document.addEventListener("tomChanged", (e) => {
  const novoTom = e.detail;

  screen.innerHTML = tomLetter[novoTom];
});

        this.drawFlower();

       

        canvas.addEventListener("click", (e) => {

            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            this.petals.forEach((triangle, index) => {
                if (this.pointInTriangle(x, y, triangle)) {
                    this.openColorMenu(index, x, y);
                }
            });
        });

         

        playBtn.addEventListener("click", () => {
    this.start(this.sequence, true);
});

stopBtn.addEventListener("click", () => {
    this.stop();
});

        this.actionListener = new KeyPressListener("Enter", () => {
               const eny = uiStack.find(ui => ui instanceof Pifez);
    if (eny) eny.done();
            this.actionListener.unbind();
            this.done();
          
        });

        updateMusicxp(15);
        updateStamina(-15);
    }

    // =====================
    drawFlower() {

        const ctx = this.ctx;
        ctx.clearRect(0,0,384,160);

        this.petals.forEach((points, i) => {

            ctx.beginPath();
            ctx.fillStyle = this.colors[i];

            ctx.moveTo(points[0][0], points[0][1]);
            ctx.lineTo(points[1][0], points[1][1]);
            ctx.lineTo(points[2][0], points[2][1]);

            ctx.closePath();
            ctx.fill();
        });

      
    }

    

    // =====================
    // MENU DE CORES
    // =====================
    openColorMenu(petalIndex, x, y) {

        // remove menu antigo
        const old = this.element.querySelector(".color-menu");
        if (old) old.remove();

        const menu = document.createElement("div");
        menu.classList.add("color-menu");

        menu.style.position = "absolute";
        menu.style.left = x + "px";
        menu.style.top = y + "px";
        menu.style.display = "flex";
        menu.style.gap = "4px";
        menu.style.padding = "6px";
        menu.style.background = "#ffffff";
        menu.style.border = "2px solid white";
        menu.style.borderRadius = "6px";

        this.palette.forEach(color => {
          //const slot = this.sequence[petalIndex];
          //const novoAcorde = acordes[this.currentIndex][slot];
          console.log(petalIndex)
            const square = document.createElement("div");

            square.style.width = "20px";
            square.style.height = "20px";
            square.style.background = color;
            square.style.cursor = "pointer";
            square.style.border = "1px solid black";

            square.addEventListener("click", () => {
                this.setColor(petalIndex, color);
                menu.remove();
                //sequence.push(acordes[0][0]);
                if (color == "yellow"){
                        this.sequence[petalIndex] = this.acordesAssets[this.tomIndex][0];
                        console.log(this.sequence)
                }
                 if (color == "orange"){
                     this.sequence[petalIndex] =this.acordesAssets[this.tomIndex][1];
                     console.log(this.sequence)
                }
                if (color == "purple"){
                     this.sequence[petalIndex] =this.acordesAssets[this.tomIndex][2];
                     console.log(this.sequence)
                }
                 if (color == "green"){
                     this.sequence[petalIndex] =this.acordesAssets[this.tomIndex][3];
                     console.log(this.sequence)
                }
                 if (color == "red"){
                     this.sequence[petalIndex] =this.acordesAssets[this.tomIndex][4];
                     console.log(this.sequence)
                }
                 if (color == "blue"){
                     this.sequence[petalIndex] =this.acordesAssets[this.tomIndex][5];
                     console.log(this.sequence)
                }

            });

            menu.appendChild(square);
        });

        this.element.appendChild(menu);
    }

    // =====================
    setColor(index, color) {
        this.colors[index] = color;
        this.drawFlower();
    }

    // =====================
    pointInTriangle(px, py, [a,b,c]) {

        const area = (p1,p2,p3)=>
            Math.abs(
                (p1[0]*(p2[1]-p3[1]) +
                p2[0]*(p3[1]-p1[1]) +
                p3[0]*(p1[1]-p2[1])) / 2
            );

        const A = area(a,b,c);
        const A1 = area([px,py],b,c);
        const A2 = area(a,[px,py],c);
        const A3 = area(a,b,[px,py]);

        return Math.abs(A-(A1+A2+A3)) < 0.5;
    }

confirm() {
    if (this.isPlaying) {
        this.stop();
    } else {
        this.start(this.sequence, true);
    }
}
    // =====================
   done() {
    // 🔒 evita rodar duas vezes
    if (!this.element) return;

    // 🔥 desbind dos listeners
    if (this.actionListener) this.actionListener.unbind();

    // 🔥 remove do DOM
    this.element.remove();
    this.element = null;

    // 🔥 remove ESTA instância da stack (não o topo)
      while (uiStack.length > 0) {
        const ui = uiStack.pop();
        if (ui && typeof ui.done === "function") {
            ui.done();
        }
    }

    if (this.onComplete) this.onComplete();

   // console.log("STACK:", uiStack.map(ui => ui.constructor.name));

    this.stop();

      if(quest2Progress5==true && quest2Progress6==false){
      const quest1 = new QuestFazerPife({})
                      quest1.init( document.querySelector(".game-container"));
    }

    
   // console.log("STACK:", uiStack.map(ui => ui.constructor.name));
   
}

    init(container) {
        this.createElement();
        container.appendChild(this.element)
        pushUI(this);
        acccct.textContent = `${this.hotkey}`;
    }

    isSequenceComplete() {
    return this.sequence.every(slot => slot !== null);
}
async start(sequence, loop = true) {

    // salva referência
    this.sequence = sequence;

    // 🔴 valida slots
    if (!this.isSequenceComplete()) {
        this.showSequenceError();
        return;
    }

    if (this.isPlaying) return;

    this.stepIndex = 0;

    this.loop = loop;
    this.isPlaying = true;

  

    // BPM fixo
    this.bpm = 90;
    this.secondsPerBeat = 60 / this.bpm;
    this.secondsPerStep = this.secondsPerBeat * 2;

    this.nextNoteTime = this.context.currentTime + 0.05;

    this.scheduler();
    this.schedulerInterval =
        setInterval(() => this.scheduler(), 25);
}
stop() {

    if (!this.isPlaying) return;

    this.isPlaying = false;

    // para scheduler
    clearInterval(this.schedulerInterval);
    this.schedulerInterval = null;

   

    console.log("Sequencer parado");
}
showSequenceError() {

    const msg = new TextMessage({
        text: "Complete todos os 8 slots primeiro!",
        onComplete: () => {}
    });

    msg.init(document.querySelector(".game-container"));
}
scheduler() {

    if (!this.isPlaying) return;

    while (
        this.nextNoteTime <
        this.context.currentTime + 0.1
    ) {
        this.playStep(this.stepIndex, this.nextNoteTime);
        this.advanceNote();
    }
}
advanceNote() {

    this.nextNoteTime += this.secondsPerStep;

    this.stepIndex++;

    if (this.stepIndex >= 8) {
        this.stepIndex = 0;
    }
}
playStep(index, time) {

    const asset = this.sequence[index];

    this.playSound(asset, time);
}
playSound(url, time) {

    if (!url) return;

    // cria source
    const source = this.context.createBufferSource();

    // cache simples (evita baixar sempre)
    if (!this.audioCache) {
        this.audioCache = {};
    }

    // se já carregou antes
    if (this.audioCache[url]) {
        source.buffer = this.audioCache[url];
        source.connect(this.context.destination);
        source.start(time);
        return;
    }

    // carrega pela primeira vez
    fetch(url)
        .then(r => r.arrayBuffer())
        .then(data => this.context.decodeAudioData(data))
        .then(buffer => {

            this.audioCache[url] = buffer;

            source.buffer = buffer;
            source.connect(this.context.destination);
            source.start(time);

        });
}
}
