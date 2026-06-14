class Overworld{
    constructor(config){
        this.element = config.element;
        this.canvas = this.element.querySelector(".game-canvas");
        this.ctx = this.canvas.getContext("2d");
        this.map = null;
        

    }
    startGameLoop() {
        const step = () => {
            
            this.ctx.clearRect(0,0,this.canvas.width, this.canvas.height);

            //estabilish the camera person
            const cameraPerson = this.map.gameObjects.hero;

            Object.values(this.map.gameObjects).forEach(object=>{
                object.update({
                    arrow: this.directionInput.direction,
                    map: this.map,
                })

            })

           this.map.drawLowerImage(this.ctx, cameraPerson);

            Object.values(this.map.gameObjects).sort((a,b)=>{
            //    return a.y - b.y;

            }).forEach(object=>{
                object.sprite.draw(this.ctx, cameraPerson);
            })
            this.map.drawUpperImage(this.ctx,cameraPerson);
            
            requestAnimationFrame(() => {
                step();
            })
        }
        step();
    }

    bindActionInput() {
        new KeyPressListener("Enter", () => {
            this.map.checkForActionCutscene()
        })
    }

    bindHeroPositionCheck() {
        document.addEventListener("PersonWalkingComplete", e => {
            if (e.detail.whoId === "hero") {
               this.map.checkForFutstepCutscene()
                 saveGame();
            }

        })
    }
    
   startMap(mapConfig, spawn=null) {

    this.map = new OverworldMap(mapConfig);

    // 👇 ESSENCIAL
    this.map.id = mapConfig.id;

    this.map.overworld = this;
    this.map.mountObjects();

    if (spawn) {
    const hero = this.map.gameObjects.hero;

// limpa posição antiga
this.map.removeWall(hero.x, hero.y);

// seta nova posição
hero.x = utils.withGrid(spawn.x);
hero.y = utils.withGrid(spawn.y);
hero.direction = spawn.direction || "down";

// registra nova posição corretamente
this.map.addWall(hero.x, hero.y);
    }

    window.currentMap = this.map;
    window.overworld = this;
}
//window.currentMap = map;

setupMobileControls(){

    bindButton("up", "up", this.directionInput);
    bindButton("down", "down", this.directionInput);
    bindButton("left", "left", this.directionInput);
    bindButton("right", "right", this.directionInput);

}
bindBackButton(){

    const button = document.getElementById("backBtn");

    const handler = (e)=>{
        e.preventDefault();

        const topUI = getTopUI();


         console.log("BACK");
    console.log("TOP:", topUI);
    console.log("STACK:", uiStack.map(x => x.constructor.name));

        if(topUI && topUI.done){
            topUI.done();
        }
    };

    button.addEventListener("click", handler);
    button.addEventListener("touchstart", handler);
}

bindActionButton(){

    const button = document.getElementById("acccct");

    const handler = (e)=>{
        e.preventDefault();

        const topUI = getTopUI();

        if(!topUI) return;

        if(topUI.confirm){
            topUI.confirm();
        }
    };

    button.addEventListener("click", handler);
    button.addEventListener("touchstart", handler);


}

bindInventoryButton() {

    const button = document.getElementById("inv");

    if (!button) return;

    const handler = (e) => {
        e.preventDefault();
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
    };

    button.addEventListener("click", handler);
    button.addEventListener("touchstart", handler);
}

bindMenuButton() {

    const button = document.getElementById("menu");

    if (!button) return;

    const handler = (e) => {
        e.preventDefault();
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
    };

    button.addEventListener("click", handler);
    button.addEventListener("touchstart", handler);
}

bindMissionButton() {

    const button = document.getElementById("mission");

    if (!button) return;

    const handler = (e) => {
        e.preventDefault();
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
  questMenu.init( document.querySelector(".game-container"));}
    };
      button.addEventListener("click", handler);
    button.addEventListener("touchstart", handler);
}

bindLevelButton() {

    const button = document.getElementById("levels");

    if (!button) return;

    const handler = (e) => {
        e.preventDefault();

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
    };
      button.addEventListener("click", handler);
    button.addEventListener("touchstart", handler);
}

bindMergeButton() {

    const button = document.getElementById("merge");

    if (!button) return;

    const handler = (e) => {
        e.preventDefault();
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
    };
      button.addEventListener("click", handler);
    button.addEventListener("touchstart", handler);
}
bindCollectionButton() {

    const button = document.getElementById("collection");

    if (!button) return;

    const handler = (e) => {
        e.preventDefault();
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
    };
      button.addEventListener("click", handler);
    button.addEventListener("touchstart", handler);
}

    init() {
    //localStorage.removeItem("saveGame");
    console.log("OverworldMaps:", window.OverworldMaps);
        const save = JSON.parse(localStorage.getItem("saveGame"));

console.log("SAVE:", save);

if (save) {
  console.log("MAPA BUSCADO:", save.map);
  console.log("MAPA EXISTE:", window.OverworldMaps[save.map]);
}

  if (save) {
    this.startMap(
      window.OverworldMaps[save.map],
      {
        x: save.x / 16,
        y: save.y / 16,
        direction: save.direction
      }
    );
  } else {
 this.startMap(window.OverworldMaps.World);
  }
   
  console.log("PORTA WALL?", window.overworld.map.walls["464,736"]);

        this.bindActionInput(); 
        this.bindHeroPositionCheck();

        this.directionInput = new DirectionInput();
        this.directionInput.init();  
        
             this.setupMobileControls(); // 👈 depois disso
             this.bindBackButton(); // 👈 AQUI
             this.bindActionButton();
             this.bindInventoryButton();
             this.bindMenuButton();
             this.bindMissionButton();
             this.bindLevelButton();
             this.bindMergeButton();
             this.bindCollectionButton();

        this.startGameLoop();


waitForGameReady().then(() => {
          this.map.startCutscene([
            
       /*     {type:"textMessage", text:`Olá ${window.userId}, Bem vindo a Ilha de Furian`,},
            {type:"textMessage", text:" Furian não está em casa agora, ele teve que fazer uma viagem para o sul"},
            {type:"textMessage", text:" Mas ele avisou que você estaria a caminho, então sinta-se em casa"},
            {type:"textMessage", text:" Imagino que você esteja com fome, mas não temos nada para comer"},
            {type:"textMessage", text:" que tal pescar uns peixes para cozinhar uma refeição?"},
            { type:"questMenu", quest:"quest1" }*/
  
       
          ])
         })
        } 
          
          
  
}


function waitForGameReady() {
  return new Promise(resolve => {
    const check = () => {
      if (window.gameReady) resolve();
      else requestAnimationFrame(check);
    };
    check();
  });
}


