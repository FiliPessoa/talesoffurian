//<img width="120" height="120" id="displayImage" src="${item.sprite.image.src}" alt="">\
class InteractionBox{
    constructor({ text, onComplete, inventoryObject}) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
        this.inventoryObject = inventoryObject;
        this.hotkey = "Pegar (P)";
    }
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("TextMessage1");

        this.element.innerHTML = (`
     <div class="quadro"> <div class="imagem">
     <img width="120" height="120" id="source" src=${this.inventoryObject.sprite.image.src} alt="">
   
     </div>
     <div class="addtoinventory"> 
            <p class="TextMessage_p">${this.text}</p>
            <button class="TextMessage1_button">Pegar</button>
            <button class="TextMessage1_button">Largar</button></div></div>
        `)

        const itemBox = uiStack.find(ui => ui instanceof ItemBox);
    if (itemBox) itemBox.done();

    
        this.element.querySelector("button").addEventListener("click", () => {
            if (getTopUI() !== this) return;
            if(inv.length >  invMax){
             
                const textMessage = new TextMessageMinima({
                    text: 'Inventário Cheio',
                    onComplete: () => resolve()
                })
                textMessage.init(document.querySelector(".game-container"))
               
               
            }
            else{
            inv.push(this.inventoryObject);
            console.log('added item');


            const totalAmount1 = inv.reduce((accumulator, inventoryObject) => {
                if (inventoryObject instanceof Moeda && typeof inventoryObject.amount === 'number') {
                    return accumulator + inventoryObject.amount;
                }
                return accumulator;
            }, 0);
            console.log(totalAmount1)
            updateTotalAmount(totalAmount1);
    this.done();
    saveInventory()

// verifica se já existe inventário aberto
let inventory = uiStack.find(ui => ui instanceof Inventory);

if (inventory) {
    inventory.refresh();
} else {
const inventory = new Inventory({
  
    onComplete: () => console.log('closed')
});
inventory.init(document.querySelector(".game-container"));
}


if(quest3Progress2 == true && quest3Progress3 == false){

  let seteGarrafas = inv.some(object => object.id === "garrafa");

    if(seteGarrafas==true){

                      quest3Progress3 = true
                      console.log( quest3Progress3)
                      localStorage.setItem('quest3Progress3', quest3Progress3);
                      
                       const quest1 = new QuestIntroduçãoAlquimia({})
                      quest1.init( document.querySelector(".game-container"));
    }
   
}

if(quest3Progress2 == true && quest3Progress3 == false){

   let seteFrutas = inv.some(object => object.id === "fruto1");

    if(seteFrutas==true){

                      quest3Progress3 = true
                      console.log( quest3Progress3)
                      refreshQuest3Progress(quest3Progress3) 
                      
                       const quest1 = new QuestIntroduçãoAlquimia({})
                      quest1.init( document.querySelector(".game-container"));
    }
   
}

if(mission1Complete == false){
               
                window.temItem1 = inv.some(object => object.id === "vara");

      const quantidadeDeMinhoca = inv.filter(object => object.id === "minhoca").length;
inv.filter(object => {
     if (quantidadeDeMinhoca ==13) { window.temItem2 = true; }


       console.log(window.temItem1)
                console.log(window.temItem2)
                console.log(mission1Complete)

})
                if(window.temItem1==true && window.temItem2==true){
                      const quest1 = new QuestAprendendoAPescar({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof Inventory);
    if (eny) eny.done();
                }
            }

         
if(quest2Progress2 == true && quest2Progress3==false){

   let temBambu = false
               
      const quantidadeBambus = inv.filter(object => object.id === "bambu").length;
inv.filter(object => {
     if (quantidadeBambus ==13) { temBambu = true; }


   

})
                if(temBambu==true){
                        quest2Progress3=true
   localStorage.setItem('quest2Progress3', quest2Progress3);
                      const quest1 = new QuestFazerPife({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof Inventory);
    if (eny) eny.done();
                }
            }
        }
        });
       

     this.enterListener = new KeyPressListener("Enter", () => {
    if (getTopUI() !== this) return;
    this.done();
});

this.lListener = new KeyPressListener("KeyL", () => {
    if (getTopUI() !== this) return;
    this.done();
});

this.pListener = new KeyPressListener("KeyP", () => {
    if (getTopUI() !== this) return;
            if(inv.length >  invMax){
             
                const textMessage = new TextMessageMinima({
                    text: 'Inventário Cheio',
                    onComplete: () => resolve()
                })
                textMessage.init(document.querySelector(".game-container"))
               
               
            }
            else{
            inv.push(this.inventoryObject);
            console.log('added item');


            const totalAmount1 = inv.reduce((accumulator, inventoryObject) => {
                if (inventoryObject instanceof Moeda && typeof inventoryObject.amount === 'number') {
                    return accumulator + inventoryObject.amount;
                }
                return accumulator;
            }, 0);
            console.log(totalAmount1)
            updateTotalAmount(totalAmount1);
    this.done();
    saveInventory()

// verifica se já existe inventário aberto
let inventory = uiStack.find(ui => ui instanceof Inventory);

if (inventory) {
    inventory.refresh();
} else {
const inventory = new Inventory({
  
    onComplete: () => console.log('closed')
});
inventory.init(document.querySelector(".game-container"));
}


if(quest3Progress2 == true && quest3Progress3 == false){

  let seteGarrafas = inv.some(object => object.id === "garrafa");

    if(seteGarrafas==true){

                      quest3Progress3 = true
                      console.log( quest3Progress3)
                      localStorage.setItem('quest3Progress3', quest3Progress3);
                      
                       const quest1 = new QuestIntroduçãoAlquimia({})
                      quest1.init( document.querySelector(".game-container"));
    }
   
}

if(quest3Progress2 == true && quest3Progress3 == false){

   let seteFrutas = inv.some(object => object.id === "fruto1");

    if(seteFrutas==true){

                      quest3Progress3 = true
                      console.log( quest3Progress3)
                      refreshQuest3Progress(quest3Progress3) 
                      
                       const quest1 = new QuestIntroduçãoAlquimia({})
                      quest1.init( document.querySelector(".game-container"));
    }
   
}

if(mission1Complete == false){
               
                window.temItem1 = inv.some(object => object.id === "vara");

      const quantidadeDeMinhoca = inv.filter(object => object.id === "minhoca").length;
inv.filter(object => {
     if (quantidadeDeMinhoca ==13) { window.temItem2 = true; }


       console.log(window.temItem1)
                console.log(window.temItem2)
                console.log(mission1Complete)

})
                if(window.temItem1==true && window.temItem2==true){
                      const quest1 = new QuestAprendendoAPescar({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof Inventory);
    if (eny) eny.done();
                }
            }

         
if(quest2Progress2 == true && quest2Progress3==false){

   let temBambu = false
               
      const quantidadeBambus = inv.filter(object => object.id === "bambu").length;
inv.filter(object => {
     if (quantidadeBambus ==13) { temBambu = true; }


   

})
                if(temBambu==true){
                        quest2Progress3=true
   localStorage.setItem('quest2Progress3', quest2Progress3);
                      const quest1 = new QuestFazerPife({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof Inventory);
    if (eny) eny.done();
                }
            }
        }
         })
         
 
    }
    
    confirm(){
 if (getTopUI() !== this) return;
            if(inv.length >  invMax){
             
                const textMessage = new TextMessageMinima({
                    text: 'Inventário Cheio',
                    onComplete: () => resolve()
                })
                textMessage.init(document.querySelector(".game-container"))
               
               
            }
            else{
            inv.push(this.inventoryObject);
            console.log('added item');


            const totalAmount1 = inv.reduce((accumulator, inventoryObject) => {
                if (inventoryObject instanceof Moeda && typeof inventoryObject.amount === 'number') {
                    return accumulator + inventoryObject.amount;
                }
                return accumulator;
            }, 0);
            console.log(totalAmount1)
            updateTotalAmount(totalAmount1);
    this.done();
    saveInventory()

// verifica se já existe inventário aberto
let inventory = uiStack.find(ui => ui instanceof Inventory);

if (inventory) {
    inventory.refresh();
} else {
const inventory = new Inventory({
  
    onComplete: () => console.log('closed')
});
inventory.init(document.querySelector(".game-container"));
}


if(quest3Progress2 == true && quest3Progress3 == false){

  let seteGarrafas = inv.some(object => object.id === "garrafa");

    if(seteGarrafas==true){

                      quest3Progress3 = true
                      console.log( quest3Progress3)
                      localStorage.setItem('quest3Progress3', quest3Progress3);
                      
                       const quest1 = new QuestIntroduçãoAlquimia({})
                      quest1.init( document.querySelector(".game-container"));
    }
   
}

if(quest3Progress2 == true && quest3Progress3 == false){

   let seteFrutas = inv.some(object => object.id === "fruto1");

    if(seteFrutas==true){

                      quest3Progress3 = true
                      console.log( quest3Progress3)
                      refreshQuest3Progress(quest3Progress3) 
                      
                       const quest1 = new QuestIntroduçãoAlquimia({})
                      quest1.init( document.querySelector(".game-container"));
    }
   
}

if(mission1Complete == false){
               
                window.temItem1 = inv.some(object => object.id === "vara");

      const quantidadeDeMinhoca = inv.filter(object => object.id === "minhoca").length;
inv.filter(object => {
     if (quantidadeDeMinhoca ==13) { window.temItem2 = true; }


       console.log(window.temItem1)
                console.log(window.temItem2)
                console.log(mission1Complete)

})
                if(window.temItem1==true && window.temItem2==true){
                      const quest1 = new QuestAprendendoAPescar({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof Inventory);
    if (eny) eny.done();
                }
            }

         
if(quest2Progress2 == true && quest2Progress3==false){

   let temBambu = false
               
      const quantidadeBambus = inv.filter(object => object.id === "bambu").length;
inv.filter(object => {
     if (quantidadeBambus ==13) { temBambu = true; }


   

})
                if(temBambu==true){
                        quest2Progress3=true
   localStorage.setItem('quest2Progress3', quest2Progress3);
                      const quest1 = new QuestFazerPife({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof Inventory);
    if (eny) eny.done();
                }
            }
        }
    }
    

  done() {
    // 🔒 evita rodar duas vezes
    if (!this.element) return;

    // 🔥 desbind dos listeners
    if (this.enterListener) this.enterListener.unbind();
    if (this.lListener) this.lListener.unbind();
    if (this.pListener) this.pListener.unbind();

    // 🔥 remove do DOM
    this.element.remove();
    this.element = null;

    // 🔥 remove ESTA instância da stack (não o topo)
    removeUI(this);

    if (this.onComplete) this.onComplete();

   // console.log("STACK:", uiStack.map(ui => ui.constructor.name));
    stopFloatHelp("interactionBoxTake")
  stopFloatHelp("interactionBoxLeave")
}

 init(container) {
    this.createElement();
    container.appendChild(this.element);

    pushUI(this); // 🔥 ISSO FALTAVA
      acccct.textContent = `${this.hotkey}`;
}
}



function takeObject(){
     if (getTopUI() !== this) return;
            if(inv.length >  invMax){
             
                const textMessage = new TextMessageMinima({
                    text: 'Inventário Cheio',
                    onComplete: () => resolve()
                })
                textMessage.init(document.querySelector(".game-container"))
               
               
            }
            else{
            inv.push(this.inventoryObject);
            console.log('added item');

            const totalAmount1 = inv.reduce((accumulator, inventoryObject) => {
                if (inventoryObject instanceof Moeda && typeof inventoryObject.amount === 'number') {
                    return accumulator + inventoryObject.amount;
                }
                return accumulator;
            }, 0);
            console.log(totalAmount1)
            updateTotalAmount(totalAmount1);
    this.done();
    saveInventory()

// verifica se já existe inventário aberto
let inventory = uiStack.find(ui => ui instanceof Inventory);

if (inventory) {
    inventory.refresh();
} else {
const inventory = new Inventory({
  
    onComplete: () => console.log('closed')
});
inventory.init(document.querySelector(".game-container"));
}
if(mission1Complete == false){
               
                window.temItem1 = inv.some(object => object.id === "vara");

      const quantidadeDeMinhoca = inv.filter(object => object.id === "minhoca").length;
inv.filter(object => {
     if (quantidadeDeMinhoca ==13) { window.temItem2 = true; }


       console.log(window.temItem1)
                console.log(window.temItem2)
                console.log(mission1Complete)

})
                if(window.temItem1==true && window.temItem2==true){
                      const quest1 = new QuestAprendendoAPescar({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof Inventory);
    if (eny) eny.done();
                }
            }
        }
}