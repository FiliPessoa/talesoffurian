
class CollectionFish{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("Collection");
      
        this.element.innerHTML = `
       
  
        <div class=" collectionName" onclick="selectCollection(${0})"> Coleção de Peixes </div>
        <div class="collectionEstante">
            <div class="collectionFrame">
            <div class="fishFrame">
            <img width="80" height="80" id="randomImage" src="${hasi1c2 ? 'image/peixe/peixe1.png' : 'image/emptyCollection/peixe1.png'}" alt="" onclick="addItemToFishCollection('peixe1')">
            </div>    
            <div class="collectionFrame">
            <div class="fishFrame">
            <img width="80" height="80" id="randomImage" src="${hasi2c2 ? 'image/peixe/peixe5.png' : 'image/emptyCollection/peixe5.png'}" alt="" onclick="addItemToFishCollection('peixe5')">
            </div>  
            <div class="collectionFrame">
            <div class="fishFrame">
            <img width="80" height="80" id="randomImage" src="${hasi3c2 ? 'image/peixe/peixe10.png' : 'image/emptyCollection/peixe10.png'}" alt="" onclick="addItemToFishCollection('peixe10')">
            </div>     
            <div class="collectionFrame">
            <div class="fishFrame">
            <img width="80" height="80" id="randomImage" src="${hasi4c2 ? 'image/peixe/peixe25.png' : 'image/emptyCollection/peixe25.png'}" alt="" onclick="addItemToFishCollection('peixe25')">
            </div>  
            <div class="collectionFrame">
            <div class="fishFrame">
                <img <img width="80" height="80" id="randomImage" src="${hasi5c2 ? 'image/peixe/peixe50.png' : 'image/emptyCollection/peixe50.png'}" alt="" onclick="addItemToFishCollection('peixe50')">
            </div>  
            <div class="collectionFrame">
            <div class="fishFrame">
            <img width="80" height="80" id="randomImage" src="${hasi6c2 ? 'image/peixe/peixe100.png' : 'image/emptyCollection/peixe100.png'}" alt="" onclick="addItemToFishCollection('peixe100')">
            </div>  
            <div class="collectionFrame">
            <div class="fishFrame">
            <img width="80" height="80" id="randomImage" src="${hasi7c2 ? 'image/peixe/peixe200.png' : 'image/emptyCollection/peixe200.png'}" alt="" onclick="addItemToFishCollection('peixe200')">
            </div>  
            <div class="collectionFrame">
            <div class="fishFrame">
            <img width="80" height="80" id="randomImage" src="${hasi8c2 ? 'image/peixe/peixe500.png' : 'image/emptyCollection/peixe500.png'}" alt="" onclick="addItemToFishCollection('peixe500')">
            </div>      
      
        
      `;
        
     
        
    
     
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
          const enu = uiStack.find(ui => ui instanceof CollectionMenu);
    if (enu) enu.done();
    const eny = uiStack.find(ui => ui instanceof CollectionFish);
    if (eny) eny.done();
        this.createElement();
        container.appendChild(this.element)
         pushUI(this);
    }
}


  

  
function addItemToFishCollection(objectid) {
    let hasIngredient144 = false; // Define the variable


  
   
    console.log(mission4Complete)
if(mission4Complete == false){
     if (hasi1c1==true && hasi2c1==true && hasi3c1==true && hasi4c1==true && hasi5c1==true && hasi6c1==true){
   quest4Progress2 = true
    console.log(quest4Progress2)
  localStorage.setItem('quest4Progress2', quest4Progress2);

                      const quest1 = new QuestCompletarColeçãoDePlantas({})
                      quest1.init( document.querySelector(".game-container"));
                      const toRemove = uiStack.filter(ui =>
  ui instanceof CollectionPlant ||
  ui instanceof TextMessageMinima
);

toRemove.forEach(ui => ui.done());
  }
}

/*else{
                
                      const quest1 = new QuestCompletarColeçãoDePlantas({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof CollectionPlant);
    if (eny) eny.done();} */
  
  

    
  inv.forEach((object) => {
        if (object.id === objectid) {
            hasIngredient144 = true;
            console.log("item found");
        }
    });

if (objectid==="peixe1"){
    if( hasi1c2===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi1c2=true;
    setBool("hasi1c2", hasi1c2);
    inv = inv.filter(object => {
      if (object.id === "peixe1" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
} if (hasIngredient144===false) { 
    const textMessage2 = new TextMessageMinima({
        text: 'você não tem esse item no inventário',
        
    })
    textMessage2.init(document.querySelector(".game-container"))
}

}else{ if(inv.length > 13){
             
    const textMessage = new TextMessageMinima({
        text: 'Abra espaço no Inventário para tira item da coleção',
        
    })
    textMessage.init(document.querySelector(".game-container"))
  
   
}
else{
const textMessage2 = new TextMessageMinima({
    text: 'Objeto removido da Coleção',
    
})
textMessage2.init(document.querySelector(".game-container"))
inv.push(new Peixe1())
hasi1c2=false
setBool("hasi1c2", hasi1c2);
}
}saveInventory()}


if (objectid==="peixe5"){
    if( hasi2c2===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi2c2=true;
    setBool("hasi2c2", hasi2c2);
    inv = inv.filter(object => {
      if (object.id === "peixe5" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
} if (hasIngredient144===false) { 
    const textMessage2 = new TextMessageMinima({
        text: 'você não tem esse item no inventário',
        
    })
    textMessage2.init(document.querySelector(".game-container"))
}

}else{ if(inv.length > 13){
             
    const textMessage = new TextMessageMinima({
        text: 'Abra espaço no Inventário para tira item da coleção',
        
    })
    textMessage.init(document.querySelector(".game-container"))
  
   
}
else{
const textMessage2 = new TextMessageMinima({
    text: 'Objeto removido da Coleção',
    
})
textMessage2.init(document.querySelector(".game-container"))
inv.push(new Peixe5())
hasi2c2=false
setBool("hasi2c2", hasi2c2);
}
}saveInventory()}
if (objectid==="peixe10"){
    if( hasi3c2===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi3c2=true;
    setBool("hasi3c2", hasi3c2);
    inv = inv.filter(object => {
      if (object.id === "peixe10" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
} if (hasIngredient144===false) { 
    const textMessage2 = new TextMessageMinima({
        text: 'você não tem esse item no inventário',
        
    })
    textMessage2.init(document.querySelector(".game-container"))
}

}else{ if(inv.length > 13){
             
    const textMessage = new TextMessageMinima({
        text: 'Abra espaço no Inventário para tira item da coleção',
        
    })
    textMessage.init(document.querySelector(".game-container"))
  
   
}
else{
const textMessage2 = new TextMessageMinima({
    text: 'Objeto removido da Coleção',
    
})
textMessage2.init(document.querySelector(".game-container"))
inv.push(new Peixe10())
hasi3c2=false
 setBool("hasi3c2", hasi3c2);
}
}saveInventory()}


if (objectid==="peixe25"){
    if( hasi4c2===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi4c2=true;
     setBool("hasi4c2", hasi4c2);
    inv = inv.filter(object => {
      if (object.id === "peixe25" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
} if (hasIngredient144===false) { 
    const textMessage2 = new TextMessageMinima({
        text: 'você não tem esse item no inventário',
        
    })
    textMessage2.init(document.querySelector(".game-container"))
}

}else{ if(inv.length > 13){
             
    const textMessage = new TextMessageMinima({
        text: 'Abra espaço no Inventário para tira item da coleção',
        
    })
    textMessage.init(document.querySelector(".game-container"))
  
   
}
else{
const textMessage2 = new TextMessageMinima({
    text: 'Objeto removido da Coleção',
    
})
textMessage2.init(document.querySelector(".game-container"))
inv.push(new Peixe25())
hasi4c2=false
setBool("hasi4c2", hasi4c2);
} 
}saveInventory()}


if (objectid==="peixe50"){
    if( hasi5c2===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi5c2=true;
    setBool("hasi5c2", hasi5c2);
    inv = inv.filter(object => {
      if (object.id === "peixe50" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
} if (hasIngredient144===false) { 
    const textMessage2 = new TextMessageMinima({
        text: 'você não tem esse item no inventário',
        
    })
    textMessage2.init(document.querySelector(".game-container"))
}

}else{ if(inv.length > 13){
             
    const textMessage = new TextMessageMinima({
        text: 'Abra espaço no Inventário para tira item da coleção',
        
    })
    textMessage.init(document.querySelector(".game-container"))
  
   
}
else{
const textMessage2 = new TextMessageMinima({
    text: 'Objeto removido da Coleção',
    
})
textMessage2.init(document.querySelector(".game-container"))
inv.push(new Peixe50())
hasi5c2=false
setBool("hasi5c2", hasi5c2);
} 
}saveInventory()}


if (objectid==="peixe100"){
    if( hasi6c2===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi6c2=true;
    setBool("hasi6c2", hasi6c2);
    inv = inv.filter(object => {
      if (object.id === "peixe100" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
} if (hasIngredient144===false) { 
    const textMessage2 = new TextMessageMinima({
        text: 'você não tem esse item no inventário',
        
    })
    textMessage2.init(document.querySelector(".game-container"))
}

}else{ if(inv.length > 13){
             
    const textMessage = new TextMessageMinima({
        text: 'Abra espaço no Inventário para tira item da coleção',
        
    })
    textMessage.init(document.querySelector(".game-container"))
  
   
}
else{
const textMessage2 = new TextMessageMinima({
    text: 'Objeto removido da Coleção',
    
})
textMessage2.init(document.querySelector(".game-container"))
inv.push(new Peixe100())
hasi6c2=false
setBool("hasi6c2", hasi6c2);
} 
}saveInventory()}

if (objectid==="peixe200"){
    if( hasi7c2===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi7c2=true;
    setBool("hasi7c2", hasi7c2);
    inv = inv.filter(object => {
      if (object.id === "peixe200" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
} if (hasIngredient144===false) { 
    const textMessage2 = new TextMessageMinima({
        text: 'você não tem esse item no inventário',
        
    })
    textMessage2.init(document.querySelector(".game-container"))
}

}else{ if(inv.length > 13){
             
    const textMessage = new TextMessageMinima({
        text: 'Abra espaço no Inventário para tira item da coleção',
        
    })
    textMessage.init(document.querySelector(".game-container"))
  
   
}
else{
const textMessage2 = new TextMessageMinima({
    text: 'Objeto removido da Coleção',
    
})
textMessage2.init(document.querySelector(".game-container"))
inv.push(new Peixe200())
hasi7c2=false
setBool("hasi7c2", hasi7c2);
} 
}saveInventory()}


if (objectid==="peixe500"){
    if( hasi8c2===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi8c2=true;
    setBool("hasi8c2", hasi8c2);
    inv = inv.filter(object => {
      if (object.id === "peixe500" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
} if (hasIngredient144===false) { 
    const textMessage2 = new TextMessageMinima({
        text: 'você não tem esse item no inventário',
        
    })
    textMessage2.init(document.querySelector(".game-container"))
}

}else{ if(inv.length > 13){
             
    const textMessage = new TextMessageMinima({
        text: 'Abra espaço no Inventário para tira item da coleção',
        
    })
    textMessage.init(document.querySelector(".game-container"))
  
   
}
else{
const textMessage2 = new TextMessageMinima({
    text: 'Objeto removido da Coleção',
    
})
textMessage2.init(document.querySelector(".game-container"))
inv.push(new Peixe500())
hasi8c2=false
setBool("hasi8c2", hasi8c2);
} 
}saveInventory()}

  if(mission11Complete == false){
                     if (hasi1c2==true && hasi2c2==true && hasi3c2==true && hasi4c2==true && hasi5c2==true && hasi6c2==true && hasi7c2==true && hasi8c2==true){
   quest11Progress1 = true
    console.log(quest11Progress1)
     localStorage.setItem('quest11Progress1', quest11Progress1);
      const eny = uiStack.find(ui => ui instanceof CollectionInstruments);
    if (eny) eny.done();

                        const quest1 = new QuestCompletarColeçãoDePeixes({ 
      })
       quest1.init( document.querySelector(".game-container"));
                 return
                    }
  
  }
  
        const collectionPlant = new CollectionFish({
            
        });
        collectionPlant.init(document.querySelector(".game-container"));
        const collectionAnterior = CollectionMenu({
            
        });
        collectionAnterior.resolve(document.querySelector(".game-container"));
    


  
}

