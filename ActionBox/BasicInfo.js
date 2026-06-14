class BasicInfo {
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("ConsoleLog");
        this.element.innerHTML = `
            <div class="username">Furian</div>
            <div class="money"></div>
            <div class="itens"></div>
            <div class="profilepic">
            <img width="100" height="100" id="randomImage" src=" /image/characters/rosto.png" alt=""></div>
        `;
        
        // Calculate the totalAmount as you did before
        
        
        // Update the "money" <div> with the totalAmount
        const moneyDiv = this.element.querySelector(".money");
        moneyDiv.textContent = `$${totalAmount}`;
        
        const staminaDiv = this.element.querySelector(".itens");
        staminaDiv.textContent = `Stamina: ${stamina}/1000`;
    
        console.log(totalAmount)
       
        console.log(`Total Money: ${totalAmount}`);
        
        
//        this.element.innerHTML = imagesHtml;
        
        // var imageButton = document.getElementById("inventaryImage");
        // let hasVara = false;
        // // Add a click event listener to the image
        // imageButton.addEventListener("click", function() {
        //     hasVara=true
        // });
        this.actionListener = new KeyPressListener("Enter", () => {
              if (getTopUI() !== this) return;
    this.done();
        })
        
    
   
      }
     done() {
    // 🔒 evita rodar duas vezes
    if (!this.element) return;

    // 🔥 desbind dos listeners
    if (this.actionListener) this.actionListener.unbind();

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
class LevelInfo {
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("LevelInfo");
      this.element.innerHTML = `
     <div class="levelWrapper"> 
    <button class="levelBox">Pesca</button>
    <div class="levelBox" id="pescaLvl">0</div>
    </div>
     <div class="levelWrapper"> 
    <div class="levelBox">Alquimia</div>
    <div class="levelBox" id="alquimiaLvl">0</div>
    </div>
     <div class="levelWrapper"> 
    <div class="levelBox">Musica</div>
    <div class="levelBox" id="musicaLvl">0</div>
    </div>
`;
        
        // Calculate the totalAmount as you did before
        
        
        // Update the "money" <div> with the totalAmount
        const pescaDiv = this.element.querySelector("#pescaLvl");
        pescaDiv.textContent = `${fishinglvl}`;

        const alquimiaDiv = this.element.querySelector("#alquimiaLvl");
        alquimiaDiv.textContent = `${alchemylvl}`;

        const musicaDiv = this.element.querySelector("#musicaLvl");
        musicaDiv.textContent = `${musiclvl}`;
        
      this.element.querySelector("#pescaLvl").addEventListener("click", () => {
const top = getTopUI();

    if (top && top.blocksGameplay) return;

    const existingManualFishing = uiStack.find(ui => ui instanceof FishingMenu);

    if (existingManualFishing) {
        existingManualFishing.done(); // fecha
        return; // 🔥 PARA AQUI
    }
      const manualFishing = new FishingMenu({
          text:"Misturar",
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
     })

       this.element.querySelector("#alquimiaLvl").addEventListener("click", () => {
const top = getTopUI();

    if (top && top.blocksGameplay) return;

    const existingManualAlchemy = uiStack.find(ui => ui instanceof AlchemyMenu);

    if (existingManualAlchemy) {
        existingManualAlchemy.done(); // fecha
        return; // 🔥 PARA AQUI
    }
      const manualAlchemy = new AlchemyMenu({
          text:"Misturar",
          onComplete: () => console.log('closed')
      })
      manualAlchemy.init( document.querySelector(".game-container"));
     })
       
       this.element.querySelector("#musicaLvl").addEventListener("click", () => {
const top = getTopUI();

    if (top && top.blocksGameplay) return;

    const existingManualMusic = uiStack.find(ui => ui instanceof MusicMenu);

    if (existingManualMusic) {
        existingManualMusic.done(); // fecha
        return; // 🔥 PARA AQUI
    }
      const manualMusic = new MusicMenu({
          text:"Misturar",
          onComplete: () => console.log('closed')
      })
      manualMusic.init( document.querySelector(".game-container"));
     })
        
//        this.element.innerHTML = imagesHtml;
        
        // var imageButton = document.getElementById("inventaryImage");
        // let hasVara = false;
        // // Add a click event listener to the image
        // imageButton.addEventListener("click", function() {
        //     hasVara=true
        // });
        this.actionListener = new KeyPressListener("Enter", () => {
              if (getTopUI() !== this) return;
    this.done();
        })
        
    
   
      }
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

   const button = document.getElementById("backBtn");
button.disabled = true;

    if (this.onComplete) this.onComplete();

   // console.log("STACK:", uiStack.map(ui => ui.constructor.name));
}
 

    init(container) {
        this.createElement();
        container.appendChild(this.element)
         pushUI(this);
    }
}
class MiniMap {
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("Map");
        this.element.innerHTML = `
            <img width="205" height="205" id="randomImage" src=" /image/maps/map.png" alt=""></div>
        `;
    
        this.actionListener = new KeyPressListener("Enter", () => {
             while (uiStack.length > 0) {
        const ui = uiStack.pop();
        if (ui && typeof ui.done === "function") {
            ui.done();
        }
    }
        })
        
    
   
      }
     done() {
    // 🔒 evita rodar duas vezes
    if (!this.element) return;

    // 🔥 desbind dos listeners
    if (this.actionListener) this.actionListener.unbind();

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