
let fogueira = null;
let selectedItemsToBurn = [];
class Fogueira{
  constructor({ object1,object2,id1,src1,text, onComplete}) {
        this.object1 = object1;
        this.object2 = object2;
        this.id1 = id1;
        this.src1 = src1;
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
        this.hotkey = "U";
    }
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("Fogueira");
      
        this.element.innerHTML = `
       
        <div class="molduraFogueira"> <div class="imagemFogo"onclick="openSelectionToBurn()">
     <img width="155" height="155" id='${this.id1}' src='${this.src1}' alt=""onclick="openSelectionToBurn()" >
            </div>   </div>
 
        <img width="200" height="200" id="randomImage" src="image/instrument/fogueira.png" onclick="burnObject()" alt=""> </div>
 
        
        
        `;
        
       while (uiStack.length > 0) {
        const ui = uiStack.pop();
        if (ui && typeof ui.done === "function") {
            ui.done();
        }
    }
        
    
     
      this.enterListener = new KeyPressListener("Enter", () => {
    if (getTopUI() !== this) return;

    this.enterListener.unbind();
    this.done();
});
      
   
      }

             confirm(){
    burnObject() 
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

    if(quest1Progress2==true && mission1Complete == false){
                      const quest1 = new QuestAprendendoAPescar({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof Inventory);
    if (eny) eny.done();
                }

   // console.log("STACK:", uiStack.map(ui => ui.constructor.name));
   
 

}
 

    init(container) {
        this.createElement();
        container.appendChild(this.element)
        pushUI(this);
      acccct.textContent = `Fazer Ação (${this.hotkey})`;
    }
}


  function openSelectionToBurn() { 
    const invToMerge1 = new InventoryToBurn({

        onComplete: () => console.log('closed')
    });

    invToMerge1.init(document.querySelector(".game-container"));
}

class InventoryToBurn{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("InventoryPersonal");
        let imagesHtml = '';
        if (inv.length > 0) {
            for (let i = 0; i < inv.length; i++) {
                const itemList = inv[i];
             imagesHtml += `<img width="50" height="50" id="inventaryImage" src="${itemList.sprite.image.src}" alt="" onclick="selectItemToBurn('${i}')">\n`;
             }
        }
        
        this.element.innerHTML = imagesHtml;
        
    
     
        this.actionListener = new KeyPressListener("Enter", () => {
           if (getTopUI() !== this) return;
    this.done();
        })
      
          
   
      }

updateSlot1(item) {
    this.id1 = item.id;
    this.src1 = item.src;

    const img = this.element.querySelector(".imagemFogo img");

    img.id = this.id1;
    img.src = this.src1;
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
        console.log(quest1Progress2)
       if(quest1Progress2==true && mission1Complete == false){
                      const quest1 = new QuestAprendendoAPescar({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof Inventory);
    if (eny) eny.done();
                }

   // console.log("STACK:", uiStack.map(ui => ui.constructor.name));
}
 

 init(container) {
        this.createElement();
        container.appendChild(this.element)
        pushUI(this);
    }
}


function selectItemToBurn(index) {

    const obj = inv[index];

    selectedItemsToBurn[0] = {
        object: obj,
        src: obj.sprite.image.src,
        id: obj.id
    };

    for (let i = uiStack.length - 1; i >= 0; i--) {
    if (uiStack[i] instanceof Fogueira) {
        uiStack[i].done();
    }
}
    // cria UMA vez
    if (!fogueira || !fogueira.element) {
    fogueira = new Fogueira({
        id1: selectedItemsToBurn[0].id,
        src1: selectedItemsToBurn[0].src
    });

    fogueira.init(document.querySelector(".game-container"));
} else {
    fogueira.updateSlot1(selectedItemsToBurn[0]);
}
  for (let i = uiStack.length - 1; i >= 0; i--) {
        if (uiStack[i] instanceof InventoryToBurn) {
            uiStack[i].done();
        }
    }
    
}
function burnObject() {

    if (!selectedItemsToBurn[0]) return;

    const item = selectedItemsToBurn[0].object;

      console.log(item.id)
    // 🔥 esquenta vergalhão frio
if (item.id === "vergalhao" || item.id === "vergalhaoquente") {

        item.heatCharges = invMax;
        item.setHotState(true);

        if(quest2Progress1==true && quest2Progress2==false){
          quest2Progress2=true
     localStorage.setItem('quest2Progress2', quest2Progress2);
           const quest1 = new QuestFazerPife({})
                      quest1.init( document.querySelector(".game-container"));
        }

        console.log("Vergalhão aquecido!");
         for (let i = uiStack.length - 1; i >= 0; i--) {
        if (uiStack[i] instanceof Fogueira) {
            uiStack[i].done();
        }
    }
    if(quest2Progress2==true && quest2Progress3 ==false){
        return
    }
     const invLoc = new Inventory({
            text: "O Vergalhão já está quente",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));
    }


    // 🔥 cozinhar peixe
    if (item.id === "peixe1") {
           let removedOne = false;
           console.log(item)
console.log("peixe cozido")
 showFloatText("Peixe Cozido", 80, 40, "rgb(120, 60, 173)");
 quest1Progress2 = true
 localStorage.setItem('quest1Progress2', quest1Progress2);
  inv = inv.filter(object => {
    if (object.id  === "peixe1" && !removedOne) {
      removedOne = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });

inv.push(new Peixe1Cozido())
 saveInventory()

 let hasIngredient1 = false;
       inv.forEach((object) => {
  
       if (object.id === 'peixe1') {
           hasIngredient1 = true;
           console.log("object found")
       }
  
  }) 
  
  if( hasIngredient1 === true){
  const fpg = new Fogueira({
            text: "Cozinhar mais um?",
            src1: "/image/peixe/peixe1.png",
            onComplete: () => {}
        });

        fpg.init(document.querySelector(".game-container"));
}else{

selectedItemsToBurn = [];
  for (let i = uiStack.length - 1; i >= 0; i--) {
        if (uiStack[i] instanceof Fogueira) {
            uiStack[i].done();
        }
    }

    if(quest1Progress1==true && quest1Progress2==true && quest1Progress3==true){
     const invLoc = new Inventory({
            text: "O Vergalhão já está quente",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));}}
    }

    // 🔥 cozinhar peixe
    if (item.id === "peixe5") {
           let removedOne = false;
           console.log(item)
console.log("peixe cozido")
 showFloatText("Peixe Cozido", 500, 150, "rgb(120, 60, 173)");
  inv = inv.filter(object => {
    if (object.id  === "peixe5" && !removedOne) {
      removedOne = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });

inv.push(new Peixe5Cozido())
 saveInventory()

 let hasIngredient1 = false;
       inv.forEach((object) => {
  
       if (object.id === 'peixe5') {
           hasIngredient1 = true;
           console.log("object found")
       }
  
  }) 
  
  if( hasIngredient1 === true){
  const fpg = new Fogueira({
            text: "Cozinhar mais um?",
            src1: "/image/peixe/peixe5.png",
            onComplete: () => {}
        });

        fpg.init(document.querySelector(".game-container"));


      
          const inventory = uiStack.find(ui => ui instanceof Inventory);
           const newInv = new Inventory()
    if (inventory) {
        
        inventory.refresh();
    }else{
      
          newInv.init(document.querySelector(".game-container"));}
}else{

selectedItemsToBurn = [];
  for (let i = uiStack.length - 1; i >= 0; i--) {
        if (uiStack[i] instanceof Fogueira) {
            uiStack[i].done();
        }
    }
     const invLoc = new Inventory({
            text: "O Vergalhão já está quente",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));}
    }

// 🔥 cozinhar peixe
    if (item.id === "peixe10") {
           let removedOne = false;
           console.log(item)
console.log("peixe cozido")
 showFloatText("Peixe Cozido", 500, 150, "rgb(120, 60, 173)");
  inv = inv.filter(object => {
    if (object.id  === "peixe10" && !removedOne) {
      removedOne = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });

inv.push(new Peixe10Cozido())
 saveInventory()

 let hasIngredient1 = false;
       inv.forEach((object) => {
  
       if (object.id === 'peixe10') {
           hasIngredient1 = true;
           console.log("object found")
       }
  
  }) 
  
  if( hasIngredient1 === true){
   const fpg = new Fogueira({
            text: "Cozinhar mais um?",
            src1: "/image/peixe/peixe10.png",
            onComplete: () => {}
        });

        fpg.init(document.querySelector(".game-container"));
     
}else{

selectedItemsToBurn = [];
  for (let i = uiStack.length - 1; i >= 0; i--) {
        if (uiStack[i] instanceof Fogueira) {
            uiStack[i].done();
        }
    }
     const invLoc = new Inventory({
            text: "O Vergalhão já está quente",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));}
    }

 // 🔥 cozinhar peixe
    if (item.id === "peixe25") {
           let removedOne = false;
           console.log(item)
console.log("peixe cozido")
 showFloatText("Peixe Cozido", 500, 150, "rgb(120, 60, 173)");
  inv = inv.filter(object => {
    if (object.id  === "peixe25" && !removedOne) {
      removedOne = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });

inv.push(new Peixe25Cozido())
 saveInventory()

 let hasIngredient1 = false;
       inv.forEach((object) => {
  
       if (object.id === 'peixe25') {
           hasIngredient1 = true;
           console.log("object found")
       }
  
  }) 
  
  if( hasIngredient1 === true){
   const fpg = new Fogueira({
            text: "Cozinhar mais um?",
            src1: "/image/peixe/peixe25.png",
            onComplete: () => {}
        });

        fpg.init(document.querySelector(".game-container"));
     
}else{

selectedItemsToBurn = [];
  for (let i = uiStack.length - 1; i >= 0; i--) {
        if (uiStack[i] instanceof Fogueira) {
            uiStack[i].done();
        }
    }
     const invLoc = new Inventory({
            text: "O Vergalhão já está quente",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));}
    }

    // 🔥 cozinhar peixe
    if (item.id === "peixe50") {
           let removedOne = false;
           console.log(item)
console.log("peixe cozido")
 showFloatText("Peixe Cozido", 500, 150, "rgb(120, 60, 173)");
  inv = inv.filter(object => {
    if (object.id  === "peixe50" && !removedOne) {
      removedOne = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });

inv.push(new Peixe50Cozido())
 saveInventory()

 let hasIngredient1 = false;
       inv.forEach((object) => {
  
       if (object.id === 'peixe50') {
           hasIngredient1 = true;
           console.log("object found")
       }
  
  }) 
  
  if( hasIngredient1 === true){
    const fpg = new Fogueira({
            text: "Cozinhar mais um?",
            src1: "/image/peixe/peixe50.png",
            onComplete: () => {}
        });

        fpg.init(document.querySelector(".game-container"));
     
}else{
selectedItemsToBurn = [];

  for (let i = uiStack.length - 1; i >= 0; i--) {
        if (uiStack[i] instanceof Fogueira) {
            uiStack[i].done();
        }
    }
     const invLoc = new Inventory({
            text: "O Vergalhão já está quente",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));}
    }

    // 🔥 cozinhar peixe
    if (item.id === "peixe100") {
           let removedOne = false;
           console.log(item)
console.log("peixe cozido")
 showFloatText("Peixe Cozido", 500, 150, "rgb(120, 60, 173)");
  inv = inv.filter(object => {
    if (object.id  === "peixe100" && !removedOne) {
      removedOne = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });

inv.push(new Peixe100Cozido())
 saveInventory()

 let hasIngredient1 = false;
       inv.forEach((object) => {
  
       if (object.id === 'peixe100') {
           hasIngredient1 = true;
           console.log("object found")
       }
  
  }) 
  
  if( hasIngredient1 === true){
    const fpg = new Fogueira({
            text: "Cozinhar mais um?",
            src1: "/image/peixe/peixe100.png",
            onComplete: () => {}
        });

        fpg.init(document.querySelector(".game-container"));
     
}else{

selectedItemsToBurn = [];
  for (let i = uiStack.length - 1; i >= 0; i--) {
        if (uiStack[i] instanceof Fogueira) {
            uiStack[i].done();
        }
    }
     const invLoc = new Inventory({
            text: "O Vergalhão já está quente",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));}
    }

// 🔥 cozinhar peixe
    if (item.id === "peixe200") {
           let removedOne = false;
           console.log(item)
console.log("peixe cozido")
 showFloatText("Peixe Cozido", 500, 150, "rgb(120, 60, 173)");
  inv = inv.filter(object => {
    if (object.id  === "peixe200" && !removedOne) {
      removedOne = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });

inv.push(new Peixe200Cozido())
 saveInventory()

 let hasIngredient1 = false;
       inv.forEach((object) => {
  
       if (object.id === 'peixe200') {
           hasIngredient1 = true;
           console.log("object found")
       }
  
  }) 
  
  if( hasIngredient1 === true){
    const fpg = new Fogueira({
            text: "Cozinhar mais um?",
            src1: "/image/peixe/peixe200.png",
            onComplete: () => {}
        });

        fpg.init(document.querySelector(".game-container"));
     
}else{

selectedItemsToBurn = [];
  for (let i = uiStack.length - 1; i >= 0; i--) {
        if (uiStack[i] instanceof Fogueira) {
            uiStack[i].done();
        }
    }
     const invLoc = new Inventory({
            text: "O Vergalhão já está quente",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));}
    }

    // 🔥 cozinhar peixe
    if (item.id === "peixe500") {
           let removedOne = false;
           console.log(item)
console.log("peixe cozido")
 showFloatText("Peixe Cozido", 500, 150, "rgb(120, 60, 173)");
  inv = inv.filter(object => {
    if (object.id  === "peixe500" && !removedOne) {
      removedOne = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });

inv.push(new Peixe500Cozido())
 saveInventory()

 let hasIngredient1 = false;
       inv.forEach((object) => {
  
       if (object.id === 'peixe500') {
           hasIngredient1 = true;
           console.log("object found")
       }
  
  }) 
  
  if( hasIngredient1 === true){
    const fpg = new Fogueira({
            text: "Cozinhar mais um?",
            src1: "/image/peixe/peixe500.png",
            onComplete: () => {}
        });

        fpg.init(document.querySelector(".game-container"));
     
}else{

selectedItemsToBurn = [];
  for (let i = uiStack.length - 1; i >= 0; i--) {
        if (uiStack[i] instanceof Fogueira) {
            uiStack[i].done();
        }
    }
     const invLoc = new Inventory({
            text: "O Vergalhão já está quente",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));}
    }

    // 🔥 fazer poção de força
    if (item.id === "rawstrenghtpotion") {

         let hasIngredient234 = false;

       inv.forEach((object) => {
  
       if (object.id === 'garrafa') {
           hasIngredient234 = true;
           console.log("object found")
       }
  
  }) 

   console.log(hasIngredient234)

  if( hasIngredient234 === false){

         while (uiStack.length > 0) {
        const ui = uiStack.pop();
        if (ui && typeof ui.done === "function") {
            ui.done();
        }
    }
      const message = new TextMessage({
            text: "sem garrafa no inventario",
            onComplete: () => {}
        });

        message.init(document.querySelector(".game-container"));
     return; // 🛑 PARA A FUNÇÃO AQUI
  }

          
           console.log(item)
console.log("Poção Cozida")
updateAlchemyxp(30)
showFloatText("+30 Xp de Alquimia", 500, 150, "rgb(97, 218, 75)");
   console.log("+30 Xp")

    let removedOne = false;
  inv = inv.filter(object => {
    if (object.id  === "rawstrenghtpotion" && !removedOne) {
      removedOne = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });
 let removedTwo = false;
           

  inv = inv.filter(object => {
    if (object.id  === "garrafa" && !removedTwo) {
      removedTwo = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });

inv.push(new PoçãoForça())
inv.push(new Panela())
 saveInventory()

 let hasIngredient1 = false;
       inv.forEach((object) => {
  
       if (object.id === 'rawstrenghtpotion') {
           hasIngredient1 = true;
           console.log("object found")
       }
  
  }) 

  
  
  if( hasIngredient1 === true){
  const fpg = new Fogueira({
            text: "O Vergalhão já está quente",
            onComplete: () => {}
        });

        fpg.init(document.querySelector(".game-container"));
     
}else{

selectedItemsToBurn = [];
  for (let i = uiStack.length - 1; i >= 0; i--) {
        if (uiStack[i] instanceof Fogueira) {
            uiStack[i].done();
        }
    }
     const invLoc = new Inventory({
            text: "O Vergalhão já está quente",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));}
    }

    // 🔥 fazer poção de riqueza
    if (item.id === "rawwealthpotion") {

         let hasIngredient234 = false;

       inv.forEach((object) => {
  
       if (object.id === 'garrafa') {
           hasIngredient234 = true;
           console.log("object found")
       }
  
  }) 

   console.log(hasIngredient234)

  if( hasIngredient234 === false){

         while (uiStack.length > 0) {
        const ui = uiStack.pop();
        if (ui && typeof ui.done === "function") {
            ui.done();
        }
    }
      const message = new TextMessage({
            text: "sem garrafa no inventario",
            onComplete: () => {}
        });

        message.init(document.querySelector(".game-container"));
     return; // 🛑 PARA A FUNÇÃO AQUI
  }

           let removedOne = false;
           console.log(item)
console.log("Poção Cozida")
updateAlchemyxp(40)
showFloatText("+40 Xp de Alquimia", 500, 150, "rgb(97, 218, 75)");
   console.log("+40 Xp")
  inv = inv.filter(object => {
    if (object.id  === "rawwealthpotion" && !removedOne) {
      removedOne = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });
 let removedTwo = false;
           

  inv = inv.filter(object => {
    if (object.id  === "garrafa" && !removedTwo) {
      removedTwo = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });

inv.push(new PoçãoRiqueza())
inv.push(new Panela())
 saveInventory()

 let hasIngredient1 = false;
       inv.forEach((object) => {
  
       if (object.id === 'rawwealthpotion') {
           hasIngredient1 = true;
           console.log("object found")
       }
  
  }) 

  
  
  if( hasIngredient1 === true){
  const fpg = new Fogueira({
            text: "O Vergalhão já está quente",
            onComplete: () => {}
        });

        fpg.init(document.querySelector(".game-container"));
     
}else{

selectedItemsToBurn = [];
  for (let i = uiStack.length - 1; i >= 0; i--) {
        if (uiStack[i] instanceof Fogueira) {
            uiStack[i].done();
        }
    }
     const invLoc = new Inventory({
            text: "O Vergalhão já está quente",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));}
    }

    // 🔥 fazer chá
    if (item.id === "rawcalmtea") {

         let hasIngredient234 = false;

       inv.forEach((object) => {
  
       if (object.id === 'garrafa') {
           hasIngredient234 = true;
           console.log("object found")
       }
  
  }) 

   console.log(hasIngredient234)

  if( hasIngredient234 === false){

         while (uiStack.length > 0) {
        const ui = uiStack.pop();
        if (ui && typeof ui.done === "function") {
            ui.done();
        }
    }
      const message = new TextMessage({
            text: "sem garrafa no inventario",
            onComplete: () => {}
        });

        message.init(document.querySelector(".game-container"));
     return; // 🛑 PARA A FUNÇÃO AQUI
  }

           let removedOne = false;
           console.log(item)
console.log("Poção Cozida")
updateAlchemyxp(25)
showFloatText("+25 Xp de Alquimia", 500, 150, "rgb(97, 218, 75)");
   console.log("+25 Xp")
  inv = inv.filter(object => {
    if (object.id  === "rawcalmtea" && !removedOne) {
      removedOne = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });
 let removedTwo = false;
           

  inv = inv.filter(object => {
    if (object.id  === "garrafa" && !removedTwo) {
      removedTwo = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });

inv.push(new CháTranquilidade())
inv.push(new Panela())
 saveInventory()

 let hasIngredient1 = false;
       inv.forEach((object) => {
  
       if (object.id === 'rawcalmtea') {
           hasIngredient1 = true;
           console.log("object found")
       }
  
  }) 

  
  
  if( hasIngredient1 === true){
  const fpg = new Fogueira({
            text: "O Vergalhão já está quente",
            onComplete: () => {}
        });

        fpg.init(document.querySelector(".game-container"));
     
}else{

selectedItemsToBurn = [];
  for (let i = uiStack.length - 1; i >= 0; i--) {
        if (uiStack[i] instanceof Fogueira) {
            uiStack[i].done();
        }
    }
     const invLoc = new Inventory({
            text: "O Vergalhão já está quente",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));}
    }

    // 🔥 fazer chá
    if (item.id === "rawwisepotion") {

         let hasIngredient234 = false;

       inv.forEach((object) => {
  
       if (object.id === 'garrafa') {
           hasIngredient234 = true;
           console.log("object found")
       }
  
  }) 

   console.log(hasIngredient234)

  if( hasIngredient234 === false){

         while (uiStack.length > 0) {
        const ui = uiStack.pop();
        if (ui && typeof ui.done === "function") {
            ui.done();
        }
    }
      const message = new TextMessage({
            text: "sem garrafa no inventario",
            onComplete: () => {}
        });

        message.init(document.querySelector(".game-container"));
     return; // 🛑 PARA A FUNÇÃO AQUI
  }

           let removedOne = false;
           console.log(item)
console.log("Poção Cozida")
updateAlchemyxp(35)
showFloatText("+35 Xp de Alquimia", 500, 150, "rgb(97, 218, 75)");
   console.log("+35 Xp")
  inv = inv.filter(object => {
    if (object.id  === "rawwisepotion" && !removedOne) {
      removedOne = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });
 let removedTwo = false;
           

  inv = inv.filter(object => {
    if (object.id  === "garrafa" && !removedTwo) {
      removedTwo = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });

inv.push(new PoçãoSabedoria())
inv.push(new Panela())
 saveInventory()

 let hasIngredient1 = false;
       inv.forEach((object) => {
  
       if (object.id === 'rawwisepotion') {
           hasIngredient1 = true;
           console.log("object found")
       }
  
  }) 

  
  
  if( hasIngredient1 === true){
  const fpg = new Fogueira({
            text: "O Vergalhão já está quente",
            onComplete: () => {}
        });

        fpg.init(document.querySelector(".game-container"));
     
}else{

selectedItemsToBurn = [];
  for (let i = uiStack.length - 1; i >= 0; i--) {
        if (uiStack[i] instanceof Fogueira) {
            uiStack[i].done();
        }
    }
     const invLoc = new Inventory({
            text: "O Vergalhão já está quente",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));}
    }

    // ⚠ já quente
    //else if (item.id === "vergalhaoquente") {

    //    const textMessage = new TextMessageMinima({
      //      text: "O Vergalhão já está quente",
       //     onComplete: () => {}
      //  });

       // textMessage.init(document.querySelector(".game-container"));
  //  }
}