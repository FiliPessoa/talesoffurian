
class ManualAlchemy{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("ManualAlchemy");
      
        this.element.innerHTML = `
       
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


  

  