class Violaoz {
  constructor({ text, onComplete, importedSequence, riddim } = {}) {
    this.text = text;
    this.onComplete = onComplete;
    this.blocksGameplay = true;
    this.element = null; // apenas referência
    this.importedSequence = importedSequence;
    this.riddim = riddim;
    this.halfTimeMode = false;
    this.hotkey = "Tocar (P)";
  }

  async createElement() {

    //this.sequence = [];
    

    this.element = document.createElement("div");
    this.element.classList.add("CaixaCantante");
        

        this.element.innerHTML = (`
           <div class="controls">

         
   <button class ="less1"></button>
    <button class ="microscreen">E</button>
  <button class ="plus1"></button>
  <button id="crazyBtn">*</button>
              <select class="ritmos">
    <option value="0">haux</option>
    <option value="1">reggae</option>
    <option value="2">pop rock</option>
    <option value="3">rap pop</option>
    <option value="5">arpejo</option>
    <option value="4">folk</option>
    <option value="5">3/8</option>
  </select>
                
<button id="saveBtn">Salvar</button>

   <div class="save-area">
  <select class="save-select">
    <option value="">-- músicas salvas --</option>
  </select>

  <button id="deleteBtn">Apagar</button>

  
  </div>  </div>
    <div class="spacio"> </div>
  <div class="sequence-container"></div>
     <div class="spacio"> </div>
      <div class="spacio"> </div>
  <div class="controls">

  <div class="chord-palette">
             <div class="controls">
  <button data-slot="0" class="chord1">E</button>
  <button data-slot="1" class="chord2">F#m</button>
  <button data-slot="2" class="chord3">G#m</button>
  <button data-slot="3" class="chord4">A</button>
  <button data-slot="4" class="chord5">B</button>
  <button data-slot="5" class="chord6">C#m</button>
  </div> </div>

   <label>
      Loop <input type="checkbox" id="loopToggle" />
    </label>
  
    <button id="playBtn">Play</button>
    <button id="stopBtn">Stop</button>
    <button id="clearBtn">Limpar</button>
   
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

       const PlusTom = async () => {
  currentIndex = (currentIndex + 1) % tom.length;
   screen.innerHTML = tom[currentIndex];
   await carregarAssetsDoTom(currentIndex, ritmo);
  this.atualizarBotoes();
  atualizarSequenciaVisual();
  updateTom(currentIndex)
          document.dispatchEvent(
    new CustomEvent("tomChanged", { detail: Tom })
  );
};

const LessTom = async () => {
  currentIndex = (currentIndex - 1 + tom.length) % tom.length;
   screen.innerHTML = tom[currentIndex];
   await carregarAssetsDoTom(currentIndex, ritmo);
  this.atualizarBotoes();
  atualizarSequenciaVisual();
  updateTom(currentIndex)
          document.dispatchEvent(
    new CustomEvent("tomChanged", { detail: Tom })
  );
};

const salvarSequencia = (nome) => {
  const biblioteca = getBiblioteca();

  biblioteca[nome] = {
    tom: currentIndex,
    sequence: [...this.sequence],
    loop: this.loopToggle.checked,
    ritmo: ritmo,
    halfTimeMode: this.halfTimeMode  
  };

  setBiblioteca(biblioteca);

  console.log("Salvo:", nome);
}

       
       const less = this.element.querySelector('.less1');
       const plus = this.element.querySelector('.plus1');
       const screen = this.element.querySelector('.microscreen');
       const ritmosSelect = this.element.querySelector(".ritmos");
       const crazyBtn = this.element.querySelector("#crazyBtn");

crazyBtn.addEventListener("click", () => {
  this.halfTimeMode = !this.halfTimeMode;

  // alterna texto corretamente
  crazyBtn.textContent = this.halfTimeMode ? "/ " : "*";

  this.sequencer.setHalfTimeMode(this.halfTimeMode);
  this.applyRhythmMode();

  crazyBtn.classList.toggle("active", this.halfTimeMode);
});
       let ritmo = ritmosSelect.value;

       // 🔥 aplica riddim se existir
if (this.riddim !== undefined) {
  ritmosSelect.value = String(this.riddim);
}

// 🔥 OU se veio de sequência
if (this.importedSequence?.ritmo !== undefined) {
  ritmosSelect.value = String(this.importedSequence.ritmo);
}

// 🔥 AGORA SIM aplica tudo

     

       ritmosSelect.addEventListener("change", () => {
        ritmo = ritmosSelect.value;
        if(ritmo==0){
          BPM=98
          sampleDuration=1.224
        }
         if(ritmo==1){
          BPM=75
          sampleDuration=1.6
          //1.714
        }
         if(ritmo==2){
          BPM=70
          sampleDuration=1.714
          //1.714
        }
          if(ritmo==3){
          BPM=75
          sampleDuration=1.2
          //1.714
        }
          console.log(BPM);
        
           //   window.bateria.setBpm(BPM);
           this.sequencer.setDuration(sampleDuration);
          carregarAssetsDoTom(currentIndex, ritmo)
       })
  
       plus.addEventListener('click', PlusTom);
       less.addEventListener('click', LessTom);

       const saveBtn =
  this.element.querySelector("#saveBtn");


  
const deleteBtn =
  this.element.querySelector("#deleteBtn");

const clearBtn =
  this.element.querySelector("#clearBtn");

const saveSelect =
  this.element.querySelector(".save-select");

       this.element
  .querySelector("#saveBtn")
  .addEventListener("click", salvarSequencia);

const limparSequencer = () => {
  this.sequencer.stop();   // para áudio
  this.sequence = [];      // limpa dados
  this.renderSequence();   // limpa visual
}



clearBtn.addEventListener("click", limparSequencer);

  deleteBtn.addEventListener("click", () => {

  const nome = saveSelect.value;
  if (!nome) return;

  const confirmar = confirm(
    `Apagar "${nome}"?`
  );

  if (!confirmar) return;

  apagarSequencia(nome);
  renderListaSaves();
});


 

       let draggedIndex = null;

const degreeColors = [
  "rgb(236,216,40)", // I
  "rgb(246,144,19)", // ii
  "rgb(143,85,219)", // iii
  "rgb(44,188,75)",  // IV
  "rgb(229,63,63)",  // V
  "rgb(34,113,216)"  // vi
];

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

const acordes = [
  ["E","F#m","G#m","A","B","C#m"],
  ["F","Gm","Am","A#","C","Dm"],
  ["F#","G#m","A#m","B","C#","D#m"],
  ["G","Am","Bm","C","D","Em"],
  ["G#","A#m","Cm","C#","D#","Fm"],
  ["A","Bm","C#m","D","E","F#m"],
  ["A#","Cm","Dm","D#","F","Gm"],
  ["B","C#m","D#m","E","F#","G#m"],
  ["C","Dm","Em","F","G","Am"],
  ["C#","D#m","Fm","F#","G#","A#m"],
  ["D","Em","F#m","G","A","Bm"],
  ["D#","Fm","Gm","G#","A#","Cm"],
];
const acordesAssets = [[
  ["/sounds/assetsviolao/E.wav","/sounds/assetsviolao/Fsm.wav","/sounds/assetsviolao/Gsm.wav","/sounds/assetsviolao/A.wav","/sounds/assetsviolao/B.wav","/sounds/assetsviolao/Csm.wav"],
  ["/sounds/assetsviolao/F.wav","/sounds/assetsviolao/Gm.wav","/sounds/assetsviolao/Am.wav","/sounds/assetsviolao/As.wav","/sounds/assetsviolao/C.wav","/sounds/assetsviolao/Dm.wav"],
  ["/sounds/assetsviolao/Fs.wav","/sounds/assetsviolao/Gsm.wav","/sounds/assetsviolao/Asm.wav","/sounds/assetsviolao/B.wav","/sounds/assetsviolao/Cs.wav","/sounds/assetsviolao/Dsm.wav"],
  ["/sounds/assetsviolao/G.wav","/sounds/assetsviolao/Am.wav","/sounds/assetsviolao/Bm.wav","/sounds/assetsviolao/C.wav","/sounds/assetsviolao/D.wav","/sounds/assetsviolao/Em.wav"],
  ["/sounds/assetsviolao/Gs.wav","/sounds/assetsviolao/Asm.wav","/sounds/assetsviolao/Cm.wav","/sounds/assetsviolao/Cs.wav","/sounds/assetsviolao/Ds.wav","/sounds/assetsviolao/Fm.wav"],
  ["/sounds/assetsviolao/A.wav","/sounds/assetsviolao/Bm.wav","/sounds/assetsviolao/Csm.wav","/sounds/assetsviolao/D.wav","/sounds/assetsviolao/E.wav","/sounds/assetsviolao/Fsm.wav"],
  ["/sounds/assetsviolao/As.wav","/sounds/assetsviolao/Cm.wav","/sounds/assetsviolao/Dm.wav","/sounds/assetsviolao/Ds.wav","/sounds/assetsviolao/F.wav","/sounds/assetsviolao/Gm.wav"],
  ["/sounds/assetsviolao/B.wav","/sounds/assetsviolao/Csm.wav","/sounds/assetsviolao/Dsm.wav","/sounds/assetsviolao/E.wav","/sounds/assetsviolao/Fs.wav","/sounds/assetsviolao/Gsm.wav"],
  ["/sounds/assetsviolao/C.wav","/sounds/assetsviolao/Dm.wav","/sounds/assetsviolao/Em.wav","/sounds/assetsviolao/F.wav","/sounds/assetsviolao/G.wav","/sounds/assetsviolao/Am.wav"],
  ["/sounds/assetsviolao/Cs.wav","/sounds/assetsviolao/Dsm.wav","/sounds/assetsviolao/Fm.wav","/sounds/assetsviolao/Fs.wav","/sounds/assetsviolao/Gs.wav","/sounds/assetsviolao/Asm.wav"],
  ["/sounds/assetsviolao/D.wav","/sounds/assetsviolao/Em.wav","/sounds/assetsviolao/Fsm.wav","/sounds/assetsviolao/G.wav","/sounds/assetsviolao/A.wav","/sounds/assetsviolao/Bm.wav"],
  ["/sounds/assetsviolao/Ds.wav","/sounds/assetsviolao/Fm.wav","/sounds/assetsviolao/Gm.wav","/sounds/assetsviolao/Gs.wav","/sounds/assetsviolao/As.wav","/sounds/assetsviolao/Cm.wav"],],
  [  ["/sounds/assetsviolaoreggae/E.wav","/sounds/assetsviolaoreggae/Fsm.wav","/sounds/assetsviolaoreggae/Gsm.wav","/sounds/assetsviolaoreggae/A.wav","/sounds/assetsviolaoreggae/B.wav","/sounds/assetsviolaoreggae/Csm.wav"],
  ["/sounds/assetsviolaoreggae/F.wav","/sounds/assetsviolaoreggae/Gm.wav","/sounds/assetsviolaoreggae/Am.wav","/sounds/assetsviolaoreggae/As.wav","/sounds/assetsviolaoreggae/C.wav","/sounds/assetsviolaoreggae/Dm.wav"],
  ["/sounds/assetsviolaoreggae/Fs.wav","/sounds/assetsviolaoreggae/Gsm.wav","/sounds/assetsviolaoreggae/Asm.wav","/sounds/assetsviolaoreggae/B.wav","/sounds/assetsviolaoreggae/Cs.wav","/sounds/assetsviolaoreggae/Dsm.wav"],
  ["/sounds/assetsviolaoreggae/G.wav","/sounds/assetsviolaoreggae/Am.wav","/sounds/assetsviolaoreggae/Bm.wav","/sounds/assetsviolaoreggae/C.wav","/sounds/assetsviolaoreggae/D.wav","/sounds/assetsviolaoreggae/Em.wav"],
  ["/sounds/assetsviolaoreggae/Gs.wav","/sounds/assetsviolaoreggae/Asm.wav","/sounds/assetsviolaoreggae/Cm.wav","/sounds/assetsviolaoreggae/Cs.wav","/sounds/assetsviolaoreggae/Ds.wav","/sounds/assetsviolaoreggae/Fm.wav"],
  ["/sounds/assetsviolaoreggae/A.wav","/sounds/assetsviolaoreggae/Bm.wav","/sounds/assetsviolaoreggae/Csm.wav","/sounds/assetsviolaoreggae/D.wav","/sounds/assetsviolaoreggae/E.wav","/sounds/assetsviolaoreggae/Fsm.wav"],
  ["/sounds/assetsviolaoreggae/As.wav","/sounds/assetsviolaoreggae/Cm.wav","/sounds/assetsviolaoreggae/Dm.wav","/sounds/assetsviolaoreggae/Ds.wav","/sounds/assetsviolaoreggae/F.wav","/sounds/assetsviolaoreggae/Gm.wav"],
  ["/sounds/assetsviolaoreggae/B.wav","/sounds/assetsviolaoreggae/Csm.wav","/sounds/assetsviolaoreggae/Dsm.wav","/sounds/assetsviolaoreggae/E.wav","/sounds/assetsviolaoreggae/Fs.wav","/sounds/assetsviolaoreggae/Gsm.wav"],
  ["/sounds/assetsviolaoreggae/C.wav","/sounds/assetsviolaoreggae/Dm.wav","/sounds/assetsviolaoreggae/Em.wav","/sounds/assetsviolaoreggae/F.wav","/sounds/assetsviolaoreggae/G.wav","/sounds/assetsviolaoreggae/Am.wav"],
  ["/sounds/assetsviolaoreggae/Cs.wav","/sounds/assetsviolaoreggae/Dsm.wav","/sounds/assetsviolaoreggae/Fm.wav","/sounds/assetsviolaoreggae/Fs.wav","/sounds/assetsviolaoreggae/Gs.wav","/sounds/assetsviolaoreggae/Asm.wav"],
  ["/sounds/assetsviolaoreggae/D.wav","/sounds/assetsviolaoreggae/Em.wav","/sounds/assetsviolaoreggae/Fsm.wav","/sounds/assetsviolaoreggae/G.wav","/sounds/assetsviolaoreggae/A.wav","/sounds/assetsviolaoreggae/Bm.wav"],
  ["/sounds/assetsviolaoreggae/Ds.wav","/sounds/assetsviolaoreggae/Fm.wav","/sounds/assetsviolaoreggae/Gm.wav","/sounds/assetsviolaoreggae/Gs.wav","/sounds/assetsviolaoreggae/As.wav","/sounds/assetsviolaoreggae/Cm.wav"]],
   [  ["/sounds/assetsviolaozinho/E.wav","/sounds/assetsviolaozinho/Fsm.wav","/sounds/assetsviolaozinho/Gsm.wav","/sounds/assetsviolaozinho/A.wav","/sounds/assetsviolaozinho/B.wav","/sounds/assetsviolaozinho/Csm.wav"],
  ["/sounds/assetsviolaozinho/F.wav","/sounds/assetsviolaozinho/Gm.wav","/sounds/assetsviolaozinho/Am.wav","/sounds/assetsviolaozinho/As.wav","/sounds/assetsviolaozinho/C.wav","/sounds/assetsviolaozinho/Dm.wav"],
  ["/sounds/assetsviolaozinho/Fs.wav","/sounds/assetsviolaozinho/Gsm.wav","/sounds/assetsviolaozinho/Asm.wav","/sounds/assetsviolaozinho/B.wav","/sounds/assetsviolaozinho/Cs.wav","/sounds/assetsviolaozinho/Dsm.wav"],
  ["/sounds/assetsviolaozinho/G.wav","/sounds/assetsviolaozinho/Am.wav","/sounds/assetsviolaozinho/Bm.wav","/sounds/assetsviolaozinho/C.wav","/sounds/assetsviolaozinho/D.wav","/sounds/assetsviolaozinho/Em.wav"],
  ["/sounds/assetsviolaozinho/Gs.wav","/sounds/assetsviolaozinho/Asm.wav","/sounds/assetsviolaozinho/Cm.wav","/sounds/assetsviolaozinho/Cs.wav","/sounds/assetsviolaozinho/Ds.wav","/sounds/assetsviolaozinho/Fm.wav"],
  ["/sounds/assetsviolaozinho/A.wav","/sounds/assetsviolaozinho/Bm.wav","/sounds/assetsviolaozinho/Csm.wav","/sounds/assetsviolaozinho/D.wav","/sounds/assetsviolaozinho/E.wav","/sounds/assetsviolaozinho/Fsm.wav"],
  ["/sounds/assetsviolaozinho/As.wav","/sounds/assetsviolaozinho/Cm.wav","/sounds/assetsviolaozinho/Dm.wav","/sounds/assetsviolaozinho/Ds.wav","/sounds/assetsviolaozinho/F.wav","/sounds/assetsviolaozinho/Gm.wav"],
  ["/sounds/assetsviolaozinho/B.wav","/sounds/assetsviolaozinho/Csm.wav","/sounds/assetsviolaozinho/Dsm.wav","/sounds/assetsviolaozinho/E.wav","/sounds/assetsviolaozinho/Fs.wav","/sounds/assetsviolaozinho/Gsm.wav"],
  ["/sounds/assetsviolaozinho/C.wav","/sounds/assetsviolaozinho/Dm.wav","/sounds/assetsviolaozinho/Em.wav","/sounds/assetsviolaozinho/F.wav","/sounds/assetsviolaozinho/G.wav","/sounds/assetsviolaozinho/Am.wav"],
  ["/sounds/assetsviolaozinho/Cs.wav","/sounds/assetsviolaozinho/Dsm.wav","/sounds/assetsviolaozinho/Fm.wav","/sounds/assetsviolaozinho/Fs.wav","/sounds/assetsviolaozinho/Gs.wav","/sounds/assetsviolaozinho/Asm.wav"],
  ["/sounds/assetsviolaozinho/D.wav","/sounds/assetsviolaozinho/Em.wav","/sounds/assetsviolaozinho/Fsm.wav","/sounds/assetsviolaozinho/G.wav","/sounds/assetsviolaozinho/A.wav","/sounds/assetsviolaozinho/Bm.wav"],
  ["/sounds/assetsviolaozinho/Ds.wav","/sounds/assetsviolaozinho/Fm.wav","/sounds/assetsviolaozinho/Gm.wav","/sounds/assetsviolaozinho/Gs.wav","/sounds/assetsviolaozinho/As.wav","/sounds/assetsviolaozinho/Cm.wav"]],
     [  ["/sounds/assetsviolao68/E.wav","/sounds/assetsviolao68/Fsm.wav","/sounds/assetsviolao68/Gsm.wav","/sounds/assetsviolao68/A.wav","/sounds/assetsviolao68/B.wav","/sounds/assetsviolao68/Csm.wav"],
  ["/sounds/assetsviolao68/F.wav","/sounds/assetsviolao68/Gm.wav","/sounds/assetsviolao68/Am.wav","/sounds/assetsviolao68/As.wav","/sounds/assetsviolao68/C.wav","/sounds/assetsviolao68/Dm.wav"],
  ["/sounds/assetsviolao68/Fs.wav","/sounds/assetsviolao68/Gsm.wav","/sounds/assetsviolao68/Asm.wav","/sounds/assetsviolao68/B.wav","/sounds/assetsviolao68/Cs.wav","/sounds/assetsviolao68/Dsm.wav"],
  ["/sounds/assetsviolao68/G.wav","/sounds/assetsviolao68/Am.wav","/sounds/assetsviolao68/Bm.wav","/sounds/assetsviolao68/C.wav","/sounds/assetsviolao68/D.wav","/sounds/assetsviolao68/Em.wav"],
  ["/sounds/assetsviolao68/Gs.wav","/sounds/assetsviolao68/Asm.wav","/sounds/assetsviolao68/Cm.wav","/sounds/assetsviolao68/Cs.wav","/sounds/assetsviolao68/Ds.wav","/sounds/assetsviolao68/Fm.wav"],
  ["/sounds/assetsviolao68/A.wav","/sounds/assetsviolao68/Bm.wav","/sounds/assetsviolao68/Csm.wav","/sounds/assetsviolao68/D.wav","/sounds/assetsviolao68/E.wav","/sounds/assetsviolao68/Fsm.wav"],
  ["/sounds/assetsviolao68/As.wav","/sounds/assetsviolao68/Cm.wav","/sounds/assetsviolao68/Dm.wav","/sounds/assetsviolao68/Ds.wav","/sounds/assetsviolao68/F.wav","/sounds/assetsviolao68/Gm.wav"],
  ["/sounds/assetsviolao68/B.wav","/sounds/assetsviolao68/Csm.wav","/sounds/assetsviolao68/Dsm.wav","/sounds/assetsviolao68/E.wav","/sounds/assetsviolao68/Fs.wav","/sounds/assetsviolao68/Gsm.wav"],
  ["/sounds/assetsviolao68/C.wav","/sounds/assetsviolao68/Dm.wav","/sounds/assetsviolao68/Em.wav","/sounds/assetsviolao68/F.wav","/sounds/assetsviolao68/G.wav","/sounds/assetsviolao68/Am.wav"],
  ["/sounds/assetsviolao68/Cs.wav","/sounds/assetsviolao68/Dsm.wav","/sounds/assetsviolao68/Fm.wav","/sounds/assetsviolao68/Fs.wav","/sounds/assetsviolao68/Gs.wav","/sounds/assetsviolao68/Asm.wav"],
  ["/sounds/assetsviolao68/D.wav","/sounds/assetsviolao68/Em.wav","/sounds/assetsviolao68/Fsm.wav","/sounds/assetsviolao68/G.wav","/sounds/assetsviolao68/A.wav","/sounds/assetsviolao68/Bm.wav"],
  ["/sounds/assetsviolao68/Ds.wav","/sounds/assetsviolao68/Fm.wav","/sounds/assetsviolao68/Gm.wav","/sounds/assetsviolao68/Gs.wav","/sounds/assetsviolao68/As.wav","/sounds/assetsviolao68/Cm.wav"]]
];
     let currentIndex = 0;
     updateTom(currentIndex)
     console.log(Tom)

     

  this.atualizarBotoes = () => {
  const buttons = this.element.querySelectorAll(".chord-palette button");

  buttons.forEach((btn, i) => {
    const acorde = acordes[currentIndex][i];
    btn.textContent = acorde;
    btn.dataset.chord = acorde;
  });
};
const atualizarSequenciaVisual = () => {
  const blocks =
    sequenceContainer.querySelectorAll(".chord-block");

  blocks.forEach((block, i) => {
    const slot = this.sequence[i];
    const novoAcorde = acordes[currentIndex][slot];

    block.textContent = novoAcorde;
  });
};
function atualizarIndices() {
  const blocks = sequenceContainer.querySelectorAll(".chord-block");

  blocks.forEach((b, i) => {
    b.dataset.sequenceIndex = i;
  });
}
saveSelect.addEventListener("change", () => {

  const nome = saveSelect.value;
  if (!nome) return;

  carregarSequencia(nome);
  this.renderSequence();
});

this.renderSequence = () => {
  sequenceContainer.innerHTML = "";

  this.sequence.forEach((slot, index) => {

    const chordName = acordes[currentIndex][slot];

    const block = document.createElement("div");
    block.classList.add("chord-block");
    block.draggable = true;

    block.dataset.sequenceIndex = index;
    block.textContent = chordName;
    block.style.backgroundColor = degreeColors[slot];

    adicionarEventos(block); // reutiliza lógica

    sequenceContainer.appendChild(block);
  });
}

const carregarAssetsDoTom = async (index, ritmoAtual) => {
   let assets = acordesAssets[Number(ritmoAtual)][index];

  for (let i = 0; i < assets.length; i++) {
    await this.sequencer.loadSlot(i, assets[i]);
  }
}

const adicionarEventos = (block) => {

  block.addEventListener("click", () => {
    const index = Number(block.dataset.sequenceIndex);
    this.sequence.splice(index, 1);
    this.renderSequence();
  });

  block.addEventListener("dragstart", () => {
    draggedIndex = Number(block.dataset.sequenceIndex);
    block.classList.add("dragging");
  });

  block.addEventListener("dragend", () => {
    block.classList.remove("dragging");
  });
}

// Elementos
const palette = this.element.querySelector(".chord-palette");
const sequenceContainer = this.element.querySelector(".sequence-container");
const playBtn = this.element.querySelector("#playBtn");
const stopBtn = this.element.querySelector("#stopBtn");
this.loopToggle = this.element.querySelector("#loopToggle");

if (this.importedSequence) {
  this.sequence = [...this.importedSequence.sequence];
  currentIndex = this.importedSequence.tom;
  this.loopToggle.checked = this.importedSequence.loop;

  // 🔥 AQUI ESTÁ O QUE FALTA
  ritmo = Number(this.importedSequence.ritmo ?? 0);
  ritmosSelect.value = String(ritmo);

  // aplica BPM e duração
  if (ritmo == 0) {
    BPM = 98;
    sampleDuration = 1.224;
  }

  if (ritmo == 1) {
    BPM = 75;
    sampleDuration = 1.6;
  }

   if (ritmo == 2) {
    BPM = 70;
    sampleDuration = 1.714;
  }

  screen.innerHTML = tom[currentIndex];
} else {
  this.sequence = [];
}


this.sequencer = new GuitarSequencer(BPM, 2);

await carregarAssetsDoTom(currentIndex, ritmo);
this.atualizarBotoes();
this.renderSequence();
// Carregue os acordes

ritmosSelect.dispatchEvent(new Event("change"));



sequenceContainer.addEventListener("dragover", e => {
  e.preventDefault();
});

saveBtn.addEventListener("click", () => {

  const nome = prompt("Nome da música:");

  if (nome) {
    salvarSequencia(nome);
    renderListaSaves();
  }

});


// Adicionar acorde na sequência
palette.addEventListener("click", e => {

  const btn = e.target.closest("button");
  if (!btn) return;

  const slot = Number(btn.dataset.slot);

  this.sequence.push(slot);
  this.renderSequence();
});

const moverAcorde = (from, to) => {
  if (from === to) return;

  const item = this.sequence.splice(from, 1)[0];
  this.sequence.splice(to, 0, item);

  this.renderSequence();
}
sequenceContainer.addEventListener("drop", e => {
  const target = e.target.closest(".chord-block");
  if (!target) return;

  const dropIndex = Number(target.dataset.sequenceIndex);

  moverAcorde(draggedIndex, dropIndex);
});
// Botões play/stop
playBtn.addEventListener("click", () => {
      console.log(sampleDuration);
  if (!this.sequence.length) return;
   this.sequencer.stop();
this.sequencer.start(this.sequence, this.loopToggle.checked);
//this.sequencer.start(progression, this.loopToggle.checked);
});

stopBtn.addEventListener("click", () => this.sequencer.stop());

this.sequencer.onStop = () => {
  const blocks =
    sequenceContainer.querySelectorAll(".chord-block");

  blocks.forEach(b => b.classList.remove("playing"));
};

    
  const carregarSequencia = async (nome) => { 
  const biblioteca = getBiblioteca();
  const data = biblioteca[nome];
  const texto = JSON.stringify(data, null, 2);
  console.log(texto);
  if (!data) return;

  currentIndex = data.tom;           // ou this.currentIndex se estiver na classe
  this.sequence = [...data.sequence];     // <-- sem "this" aqui
  this.loopToggle.checked = data.loop;    // <-- sem "this" aqui


   this.halfTimeMode = data.halfTimeMode ?? false;

ritmo = Number(data.ritmo ?? 0);

// UI primeiro ou depois tanto faz, mas depois do estado
crazyBtn.classList.toggle("active", this.halfTimeMode);

// só depois aplica lógica
this.sequencer.setHalfTimeMode(this.halfTimeMode);
this.applyRhythmMode();


ritmosSelect.value = String(ritmo);

  if(ritmo == 0){
  BPM = 98;
  sampleDuration = 1.224;
}
if(ritmo == 1){
  BPM = 75;
  sampleDuration = 1.6;
}
if (ritmo == 2) {
    BPM = 70;
    sampleDuration = 1.714;
  }

ritmosSelect.value = String(ritmo);

// 🔥 força o sistema inteiro atualizar (ESSENCIAL)
ritmosSelect.dispatchEvent(new Event("change"));

  this.atualizarBotoes();
  this.renderSequence();
  screen.innerHTML = tom[currentIndex];
}



const highlightStep = (index, time) => {
  const blocks = sequenceContainer.querySelectorAll(".chord-block");

  blocks.forEach(b => b.classList.remove("playing"));

  const active = blocks[index];
  if (!active) return;

  active.classList.add("playing");

  // ❌ remove setTimeout totalmente (causa bug de sync)

  active.scrollIntoView({
    behavior: "smooth",
    inline: "center",
    block: "nearest"
  });
};

// ✅ agora pode usar
this.sequencer.onStep = highlightStep;

function getBiblioteca() {
  return JSON.parse(
    localStorage.getItem("violao_sequences") || "{}"
  );
}

function setBiblioteca(data) {
  localStorage.setItem(
    "violao_sequences",
    JSON.stringify(data)
  );
}



const renderListaSaves = () => {

  const select =
    this.element.querySelector(".save-select");

  select.innerHTML =
    `<option value="">-- músicas salvas --</option>`;

  const biblioteca = getBiblioteca();

  Object.keys(biblioteca).forEach(nome => {

    const option = document.createElement("option");
    option.value = nome;
    option.textContent = nome;

    select.appendChild(option);
  });
};

function apagarSequencia(nome) {

  const biblioteca = getBiblioteca();

  delete biblioteca[nome];

  setBiblioteca(biblioteca);

  // ⭐ limpa sequencer se era a música ativa
  this.sequencer.stop();
  this.sequence = [];
  this.renderSequence();

}

        
        this.atualizarBotoes();
       renderListaSaves();
       
    }

refreshUI() {
  atualizarBotoes();
  renderSequence();
}

playMaster(startTime) {

  if (!this.sequence.length) return;

  // ⭐ garante novo estado
  this.sequencer.stop();

  this.sequencer.start(
    this.sequence,
    this.loopToggle.checked,
    startTime
  );
}
confirm() {
    if (this.sequencer.isPlaying) {
        this.sequencer.stop();
    } else {
        this.sequencer.start(
            this.sequence,
            this.loopToggle.checked
        );
    }
}
  done() {
    // 🔒 evita rodar duas vezes
    if (!this.element) return;

    // 🔥 desbind dos listeners
    if (this.enterListener) this.enterListener.unbind();
    if (this.aListener) this.aListener.unbind();

    // 🔥 remove do DOM
    this.element.remove();
    this.element = null;

    // 🔥 remove ESTA instância da stack (não o topo)
    removeUI(this);

    if (this.onComplete) this.onComplete();

    this.sequencer.stop();

   // console.log("STACK:", uiStack.map(ui => ui.constructor.name));
}
 

   async init(container) {
  await this.createElement();
  container.appendChild(this.element);
  pushUI(this);
  acccct.textContent = `${this.hotkey}`;
}

}
//rgb(67, 153, 80);
class GuitarSequencer {
  constructor(bpm = BPM) {
    this.context = new AudioContext({ latencyHint: "playback" });
    this.buffers = [];
    this.secondsPerBeat = 60 / bpm;
    this.chordDuration = sampleDuration;

      this.halfTimeMode = false; // 🔥 FALTAVA ISSO

    this.isPlaying = false;
    this.loop = false;       // 🔹 flag de loop
    this.nextNoteTime = 0;
    this.currentIndex = 0;
    this.progression = [];
    this.schedulerInterval = null;
    this.onStep = null; // 👈 callback visual

    this.activeSources = [];
    
      this.phase = 0;
  }

  setDuration(newDuration) {

  this.chordDuration = newDuration;

  // ⭐ REALINHA O RELÓGIO (ESSENCIAL)
  if (this.isPlaying) {
    this.nextNoteTime =
      this.context.currentTime +  0.12;
  }
}

  async loadSlot(slot, url) {
  const res = await fetch(url);
  const arr = await res.arrayBuffer();

  this.buffers[slot] =
    await this.context.decodeAudioData(arr);
}
start(progression, loop = false, startTime = null) {
  if (this.isPlaying) return;

  this.progression = progression;
  this.loop = loop;
  this.isPlaying = true;
  this.currentIndex = 0;
  this.phase = 0;
console.log(sampleDuration)
  // usar startTime se fornecido, senão default
  this.nextNoteTime = startTime ?? this.context.currentTime + 0.12;

  this.scheduler();
  this.schedulerInterval = setInterval(() => this.scheduler(), 25);
}

stop() {
  this.isPlaying = false;

  clearInterval(this.schedulerInterval);

  this.activeSources.forEach(s => {
    try { s.stop(); } catch(e) {}
  });

  this.activeSources = [];

  if (this.onStop) this.onStop();
}
//////////BACKUP
scheduler() {
  while (
    this.isPlaying &&
    this.nextNoteTime < this.context.currentTime + 0.1
  ) {
    const slot = this.progression[this.currentIndex];
   const buffer = this.buffers[slot];

const stepIndex = this.currentIndex;

if (buffer) {
  const source = this.context.createBufferSource();
  source.buffer = buffer;
  source.connect(this.context.destination);

  const full = buffer.duration;

  const offset = this.halfTimeMode
    ? (this.phase === 0 ? 0 : full / 2)
    : 0;

  const duration = this.halfTimeMode
    ? full / 2
    : full;

  source.start(this.nextNoteTime, offset, duration);

  this.activeSources.push(source);
}

// 🔥 highlight sincronizado com o step REAL
if (this.onStep) {
  this.onStep(stepIndex, this.nextNoteTime);
}

// 🔥 agora sim avança
this.nextNoteTime += this.getStepInterval();
this.currentIndex++;
this.phase = 1 - this.phase;

    // loop
    if (this.currentIndex >= this.progression.length) {
      if (this.loop) {
        this.currentIndex = 0;
      } else {
        this.stop();
        break;
      }
    }
  }
}
 
setHalfTimeMode(value) {
  this.halfTimeMode = value;

  if (this.isPlaying) {
    this.stop();

    this.currentIndex = 0;
    this.nextNoteTime = this.context.currentTime + 0.05;

    this.start(this.progression, this.loop);
  }
}
getStepInterval() {
  return this.halfTimeMode
    ? this.chordDuration / 2
    : this.chordDuration;
}
}
