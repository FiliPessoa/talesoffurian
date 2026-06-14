

class MainLevelMenu{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    createElement() {
             while (uiStack.length > 0) {
        const ui = uiStack.pop();
        if (ui && typeof ui.done === "function") {
            ui.done();
        }
    }
        this.element = document.createElement("div");
        this.element.classList.add("ManualFishing");

      
        this.element.innerHTML = `
        <div class="questWrapper">
        <button class="lvlIndex" id ="fishingMenu">Pesca</button>
        <button class="lvlIndex" id ="alchemyMenu">Alquimia</button>
        <button class="lvlIndex" id ="musicMenu">Musica</button>
            </div>
            <div class="ManualFishingHalf"> 
             <button class="lvlList1" id="lvlList1">Pesca</button>
              <button class="lvlList" >${fishinglvl}</button>
              <button class="lvlList1" id="lvlList2">Alquimia</button>
              <button class="lvlList" >${alchemylvl}</button>
              <button class="lvlList1" id="lvlList3">Musica</button>
              <button class="lvlList" >${musiclvl}</button>
              <button class="lvlList1" id="xpNome" >Xp Total</button>
              <button class="lvlList" id="xpNumero">${totalxp}</button>
            </div>
        
   <button class="lvlList" >Lvl 1 - 0 xp</button>
    <button class="lvlList" id="lvlList5">Lvl 5 - 388 xp</button>
    <button class="lvlList" id="lvlList10">Lvl 10 - 1154 xp</button></button>
    <button class="lvlList" id="lvlList15">Lvl 15 - 2411 xp</button>
    <button class="lvlList" id="lvlList20">Lvl 20 - 4470 xp</button></button>
    <button class="lvlList" id="lvlList30"> Lvl 30 - 13363 xp</button></button>
    <button class="lvlList" id="lvlList40"> Lvl 40 - 37224 xp</button></button>
    <button class="lvlList" id="lvlList50"> Lvl 50 - 101333 xp</button></button>

`;
          const xpNome = this.element.querySelector("#xpNome");
          const xpNumero = this.element.querySelector("#xpNumero");
     this.element.querySelector("#lvlList1").addEventListener("click", () => {
        xpNome.textContent="Xp de Pesca"
      xpNumero.textContent=fishingxp
     })
      this.element.querySelector("#lvlList2").addEventListener("click", () => {
 xpNome.textContent="Xp de Alquimia"
      xpNumero.textContent=alchemyxp
     })
      this.element.querySelector("#lvlList3").addEventListener("click", () => {
xpNome.textContent="Xp de Musica"
      xpNumero.textContent=musicxp
     })
           this.element.querySelector("#alchemyMenu").addEventListener("click", () => {
            this.done
 const manualFishing = new AlchemyMenu({
          
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })

      this.element.querySelector("#fishingMenu").addEventListener("click", () => {
            this.done
 const manualFishing = new FishingMenu({
          
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
        this.element.querySelector("#musicMenu").addEventListener("click", () => {
            this.done
 const manualmusic = new MusicMenu({
          
          onComplete: () => console.log('closed')
      })
      manualmusic.init( document.querySelector(".game-container"));
     })
     



      this.element.querySelector("#lvlList15").addEventListener("click", () => {
 const manualFishing = new FishingBox({
          text:"Misturar",
          chosenLvl: 15,
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
      this.element.querySelector("#lvlList20").addEventListener("click", () => {
 const manualFishing = new FishingBox({
          text:"Misturar",
          chosenLvl: 20,
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
      this.element.querySelector("#lvlList30").addEventListener("click", () => {
 const manualFishing = new FishingBox({
          text:"Misturar",
          chosenLvl: 30,
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
      this.element.querySelector("#lvlList40").addEventListener("click", () => {
 const manualFishing = new FishingBox({
          text:"Misturar",
          chosenLvl: 40,
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
      this.element.querySelector("#lvlList50").addEventListener("click", () => {
 const manualFishing = new FishingBox({
          text:"Misturar",
          chosenLvl: 50,
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
        
    
     
        this.actionListener = new KeyPressListener("Enter", () => {
          if (getTopUI() !== this) return;
    this.done();
        })
      
          
   
      }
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
        console.log(isfishinglvl5)
        console.log(isfishinglvl30)
         pushUI(this);
            document.activeElement?.blur();
    }
}


class FishingMenu{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    createElement() {
             while (uiStack.length > 0) {
        const ui = uiStack.pop();
        if (ui && typeof ui.done === "function") {
            ui.done();
        }
    }
        this.element = document.createElement("div");
        this.element.classList.add("ManualFishing");

      
        this.element.innerHTML = `
        <div class="questWrapper"><button class="lvlIndex" id ="mainMenu">Pesca</button>
        <button class="lvlIndex1" id ="quest1">Lvl <br> ${fishinglvl}</button>
        <button class="lvlIndex1" id ="quest1">Xp <br> ${fishingxp}</button>
            </div>
   <button class="lvlList" id="lvlList1">Lvl 1 - peixe1</button>
    <button class="lvlList" id="lvlList5">Lvl 5 - peixe5</button>
    <button class="lvlList" id="lvlList10">Lvl 10 - peixe10</button>
    <button class="lvlList" id="lvlList15">Lvl 15 - peixe25</button>
    <button class="lvlList" id="lvlList20">Lvl 20 - peixe50</button>
    <button class="lvlList" id="lvlList30"> Lvl 30 - peixe100</button>
    <button class="lvlList" id="lvlList40"> Lvl 40 - peixe200</button>
    <button class="lvlList" id="lvlList50"> Lvl 50 - peixe500</button>

`;
            this.element.querySelector("#mainMenu").addEventListener("click", () => {
            this.done
 const manualFishing = new MainLevelMenu({
          
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })

     this.element.querySelector("#lvlList1").addEventListener("click", () => {
 const manualFishing = new FishingBox({
          text:"Misturar",
          chosenLvl: 1,
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
      this.element.querySelector("#lvlList5").addEventListener("click", () => {
 const manualFishing = new FishingBox({
          text:"Misturar",
          chosenLvl: 5,
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
      this.element.querySelector("#lvlList10").addEventListener("click", () => {
 const manualFishing = new FishingBox({
          text:"Misturar",
          chosenLvl: 10,
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
      this.element.querySelector("#lvlList15").addEventListener("click", () => {
 const manualFishing = new FishingBox({
          text:"Misturar",
          chosenLvl: 15,
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
      this.element.querySelector("#lvlList20").addEventListener("click", () => {
 const manualFishing = new FishingBox({
          text:"Misturar",
          chosenLvl: 20,
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
      this.element.querySelector("#lvlList30").addEventListener("click", () => {
 const manualFishing = new FishingBox({
          text:"Misturar",
          chosenLvl: 30,
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
      this.element.querySelector("#lvlList40").addEventListener("click", () => {
 const manualFishing = new FishingBox({
          text:"Misturar",
          chosenLvl: 40,
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
      this.element.querySelector("#lvlList50").addEventListener("click", () => {
 const manualFishing = new FishingBox({
          text:"Misturar",
          chosenLvl: 50,
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
        
    
     
        this.actionListener = new KeyPressListener("Enter", () => {
          if (getTopUI() !== this) return;
    this.done();
        })
      
          
   
      }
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
        console.log(isfishinglvl5)
        console.log(isfishinglvl30)
         pushUI(this);
            document.activeElement?.blur();
    }
}

class AlchemyMenu{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    createElement() {
             while (uiStack.length > 0) {
        const ui = uiStack.pop();
        if (ui && typeof ui.done === "function") {
            ui.done();
        }
    }
        this.element = document.createElement("div");
        this.element.classList.add("ManualFishing");

      
        this.element.innerHTML = `
        <div class="questWrapper"><button class="lvlIndex" id ="mainMenu">Alquimia</button>
        <button class="lvlIndex1" id ="quest1">Lvl <br> ${alchemylvl}</button>
        <button class="lvlIndex1" id ="quest1">Xp <br> ${alchemyxp}</button>
            </div>
   <button class="lvlList" id="lvlList1">Lvl 1 - Suco Vermelho</button>
    <button class="lvlList" id="lvlList5">Lvl 5 - Suco Roxo</button>
    <button class="lvlList" id="lvlList10">Lvl 10 - Chá da Tranquilidade</button></button>
    <button class="lvlList" id="lvlList15">Lvl 15 - Poção de Força</button>
    <button class="lvlList" id="lvlList20">Lvl 20 - Poção da Sabedoria</button></button>
    <button class="lvlList" id="lvlList30"> Lvl 30 - Acesso a Tenda</button></button>
    <button class="lvlList" id="lvlList40"> Lvl 40 - Poção da Riqueza</button></button>
    <button class="lvlList" id="lvlList50"> Lvl 50 - Acesso ao Templo</button></button>

`;
             this.element.querySelector("#mainMenu").addEventListener("click", () => {
            this.done
 const manualFishing = new MainLevelMenu({
          
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
   
         this.element.querySelector("#lvlList1").addEventListener("click", () => {
 const manualFishing = new AlchemyBox({
          text:"Misturar",
          chosenLvl: 1,
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
      this.element.querySelector("#lvlList5").addEventListener("click", () => {
 const manualFishing = new AlchemyBox({
          text:"Misturar",
          chosenLvl: 5,
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
      this.element.querySelector("#lvlList10").addEventListener("click", () => {
 const manualFishing = new AlchemyBox({
          text:"Misturar",
          chosenLvl: 10,
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
      this.element.querySelector("#lvlList15").addEventListener("click", () => {
 const manualFishing = new AlchemyBox({
          text:"Misturar",
          chosenLvl: 15,
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
      this.element.querySelector("#lvlList20").addEventListener("click", () => {
 const manualFishing = new AlchemyBox({
          text:"Misturar",
          chosenLvl: 20,
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
      this.element.querySelector("#lvlList30").addEventListener("click", () => {
 const manualFishing = new AlchemyBox({
          text:"Misturar",
          chosenLvl: 30,
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
      this.element.querySelector("#lvlList40").addEventListener("click", () => {
 const manualFishing = new AlchemyBox({
          text:"Misturar",
          chosenLvl: 40,
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
      this.element.querySelector("#lvlList50").addEventListener("click", () => {
 const manualFishing = new AlchemyBox({
          text:"Misturar",
          chosenLvl: 50,
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
    
     
        this.actionListener = new KeyPressListener("Enter", () => {
          if (getTopUI() !== this) return;
    this.done();
        })
      
          
   
      }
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
        console.log(isfishinglvl5)
        console.log(isfishinglvl30)
         pushUI(this);
            document.activeElement?.blur();
    }
}

  

class MusicMenu{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    createElement() {
             while (uiStack.length > 0) {
        const ui = uiStack.pop();
        if (ui && typeof ui.done === "function") {
            ui.done();
        }
    }
        this.element = document.createElement("div");
        this.element.classList.add("ManualFishing");

      
        this.element.innerHTML = `
        <div class="questWrapper"><button class="lvlIndex" id ="mainMenu">Musica</button>
        <button class="lvlIndex1" id ="quest1">Lvl <br> ${musiclvl}</button>
        <button class="lvlIndex1" id ="quest1">Xp <br> ${musicxp}</button>
            </div>
    <button class="lvlList" id="lvlList1">Lvl 1 - Fazer Pife</button>
    <button class="lvlList" id="lvlList5">Lvl 5 - Apostila das Cores</button>
    <button class="lvlList" id="lvlList10">Lvl 10 - Tocador de Disco</button></button>
    <button class="lvlList" id="lvlList15">Lvl 15 - Salas de Prática</button>
    <button class="lvlList" id="lvlList20">Lvl 20 - Aprender Cifras</button></button>
    <button class="lvlList" id="lvlList30"> Lvl 30 - Estudio</button></button>
    <button class="lvlList" id="lvlList40"> Lvl 40 - Criar AudioTape</button></button>
    <button class="lvlList" id="lvlList50"> Lvl 50 - Criar Cifras</button></button>

`;

     this.element.querySelector("#mainMenu").addEventListener("click", () => {
            this.done
 const manualFishing = new MainLevelMenu({
          
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
        
     this.element.querySelector("#lvlList1").addEventListener("click", () => {

     })
        
    
     
        this.actionListener = new KeyPressListener("Enter", () => {
          if (getTopUI() !== this) return;
    this.done();
        })
      
          
   
      }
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
        console.log(isfishinglvl5)
        console.log(isfishinglvl30)
         pushUI(this);
            document.activeElement?.blur();
    }
}
  



class FishingBox{
    constructor({ text, onComplete, chosenLvl}) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
        this.chosenLvl = chosenLvl
    }
    createElement() {
             while (uiStack.length > 0) {
        const ui = uiStack.pop();
        if (ui && typeof ui.done === "function") {
            ui.done();
        }
    }
        this.element = document.createElement("div");
        this.element.classList.add("ManualFishing");

      
        this.element.innerHTML = 

`        <div class="questWrapper"><button class="lvlIndex" id ="quest11">Pesca</button>
        <button class="lvlIndex1" id ="quest1">Lvl <br> ${fishinglvl}</button>
        <button class="lvlIndex1" id ="quest2">Xp <br> ${fishingxp}</button>
            </div>
    
        <div class=" lvlTab" id="lvl"> Level 1 </div>
        <div class="fishFramecenter">
        <div class="fishFrame" id="isca">
        <img width="80" height="80" id="randomImage" src="image/peixe/sempeixe.png" alt=""> </div>
        <div class="fishFrame" id="pescado">
        <img width="80" height="80" id="randomImage" src="image/peixe/sempeixe.png" alt=""> </div> </div>
        </div>
        <div class=" lvlTab" id="voltar"> Voltar </div>
        `;
        const isca = this.element.querySelector("#isca img");
        const pescado = this.element.querySelector("#pescado img");
        const lvl = this.element.querySelector("#lvl");
        const lvllvl = this.element.querySelector("#quest1");
        const lvlxp = this.element.querySelector("#quest2");

       if(this.chosenLvl == 1){
isca.src = isfishinglvl1 ? "/image/peixe/worm.png" : "image/peixe/sempeixe.png"
pescado.src = isfishinglvl1 ? "/image/peixe/peixe1.png" : "image/peixe/sempeixe.png"
lvl.textContent = `Level ${this.chosenLvl}`
lvllvl.textContent = 1
lvlxp.textContent = 0
       }
         if(this.chosenLvl == 5){
isca.src = isfishinglvl5 ? "image/ingredients/fruto.png" : "image/peixe/sempeixe.png"
pescado.src = isfishinglvl5 ? "/image/peixe/peixe5.png" : "image/peixe/sempeixe.png"
lvl.textContent = `Level ${this.chosenLvl}`
lvllvl.textContent = 5
lvlxp.textContent = 388
       }
        if(this.chosenLvl == 10){
isca.src = isfishinglvl10 ? "/image/peixe/peixe1.png" : "image/peixe/sempeixe.png"
pescado.src = isfishinglvl10 ? "/image/peixe/peixe10.png" : "image/peixe/sempeixe.png"
lvl.textContent = `Level ${this.chosenLvl}`
lvllvl.textContent = 10
lvlxp.textContent = 1154
       }
       if(this.chosenLvl == 15){
isca.src = isfishinglvl15 ? "/image/peixe/peixe1.png" : "image/peixe/sempeixe.png"
pescado.src = isfishinglvl15 ? "/image/peixe/peixe25.png" : "image/peixe/sempeixe.png"
lvl.textContent = `Level ${this.chosenLvl}`
lvllvl.textContent = 15
lvlxp.textContent = 2411
       }
       if(this.chosenLvl == 20){
isca.src = isfishinglvl20 ? "/image/peixe/worm.png" : "image/peixe/sempeixe.png"
pescado.src = isfishinglvl20 ? "/image/peixe/peixe50.png" : "image/peixe/sempeixe.png"
lvl.textContent = `Level ${this.chosenLvl}`
lvllvl.textContent = 20
lvlxp.textContent = 4470
       }
       if(this.chosenLvl == 30){
isca.src = isfishinglvl30 ? "/image/peixe/peixe50.png" : "image/peixe/sempeixe.png"
pescado.src = isfishinglvl30 ? "/image/peixe/peixe100.png" : "image/peixe/sempeixe.png"
lvl.textContent = `Level ${this.chosenLvl}`
lvllvl.textContent = 30
lvlxp.textContent = 13363
       }
       if(this.chosenLvl == 40){
isca.src = isfishinglvl40 ? "/image/peixe/peixe50.png" : "image/peixe/sempeixe.png"
pescado.src = isfishinglvl40 ? "/image/peixe/peixe200.png" : "image/peixe/sempeixe.png"
lvl.textContent = `Level ${this.chosenLvl}`
lvllvl.textContent = 40
lvlxp.textContent = 37224
       }
       if(this.chosenLvl == 50){
isca.src = isfishinglvl50 ? "/image/peixe/peixe5.png" : "image/peixe/sempeixe.png"
pescado.src = isfishinglvl50 ? "/image/peixe/peixe500.png" : "image/peixe/sempeixe.png"
lvl.textContent = `Level ${this.chosenLvl}`
lvllvl.textContent = 50
lvlxp.textContent = 101333
       }

        this.element.querySelector("#voltar").addEventListener("click", () => {
            this.done
 const manualFishing = new FishingMenu({
          
          onComplete: () => console.log('closed')
      })

      manualFishing.init( document.querySelector(".game-container"));
     })

        this.element.querySelector("#quest11").addEventListener("click", () => {
            this.done
 const manualFishing = new FishingMenu({
          
          onComplete: () => console.log('closed')
      })
       manualFishing.init( document.querySelector(".game-container"));
    })

     
     
        this.actionListener = new KeyPressListener("Enter", () => {
          if (getTopUI() !== this) return;
    this.done();
        })
      
          
   
      }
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
        console.log(isfishinglvl5)
        console.log(isfishinglvl30)
         pushUI(this);
            document.activeElement?.blur();
    }
}

class AlchemyBox{
    constructor({ text, onComplete, chosenLvl}) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
        this.chosenLvl = chosenLvl
    }
    createElement() {
             while (uiStack.length > 0) {
        const ui = uiStack.pop();
        if (ui && typeof ui.done === "function") {
            ui.done();
        }
    }
        this.element = document.createElement("div");
        this.element.classList.add("ManualFishing");

        const basicAlchemy  = [`
        <div class="questWrapper"><button class="lvlIndex" id ="quest11">Alquimia</button>
        <button class="lvlIndex1" id ="quest1">Lvl <br> ${alchemylvl}</button>
        <button class="lvlIndex1" id ="quest2">Xp <br> ${alchemyxp}</button>
            </div>
    
        <div class=" lvlTab" id="lvl"> Level 1 </div>
        <div class="alchemyFramecenter">
        <div class="fishFrame" id="item1">
        <img width="80" height="80" id="randomImage" src="image/tools/bottle.png" alt=""> </div>
        <div class=" plusTab" id="lvl"> + </div>
        <div class="fishFrame" id="item2">
        <img width="80" height="80" id="randomImage" src=" /image/ingredients/fruto.png" alt=""> </div>
         </div>
        </div>
          <div class="frameAlchemy">
          <div class="fishFrame" id="resultado1">
          <img width="80" height="80" id="randomImage" src=" /image/potions/bottlecider.png" alt=""> 
          </div></div>
        <div class=" lvlTab" id="voltar"> Voltar </div>

`
]
 const advancedAlchemy  = [`
        <div class="questWrapper"><button class="lvlIndex" id ="quest11">Alquimia</button>
        <button class="lvlIndex1" id ="quest1">Lvl <br> ${alchemylvl}</button>
        <button class="lvlIndex1" id ="quest2">Xp <br> ${alchemyxp}</button>
            </div>
    
        <div class=" lvlTab" id="lvl"> Level 1 </div>
        <div class="alchemyFramecenter">
        <div class="fishFrame" id="item1">
        <img width="80" height="80" id="randomImage" src="image/tools/bottle.png" alt=""> </div>
        <div class=" plusTab" id="lvl"> + </div>
        <div class="fishFrame" id="item2">
        <img width="80" height="80" id="randomImage" src=" /image/ingredients/fruto.png" alt=""> </div>
         </div>
        </div>
          <div class="frameAlchemy">
          <div class="fishFrame" id="resultado1">
          <img width="80" height="80" id="randomImage" src=" /image/ingredients/fruto.png" alt=""> 
          </div></div>

           <div class="alchemyFramecenter">
        <div class="fishFrame" id="item3">
        <img width="80" height="80" id="randomImage" src="image/tools/bottle.png" alt=""> </div>
        <div class=" plusTab" id="lvl"> + </div>
        <div class="fishFrame" id="item4">
        <img width="80" height="80" id="randomImage" src=" /image/ingredients/fruto.png" alt=""> </div>
         </div>
        </div>
          <div class="frameAlchemy">
          <div class="fishFrame" id="resultado2">
          <img width="80" height="80" id="randomImage" src=" /image/ingredients/fruto.png" alt=""> 
          </div></div>

        <div class=" lvlTab" id="voltar"> Voltar </div>
`
]

      


        if(this.chosenLvl<6){
            this.element.innerHTML = basicAlchemy;
        const item1 = this.element.querySelector("#item1 img");
        const item2 = this.element.querySelector("#item2 img");
        const resultado1 = this.element.querySelector("#resultado1 img");
        const lvl = this.element.querySelector("#lvl");
        const lvllvl = this.element.querySelector("#quest1");
        const lvlxp = this.element.querySelector("#quest2");
    

       if(this.chosenLvl == 1){
       
item1.src = isalchemylvl1 ? "image/tools/bottle.png" : "image/emptyCollection/bottle.png"
item2.src = isalchemylvl1 ? " /image/ingredients/fruto.png" : "/image/emptyCollection/fruto.png"
resultado1.src = isalchemylvl1 ? " /image/potions/bottlecider.png" : "image/emptyCollection/bottle.png"
lvl.textContent = `Level ${this.chosenLvl}`
lvllvl.textContent = 1
lvlxp.textContent = 0
       }
         if(this.chosenLvl == 5){
item1.src = isalchemylvl5 ? "image/tools/bottle.png" : "image/emptyCollection/bottle.png"
item2.src = isalchemylvl5 ? " /image/ingredients/fruto3.png" : "/image/emptyCollection/fruto3.png"
resultado1.src = isalchemylvl5 ? " /image/potions/bottlewine.png" : "image/emptyCollection/bottle.png"
lvl.textContent = `Level ${this.chosenLvl}`
lvllvl.textContent = 5
lvlxp.textContent = 388
       }

    }
    if(this.chosenLvl>6){
    this.element.innerHTML = advancedAlchemy
      const item1 = this.element.querySelector("#item1 img");
        const item2 = this.element.querySelector("#item2 img");
        const resultado1 = this.element.querySelector("#resultado1 img");
        const item3 = this.element.querySelector("#item3 img");
        const item4 = this.element.querySelector("#item4 img");
        const resultado2 = this.element.querySelector("#resultado2 img");
        const lvl = this.element.querySelector("#lvl");
        const lvllvl = this.element.querySelector("#quest1");
        const lvlxp = this.element.querySelector("#quest2");

        if(this.chosenLvl == 10){
item1.src = isalchemylvl10 ? "/image/ingredients/folha.png" : "image/emptyCollection/folha.png"
item2.src = isalchemylvl10 ? "/image/tools/panela.png" : "/image/emptyCollection/panela.png"
resultado1.src = isalchemylvl10 ? "image/potions/rawcalmtea.png" : "image/emptyCollection/panelacheia.png"
item3.src = isalchemylvl10 ? "image/potions/rawcalmtea.png" : "image/emptyCollection/panelacheia.png"
item4.src = isalchemylvl10 ? "image/instrument/fogueira.png" : "image/emptyCollection/fogueira.png"
resultado2.src = isalchemylvl10 ? "image/potions/calmtea.png" : "image/emptyCollection/bottle.png"
lvl.textContent = `Level ${this.chosenLvl}`
lvllvl.textContent = 10
lvlxp.textContent = 1154
       }
       if(this.chosenLvl == 15){
item1.src = isalchemylvl15 ? "/image/ingredients/casca.png" : "image/emptyCollection/casca.png"
item2.src = isalchemylvl15 ? "/image/tools/panela.png" : "/image/emptyCollection/panela.png"
resultado1.src = isalchemylvl15 ? "image/potions/rawstrenghtpotion.png" : "image/emptyCollection/panelacheia.png"
item3.src = isalchemylvl15 ? "image/potions/rawstrenghtpotion.png" : "image/emptyCollection/panelacheia.png"
item4.src = isalchemylvl15 ? "image/instrument/fogueira.png" : "image/emptyCollection/fogueira.png"
resultado2.src = isalchemylvl15 ? "image/potions/strenghtpotion.png" : "image/emptyCollection/bottle.png"
lvl.textContent = `Level ${this.chosenLvl}`
lvllvl.textContent = 15
lvlxp.textContent = 2411
       }
             if(this.chosenLvl == 20){
item1.src = isalchemylvl20 ? "/image/ingredients/flor.png" : "image/emptyCollection/flor.png"
item2.src = isalchemylvl20 ? "/image/tools/panela.png" : "/image/emptyCollection/panela.png"
resultado1.src = isalchemylvl20 ? "image/potions/rawwisepotion.png" : "image/emptyCollection/panelacheia.png"
item3.src = isalchemylvl20 ? "image/potions/rawwisepotion.png" : "image/emptyCollection/panelacheia.png"
item4.src = isalchemylvl20 ? "image/instrument/fogueira.png" : "image/emptyCollection/fogueira.png"
resultado2.src = isalchemylvl20 ? "image/potions/wisepotion.png" : "image/emptyCollection/bottle.png"
lvl.textContent = `Level ${this.chosenLvl}`
lvllvl.textContent = 20
lvlxp.textContent = 4470
       }
       if(this.chosenLvl == 30){
item1.src = isalchemylvl30 ? "/image/ingredients/flor.png" : "image/emptyCollection/flor.png"
item2.src = isalchemylvl30 ? "/image/tools/panela.png" : "/image/emptyCollection/panela.png"
resultado1.src = isalchemylvl30 ? "image/potions/rawwisepotion.png" : "image/emptyCollection/panelacheia.png"
item3.src = isalchemylvl30 ? "image/potions/rawwisepotion.png" : "image/emptyCollection/panelacheia.png"
item4.src = isalchemylvl30 ? "image/instrument/fogueira.png" : "image/emptyCollection/fogueira.png"
resultado2.src = isalchemylvl30 ? "image/potions/wisepotion.png" : "image/emptyCollection/bottle.png"
lvl.textContent = `Level ${this.chosenLvl}`
lvllvl.textContent = 30
lvlxp.textContent = 13363
       }
       if(this.chosenLvl == 40){
item1.src = isalchemylvl40 ? "/image/ingredients/fruto2.png" : "image/emptyCollection/fruto2.png"
item2.src = isalchemylvl40 ? "/image/tools/panela.png" : "/image/emptyCollection/panela.png"
resultado1.src = isalchemylvl40 ? "image/potions/rawwealthpotion.png" : "image/emptyCollection/panelacheia.png"
item3.src = isalchemylvl40 ? "image/potions/rawwealthpotion.png" : "image/emptyCollection/panelacheia.png"
item4.src = isalchemylvl40 ? "image/instrument/fogueira.png" : "image/emptyCollection/fogueira.png"
resultado2.src = isalchemylvl40 ? "image/potions/wealthpotion.png" : "image/emptyCollection/bottle.png"
lvl.textContent = `Level ${this.chosenLvl}`
lvllvl.textContent = 40
lvlxp.textContent = 37224
       }
       if(this.chosenLvl == 50){
item1.src = isalchemylvl50 ? "/image/peixe/peixe5.png" : "image/peixe/sempeixe.png"
item2.src = isalchemylvl50 ? "/image/peixe/peixe500.png" : "image/peixe/sempeixe.png"
lvllvl.textContent = 50
lvlxp.textContent = 101333
       }
    }
        this.element.querySelector("#voltar").addEventListener("click", () => {
            this.done
 const manualFishing = new AlchemyMenu({
          
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })

       this.element.querySelector("#quest11").addEventListener("click", () => {
            this.done
 const manualFishing = new AlchemyMenu({
          
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })
     
        this.actionListener = new KeyPressListener("Enter", () => {
          if (getTopUI() !== this) return;
    this.done();
        })
      
          
   
      }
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
        console.log(isfishinglvl5)
        console.log(isfishinglvl30)
         pushUI(this);
            document.activeElement?.blur();
    }
}
`
       
        <div class=" lvlTab"> Level 1 </div>
        <div class="alchemyFramecenter">
        <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/tools/bottle.png" alt=""> </div>
        <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src=" /image/ingredients/fruto.png" alt=""> </div>
        <div class="fishFrame"><img width="80" height="80" id="randomImage" src=" /image/potions/bottlecider.png" alt=""> </div> </div>
        </div>
        <div class=" lvlTab"> Level 5 </div>
        <div class="alchemyFramecenter">
        <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src=" ${isalchemylvl5 ? "image/tools/bottle.png" : "image/emptyCollection/bottle.png" } " alt=""> </div>
        <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src=" ${isalchemylvl5 ? "/image/ingredients/fruto3.png" : "/image/emptyCollection/fruto3.png" } " alt=""> </div> 
        <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src=" ${isalchemylvl5 ? "image/potions/bottlewine.png" : "image/emptyCollection/bottle.png" } " alt=""> </div>   </div>
        </div>
        <div class=" lvlTab"> Level 10 </div>
        <div class="alchemyFramecenter">
        <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src=" ${isalchemylvl10 ? "image/tools/bottle.png" : "image/emptyCollection/bottle.png" } " alt=""> </div>
        <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src=" ${isalchemylvl10 ? "/image/ingredients/folha.png" : "/image/emptyCollection/folha.png" } " alt=""> </div>
        <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src=" ${isalchemylvl10 ? "image/potions/calmtea.png" : "image/emptyCollection/bottle.png" } " alt=""> </div> </div>
        </div>
        <div class=" lvlTab"> Level 20 </div>
        <div class="alchemyFramecenter">
        <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src=" ${isalchemylvl20 ? "image/tools/bottle.png" : "image/emptyCollection/bottle.png" } " alt=""> </div>
        <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src=" ${isalchemylvl20 ? "/image/ingredients/casca.png" : "/image/emptyCollection/casca.png" } " alt=""> </div> 
        <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src=" ${isalchemylvl20 ? "image/potions/strenghtpotion.png" : "image/emptyCollection/bottle.png" } " alt=""> </div> </div>
        </div>
        <div class=" lvlTab"> Level 30 </div>
        <div class="alchemyFramecenter">
        <div class="fishFrame">
        <img width="80" height="80" id="randomImage"src=" ${isalchemylvl30 ? "image/tools/bottle.png" : "image/emptyCollection/bottle.png" } " alt=""> </div>
        <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src=" ${isalchemylvl30 ? "image/ingredients/fruto2.png" : "/image/emptyCollection/fruto2.png" } " alt=""> </div>
        <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src=" ${isalchemylvl30 ? "image/potions/wealthpotion.png" : "image/emptyCollection/bottle.png" } " alt=""> </div> </div>
        </div>
        
        <div class=" lvlTab"> Level 40 </div>
        <div class="alchemyFramecenter">
        <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src=" ${isalchemylvl40 ? "image/tools/bottle.png" : "image/emptyCollection/bottle.png" } " alt=""> </div>
        <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src=" ${isalchemylvl40 ? "/image/ingredients/flor.png" : "/image/emptyCollection/flor.png" } " alt=""> </div> 
        <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src=" ${isalchemylvl40 ? "image/potions/wisepotion.png" : "image/emptyCollection/bottle.png" } " alt=""> </div> </div>
        </div>
        
        `