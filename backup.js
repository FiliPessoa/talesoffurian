class Violaoz {
  constructor({ text, onComplete } = {}) {
    this.text = text;
    this.onComplete = onComplete;
    this.blocksGameplay = true;
    this.element = null; // apenas referência
        
  }

  async createElement() {

    this.sequence = [];

    this.element = document.createElement("div");
    this.element.classList.add("CaixaCantante");
        

        this.element.innerHTML = (`
           <div class="controls">

         
   <button class ="less1"></button>
    <button class ="microscreen">E</button>
  <button class ="plus1"></button>
  <button id="crazyBtn">*</button>
              <select class="ritmos">
    <option value="0">-- haux --</option>
    <option value="1">-- reggae --</option>
    <option value="2">-- pop rock --</option>
    <option value="3">-- rap pop --</option>
    <option value="4">-- folk --</option>
    <option value="5">-- 3/8 --</option>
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
   await carregarAssetsDoTom(currentIndex);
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
   await carregarAssetsDoTom(currentIndex);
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
    loop: this.loopToggle.checked
  };

  setBiblioteca(biblioteca);

  console.log("Salvo:", nome);
}

       
       const less = this.element.querySelector('.less1');
       const plus = this.element.querySelector('.plus1');
       const screen = this.element.querySelector('.microscreen');
       const ritmosSelect = this.element.querySelector(".ritmos");
       let ritmo = ritmosSelect.value;
     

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
          console.log(BPM);
        
           //   window.bateria.setBpm(BPM);
           this.sequencer.setDuration(sampleDuration);
          carregarAssetsDoTom(currentIndex)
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
  ["/sounds/assetsviolaoreggae/Ds.wav","/sounds/assetsviolaoreggae/Fm.wav","/sounds/assetsviolaoreggae/Gm.wav","/sounds/assetsviolaoreggae/Gs.wav","/sounds/assetsviolaoreggae/As.wav","/sounds/assetsviolaoreggae/Cm.wav"]]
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

const carregarAssetsDoTom = async (index) => {
  let assets = acordesAssets[ritmo][index];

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

this.sequencer = new GuitarSequencer(BPM, 2);

await carregarAssetsDoTom(currentIndex);

// Carregue os acordes



// Elementos
const palette = this.element.querySelector(".chord-palette");
const sequenceContainer = this.element.querySelector(".sequence-container");
const playBtn = this.element.querySelector("#playBtn");
const stopBtn = this.element.querySelector("#stopBtn");
this.loopToggle = this.element.querySelector("#loopToggle");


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

  await carregarAssetsDoTom(currentIndex);

  this.atualizarBotoes();
  this.renderSequence();
}



const highlightStep = (index, time) => {

  const blocks =
    sequenceContainer.querySelectorAll(".chord-block");

  blocks.forEach(b => b.classList.remove("playing"));

  const active = blocks[index];
  if (!active) return;

  const delay =
    (time - this.sequencer.context.currentTime) * 1000;

  setTimeout(() => {
    active.classList.add("playing");

    active.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest"
    });

  }, Math.max(0, delay));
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

   // console.log("STACK:", uiStack.map(ui => ui.constructor.name));
}
 

   async init(container) {
  await this.createElement();
  container.appendChild(this.element);
  pushUI(this);
}

}
//rgb(67, 153, 80);
class GuitarSequencer {
  constructor(bpm = BPM) {
    this.context = new AudioContext({ latencyHint: "playback" });
    this.buffers = [];
    this.secondsPerBeat = 60 / bpm;
    this.chordDuration = sampleDuration;

    this.isPlaying = false;
    this.loop = false;       // 🔹 flag de loop
    this.nextNoteTime = 0;
    this.currentIndex = 0;
    this.progression = [];
    this.schedulerInterval = null;
    this.onStep = null; // 👈 callback visual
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
console.log(sampleDuration)
  // usar startTime se fornecido, senão default
  this.nextNoteTime = startTime ?? this.context.currentTime + 0.12;

  this.scheduler();
  this.schedulerInterval = setInterval(() => this.scheduler(), 25);
}

  stop() {
  this.isPlaying = false;
  clearInterval(this.schedulerInterval);

  if (this.onStop) this.onStop();
}

  scheduler() {
    while (
      this.isPlaying &&
      this.nextNoteTime < this.context.currentTime + 0.1
    ) {
     const slot = this.progression[this.currentIndex];
const buffer = this.buffers[slot];

if (this.onStep) {
  this.onStep(this.currentIndex, this.nextNoteTime);
}

      if (buffer) {
        const source = this.context.createBufferSource();
        source.buffer = buffer;
        source.connect(this.context.destination);
        source.start(this.nextNoteTime);
      }

      this.nextNoteTime += this.chordDuration;

      this.currentIndex++;
      

      // 🔹 loop opcional
      if (this.currentIndex >= this.progression.length) {
        if (this.loop) {
          this.currentIndex = 0; // reinicia
        } else {
          this.stop(); // termina
          break;
        }
      }
    }
    
  }
}

const biblioteca = {
  minhaMusica: {
    tom: 0,
    sequence: [
      0, 4, 0, 4, 0, 4, 0, 4,
      0, 4, 0, 4, 0, 4, 0, 4,
      0, 4, 0, 4, 0, 4, 0, 4,
      0, 4, 5, 2, 3, 4, 0, 4,
      0, 4, 5, 2, 3, 4, 0, 4
    ],
    loop: true
  }
};