
class Cifras{
    constructor({ cifraObj, onComplete }) {
        this.cifraObj = cifraObj;
        this.onComplete = onComplete;
        this.element = null;

        this.sequence = [];          // índice de acordes na ordem
        this.audioContext = new AudioContext();
        this.sequencerInterval = null;
    }
    createElement() {
      
        this.element = document.createElement("div");
        this.element.classList.add("Cifra");

         const { tomdamusica, name, artist, album, body } = this.cifraObj;


      this.originalTom = Number(Tom) || 0;
        this.currentShift = 0;                  // ⭐ ADICIONE

        this.element.innerHTML = `
<div class="selectTomDiv">
    <select id="selectTom" class="selectTom">
        <option value="0">E</option>
      <option value="1">F</option>
      <option value="2">F#</option>
      <option value="3">G</option>
      <option value="4">G#</option>
      <option value="5">A</option>
      <option value="6">A#</option>
      <option value="7">B</option>
      <option value="8">C</option>
      <option value="9">C#</option>
      <option value="10">D</option>
      <option value="11">D#</option>
    </select>
    <span id="originalTom" style="display:none;">${tomdamusica}</span>
  <button class="selectTom">Tocar Musica</button>
  </div>
  <br>
    <h1>${name}</h1>
    <h2>${artist}</h2>
    <h3>${album}</h3>
        ${body}
        `;
        

        
  applyChordColors(this.element);
 const selectTom = this.element.querySelector("#selectTom");
 const playButton = this.element.querySelector("button.selectTom");
playButton.addEventListener("click", () => {
  if (this.isPlaying) {
    this.stopSequence();
  } else {
    this.getSequenceFromHTML();
    this.playSequence();
  }
});


selectTom.addEventListener("change", () => {

  Tom = Number(selectTom.value); // ✅ SEMPRE número
this.stopSequence()
this.currentShift = selectTom.value - this.originalTom;
  updateKey(
    document.querySelector(".Cifra"),
    Tom
  );

});



        this.actionListener = new KeyPressListener("Enter", () => {
            if (getTopUI() !== this) return;
    this.done();
           this.done();
        })
      
          
   
      }
getSequenceFromHTML = () => {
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

  const spans = this.element.querySelectorAll(".chord-text");

  this.sequence = Array.from(spans).map(span => {

    // ⭐ SEMPRE o acorde original
    const chord = span.dataset.originalChord;
   const index = acordes[this.originalTom].indexOf(chord);

    return index === -1 ? 0 : index;
  });
}
// Dentro da classe Cifras
playSequence = async () => {
  const acordesAssets = [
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
  ["/sounds/assetsviolao/Ds.wav","/sounds/assetsviolao/Fm.wav","/sounds/assetsviolao/Gm.wav","/sounds/assetsviolao/Gs.wav","/sounds/assetsviolao/As.wav","/sounds/assetsviolao/Cm.wav"],]

const spans = this.element.querySelectorAll(".chord-text");
 let currentIndex =
  (this.originalTom + this.currentShift + 12) % 12;
  const stepDuration = 1.224;

  if (!this.audioCtx) this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const ctx = this.audioCtx;

  this.isPlaying = true;
  this.sources = [];
  this.timers = []; // 🔹 guarda todos os setTimeout

  const buffers = await Promise.all(
    this.sequence.map(async slot => {
      const path = acordesAssets[currentIndex][slot];
      if (!path) return null;
      const res = await fetch(path);
      const arr = await res.arrayBuffer();
      return await ctx.decodeAudioData(arr);
    })
  );

  let nextTime = ctx.currentTime;
  let lastHalf = false;

  for (let i = 0; i < this.sequence.length; i++) {
    if (!this.isPlaying) break;

    const buffer = buffers[i];
    const span = spans[i];
    const dashes = span.dataset.originalDashes || "";

    if (!buffer) continue;

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    this.sources.push(source);

    let offset = 0;
    let duration = buffer.duration;

    if (dashes.length <= 4) {
      if (!lastHalf) {
        duration = stepDuration / 2;
        lastHalf = true;
      } else {
        offset = buffer.duration / 2;
        duration = stepDuration / 2;
        lastHalf = false;
      }
    } else {
      duration = stepDuration;
      lastHalf = false;
    }

    source.start(nextTime, offset, duration);

    const highlightTime = nextTime - ctx.currentTime;
    const timer = setTimeout(() => {
      if (!this.isPlaying) return;
      spans.forEach(s => s.classList.remove("playing"));
      if (span) {
        span.classList.add("playing");
        span.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, highlightTime * 1000);

    this.timers.push(timer); // 🔹 salvar timer

    nextTime += duration;
  }

  const totalTime = nextTime - ctx.currentTime;
  const endTimer = setTimeout(() => {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    spans.forEach(s => s.classList.remove("playing"));
    this.sources = [];
    this.timers = [];
  }, totalTime * 1000);

  this.timers.push(endTimer);
};

// 🔹 Stop atualizada
stopSequence = () => { 
  this.isPlaying = false;

  // 🔹 para todos os audios
  if (this.sources) {
    this.sources.forEach(src => {
      try { src.stop(); } catch(e) {}
    });
    this.sources = [];
  }

  // 🔹 limpa todos os highlights agendados
  if (this.timers) {
    this.timers.forEach(timer => clearTimeout(timer));
    this.timers = [];
  }

  // 🔹 remove highlight ativo
  const spans = this.element.querySelectorAll(".chord-text");
  spans.forEach(s => s.classList.remove("playing"));
};

// Toggle no mesmo botão

     done() {
    // 🔒 evita rodar duas vezes
    if (!this.element) return;

    // 🔥 desbind dos listeners
    if (this.enterListener) this.enterListener.unbind();
    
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

const degreeColors = [
  "rgb(236,216,40)", // I
  "rgb(246,144,19)", // ii
  "rgb(143,85,219)", // iii
  "rgb(44,188,75)",  // IV
  "rgb(229,63,63)",  // V
  "rgb(34,113,216)"  // vi
];

function applyChordColors(container) {

  const spans = container.querySelectorAll(".chord-text");

  spans.forEach(span => {

    if (span.classList.contains("color1")) {
      span.style.backgroundColor = degreeColors[0];
    }

    if (span.classList.contains("color2")) {
      span.style.backgroundColor = degreeColors[1];
    }

    if (span.classList.contains("color3")) {
      span.style.backgroundColor = degreeColors[2];
    }

    if (span.classList.contains("color4")) {
      span.style.backgroundColor = degreeColors[3];
    }

    if (span.classList.contains("color5")) {
      span.style.backgroundColor = degreeColors[4];
    }

    if (span.classList.contains("color6")) {
      span.style.backgroundColor = degreeColors[5];
    }

  });
}

function transposeChord(chord, shift) {
    const NOTES = [
  "E","F","F#","G","G#","A",
  "A#","B","C","C#","D","D#"
];

  const index = NOTES.indexOf(chord);
  if (index === -1) return chord;

  const newIndex = (index + shift + 12) % 12;

  return NOTES[newIndex];
}

function updateKey(container, shift) {

  const spans = container.querySelectorAll(".chord-text");

  spans.forEach(span => {

    const originalChord = span.dataset.originalChord;
    const dashes = span.dataset.originalDashes || "";

    const newChord = transposeChord(originalChord, shift);

    span.textContent = newChord + dashes;
  });
}

// ===========================
// Cifras prontas
// ===========================

const cifrasProntas = [
  {
    tom: 0,
    name: "Fulo",
    artist: "Furian",
    album: "Flor pra uma Fulo",
    body: `
       <p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>&nbsp;</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>fulo que colore o baile</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>fulo vou te ver mais tarde</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>fulo quero ser seu beija flor</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>poder provar o seu sabor</p><p data-type="spacer">&nbsp;</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>fulo quero ver o seu jardim</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>fulo você deixou uma flor em mim</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>fulo vem dançar comigo</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>fulo vem dançar no baile</p><p data-type="spacer">&nbsp;</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>fulo desce desse palco e vem dançar</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>fulo desce desse palco e vem dançar</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>fulo desce desse palco e vem dançar</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>nem que seja uma canção</p><p data-type="spacer">&nbsp;</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p data-type="spacer">&nbsp;</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>I miss, I miss to see you by my side</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>I want, I want to sleep with you tonight</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>I feel, when I'm with you it feels alright</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>I want, i want to see you friday night</p><p data-type="spacer">&nbsp;</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>we are dancing with the fireflies</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>we are looking at the starlight</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>we are waiting when the moment is right</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>I want to see you friday night</p><p data-type="spacer">&nbsp;</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>we are dancing with the fire</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>we are dancing with the fire</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>we are dancing with the fire</p><p><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="-------">E-------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="-------">A-------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="-------">B-------</span></p><p>fulo I want to see you friday night</p><p data-type="spacer">&nbsp;</p>
    `
  },

  {
    tomdamusica: 0,
    name: "Por Todo Canto",
    artist: "Furian",
    album: "Pé na Estrada",
    body: `
    <p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="----" >E----</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="----" >E----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>&nbsp;</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>gosto do vento no rosto</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>de admirar esse sol</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="----" >E----</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="----" >E----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>de estar no meio do povo fazendo o que eu amo espalhando meu som</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>vou me perder pelas ruas</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>de incontáveis estações</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="----" >E----</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="----" >E----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>quando chega a primavera eu volto pra terra das livre emoções</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="--------">A--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="--------">B--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>por isso eu canto</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="--------">A--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="--------">B--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>por todo canto</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="--------">A--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="--------">B--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>vivo o encanto</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="--------">A--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="--------">B--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>de ser quem eu sou</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>tem muita gente que fala</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>mas quem foi que perguntou</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>se tu não tem suas asas</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>não atrapalha o meu voo</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>vivo o meu conto de fadas</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>viva o seu canto também</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>se tu num crê na magia da vida encontre o que te faz bem</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="--------">A--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="--------">B--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>e respeita o meu canto</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="--------">A--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="--------">B--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>o meu belo recanto</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="--------">A--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="--------">B--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>onde eu cultivo o encanto</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="--------">A--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="--------">B--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>de ser quem eu sou, felling lighter each day I'm growing higher</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="--------">A--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="--------">B--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>I found the way I need to go to light the fire</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="--------">A--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="--------">B--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>I´m flying on where I wanna be</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="--------">A--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="--------">B--------</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>yêyêee oh ieiaa</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>gosto do vento no rosto</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>de admirar esse sol</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>de estar no meio do povo yeah</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p>espalhando meu som</p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="----" >E----</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="----" >E----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="--------" >E--------</span></p><p><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="----" >E----</span><span class="color4 chord-text" data-original-chord="A" data-original-dashes="----">A----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="----" >E----</span><span class="color5 chord-text" data-original-chord="B" data-original-dashes="----">B----</span><span class="color1 chord-text" data-original-chord="E" data-original-dashes="----" >E----</span></p>
    `
  }
];

// Exemplo de uso:
//cifrasProntas.forEach(cifra => {
//  console.log(cifra.name, cifra.artist, cifra.album);
  // cifra.body tem o HTML completo
//});


class Disquetes {
  constructor({ disqueteObject, onSelect }) {
    this.disqueteObject = disqueteObject;
    this.onSelect = onSelect;
  }

  createElement() {
    this.element = document.createElement("div");
    this.element.classList.add("Disquete");

    this.element.innerHTML = `
      <div class="telaDisquete"></div>
      <div class="tagDisquete"></div>
      <div class="anotacaoDisquete"></div>
    `;

    // 🔥 PEGAR DENTRO DO ELEMENTO CRIADO
    const container = this.element.querySelector(".anotacaoDisquete");
     const telaDisquete = this.element.querySelector(".telaDisquete");
     const tagDisquete = this.element.querySelector(".tagDisquete");
     telaDisquete.textContent =  `Disk ${this.disqueteObject.numero} `

    Object.entries(this.disqueteObject).forEach(([key, item]) => {
       if (!item || typeof item !== "object" || !item.nome) return;

      const button = document.createElement("div");
      button.classList.add("lvlList");
      button.innerText = item.nome;

      button.addEventListener("click", () => {
        tagDisquete.textContent =  item.nome;
      this.element.style.top = "130px";
        const violao = new Violaoz({
          importedSequence: item
        });

        const gameContainer = document.querySelector(".game-container");
        violao.init(gameContainer);
       // onComplete => this.element.style.top = "50%";
      });

      container.appendChild(button);
    });
 this.actionListener = new KeyPressListener("Enter", () => {
            if (getTopUI() !== this) return;
    this.done();
           this.done();
        })

  }


  

// Toggle no mesmo botão

     done() {
    // 🔒 evita rodar duas vezes
    if (!this.element) return;

    // 🔥 desbind dos listeners
    if (this.enterListener) this.enterListener.unbind();
    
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


const disquete1Info = {
  numero:1,
  asas: {
    nome:"Asas",
    tom: 10,
    ritmo: 1,
    sequence: [
      0, 4, 0, 4, 0, 4, 0, 4,
      0, 4, 0, 4, 0, 4, 0, 4,
      0, 4, 0, 4, 0, 4, 0, 4,
      0, 4, 5, 2, 3, 4, 0, 4,
      0, 4, 5, 2, 3, 4, 0, 4
    ],
    loop: true
  },
   anjoDoCeu: {
     nome:"Um Anjo Do Céu",
    tom: 3,
    ritmo: 1,
    sequence: [
    0, 4, 1, 3, 0, 4, 1, 3,
    0, 0, 0, 0, 1, 1, 3, 4,
    0, 0, 0, 0, 1, 1, 3, 4,
    0, 4, 1, 3, 0, 4, 1, 3,
    0, 4, 1, 3, 0, 4, 1, 3
    ],
    loop: true
  },
   meNamora: {
    nome:"Me Namora",
    tom: 3,
    ritmo: 1,
    sequence: [
    0, 0, 3, 3
    ],
    loop: true
  },
    nobreVagabundo: {
    nome:"Nobre Vagabundo",
    tom: 10,
    ritmo: 1,
    sequence: [
    0,3,4,0
    ],
    loop: true
  },
   
};


const disquete2Info = {
  xoteDaAlegria: {
    nome:"Xote Da Alegria",
    tom: 10,
    ritmo: 1,
    sequence: [
    0,4,5,2,3,0,4,4,
    0,4,5,2,3,0,4,4,
    3,0,4,4,3,0,4,4,
    3,0,4,4,3,0,1,4
    ],
    loop: true
  },
    coloDeMenina: {
    nome:"Colo de Menina",
    tom: 10,
    ritmo: 1,
    sequence: [
    0,4,5,3
    ],
    loop: true
  },
   xoteDosMilagres: {
    tom: 10,
    ritmo: 1,
    sequence: [
    0,4,1,3,0,4,1,3,
    0,4,1,3,0,4,1,3,
    0,4,5,5,3,4,
    0,4,5,3,0,4,1,1,
    2,2,1,1,2,2,1,1,
    2,2,3,3,2,2,3,4
    ],
    loop: true
  },
  precisoDoSeuSorriso: {
    nome:"Preciso do Seu Sorriso",
    tom: 3,
    ritmo: 1,
    sequence: [
    0,4,5,2,3,0,1,4,0,
    4,5,3,0,4,1,3,0,1,
    4,0,3,0,4,1,0,4,
    0,4,1,0,4,3,4,0
    ],
    loop: true
  },

};

/*
reggae menor 
-beija Flor
-ta de borest
-andei só
-zoio de lula

reggae ingles
-stir it up
-im yours
-dont matter
-ukulele girl

Brasilidades
-reconvexo
-la belle de jour
-anunciação
-coraçao bobo

baiao mesmo
forro no escuro
ai se eu te pego
pedaço de pecado
amei a toa

xotes
xote dos milagres
xote da alegria
colo de menina
preciso do seu sorriso

romantica
say something
gime love
all i want
perfect

ballfolk
ballad of lucy gray
scare away the dark
mr woody
take me back to the night we met

folk
have you ever seen the rain
cowboy fora da lei
blowing in the wind
imagine

reggaefolk
outra vida
pisando descalço
ana lua
não chores mais

haux folk
white freighliner
wild floweers 
english rose
chicago song

mpb feminino
Velha infancia
como eu quero
ovelha negra
trevo

mpb masculino
eu sei
eu nasci a dez mil anos atras
nao quero dinheiro
a sua maneira
sinonimos

sertanejo
nao aprendi dizer adeus
pensa em mim
dormi na praça
boate azul
*/