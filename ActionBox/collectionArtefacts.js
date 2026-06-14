
class CollectionArtefacts{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    createElement() {
        
        this.element = document.createElement("div");
        this.element.classList.add("Collection");
      
        this.element.innerHTML = `
       
  
        <div class=" collectionName" onclick="selectCollection(${0})"> Coleção de Itens Lendários</div>
        <div class="collectionEstante">
             <div class="collectionFrame">
             <div class="fishFrame">
                <img width="80" height="80" id="randomImage" src="${hasi8c6 ? 'image/cristais/lakestone.png' : 'image/emptyCollection/lakestone.png'}" onclick="addItemToArtefactsCollection('jade')" alt="">
            </div>  
               <div class="collectionFrame">
            <div class="fishFrame">
                <img width="80" height="80" id="randomImage" src="${hasi2c6 ? 'image/itensLendarios/pifeLendario.png' : 'image/emptyCollection/pifeLendario.png'}" onclick="addItemToArtefactsCollection('pifeLendario')" alt="">
            </div>  
             <div class="collectionFrame">
            <div class="fishFrame">
                <img width="80" height="80" id="randomImage" src="${hasi1c6 ? 'image/itensLendarios/legendaryGuitar.png' : 'image/emptyCollection/legendaryGuitar.png'}" onclick="addItemToArtefactsCollection('legendaryGuitar')" alt="">
            </div>  
             <div class="collectionFrame">
            <div class="fishFrame">
                <img width="80" height="80" id="randomImage" src="${hasi3c6 ? 'image/itensLendarios/badgeMilhao.png' : 'image/emptyCollection/badgeMilhao.png'}" onclick="addItemToArtefactsCollection('badgeMilhao')" alt="">
            </div>  
             <div class="collectionFrame">
            <div class="fishFrame">
                <img width="80" height="80" id="randomImage" src="${hasi4c6 ? 'image/itensLendarios/varaLendaria.png' : 'image/emptyCollection/varaLendaria.png'}" onclick="addItemToArtefactsCollection('varaLendaria')"  alt="">
            </div>    
            <div class="collectionFrame">
            <div class="fishFrame">
                <img width="80" height="80" id="randomImage" src="${hasi5c6 ? 'image/itensLendarios/bastaoLendario.png' : 'image/emptyCollection/bastaoLendario.png'}" onclick="addItemToArtefactsCollection('bastaoLendario')"  alt="">
            </div>  
            <div class="collectionFrame">
            <div class="fishFrame">
                <img width="80" height="80" id="randomImage" src="${hasi6c6 ? 'image/itensLendarios/harpaLendaria.png' : 'image/emptyCollection/harpaLendaria.png'}" onclick="addItemToArtefactsCollection('harpaLendaria')"  alt="">
            </div>  
            <div class="collectionFrame">
            <div class="fishFrame">
                <img width="80" height="80" id="randomImage" src="${hasi7c6 ? 'image/itensLendarios/badgeFurian.png' : 'image/emptyCollection/badgeFurian.png'}" onclick="addItemToArtefactsCollection('badgeFurian')"  alt="">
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
     const eny = uiStack.find(ui => ui instanceof CollectionArtefacts);
    if (eny) eny.done();
        this.createElement();
        container.appendChild(this.element)
         pushUI(this);
    }
}


  
  
function addItemToArtefactsCollection(objectid) {
    let hasIngredient144 = false; // Define the variable
    
  inv.forEach((object) => {
        if (object.id === objectid) {
            hasIngredient144 = true;
            console.log("item found");
        }
    });

if (objectid==="jade"){
    if( hasi8c6===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi8c6=true;
    setBool("hasi8c6", hasi8c6);
    inv = inv.filter(object => {
      if (object.id === "jade" && !removedOneaaa) {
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
inv.push(new PedradoLago())
hasi8c6=false
setBool("hasi8c6", hasi8c6);
}
}
saveInventory()}


if (objectid==="pifeLendario"){
    if( hasi2c6===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi2c6=true;
    setBool("hasi2c6", hasi2c6);
    inv = inv.filter(object => {
      if (object.id === "pifeLendario" && !removedOneaaa) {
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
inv.push(new PifeLendario())
hasi2c6=false
setBool("hasi2c6", hasi2c6);
saveInventory()
}
}
saveInventory()}

if (objectid==="legendaryGuitar"){
    if( hasi1c6===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi1c6=true;
    setBool("hasi1c6", hasi1c6);
    inv = inv.filter(object => {
      if (object.id === "legendaryGuitar" && !removedOneaaa) {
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
inv.push(new LegendaryGuitar())
hasi1c6=false
setBool("hasi1c6", hasi1c6);
saveInventory()
}
}
saveInventory()}

if (objectid==="badgeMilhao"){
    if( hasi3c6===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi3c6=true;
     setBool("hasi3c6", hasi3c6);
    inv = inv.filter(object => {
      if (object.id === "badgeMilhao" && !removedOneaaa) {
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
inv.push(new BadgeMilhao())
hasi3c6=false
setBool("hasi3c6", hasi3c6);
} 
}
saveInventory()}


if (objectid==="varaLendaria"){
    if( hasi4c6===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi4c6=true;
    setBool("hasi4c6", hasi4c6);
    inv = inv.filter(object => {
      if (object.id === "varaLendaria" && !removedOneaaa) {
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
inv.push(new VaraLendaria())
hasi4c6=false
setBool("hasi4c6", hasi4c6);
} 
}
saveInventory()}


if (objectid==="bastaoLendario"){
    if( hasi5c6===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi5c6=true;
    setBool("hasi5c6", hasi5c6);
    inv = inv.filter(object => {
      if (object.id === "bastaoLendario" && !removedOneaaa) {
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
inv.push(new BastaoLendario())
hasi5c6=false
setBool("hasi5c6", hasi5c6);
} 
}
saveInventory()}

if (objectid==="harpaLendaria"){
    if( hasi6c6===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi6c6=true;
    setBool("hasi6c6", hasi6c6);
    inv = inv.filter(object => {
      if (object.id === "harpaLendaria" && !removedOneaaa) {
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
inv.push(new HarpaLendaria())
hasi6c6=false
setBool("hasi6c6", hasi6c6);
} 
}
saveInventory()}


if (objectid==="badgeFurian"){
    if( hasi7c6===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi7c6=true;
    setBool("hasi7c6", hasi7c6);
    inv = inv.filter(object => {
      if (object.id === "badgeFurian" && !removedOneaaa) {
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
inv.push(new BadgeFurian())
hasi7c6=false
setBool("hasi7c6", hasi7c6);
} 
}
saveInventory()}


        const collectionPlant = new CollectionArtefacts({
            
        });
        collectionPlant.init(document.querySelector(".game-container"));
        const collectionAnterior = CollectionMenu({
            
        });
        collectionAnterior.resolve(document.querySelector(".game-container"));
    

}

