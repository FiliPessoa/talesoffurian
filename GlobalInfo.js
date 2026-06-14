//waitForGameReady(),

window.gameReady = false;
window.userId = 'Finolis';
window.gameReady = true;

window.progressFlag = getBool("progressFlag");
window.progressFlag1 = getBool("progressFlag1");
window.progressFlag2 = getBool("progressFlag2");
window.progressFlag3 = getBool("progressFlag3");
window.progressFlag4 = getBool("progressFlag4");

let inv = window.inv || [];
window.inv = inv;
let storage = window.storage || [];
window.storage = storage;  // Banco
let Tom = 0 || 0;   
let BPM = 0 || 98; 
let sampleDuration = 0 || 1.224;  
let totalAmount = 0; // Dinheiro
let alchemyxp =parseInt(localStorage.getItem('alchemyXp'))||0;
let alchemylvl =parseInt(localStorage.getItem('alchemyLevel'))||1;;
let musicxp =parseInt(localStorage.getItem('musicXp'))||0;
let musiclvl =parseInt(localStorage.getItem('musicLevel'))||1;
let fishingxp =parseInt(localStorage.getItem('fishingXp'))||0;
let fishinglvl =parseInt(localStorage.getItem('fishingLevel'))||1;
let stamina =parseInt(localStorage.getItem('Stamina'))||1000;  //Stamina
let totalxp=alchemyxp+musicxp+fishingxp;     // Xp


let quest1Progress1 = getBool("quest1Progress1");
let quest1Progress2 = getBool("quest1Progress2");
let quest1Progress3 = getBool("quest1Progress3");
let quest1Progress4 = getBool("quest1Progress4");
let mission1Complete = getBool("mission1Complete");

let quest4Progress1 = getBool("quest4Progress1");
let quest4Progress2 = getBool("quest4Progress2");
let mission4Complete = getBool("mission4Complete");

let quest3Progress1 = getBool("quest3Progress1")
let quest3Progress2 = getBool("quest3Progress2")
let quest3Progress3 = getBool("quest3Progress3")
let quest3Progress4 = getBool("quest3Progress4")
let quest3Progress5 = getBool("quest3Progress5")
let mission3Complete = getBool("mission3Complete");

let quest5Progress1 = getBool("quest5Progress1")
let quest5Progress2 = getBool("quest5Progress2")
let mission5Complete = getBool("mission5Complete");

let quest2Progress1 = getBool("quest2Progress1");
let quest2Progress2 = getBool("quest2Progress2");
let quest2Progress3 = getBool("quest2Progress3");
let quest2Progress4 = getBool("quest2Progress4");
let quest2Progress5 = getBool("quest2Progress5");
let quest2Progress6 = getBool("quest2Progress6");
let mission2Complete = getBool("mission2Complete");

let quest9Progress1 = getBool("quest9Progress1")
let mission9Complete = getBool("mission9Complete");

let quest10Progress1 = getBool("quest10Progress1")
let mission10Complete = getBool("mission10Complete");

let quest11Progress1 = getBool("quest11Progress1")
let mission11Complete = getBool("mission11Complete");

let quest12Progress1 = getBool("quest12Progress1")
let mission12Complete = getBool("mission12Complete");

let quest16Progress1 = getBool("quest16Progress1")
let mission16Complete = getBool("mission16Complete");

let quest17Progress1 = getBool("quest17Progress1")
let mission17Complete = getBool("mission17Complete");

let quest18Progress1 = getBool("quest18Progress1")
let mission18Complete = getBool("mission18Complete");

let quest19Progress1 = getBool("quest19Progress1")
let mission19Complete = getBool("mission19Complete");



 const GlobalInfo = {
  userId: null,
  loaded: false,
};

 async function loadGlobalInfo() {

  // simula login / carregamento
  const savedUser = localStorage.getItem("userId");

  if (savedUser) {
    GlobalInfo.userId = savedUser;
  } else {
    GlobalInfo.userId = "Finolis"; // temporário
    localStorage.setItem("userId", GlobalInfo.userId);
  }

  GlobalInfo.loaded = true;

  console.log("GlobalInfo carregado:", GlobalInfo.userId);
}


function updateBackButton() {
    const button = document.getElementById("backBtn");

    if (!button) return;

    button.disabled = uiStack.length === 0;
}

function updateActionButton() {
    const button = document.getElementById("acccct");

    if (!button) return;

    const topUI = getTopUI();

    button.disabled = !(topUI && topUI.confirm);
}


const uiStack = [];



function pushUI(ui) {
  uiStack.push(ui);
   // const textBox = uiStack.find(u => u instanceof TextMessageMinima);

   // if (textBox) {
   //     bringToTop(textBox);
   // }
       updateBackButton();
        updateActionButton();
}

function removeUI(instance) {
  const index = uiStack.indexOf(instance);
  if (index !== -1) {
    uiStack.splice(index, 1);
  }
     updateActionButton();
     updateBackButton();
}



function getTopUI() {
  return uiStack[uiStack.length - 1];
}



function bringToTop(instance) {
    const index = uiStack.indexOf(instance);
    if (index === -1) return;

    uiStack.splice(index, 1);
    uiStack.push(instance);
}



// let locationAtualX = 50;
// let locationAtualY = 50;
// let locationSalvaX = utils.withGrid(38); 
// let locationSalvaY = utils.withGrid(38);


/////////////////////////////


// Example usage:

/////////////////////////////////

function saveInventory() {
    const invData = inv.map(item => item.toJSON()); // pega todas as instâncias
    localStorage.setItem("inventario", JSON.stringify(invData));
    console.log("Inventário salvo!");
}

function saveStorage() {
    const storageData = storage.map(item => item.toJSON());

    localStorage.setItem("storage", JSON.stringify(storageData));
    console.log("Banco salvo!");
}

function updateTom(tomNovo) {
    Tom = tomNovo;
    console.log("tomInternacional",Tom)
  }





function updateTotalAmount(newAmount) {
    totalAmount = newAmount;
  }
  function updateMusicxp(newmusicxp) {
    musicxp = musicxp + (newmusicxp * window.modificarDeSabedoria);
    updateMusicLvl()
    saveMusicLvlProgress(musiclvl)
    saveMusicXpProgress(musicxp)
  }
  function updateAlchemyxp(newalchemyxp) {
    alchemyxp = alchemyxp + (newalchemyxp * window.modificarDeSabedoria);
    updateAlchemyLvl()
    saveAlchemyLvlProgress(alchemylvl)
    saveAlchemyXpProgress(alchemyxp)
  }
  function updateFishingxp(newFishingxp) {
    fishingxp = fishingxp + (newFishingxp * window.modificarDeSabedoria);
    updateFishingLvl()
    saveFishingLvlProgress(fishinglvl)
    saveFishingXpProgress(fishingxp)
  }
 
function addMoney(newPrice){
     let hasMoney = inv.some(object => object.id === "moeda");
     let invMoney = hasMoney ? inv.findIndex((object) => object.id === "moeda"): "";
    const invprice =  hasMoney ? inv[invMoney].price : "";
    if(hasMoney == true){
       
    
        let removedOne = false;       
 inv = inv.filter(object => {
    if (object.id === "moeda" && !removedOne) {
      removedOne = true;
     
      
      return false; 
    }
   
    return true;
    
  }
);
const moeda = new Moeda(invprice+newPrice);
inv.push(moeda);  
    }else{
      inv.push (new Moeda(newPrice))
    }
}

  function updateStamina(newStamina) {

    stamina = stamina + (newStamina * window.modificarDeTranquilidade);
    saveStamina(stamina)
  }

function showFloatText(text, x, y, color = "white") {

  const el = document.createElement("div");
  el.className = "float-text";
  el.textContent = text;

  el.style.left = x + (Math.random()*20-10) + "px";
  el.style.top = y + "px";
  el.style.color = color;

  document.querySelector(".game-container").appendChild(el);

  setTimeout(() => el.remove(), 1000);
}


window.activeHelps = {};

function showFloatHelp({
  id,
  text,
  x,
  y,
  color = "white",
  width,
  repeat = 7000,
  duration = 3000,
  firstDelay = repeat - 1500,
}) {

  if (window.activeHelps[id]) return;

  const container = document.querySelector(".game-container");

  function spawnHelp() {
    const el = document.createElement("div");
    el.className = "help-text";
    el.textContent = text;

    el.style.left = x + (Math.random()*20-10) + "px";
    el.style.top = y + "px";
    el.style.color = color;
    el.style.width = width + "px";

    container.appendChild(el);

    window.activeHelps[id].removeTimer = setTimeout(() => {
  el.remove();
}, duration);

    window.activeHelps[id].element = el;
  }

  window.activeHelps[id] = {
  timer: null,
  starter: null,
  removeTimer: null,
  element: null
};


  window.activeHelps[id].starter = setTimeout(() => {

    spawnHelp();

    // repetições normais
    window.activeHelps[id].timer =
      setInterval(spawnHelp, repeat);

  }, firstDelay);
}

function stopFloatHelp(id) {
  const help = window.activeHelps[id];
  if (!help) return;

  clearTimeout(help.starter);
  clearInterval(help.timer);
  clearTimeout(help.removeTimer);

  help.element?.remove();

  delete window.activeHelps[id];
}
 

  this.actionListener = new KeyPressListener("KeyT", () => {

      const teleport = new TeletransporteMenu({
        onComplete: () => console.log('closed'),
    });

    teleport.init(document.querySelector(".game-container"));
/*
    this.map.overworld.startMap(window.OverworldMaps[this.map]);
        resolve();
        let theMap = this.map
        console.log(theMap)*/

});
  this.actionListener = new KeyPressListener("KeyV", () => {

       const top = getTopUI();

    if (top && top.blocksGameplay) return;

    const existingInventory = uiStack.find(ui => ui instanceof Inventory);

    if (existingInventory) {
      const ony = uiStack.find(ui => ui instanceof ItemBox);
    if (ony) ony.done();
        existingInventory.done(); // fecha
         
        return; // 🔥 PARA AQUI
       
    }

  const violao = new Violaoz({
  importedSequence: disquete1Info.asas
});

violao.init(document.querySelector(".game-container"));
});
    


  this.actionListener = new KeyPressListener("KeyI", () => {

       const top = getTopUI();

    if (top && top.blocksGameplay) return;

    const existingInventory = uiStack.find(ui => ui instanceof Inventory);

    if (existingInventory) {
      const ony = uiStack.find(ui => ui instanceof ItemBox);
    if (ony) ony.done();
        existingInventory.done(); // fecha
         
        return; // 🔥 PARA AQUI
       
    }

    const inventory = new Inventory({
        onComplete: () => console.log('closed'),
    });

    inventory.init(document.querySelector(".game-container"));
});


     this.actionListener = new KeyPressListener("KeyL", () => {

        const top = getTopUI();

    if (top && top.blocksGameplay) return;

    const existingSkillMenu = uiStack.find(ui => ui instanceof MainLevelMenu);

    if (existingSkillMenu) {
        existingSkillMenu.done(); // fecha
        return; // 🔥 PARA AQUI
    }
        const skillMenu = new MainLevelMenu({
            onComplete: () => console.log('closed'),
            
        })
        skillMenu.init( document.querySelector(".game-container"));



     })
    this.actionListener = new KeyPressListener("KeyM", () => {
       const top = getTopUI();

    if (top && top.blocksGameplay) return;

    const existingBasicInfo = uiStack.find(ui => ui instanceof BasicInfo);

    if (existingBasicInfo) {
        existingBasicInfo.done(); // fecha
        const omy = uiStack.find(ui => ui instanceof MiniMap);
    if (omy) omy.done();
    const oezy = uiStack.find(ui => ui instanceof LevelInfo);
    if (oezy) oezy.done();
        return; // 🔥 PARA AQUI
    }

        const consoleLog = new BasicInfo({
            onComplete: () => console.log('closed'),
            
        })
        consoleLog.init( document.querySelector(".game-container"));

        const map = new MiniMap({
            onComplete: () => console.log('closed'),
            
        })
        map.init( document.querySelector(".game-container"));
         const lvlInfo = new LevelInfo({
            onComplete: () => console.log('closed'),
            
        })
        lvlInfo.init( document.querySelector(".game-container"));
     })
     this.actionListener = new KeyPressListener("KeyO", () => {
     console.log(totalAmount)
     console.log(fishingxp)
     console.log(musicxp)
     console.log(alchemyxp)
     console.log(stamina)
     })
     this.actionListener = new KeyPressListener("KeyJ", () => {
      const top = getTopUI();

    if (top && top.blocksGameplay) return;

    const existingMergeBox = uiStack.find(ui => ui instanceof MergeBox);

    if (existingMergeBox) {
        existingMergeBox.done(); // fecha
        return; // 🔥 PARA AQUI
    }
        const mergeBox = new MergeBox({
            text:"Misturar",
            onComplete: () => console.log('closed')
        })
        mergeBox.init( document.querySelector(".game-container"));
     })
     this.actionListener = new KeyPressListener("KeyF", () => {
const top = getTopUI();

    if (top && top.blocksGameplay) return;

    const existingManualFishing = uiStack.find(ui => ui instanceof FishingMenu);

    if (existingManualFishing) {
        existingManualFishing.done(); // fecha
        return; // 🔥 PARA AQUI
    }
      const manualFishing = new TextMessageWImage({
          text:"Misturar",
          src:'image/peixe/peixe50.png',
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
   })
   this.actionListener = new KeyPressListener("KeyA", () => {
const top = getTopUI();

    if (top && top.blocksGameplay) return;

    const existingManualAlchemy = uiStack.find(ui => ui instanceof ManualAlchemy);

    if (existingManualAlchemy) {
        existingManualAlchemy.done(); // fecha
        return; // 🔥 PARA AQUI
    }
    const manualAlchemy = new ManualAlchemy({
        text:"Misturar",
        onComplete: () => console.log('closed')
    })
    manualAlchemy.init( document.querySelector(".game-container"));
 })

    this.actionListener = new KeyPressListener("KeyE", () => {
const top = getTopUI();

    if (top && top.blocksGameplay) return;

    const existingManualAlchemy = uiStack.find(ui => ui instanceof Cifras);

    if (existingManualAlchemy) {
        existingManualAlchemy.done(); // fecha
        return; // 🔥 PARA AQUI
    }
    const primeiraCifra = cifrasProntas[1];
    const manualAlchemy = new Cifras({
         cifraObj: primeiraCifra,
        onComplete: () => console.log('closed')
    })
    manualAlchemy.init( document.querySelector(".game-container"));
 })


this.actionListener = new KeyPressListener("KeyC", () => {

  const top = getTopUI();

    if (top && top.blocksGameplay) return;

    const existingCollectionMenu = uiStack.find(ui => ui instanceof CollectionMenu);

    if (existingCollectionMenu) {
        existingCollectionMenu.done(); // fecha
        return; // 🔥 PARA AQUI
    }

  const collectMenu = new CollectionMenu({
      text:"Misturar",
      onComplete: () => console.log('closed')
  })
  collectMenu.init( document.querySelector(".game-container"));
})


 this.actionListener = new KeyPressListener("KeyQ", () => {
       const top = getTopUI();

    if (top && top.blocksGameplay) return;

      if(mission1Complete==false && mission3Complete==false && mission2Complete==false) {

    const existingquestMenu = uiStack.find(ui => ui instanceof  QuestAprendendoAPescar);

    if (existingquestMenu) {
        existingquestMenu.done(); // fecha
        return; // 🔥 PARA AQUI
    }

     const quest1 = new QuestAprendendoAPescar({
     // text:"Misturar",
      onComplete: () => console.log('closed')
  })
  quest1.init( document.querySelector(".game-container"));
    }

      if(mission1Complete==true && mission3Complete==false && mission2Complete==false) {

    const existingquestMenu = uiStack.find(ui => ui instanceof  QuestIntroduçãoAlquimia);

    if (existingquestMenu) {
        existingquestMenu.done(); // fecha
        return; // 🔥 PARA AQUI
    }

     const quest1 = new QuestIntroduçãoAlquimia({
     // text:"Misturar",
      onComplete: () => console.log('closed')
  })
  quest1.init( document.querySelector(".game-container"));
    }

     if(mission1Complete==true && mission3Complete==true && mission2Complete==false) {

    const existingquestMenu = uiStack.find(ui => ui instanceof  QuestFazerPife);

    if (existingquestMenu) {
        existingquestMenu.done(); // fecha
        return; // 🔥 PARA AQUI
    }

     const quest1 = new QuestFazerPife({
     // text:"Misturar",
      onComplete: () => console.log('closed')
  })
  quest1.init( document.querySelector(".game-container"));
    }

    if(mission1Complete==true && mission2Complete==true && mission3Complete==true) {

    const existingquestMenu = uiStack.find(ui => ui instanceof  QuestMenu);

    if (existingquestMenu) {
        existingquestMenu.done(); // fecha
        return; // 🔥 PARA AQUI
    }

     const questMenu = new QuestMenu({
     // text:"Misturar",
      onComplete: () => console.log('closed')
  })
  questMenu.init( document.querySelector(".game-container"));
    }
   
    //    const map = new Map({
         //markers: [[120, 120],[120, 105],[150, 130],[189, 159]],  // pontos de pesca
       //  markers: [[90, 104]], // minhoca
       //  markers: [[65, 104]], // fruto vermelho
       //  markers: [[90, 120]], // vara
     //       onComplete: () => console.log('closed'),

            
     //   })
      //  map.init( document.querySelector(".game-container"));
     })

 

     function updateFishingLvl() {
      if(fishingxp<83){
        fishinglvl=1     
      } if(fishingxp >=83 && fishingxp<174){
        fishinglvl=2
      }if(fishingxp >=174&& fishingxp<276){
        fishinglvl=3
      }if(fishingxp >=276&& fishingxp<388){
        fishinglvl=4
      }if(fishingxp >=388&& fishingxp<512){
        fishinglvl=5
        isfishinglvl5 = true
        localStorage.setItem('isfishinglvl5', isfishinglvl5);
      }if(fishingxp >=512&& fishingxp<650){
        fishinglvl=6
      }if(fishingxp >=650&& fishingxp<801){
        fishinglvl=7
      }if(fishingxp >=801&& fishingxp<969){
        fishinglvl=8
      }if(fishingxp >=969&& fishingxp<1154){
        fishinglvl=9
      }if(fishingxp >=1154&& fishingxp<1358){
        fishinglvl=10
        isfishinglvl10 = true
        localStorage.setItem('isfishinglvl10', isfishinglvl10);
      }if(fishingxp >=1358&& fishingxp<1584){
        fishinglvl=11
      }if(fishingxp >=1584&& fishingxp<1833){
        fishinglvl=12
      }if(fishingxp >=1833&& fishingxp<2107){
        fishinglvl=13
      }if(fishingxp >=2107&& fishingxp<2411){
        fishinglvl=14
      }if(fishingxp >=2411&& fishingxp<2746){
        fishinglvl=15
        isfishinglvl15 = true
        localStorage.setItem('isfishinglvl15', isfishinglvl15);
      }if(fishingxp >=2746&& fishingxp<3115){
        fishinglvl=16
      }if(fishingxp >=3115&& fishingxp<3523){
        fishinglvl=17
      }if(fishingxp >=3523&& fishingxp<3973){
        fishinglvl=18
      }if(fishingxp >=3973&& fishingxp<4470){
        fishinglvl=19
      }if(fishingxp >=4470&& fishingxp<5018){
        fishinglvl=20
        isfishinglvl20 = true
        localStorage.setItem('isfishinglvl20', isfishinglvl20);
      }if(fishingxp >=5018&& fishingxp<5624){
        fishinglvl=21
      }if(fishingxp >=5624&& fishingxp<6291){
        fishinglvl=22
      }if(fishingxp >=6291&& fishingxp<7028){
        fishinglvl=23
      }if(fishingxp >=7028&& fishingxp<7842){
        fishinglvl=24
      }if(fishingxp >=7842&& fishingxp<8740){
        fishinglvl=25
      }if(fishingxp >=8740&& fishingxp<9730){
        fishinglvl=26
      }if(fishingxp >=9730&& fishingxp<10824){
        fishinglvl=27
      }if(fishingxp >=10824&& fishingxp<12031){
        fishinglvl=28
      }if(fishingxp >=12031&& fishingxp<13363){
        fishinglvl=29
      }if(fishingxp >=13363&& fishingxp<14833){
        fishinglvl=30
        isfishinglvl30 = true
        localStorage.setItem('isfishinglvl30', isfishinglvl30);
      }if(fishingxp >=14833&& fishingxp<16456){
        fishinglvl=31
      }if(fishingxp >=16456&& fishingxp<18247){
        fishinglvl=32
      }if(fishingxp >=18247&& fishingxp<20224){
        fishinglvl=33
      }if(fishingxp >=20224&& fishingxp<22406){
        fishinglvl=34
      }if(fishingxp >=22406&& fishingxp<24815){
        fishinglvl=35
      }if(fishingxp >=24815&& fishingxp<27473){
        fishinglvl=36
      }if(fishingxp >=27473&& fishingxp<30408){
        fishinglvl=37
      }if(fishingxp >=30408&& fishingxp<33648){
        fishinglvl=38
      }if(fishingxp >=33648&& fishingxp<37224){
        fishinglvl=39
      }if(fishingxp >=37224&& fishingxp<41171){
        fishinglvl=40
        isfishinglvl40 = true
        localStorage.setItem('isfishinglvl40', isfishinglvl40);
      }if(fishingxp >=41171&& fishingxp<45529){
        fishinglvl=41
      }if(fishingxp >=45529&& fishingxp<50339){
        fishinglvl=42
      }if(fishingxp >=50339&& fishingxp<55649){
        fishinglvl=43
      }if(fishingxp >=55649&& fishingxp<61983){
        fishinglvl=44
      }if(fishingxp >=61983&& fishingxp<67983){
        fishinglvl=45
      }if(fishingxp >=67983&& fishingxp<75127){
        fishinglvl=46
      }if(fishingxp >=75127&& fishingxp<83014){
        fishinglvl=47
      }if(fishingxp >=83014&& fishingxp<91721){
        fishinglvl=48
      }if(fishingxp >=91721&& fishingxp<101333){
        fishinglvl=49
      }if(fishingxp >=101333&& fishingxp<111945){
        fishinglvl=50
        isfishinglvl50 = true
        localStorage.setItem('isfishinglvl50', isfishinglvl50);
      }    

  }



  function updateAlchemyLvl() {
    if(alchemyxp<83){
      alchemylvl=1
    } if(alchemyxp >=83 && alchemyxp<174){
      alchemylvl=2
    }if(alchemyxp >=174&& alchemyxp<276){
      alchemylvl=3
    }if(alchemyxp >=276&& alchemyxp<388){
      alchemylvl=4
    }if(alchemyxp >=388&& alchemyxp<512){
      alchemylvl=5
      isalchemylvl5 = true
      localStorage.setItem('isalchemylvl5', isalchemylvl5);
    }if(alchemyxp >=512&& alchemyxp<650){
      alchemylvl=6
    }if(alchemyxp >=650&& alchemyxp<801){
      alchemylvl=7
    }if(alchemyxp >=801&& alchemyxp<969){
      alchemylvl=8
    }if(alchemyxp >=969&& alchemyxp<1154){
      alchemylvl=9
    }if(alchemyxp >=1154&& alchemyxp<1358){
      alchemylvl=10
      isalchemylvl10 = true
      localStorage.setItem('isalchemylvl10', isalchemylvl10);
    }if(alchemyxp >=1358&& alchemyxp<1584){
      alchemylvl=11
    }if(alchemyxp >=1584&& alchemyxp<1833){
      alchemylvl=12
    }if(alchemyxp >=1833&& alchemyxp<2107){
      alchemylvl=13
    }if(alchemyxp >=2107&& alchemyxp<2411){
      alchemylvl=14
    }if(alchemyxp >=2411&& alchemyxp<2746){
      alchemylvl=15
      isalchemylvl15 = true
      localStorage.setItem('isalchemylvl15', isalchemylvl15);
    }if(alchemyxp >=2746&& alchemyxp<3115){
      alchemylvl=16
    }if(alchemyxp >=3115&& alchemyxp<3523){
      alchemylvl=17
    }if(alchemyxp >=3523&& alchemyxp<3973){
      alchemylvl=18
    }if(alchemyxp >=3973&& alchemyxp<4470){
      alchemylvl=19
    }if(alchemyxp >=4470&& alchemyxp<5018){
      alchemylvl=20
      isalchemylvl20 = true
      localStorage.setItem('isalchemylvl20', isalchemylvl20);
    }if(alchemyxp >=5018&& alchemyxp<5624){
      alchemylvl=21
    }if(alchemyxp >=5624&& alchemyxp<6291){
      alchemylvl=22
    }if(alchemyxp >=6291&& alchemyxp<7028){
      alchemylvl=23
    }if(alchemyxp >=7028&& alchemyxp<7842){
      alchemylvl=24
    }if(alchemyxp >=7842&& alchemyxp<8740){
      alchemylvl=25
    }if(alchemyxp >=8740&& alchemyxp<9730){
      alchemylvl=26
    }if(alchemyxp >=9730&& alchemyxp<10824){
      alchemylvl=27
    }if(alchemyxp >=10824&& alchemyxp<12031){
      alchemylvl=28
    }if(alchemyxp >=12031&& alchemyxp<13363){
      alchemylvl=29
    }if(alchemyxp >=13363&& alchemyxp<14833){
      alchemylvl=30
      isalchemylv30 = true
      localStorage.setItem('isalchemylvl30', isalchemylvl30);
    }if(alchemyxp >=14833&& alchemyxp<16456){
      alchemylvl=31
    }if(alchemyxp >=16456&& alchemyxp<18247){
      alchemylvl=32
    }if(alchemyxp >=18247&& alchemyxp<20224){
      alchemylvl=33
    }if(alchemyxp >=20224&& alchemyxp<22406){
      alchemylvl=34
    }if(alchemyxp >=22406&& alchemyxp<24815){
      alchemylvl=35
    }if(alchemyxp >=24815&& alchemyxp<27473){
      alchemylvl=36
    }if(alchemyxp >=27473&& alchemyxp<30408){
      alchemylvl=37
    }if(alchemyxp >=30408&& alchemyxp<33648){
      alchemylvl=38
    }if(alchemyxp >=33648&& alchemyxp<37224){
      alchemylvl=39
    }if(alchemyxp >=37224&& alchemyxp<41171){
      alchemylvl=40
      isalchemylvl40 = true
      localStorage.setItem('isalchemylvl40', isalchemylvl40);
    }if(alchemyxp >=41171&& alchemyxp<45529){
      alchemylvl=41
    }if(alchemyxp >=45529&& alchemyxp<50339){
      alchemylvl=42
    }if(alchemyxp >=50339&& alchemyxp<55649){
      alchemylvl=43
    }if(alchemyxp >=55649&& alchemyxp<61983){
      alchemylvl=44
    }if(alchemyxp >=61983&& alchemyxp<67983){
      alchemylvl=45
    }if(alchemyxp >=67983&& alchemyxp<75127){
      alchemylvl=46
    }if(alchemyxp >=75127&& alchemyxp<83014){
      alchemylvl=47
    }if(alchemyxp >=83014&& alchemyxp<91721){
      alchemylvl=48
    }if(alchemyxp >=91721&& alchemyxp<101333){
      alchemylvl=49
    }if(alchemyxp >=101333&& alchemyxp<111945){
      alchemylvl=50
      isalchemylvl50 = true
      localStorage.setItem('isalchemylvl50', isalchemylvl50);
    }
  }
  function updateMusicLvl() {
    if(musicxp<83){
      musiclvl=1
    } if(musicxp >=83 && musicxp<174){
      musiclvl=2
    }if(musicxp >=174&& musicxp<276){
      musiclvl=3
    }if(musicxp >=276&& musicxp<388){
      musiclvl=4
    }if(musicxp >=388&& musicxp<512){
      musiclvl=5
      ismusiclvl5 = true
      localStorage.setItem('ismusiclvl5', ismusiclvl5);
    }if(musicxp >=512&& musicxp<650){
      musiclvl=6
    }if(musicxp >=650&& musicxp<801){
      musiclvl=7
    }if(musicxp >=801&& musicxp<969){
      musiclvl=8
    }if(musicxp >=969&& musicxp<1154){
      musiclvl=9
    }if(musicxp >=1154&& musicxp<1358){
      musiclvl=10
      ismusiclvl10 = true
      localStorage.setItem('ismusiclvl10', ismusiclvl10);
    }if(musicxp >=1358&& musicxp<1584){
      musiclvl=11
    }if(musicxp >=1584&& musicxp<1833){
      musiclvl=12
    }if(musicxp >=1833&& musicxp<2107){
      musiclvl=13
    }if(musicxp >=2107&& musicxp<2411){
      musiclvl=14
    }if(musicxp >=2411&& musicxp<2746){
      musiclvl=15
      ismusiclvl15 = true
      localStorage.setItem('ismusiclvl15', ismusiclvl15);
    }if(musicxp >=2746&& musicxp<3115){
      musiclvl=16
    }if(musicxp >=3115&& musicxp<3523){
      musiclvl=17
    }if(musicxp >=3523&& musicxp<3973){
      musiclvl=18
    }if(musicxp >=3973&& musicxp<4470){
      musiclvl=19
    }if(musicxp >=4470&& musicxp<5018){
      musiclvl=20
      ismusiclvl20 = true
      localStorage.setItem('ismusiclvl20', ismusiclvl20);
    }if(musicxp >=5018&& musicxp<5624){
      musiclvl=21
    }if(musicxp >=5624&& musicxp<6291){
      musiclvl=22
    }if(musicxp >=6291&& musicxp<7028){
      musiclvl=23
    }if(musicxp >=7028&& musicxp<7842){
      musiclvl=24
    }if(musicxp >=7842&& musicxp<8740){
      musiclvl=25
    }if(musicxp >=8740&& musicxp<9730){
      musiclvl=26
    }if(musicxp >=9730&& musicxp<10824){
      musiclvl=27
    }if(musicxp >=10824&& musicxp<12031){
      musiclvl=28
    }if(musicxp >=12031&& musicxp<13363){
      musiclvl=29
    }if(musicxp >=13363&& musicxp<14833){
      musiclvl=30
      ismusiclvl30 = true
      localStorage.setItem('ismusiclvl30', ismusiclvl30);
    }if(musicxp >=14833&& musicxp<16456){
      musiclvl=31
    }if(musicxp >=16456&& musicxp<18247){
      musiclvl=32
    }if(musicxp >=18247&& musicxp<20224){
      musiclvl=33
    }if(musicxp >=20224&& musicxp<22406){
      musiclvl=34
    }if(musicxp >=22406&& musicxp<24815){
      musiclvl=35
    }if(musicxp >=24815&& musicxp<27473){
      musiclvl=36
    }if(musicxp >=27473&& musicxp<30408){
      musiclvl=37
    }if(musicxp >=30408&& musicxp<33648){
      musiclvl=38
    }if(musicxp >=33648&& musicxp<37224){
      musiclvl=39
    }if(musicxp >=37224&& musicxp<41171){
      musiclvl=40
      ismusiclvl40 = true
      localStorage.setItem('ismusiclvl40', ismusiclvl40);
    }if(musicxp >=41171&& musicxp<45529){
      musiclvl=41
    }if(musicxp >=45529&& musicxp<50339){
      musiclvl=42
    }if(musicxp >=50339&& musicxp<55649){
      musiclvl=43
    }if(musicxp >=55649&& musicxp<61983){
      musiclvl=44
    }if(musicxp >=61983&& musicxp<67983){
      musiclvl=45
    }if(musicxp >=67983&& musicxp<75127){
      musiclvl=46
    }if(musicxp >=75127&& musicxp<83014){
      musiclvl=47
    }if(musicxp >=83014&& musicxp<91721){
      musiclvl=48
    }if(musicxp >=91721&& musicxp<101333){
      musiclvl=49
    }if(musicxp >=101333&& musicxp<111945){
      musiclvl=50
      ismusiclvl50 = true
      localStorage.setItem('ismusiclvl50', ismusiclvl50);
    }
  }


document.addEventListener("keydown", (event) => {
    console.log("KEY:", event.code);
    console.log("STACK ATUAL:", uiStack.map(ui => ui.constructor.name));

    const topUI = getTopUI();
    console.log("TOP UI:", topUI?.constructor.name);

    if (!topUI) return;

    if (typeof topUI.handleInput === "function") {
        topUI.handleInput(event.code);
    }
});