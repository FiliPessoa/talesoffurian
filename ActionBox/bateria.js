const BASE_BEAT_WIDTH = 40; // largura de 1 beat
const GAP = 4;              // igual ao CSS



function applyBeatWidth(block, beats = 1) {

  const width =
    (BASE_BEAT_WIDTH * beats) +
    (GAP * (beats - 1));

  block.style.width = width + "px";
}



class Bateria {

    constructor({ text, onComplete } = {}) {

    this.text = text;
    this.onComplete = onComplete;
    this.blocksGameplay = true;
  }

  async createElement() {


    this.sequences = [];
this.containers = [];
this.undoStack = [];
this.redoStack = [];




    // =========================
    // CRIAR ELEMENTO
    // =========================
    this.element = document.createElement("div");
    this.element.classList.add("Bateria");

    this.element.innerHTML = `
      <div class="controls">

  <label>
  BPM
  <input type="number" min="40" max="218" value=${BPM} id="bpmInput"/>
</label>
<select id="noteDuration">
  <option value="4">𝅝</option>   <!-- semibreve -->
  <option value="2">𝅗𝅥</option>   <!-- mínima -->
  <option value="1" selected>♩</option>   <!-- ✅ seminima padrão -->
  <option value="0.5">♪</option> <!-- colcheia -->
  <option value="0.25">♬</option><!-- semicolcheia -->
  <option value="0.125">𝅘𝅥𝅯</option><!-- fusa -->
</select>
<button id="duplicateBtn">Duplicar</button>
<button id="cleanBtn">Limpar</button>
 <div class="spacio3"> </div>
<div class="save-area">
  <select class="save-select">
    <option value="">-- músicas salvas --</option>
  </select>

        <button id="saveBtn">Salvar</button>
  
  <button id="deleteBtn">Apagar</button>
      </div>
      </div>
      <div class="spacio2"> </div>
      <div class="chord-palette">
        <button data-beat="1">bumbo</button>
        <button data-beat="2">caixa</button>
        <button data-beat="3">chimbal1</button>
        <button data-beat="4">chimbal2</button>
          <button data-beat="5">chocalho1</button>
            <button data-beat="6">chocalho2</button>
              <button data-beat="7">clap</button>
                <button data-beat="8">crash</button>
                  <button data-beat="9">pe</button>
                    <button data-beat="10">rastello</button>
                      <button data-beat="11">ride1</button>
                        <button data-beat="12">ride2</button>
                          <button data-beat="13">surdo</button>
                            <button data-beat="14">tom1</button>
                              <button data-beat="15">tom2</button>
                              <button data-beat="0">silêncio</button>
      </div>

<div id="sequencerWrapper">

  <div id="sequencerArea"></div>
</div>
  <div class="controls">
    <button id="addSequencerBtn">➕</button>
    <button id="removeSequencerBtn">➖</button>
   <div class="spacio"> </div> <div class="spacio"> </div> <div class="spacio"> </div> <div class="spacio"> </div> 
  
  <button id="undoBtn">↶</button>
  <button id="playBtn">Play</button>
        <button id="stopBtn">Stop</button>
<button id="redoBtn">↷</button>
         <div class="spacio"> </div> <div class="spacio"> </div> <div class="spacio"> </div> <div class="spacio"> </div> <div class="spacio"> </div>
          <label>
          Loop <input type="checkbox" id="loopToggle"/>
        </label>

</div>

    
    `;

    // =========================
    // FECHAR INVENTORY
    // =========================
    let inventory = uiStack.find(ui => ui instanceof Inventory);
    if (inventory) inventory.done();

    // =========================
    // ENTER FECHA UI
    // =========================
    this.enterListener = new KeyPressListener("Enter", () => {
      if (getTopUI() !== this) return;
      this.done();
    });


  const NOTE_VALUES = {
  semibreve: 4,
  minima: 2,
  seminima: 1,
  colcheia: 0.5,
  semicolcheia: 0.25,
  fusa: 0.125
};


const BASE_WIDTH = 60; // largura da seminima em px

    this.sequencer = new BeatSequencer(BPM, 2);

    await this.sequencer.loadChord("1", "/sounds/assetsbeat/bumbo.wav");
    await this.sequencer.loadChord("2", "/sounds/assetsbeat/caixa.wav");
    await this.sequencer.loadChord("3", "/sounds/assetsbeat/chimbal1.wav");
    await this.sequencer.loadChord("4", "/sounds/assetsbeat/chimbal2.wav");
    await this.sequencer.loadChord("5", "/sounds/assetsbeat/chocalho1.wav");
    await this.sequencer.loadChord("6", "/sounds/assetsbeat/chocalho2.wav");
    await this.sequencer.loadChord("7", "/sounds/assetsbeat/clap.wav");
    await this.sequencer.loadChord("8", "/sounds/assetsbeat/crash.wav");
    await this.sequencer.loadChord("9", "/sounds/assetsbeat/pe.wav");
    await this.sequencer.loadChord("10", "/sounds/assetsbeat/rastelo.wav");
    await this.sequencer.loadChord("11", "/sounds/assetsbeat/ride1.wav");
    await this.sequencer.loadChord("12", "/sounds/assetsbeat/ride2.wav");
    await this.sequencer.loadChord("13", "/sounds/assetsbeat/surdo.wav");
    await this.sequencer.loadChord("14", "/sounds/assetsbeat/tom1.wav");
    await this.sequencer.loadChord("15", "/sounds/assetsbeat/tom2.wav");

    // =========================
    // ELEMENTOS
    // =========================
    const palette = this.element.querySelector(".chord-palette");
    const playBtn = this.element.querySelector("#playBtn");
    const stopBtn = this.element.querySelector("#stopBtn");
    this.loopToggle = this.element.querySelector("#loopToggle");
    const bpmInput = this.element.querySelector("#bpmInput");
    const cleanBtn = this.element.querySelector("#cleanBtn");
    const undoBtn = this.element.querySelector("#undoBtn");
const redoBtn = this.element.querySelector("#redoBtn");

undoBtn.addEventListener("click", () => {
  undo.call(this);
});

redoBtn.addEventListener("click", () => {
  redo.call(this);
});

cleanBtn.addEventListener("click", () => {
  limparSequencerAtivo.call(this);
});

    const saveSelect =
  this.element.querySelector(".save-select");

       this.element
 this.element.querySelector("#saveBtn").addEventListener("click", () => {
  const nome = prompt("Nome da música:");
  salvarSequencia.call(this, nome);
});

// carregar (quando selecionar da lista)
saveSelect.addEventListener("change", e => {
  const nome = e.target.value;
  if (nome) carregarSequencia.call(this, nome);
});

const duplicateBtn = this.element.querySelector("#duplicateBtn");
saveHistory.call(this);
duplicateBtn.addEventListener("click", () => {
  if (this.activeSequencerIndex == null) return;

  const activeSequence = this.sequences[this.activeSequencerIndex];
  const activeContainer = this.containers[this.activeSequencerIndex];

  if (!activeSequence || !activeContainer || activeSequence.length === 0) return;

  // Cria cópias dos steps atuais
  const newSteps = activeSequence.map(step => {
    const stepCopy = { ...step }; // duplica beat + duration

    // Cria bloco visual
    const block = document.createElement("div");
    block.classList.add("beat-block");
    block.textContent = stepCopy.beat;
    applyBeatWidth(block, stepCopy.duration);
    block.dataset.beats = stepCopy.duration;

    // Adiciona a mesma lógica de remover
   block.addEventListener("click", () => {

  saveHistory.call(this);

  const index = sequence.indexOf(stepData);
  if (index > -1) sequence.splice(index, 1);

  block.remove();
});

    activeContainer.appendChild(block);

    return stepCopy;
  });

  // Adiciona os novos steps ao final do mesmo sequencer
  activeSequence.push(...newSteps);

});

function limparSequencerAtivo() {
   saveHistory.call(this);
  if (this.activeSequencerIndex == null) return;

  const activeSequence = this.sequences[this.activeSequencerIndex];
  const activeContainer = this.containers[this.activeSequencerIndex];

  if (!activeSequence || !activeContainer) return;

  // Limpa o array de steps
  activeSequence.length = 0;

  // Remove todos os blocos do DOM
  while (activeContainer.firstChild) {
    activeContainer.firstChild.remove();
  }
}
    
    const durationSelect =
  this.element.querySelector("#noteDuration");
  durationSelect.value = "1"; // seminima
this.sequencerArea =
  this.element.querySelector("#sequencerArea");

const addSequencerBtn =
  this.element.querySelector("#addSequencerBtn");
const removeSequencerBtn =
  this.element.querySelector("#removeSequencerBtn");

  this.activeSequencerIndex


this.activeSequencerIndex = 0; // 👈 padrão


this.createSequencer();
this.createSequencer();

this.containers[0].classList.add("active");
renderListaSaves.call(this);

addSequencerBtn.addEventListener("click", () => {
  this.createSequencer();
});
removeSequencerBtn.addEventListener("click", () => {
  this.removeSequencer();
});


   palette.addEventListener("click", e => {
if (this.activeSequencerIndex == null) return;
  if (e.target.tagName !== "BUTTON") return;

  const beat = e.target.dataset.beat;
  const duration = parseFloat(durationSelect.value);

  const step = {
    beat,
    duration
  };

 const activeIndex = this.activeSequencerIndex;

const activeSequence = this.sequences[activeIndex];
const activeContainer = this.containers[activeIndex];

if (!activeSequence || !activeContainer) return;

  // ✅ CRIA PRIMEIRO
  const block = document.createElement("div");
  block.classList.add("beat-block");

  block.textContent = beat;
  
  // largura correta
  applyBeatWidth(block, duration);

  block.dataset.beats = duration;

  // adiciona lógica de remover
  block.addEventListener("click", () => {
    saveHistory.call(this);
const index = activeSequence.indexOf(step);
    if (index > -1) activeSequence.splice(index, 1);
    block.remove();

  });

  // ✅ AGORA SIM adiciona
  saveHistory.call(this);
  activeSequence.push(step);
  activeContainer.appendChild(block);

});
    // =========================
    // PLAY / STOP
    // =========================
   playBtn.addEventListener("click", () => {

 this.sequencer.tracks = [];

this.sequences.forEach(seq => {
  this.sequencer.addTrack(seq);
});
this.sequencer.stop();
  this.sequencer.start(this.loopToggle.checked);
});

    stopBtn.addEventListener("click", () => {
      this.sequencer.stop();
    });
     var notas = 
        ["/sounds/assetsbeat/bumbo.wav",
        "/sounds/assetsbeat/caixa.wav",
        "/sounds/assetsbeat/chimbal1.wav",
        "/sounds/assetsbeat/chimbal2.wav",
        "/sounds/assetsbeat/crash.wav",
        "/sounds/assetsbeat/tom1.wav",
        "/sounds/assetsbeat/tom2.wav",
        "/sounds/assetsbeat/surdo.wav",
        "/sounds/assetsbeat/ride1.wav",
        "/sounds/assetsbeat/ride2.wav",
        "/sounds/assetsbeat/chocalho1.wav",
        "/sounds/assetsbeat/chocalho2.wav",
        "/sounds/assetsbeat/clap.wav",
        "/sounds/assetsbeat/pe.wav",
        "/sounds/assetsbeat/rastelo.wav",
      ];

      



function getBiblioteca() {
  return JSON.parse(
    localStorage.getItem("Beats_sequences") || "{}"
  );
}
    function salvarSequencia(nome) {
  if (!nome) return;

  const biblioteca = JSON.parse(
    localStorage.getItem("Beats_sequences") || "{}"
  );

  // Salva todas as sequências do Bateria
  const data = this.sequences.map(sequence => {
    return sequence.map(step => ({
      beat: step.beat,
      duration: step.duration
    }));
  });

  biblioteca[nome] = {
    sequences: data,
    loop: this.element.querySelector("#loopToggle").checked
  };

  localStorage.setItem("Beats_sequences", JSON.stringify(biblioteca));

  console.log("Sequência salva:", nome);
  renderListaSaves.call(this);
}

function carregarSequencia(nome) {
  saveHistory.call(this);
  const biblioteca = JSON.parse(
    localStorage.getItem("Beats_sequences") || "{}"
  );

  const data = biblioteca[nome];
  if (!data) return;
console.log(data)
  // Limpa sequencers atuais
  this.sequences = [];
  this.containers.forEach(c => c.remove());
  this.containers = [];

  // Carrega cada sequência
  data.sequences.forEach(seqData => {
    const container = document.createElement("div");
    container.className = "sequence-container1";
    this.element.querySelector("#sequencerArea").appendChild(container);

    const sequence = [];

    seqData.forEach(stepData => {

  const step = { ...stepData }; // cria referência própria

  const block = document.createElement("div");
  block.classList.add("beat-block");
  block.textContent = step.beat;

  applyBeatWidth(block, step.duration);
  block.dataset.beats = step.duration;

  block.addEventListener("click", () => {
    saveHistory.call(this);

    const index = sequence.indexOf(step);
    if (index > -1) sequence.splice(index, 1);

    block.remove();
  });

  sequence.push(step);
  container.appendChild(block);
});

    container.addEventListener("click", () => {
      this.containers.forEach(c => c.classList.remove("active"));
      container.classList.add("active");
      this.activeSequencerIndex = this.containers.indexOf(container);
    });

    this.sequences.push(sequence);
    this.containers.push(container);
  });

  if (this.containers.length > 0) this.containers[0].classList.add("active");

  // Restaura loop
  this.element.querySelector("#loopToggle").checked = data.loop;

  console.log("Sequência carregada:", nome);

}


function renderListaSaves() {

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
  sequence = [];
  renderSequence();

}

  

  }

  loadFromData(data) {

  // limpa igual ao loader interno
  this.sequences = [];
  this.containers.forEach(c => c.remove());
  this.containers = [];

  data.sequences.forEach(seqData => {

    this.createSequencer();

    const container =
      this.containers[this.containers.length - 1];

    const sequence =
      this.sequences[this.sequences.length - 1];

    seqData.forEach(stepData => {

      const step = { ...stepData };

      const block = document.createElement("div");
      block.classList.add("beat-block");
      block.textContent = step.beat;

      applyBeatWidth(block, step.duration);
      block.dataset.beats = step.duration;

      block.addEventListener("click", () => {
        saveHistory.call(this);

        const index = sequence.indexOf(step);
        if (index > -1) sequence.splice(index, 1);

        block.remove();
      });

      sequence.push(step);
      container.appendChild(block);
    });

  });

  this.activeSequencerIndex = 0;

  if (this.containers[0])
    this.containers[0].classList.add("active");

  this.loopToggle.checked = data.loop;
  
}

  createSequencer = () => {

  if (this.sequences.length >= 5) return;

  const container = document.createElement("div");
  container.className = "sequence-container1";

  const sequence = [];

  const index = this.sequences.length;

 container.addEventListener("click", () => {

  this.containers.forEach(c => c.classList.remove("active"));
  container.classList.add("active");

  // ⭐ ESSENCIAL
  this.activeSequencerIndex = this.containers.indexOf(container);

});



  this.sequencerArea.appendChild(container);

  this.sequences.push(sequence);
  this.containers.push(container);
};
removeSequencer = () => {

  if (this.sequences.length <= 1) return;

  const activeIndex = this.activeSequencerIndex;

  const container = this.containers[activeIndex];

  container.remove();

  this.containers.splice(activeIndex, 1);
  this.sequences.splice(activeIndex, 1);

  // ajusta índice ativo
  this.activeSequencerIndex =
    Math.max(0, activeIndex - 1);

  // reativa visual
  this.containers.forEach(c =>
    c.classList.remove("active")
  );

  this.containers[this.activeSequencerIndex]
    .classList.add("active");
};

setBpm(newBpm) {
  this.sequencer.setDurationFromBpm(newBpm);
}

playMaster(startTime) {

  this.sequencer.tracks = [];

  this.sequences.forEach(seq => {
    this.sequencer.addTrack(seq);
  });

  const loop =
    this.element.querySelector("#loopToggle").checked;

  this.sequencer.start(loop, startTime);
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
   this.sequencer.stop();
    
}
 

  async init(container) {
    await this.createElement();
    container.appendChild(this.element);
    pushUI(this);
  }
}


function cloneSequences(sequences) {
  return sequences.map(seq =>
    seq.map(step => ({
      beat: step.beat,
      duration: step.duration
    }))
  );
}

function saveHistory() {

  this.undoStack.push(
    cloneSequences(this.sequences)
  );

  if (this.undoStack.length > 50) {
    this.undoStack.shift();
  }

  this.redoStack.length = 0;
}


function restoreSequences(state) {

  this.containers.forEach(c => c.remove());

  this.sequences = [];
  this.containers = [];

  const area =
    this.element.querySelector("#sequencerArea");

  state.forEach(seqData => {

    const container = document.createElement("div");
    container.className = "sequence-container1";
    area.appendChild(container);

    const sequence = [];

    seqData.forEach(step => {

      const stepCopy = { ...step };

      const block = document.createElement("div");
      block.classList.add("beat-block");
      block.textContent = stepCopy.beat;

      applyBeatWidth(block, stepCopy.duration);

      block.addEventListener("click", () => {
        saveHistory.call(this);
        const i = sequence.indexOf(stepCopy);
        if (i > -1) sequence.splice(i, 1);
        block.remove();
      });

      sequence.push(stepCopy);
      container.appendChild(block);
    });

    container.addEventListener("click", () => {
      this.containers.forEach(c => c.classList.remove("active"));
      container.classList.add("active");
      this.activeSequencerIndex =
        this.containers.indexOf(container);
    });

    this.sequences.push(sequence);
    this.containers.push(container);
  });

  this.activeSequencerIndex = 0;

  if (this.containers[0])
    this.containers[0].classList.add("active");
}

function undo() {

  if (!this.undoStack.length) return;

  const current = cloneSequences(this.sequences);
  this.redoStack.push(current);

  const previous = this.undoStack.pop();

  restoreSequences.call(this, previous);

}

function redo() {

  if (!this.redoStack.length) return;

  const current = cloneSequences(this.sequences);
  this.undoStack.push(current);

  const next = this.redoStack.pop();

  restoreSequences.call(this, next);

}

class BeatSequencer {

  constructor(bpm = BPM) {

    this.context = new AudioContext({ latencyHint: "playback" });
    this.buffers = {};

    this.secondsPerBeat = 60 / bpm;
    this.chordDuration = this.secondsPerBeat;

    this.isPlaying = false;
    this.loop = false;
    this.nextNoteTime = 0;
    this.currentIndex = 0;
    this.tracks = [];
    this.schedulerInterval = null;
  }

setDurationFromBpm(newBpm) {

  // atualiza tempo musical
  this.secondsPerBeat = 60 / newBpm;
  this.chordDuration = this.secondsPerBeat;

  // ⭐ REALINHAR TODAS AS TRACKS
  if (this.isPlaying) {

    const restartTime =
      this.context.currentTime + 0.12;

    this.tracks.forEach(track => {
      track.nextTime = restartTime;
    });
  }
}

  addTrack(sequence) {
  this.tracks.push({
    sequence,
    index: 0,
    nextTime: 0,
    finished: false
  });
}

  setBpm(newBpm) {

  this.secondsPerBeat = 60 / newBpm;
  this.chordDuration = this.secondsPerBeat;

  // ⭐ realinha tracks se estiver tocando
  if (this.isPlaying) {
    const now = this.context.currentTime + 0.05;

    this.tracks.forEach(track => {
      track.nextTime = now;
    });
  }
}

  async loadChord(name, url) {
    const res = await fetch(url);
    const arr = await res.arrayBuffer();
    this.buffers[name] =
      await this.context.decodeAudioData(arr);
  }

 

start(loop = false, startTime = null) {
  if (this.context.state === "suspended") this.context.resume();
  if (this.isPlaying) return;

  this.loop = loop;
  this.isPlaying = true;

  const st = startTime ?? this.context.currentTime + 0.12;

  this.tracks.forEach(track => {
    track.index = 0;
    track.nextTime = st;
    track.finished = false;
  });

  this.scheduler();
  this.schedulerInterval = setInterval(() => this.scheduler(), 25);
}

  stop() {
    this.isPlaying = false;
    clearInterval(this.schedulerInterval);
  }

 scheduler() {

  const lookAhead = this.context.currentTime + 0.1;

  this.tracks.forEach(track => {

    while (
      this.isPlaying &&
      track.nextTime < lookAhead
    ) {

      const step = track.sequence[track.index];
     if (!step) break;

      const buffer = this.buffers[step.beat];

      if (buffer) {
        const source = this.context.createBufferSource();
        source.buffer = buffer;
        source.connect(this.context.destination);
        source.start(track.nextTime);
      }

      track.nextTime +=
        this.secondsPerBeat * step.duration;

      track.index++;

      if (track.index >= track.sequence.length) {

  if (this.loop) {
    track.index = 0;
  } else {
    track.finished = true;
    break;
  }
}
    }

  });
  const allFinished = this.tracks.every(t => t.finished);

if (allFinished && !this.loop) {
  this.stop();
}
}

}