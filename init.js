

function saveFishingLvlProgress(fishinglvl) {
    localStorage.setItem('fishingLevel', fishinglvl);
    // console.log('Progress saved: fishingLevel ' + fishinglvl);
  }

function saveFishingXpProgress(fishingxp) {
    localStorage.setItem('fishingXp', fishingxp);
    // console.log('Progress saved: fishingXp ' + fishingxp);
  }
  function saveAlchemyLvlProgress(alchemylvl) {
    localStorage.setItem('alchemyLevel', alchemylvl);
    // console.log('Progress saved: alchemyLevel ' + alchemylvl);
  }

function saveAlchemyXpProgress(alchemyxp) {
    localStorage.setItem('alchemyXp', alchemyxp);
    // console.log('Progress saved: alchemyXp ' + alchemyxp);
  }
  function saveMusicXpProgress(musicxp) {
    localStorage.setItem('musicXp', musicxp);
    // console.log('Progress saved: musicXp ' + musicxp);
  }
  function saveMusicLvlProgress(musiclvl) {
    localStorage.setItem('musicLevel', musiclvl);
    // console.log('Progress saved: musicLevel ' + musiclvl);
  }

  function saveStamina(stamina) {
    localStorage.setItem('Stamina', stamina);
    // console.log('Progress saved: Stamina ' + stamina);
  }


function loadInventory() {

    const raw = localStorage.getItem("inventario");
    console.log("RAW localStorage:", raw);

    const invData = JSON.parse(raw || "[]");
    console.log("JSON convertido:", invData);

    inv = invData.map((data, index) => {

        console.log("Item", index, "dados:", data);

        const className = data.className;
        console.log("ClassName:", className);

        const Cls = window[className];
        console.log("Classe encontrada:", Cls);

        if (!Cls) {
            console.warn("Classe não encontrada:", className);
            return null;
        }

        const instance = new Cls(data);
        console.log("Instância criada:", instance);

        return instance;

    }).filter(item => item !== null);

    console.log("Inventário final:", inv);
}

function loadStorage() {
    const storageData = JSON.parse(localStorage.getItem("storage") || "[]");

    storage = storageData.map(data => {
        const Cls = window[data.className];
        if (!Cls) return null;
        return new Cls(data);
    }).filter(item => item !== null);

    console.log("Storage carregado!", storage);
}

function getBool(key) {
  return localStorage.getItem(key) === "true";
}


let powerTimeout;

function activatePowerEffect() {

  const duration = 1000000; // mesmo tempo do timeout

  powerEffect = true;
  invMax = 20;

  // ⭐ salva quando o efeito deve terminar
  const endsAt = Date.now() + duration;
  localStorage.setItem("powerEffectEndsAt", endsAt);

  clearTimeout(powerTimeout);

  powerTimeout = setTimeout(() => {
    powerEffect = false;
    invMax = 13;

    localStorage.removeItem("powerEffectEndsAt");

    console.log(invMax);

    const textMessage = new TextMessageMinima({
      text: 'O efeito da Poção de Força acabou',
      onComplete: () => resolve()
    });

    textMessage.init(document.querySelector(".game-container"));

  }, duration);
}

function restorePowerEffect() {

  const endsAt = Number(localStorage.getItem("powerEffectEndsAt"));
  if (!endsAt) return;

  const remaining = endsAt - Date.now();

  // já acabou enquanto o jogo estava fechado
  if (remaining <= 0) {
    localStorage.removeItem("powerEffectEndsAt");
    return;
  }

  console.log(remaining)

  // restaura estado
  powerEffect = true;
  invMax = 20;

  clearTimeout(powerTimeout);

  powerTimeout = setTimeout(() => {
    powerEffect = false;
    invMax = 13;

    localStorage.removeItem("powerEffectEndsAt");

    const textMessage = new TextMessageMinima({
      text: 'O efeito da Poção de Força acabou',
      onComplete: () => {}
    });

    textMessage.init(document.querySelector(".game-container"));

  }, remaining);
}



let chillTimeout;

window.modificarDeTranquilidade = 1

function modTranq(newModTranq) {
    modificarDeTranquilidade=newModTranq
  }

function activateChillEffect() {

  const duration = 1000000; // mesmo tempo do timeout

  chillEffect = true;
  modificarDeTranquilidade = 2/3
  modTranq(modificarDeTranquilidade)

  // ⭐ salva quando o efeito deve terminar
  const endsAt = Date.now() + duration;
  localStorage.setItem("chillEffectEndsAt", endsAt);

  clearTimeout(chillTimeout);

  chillTimeout = setTimeout(() => {
    chillEffect = false;
    modificarDeTranquilidade = 1
    modTranq(modificarDeTranquilidade)

    localStorage.removeItem("chillEffectEndsAt");


    const textMessage = new TextMessageMinima({
      text: 'O efeito do chá acabou',
      onComplete: () => resolve()
    });

    textMessage.init(document.querySelector(".game-container"));

  }, duration);
}


function restoreChillEffect() {

  const endsAt = Number(localStorage.getItem("chillEffectEndsAt"));
  if (!endsAt) return;

  const remaining = endsAt - Date.now();

  // já acabou enquanto o jogo estava fechado
  if (remaining <= 0) {
    localStorage.removeItem("chillEffectEndsAt");
    return;
  }

  console.log(remaining)

  // restaura estado
  chillEffect = true;
  modificarDeTranquilidade = 2/3
  modTranq(modificarDeTranquilidade)

  clearTimeout(chillTimeout);

  chillTimeout = setTimeout(() => {
    chillEffect = false;
    modificarDeTranquilidade = 1
    modTranq(modificarDeTranquilidade)

    localStorage.removeItem("chillEffectEndsAt");

    const textMessage = new TextMessageMinima({
      text: 'O efeito do chá acabou',
      onComplete: () => {}
    });

    textMessage.init(document.querySelector(".game-container"));

  }, remaining);
}


let wiseTimeout;

window.modificarDeSabedoria = 1

function modWise(newModWise) {
    modificarDeSabedoria=newModWise
  }

function activateWiseEffect() {

  const duration = 1000000; // mesmo tempo do timeout

  wiseEffect = true;
  modificarDeSabedoria = 1.3
  modTranq(modificarDeSabedoria)

  // ⭐ salva quando o efeito deve terminar
  const endsAt = Date.now() + duration;
  localStorage.setItem("wiseEffectEndsAt", endsAt);

  clearTimeout(wiseTimeout);

  wiseTimeout = setTimeout(() => {
    wiseEffect = false;
    modificarDeSabedoria = 1
    modTranq(modificarDeSabedoria)

    localStorage.removeItem("wiseEffectEndsAt");


    const textMessage = new TextMessageMinima({
      text: 'O efeito da Poção de Sabedoria acabou',
      onComplete: () => resolve()
    });

    textMessage.init(document.querySelector(".game-container"));

  }, duration);
}


function restoreWiseEffect() {

  const endsAt = Number(localStorage.getItem("wiseEffectEndsAt"));
  if (!endsAt) return;

  const remaining = endsAt - Date.now();

  // já acabou enquanto o jogo estava fechado
  if (remaining <= 0) {
    localStorage.removeItem("wiseEffectEndsAt");
    return;
  }

  console.log(remaining)

  // restaura estado
  wiseEffect = true;
  modificarDeSabedoria = 1.3
  modTranq(modificarDeSabedoria)

  clearTimeout(wiseTimeout);

  wiseTimeout = setTimeout(() => {
    wiseEffect = false;
    modificarDeSabedoria = 1
    modTranq(modificarDeSabedoria)

    localStorage.removeItem("wiseEffectEndsAt");

    const textMessage = new TextMessageMinima({
      text: 'O efeito da Poção de Sabedoria acabou',
      onComplete: () => {}
    });

    textMessage.init(document.querySelector(".game-container"));

  }, remaining);
}


let wealthTimeout;

window.modificarDeVenda = 1
window.modificarDeCompra = 1

function modVenda(newModvenda) {
    modificarDeVenda=newModvenda
  }
  function modCompra(newModcompra) {
    modificarDeCompra=newModcompra
  }

function activateWealthEffect() {

  const duration = 1000000; // mesmo tempo do timeout

  wealthEffect = true;
  modificarDeVenda = 1.2
  modVenda(modificarDeVenda)
  modificarDeCompra = 0.8
  modCompra(modificarDeCompra)

  // ⭐ salva quando o efeito deve terminar
  const endsAt = Date.now() + duration;
  localStorage.setItem("wealthEffectEndsAt", endsAt);

  clearTimeout(wealthTimeout);

  wealthTimeout = setTimeout(() => {
    wealthEffect = false;
    modificarDeVenda = 1
    modVenda(modificarDeVenda)
    modificarDeCompra = 1
  modCompra(modificarDeCompra)

    localStorage.removeItem("wealthEffectEndsAt");


    const textMessage = new TextMessageMinima({
      text: 'O efeito da Poção da Riqueza acabou',
      onComplete: () => resolve()
    });

    textMessage.init(document.querySelector(".game-container"));

  }, duration);
}


function restoreWealthEffect() {

  const endsAt = Number(localStorage.getItem("wealthEffectEndsAt"));
  if (!endsAt) return;

  const remaining = endsAt - Date.now();

  // já acabou enquanto o jogo estava fechado
  if (remaining <= 0) {
    localStorage.removeItem("wealthEffectEndsAt");
    return;
  }

  console.log(remaining)

  // restaura estado
  wealthEffect = true;
  modificarDeVenda = 1.2
  modVenda(modificarDeVenda)
  modificarDeCompra = 0.8
  modCompra(modificarDeCompra)

  clearTimeout(wealthTimeout);

  wealthTimeout = setTimeout(() => {
    wealthEffect = false;
    modificarDeVenda = 1
    modVenda(modificarDeVenda)
    modificarDeCompra = 1
  modCompra(modificarDeCompra)

    localStorage.removeItem("wealthEffectEndsAt");

    const textMessage = new TextMessageMinima({
      text: 'O efeito da Poção da Riqueza acabou',
      onComplete: () => {}
    });

    textMessage.init(document.querySelector(".game-container"));

  }, remaining);
}


let powerEffect = getBool("powerEffect");

let chillEffect = getBool("chillEffect");

let wiseEffect = getBool("wiseEffect");

let wealthEffect = getBool("wealthEffect");



let invMax = powerEffect ? 20 : 13
let bankMax = 50

  function loadProgress() {
    const fishinglvl = localStorage.getItem('fishingLevel');
    const fishingxp = localStorage.getItem('fishingXp');
    const alchemylvl = localStorage.getItem('alchemyLevel');
    const alchemyxp = localStorage.getItem('alchemyXp');
    const musiclvl = localStorage.getItem('musicLevel');
    const musicxp = localStorage.getItem('musicXp');
    const stamina = localStorage.getItem('Stamina');

    const isfishinglvl5 = getBool("isfishinglvl5");
    const isfishinglvl10 = getBool("isfishinglvl10");
    const isfishinglvl15 = getBool("isfishinglvl15");
    const isfishinglvl20= getBool("isfishinglvl20");
    const isfishinglvl30 = getBool("isfishinglvl30");
    const isfishinglvl40 = getBool("isfishinglvl40");
    const isfishinglvl50 = getBool("isfishinglvl50");

    const isalchemylvl5 = getBool("isalchemylvl5");
    const isalchemylvl10 = getBool("isalchemylvl10");
    const isalchemylvl15 = getBool("isalchemylvl15");
    const isalchemylvl20 = getBool("isalchemylvl20");
    const isalchemylvl30 = getBool("isalchemylvl30");
    const isalchemylvl40 = getBool("isalchemylvl40");
    const isalchemylvl50 = getBool("isalchemylvl50");

    const hasi1c1 = getBool("hasi1c1");
    const hasi2c1 = getBool("hasi2c1");
    const hasi3c1 = getBool("hasi3c1");
    const hasi4c1 = getBool("hasi4c1");
    const hasi5c1 = getBool("hasi5c1");
    const hasi6c1 = getBool("hasi6c1");

    const hasi1c2 = getBool("hasi1c2");
    const hasi2c2 = getBool("hasi2c2");
    const hasi3c2 = getBool("hasi3c2");
    const hasi4c2 = getBool("hasi4c2");
    const hasi5c2 = getBool("hasi5c2");
    const hasi6c2 = getBool("hasi6c2");
    const hasi7c2 = getBool("hasi7c2");
    const hasi8c2 = getBool("hasi8c2");

    const powerEffect = getBool("powerEffect");

    const quest1Progress1 = getBool("quest1Progress1");
    const quest1Progress2 = getBool("quest1Progress2");
    const quest1Progress3 = getBool("quest1Progress3");
    const quest1Progress4 = getBool("quest1Progress4");
    const mission1Complete = getBool("mission1Complete");

    const quest4Progress1 = getBool("quest4Progress1");
    const quest4Progress2 = getBool("quest4Progress2");
    const mission4Complete = getBool("mission4Complete");

     const quest5Progress1 = getBool("quest5Progress1");
    const quest5Progress2 = getBool("quest5Progress2");
    const mission5Complete = getBool("mission5Complete");

    const quest2Progress1 = getBool("quest2Progress1");
    const quest2Progress2 = getBool("quest2Progress2");
    const quest2Progress3 = getBool("quest2Progress3");
    const quest2Progress4 = getBool("quest2Progress4");
    const quest2Progress5 = getBool("quest2Progress5");
    const quest2Progress6 = getBool("quest2Progress6");
    const mission2Complete = getBool("mission2Complete");

    const quest3Progress1 = getBool("quest3Progress1");
    const quest3Progress2 = getBool("quest3Progress2");
    const quest3Progress3 = getBool("quest3Progress3");
    const quest3Progress4 = getBool("quest3Progress4");
    const quest3Progress5 = getBool("quest3Progress5");
    const mission3Complete = getBool("mission3Complete");

    const quest9Progress1 = getBool("quest9Progress1");
    const mission9Complete = getBool("mission9Complete");

    const quest10Progress1 = getBool("quest10Progress1");
    const mission10Complete = getBool("mission10Complete");

    const quest11Progress1 = getBool("quest11Progress1");
    const mission11Complete = getBool("mission11Complete");

    const progressFlag = getBool("progressFlag");
    const progressFlag1 = getBool("progressFlag1");
    const progressFlag2 = getBool("progressFlag2");
    const progressFlag3 = getBool("progressFlag3");
    const progressFlag4 = getBool("progressFlag4");

    //////////////////////////////////////////////
    //////////////////////////////////////////////
    //////////////////////////////////////////////
    //////////////////////////////////////////////
  
      console.log('Progress loaded: FishingLevel = ' + fishinglvl);
      console.log('Progress loaded: FishingXp = ' + fishingxp);
      console.log('Progress loaded: AlchemyLevel = ' + alchemylvl);
      console.log('Progress loaded: AlchemyXp = ' + alchemyxp);
      console.log('Progress loaded: MusicLevel = ' + musiclvl);
      console.log('Progress loaded: MusicXp = ' + musicxp);
      console.log('Progress loaded: Stamina = ' + stamina);
    
       console.log('Progress loaded: Fishing10 = ' + isfishinglvl5);
       console.log('Progress loaded: Fishing10 = ' + isfishinglvl10);
       console.log('Progress loaded: Fishing15 = ' + isfishinglvl15);
       console.log('Progress loaded: Fishing20 = ' + isfishinglvl20);
       console.log('Progress loaded: Fishing30 = ' + isfishinglvl30);
       console.log('Progress loaded: Fishing40 = ' + isfishinglvl40);
       console.log('Progress loaded: Fishing50 = ' + isfishinglvl50);

       console.log('Progress loaded: Alchemy10 = ' + isalchemylvl5);
       console.log('Progress loaded: Alchemy10 = ' + isalchemylvl10);
       console.log('Progress loaded: Alchemy15 = ' + isalchemylvl15);
       console.log('Progress loaded: Alchemy20 = ' + isalchemylvl20);
       console.log('Progress loaded: Alchemy30 = ' + isalchemylvl30);
       console.log('Progress loaded: Alchemy40 = ' + isalchemylvl40);
       console.log('Progress loaded: Alchemy50 = ' + isalchemylvl50);

       console.log('Progress loaded: hasi1c1 = ' + hasi1c1);
       console.log('Progress loaded: hasi2c1 = ' + hasi2c1);
       console.log('Progress loaded: hasi3c1 = ' + hasi3c1);
       console.log('Progress loaded: hasi4c1 = ' + hasi4c1);
       console.log('Progress loaded: hasi5c1 = ' + hasi5c1);
       console.log('Progress loaded: hasi6c1 = ' + hasi6c1);

       console.log('Progress loaded: hasi1c2 = ' + hasi1c2);
       console.log('Progress loaded: hasi2c2 = ' + hasi2c2);
       console.log('Progress loaded: hasi3c2 = ' + hasi3c2);
       console.log('Progress loaded: hasi4c2 = ' + hasi4c2);
       console.log('Progress loaded: hasi5c2 = ' + hasi5c2);
       console.log('Progress loaded: hasi6c2 = ' + hasi6c2);
       console.log('Progress loaded: hasi7c2 = ' + hasi7c2);
       console.log('Progress loaded: hasi8c2 = ' + hasi8c2);

       console.log('Progress loaded: powerEffect = ' + powerEffect);

       console.log('Progress loaded: quest1Progress1 = ' + quest1Progress1);
       console.log('Progress loaded: quest1Progress2 = ' + quest1Progress2);
       console.log('Progress loaded: quest1Progress3 = ' + quest1Progress3);
       console.log('Progress loaded: quest1Progress4 = ' + quest1Progress4);
       console.log('Progress loaded: mission1Complete = ' + mission1Complete);

       console.log('Progress loaded: quest4Progress1 = ' + quest4Progress1);
       console.log('Progress loaded: quest4Progress2 = ' + quest4Progress2);
       console.log('Progress loaded: mission4Complete = ' + mission4Complete);

       console.log('Progress loaded: quest5Progress1 = ' + quest5Progress1);
       console.log('Progress loaded: quest5Progress2 = ' + quest5Progress2);
       console.log('Progress loaded: mission5Complete = ' + mission5Complete);

       console.log('Progress loaded: quest2Progress1 = ' + quest2Progress1);
       console.log('Progress loaded: quest2Progress2 = ' + quest2Progress2);
       console.log('Progress loaded: quest2Progress3 = ' + quest2Progress3);
       console.log('Progress loaded: quest2Progress4 = ' + quest2Progress4);
       console.log('Progress loaded: quest2Progress5 = ' + quest2Progress5);
       console.log('Progress loaded: quest2Progress6 = ' + quest2Progress6);
       console.log('Progress loaded: mission2Complete = ' + mission2Complete);

       console.log('Progress loaded: quest3Progress1 = ' + quest3Progress1);
       console.log('Progress loaded: quest3Progress2 = ' + quest3Progress2);
       console.log('Progress loaded: quest3Progress3 = ' + quest3Progress3);
       console.log('Progress loaded: quest3Progress4 = ' + quest3Progress4);
       console.log('Progress loaded: quest3Progress5 = ' + quest3Progress5);
       console.log('Progress loaded: mission3Complete = ' + mission3Complete);

       console.log('Progress loaded: quest9Progress1 = ' + quest9Progress1);
       console.log('Progress loaded: mission9Complete = ' + mission9Complete);

       console.log('Progress loaded: quest10Progress1 = ' + quest10Progress1);
       console.log('Progress loaded: mission10Complete = ' + mission10Complete);

       console.log('Progress loaded: quest11Progress1 = ' + quest11Progress1);
       console.log('Progress loaded: mission11Complete = ' + mission11Complete);

       console.log('Progress loaded: progressFlag = ' + progressFlag);
       console.log('Progress loaded: progressFlag1 = ' + progressFlag1);
       console.log('Progress loaded: progressFlag2 = ' + progressFlag2);
       console.log('Progress loaded: progressFlag3 = ' + progressFlag3);
       console.log('Progress loaded: progressFlag4 = ' + progressFlag4);
     
   
    } 
  
  
function saveGame() {
  const hero = window.currentMap.gameObjects.hero;

  const data = {
    map: window.currentMap.id, // 👈 precisa existir!
    x: hero.x,
    y: hero.y,
    direction: hero.direction
  };

  localStorage.setItem("saveGame", JSON.stringify(data));
}


(function(){
        loadProgress();   // carrega nível, stamina, XP etc.
    loadInventory();  // preenche 'inv' com instâncias
    loadStorage();    // preenche 'storage' com instâncias
    restorePowerEffect();
    restoreChillEffect();
    restoreWealthEffect()


   
    setTimeout(()=>{
        console.log("2️⃣ depois de 1s:", inv);
    },1000);
   // renderInventoryUI(); // função que monta os itens visuais
    const overworld = new Overworld({
        element:document.querySelector(".game-container")

    });


    overworld.init();

})();


