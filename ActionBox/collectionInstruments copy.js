
class CollectionInstrumentefsas{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("Collection");
      
        this.element.innerHTML = `
       
  
        <div class=" collectionName" onclick="selectCollection(${0})"> Coleção de Instrumentos</div>
        <div class="collectionEstante">
            <div class="collectionFrame">
            <div class="fishFrame">
                <img width="80" height="80" id="randomImage" src="${hasi1c5 ? 'image/instrumentos/pife.png' : 'image/emptyCollection/bambu.png'}" onclick="addItemToInstrumentsCollection('pife')" alt="">
            </div>     
             <div class="collectionFrame">
            <div class="fishFrame">
                <img width="80" height="80" id="randomImage" src="${hasi2c5 ? 'image/instrumentos/violao.png' : 'image/emptyCollection/violao.png'}" onclick="addItemToInstrumentsCollection('violao')" alt="">
            </div>  
             <div class="collectionFrame">
            <div class="fishFrame">
                <img width="80" height="80" id="randomImage" src="${hasi3c5 ? 'image/instrumentos/violao2.png' : 'image/emptyCollection/violao2.png'}" onclick="addItemToInstrumentsCollection('violao2')" alt="">
            </div>  
             <div class="collectionFrame">
            <div class="fishFrame">
                <img width="80" height="80" id="randomImage" src="${hasi4c5 ? 'image/instrumentos/tambor.png' : 'image/emptyCollection/drum.png'}" onclick="addItemToInstrumentsCollection('tambor')"  alt="">
            </div>    
            <div class="collectionFrame">
            <div class="fishFrame">
                <img width="80" height="80" id="randomImage" src="${hasi5c5 ? 'image/instrumentos/drum.png' : 'image/emptyCollection/bateria.png'}" onclick="addItemToInstrumentsCollection('bateria')"  alt="">
            </div>  
            <div class="collectionFrame">
            <div class="fishFrame">
                <img width="80" height="80" id="randomImage" src="${hasi6c5 ? 'image/instrumentos/caixa.png' : 'image/emptyCollection/caixa.png'}" onclick="addItemToInstrumentsCollection('caixaCantante')"  alt="">
            </div>  
            <div class="collectionFrame">
            <div class="fishFrame">
                <img width="80" height="80" id="randomImage" src="${hasi7c5 ? 'image/instrumentos/guitar2.png' : 'image/emptyCollection/guitar.png'}" onclick="addItemToInstrumentsCollection('mistyguitar')"  alt="">
            </div> 
            <div class="collectionFrame">
            <div class="fishFrame">
                <img width="80" height="80" id="randomImage" src="${hasi8c5 ? 'image/instrumentos/baixo.png' : 'image/emptyCollection/baixo.png'}" onclick="addItemToInstrumentsCollection('baixo')"  alt="">
            </div> 
            <div class="collectionFrame">
            <div class="fishFrame">
                <img width="80" height="80" id="randomImage" src="${hasi9c5 ? 'image/instrumentos/piano.png' : 'image/emptyCollection/piano.png'}" onclick="addItemToInstrumentsCollection('piano')"  alt="">
            </div>  
             <div class="collectionFrame">
            <div class="fishFrame">
                <img width="80" height="80" id="randomImage" src="${hasi10c5 ? 'image/instrumentos/guitar1.png' : 'image/emptyCollection/guitar.png'}" onclick="addItemToInstrumentsCollection('distyguitar')"  alt="">
            </div> 
            <div class="collectionFrame">
            <div class="fishFrame">
                <img width="80" height="80" id="randomImage" src="${hasi11c5 ? 'image/instrumentos/guitar.png' : 'image/emptyCollection/guitar2.png'}" onclick="addItemToInstrumentsCollection('buskyguitar')"  alt="">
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
        this.createElement();
        container.appendChild(this.element)
         pushUI(this);
    }
}


  
  
function addItemToInstrumentsCollection(objectid) {
    let hasIngredient144 = false; // Define the variable
    
  inv.forEach((object) => {
        if (object.id === objectid) {
            hasIngredient144 = true;
            console.log("item found");
        }
    });

if (objectid==="pife"){
    if( hasi1c5===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi1c5=true;
    setBool("hasi1c5", hasi1c5);
    inv = inv.filter(object => {
      if (object.id === "pife" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
} if (hasIngredient144===false) { 
    const textMessage2 = new TextMessageMinima({
        text: 'você não tem esse item no inventário',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))
}

}else{ if(inv.length > 13){
             
    const textMessage = new TextMessageMinima({
        text: 'Abra espaço no Inventário para tira item da coleção',
        onComplete: () => resolve()
    })
    textMessage.init(document.querySelector(".game-container"))
  
   
}
else{
const textMessage2 = new TextMessageMinima({
    text: 'Objeto removido da Coleção',
    onComplete: () => resolve()
})
textMessage2.init(document.querySelector(".game-container"))
inv.push(new Pife({
                tom: TomGenerator.randomTom(),
                onComplete: () => resolve()
            }))
hasi1c5=false
setBool("hasi1c5", hasi1c5);
}
}
saveInventory()}


if (objectid==="violao"){
    if( hasi2c5===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi2c5=true;
    setBool("hasi2c5", hasi2c5);
    inv = inv.filter(object => {
      if (object.id === "violao" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
} if (hasIngredient144===false) { 
    const textMessage2 = new TextMessageMinima({
        text: 'você não tem esse item no inventário',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))
}

}else{ if(inv.length > 13){
             
    const textMessage = new TextMessageMinima({
        text: 'Abra espaço no Inventário para tira item da coleção',
        onComplete: () => resolve()
    })
    textMessage.init(document.querySelector(".game-container"))
  
   
}
else{
const textMessage2 = new TextMessageMinima({
    text: 'Objeto removido da Coleção',
    onComplete: () => resolve()
})
textMessage2.init(document.querySelector(".game-container"))
inv.push(new Violao())
hasi2c5=false
setBool("hasi2c5", hasi2c5);
}
}
saveInventory()}

if (objectid==="violao2"){
    if( hasi3c5===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi3c5=true;
     setBool("hasi3c5", hasi3c5);
    inv = inv.filter(object => {
      if (object.id === "violao2" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
} if (hasIngredient144===false) { 
    const textMessage2 = new TextMessageMinima({
        text: 'você não tem esse item no inventário',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))
}

}else{ if(inv.length > 13){
             
    const textMessage = new TextMessageMinima({
        text: 'Abra espaço no Inventário para tira item da coleção',
        onComplete: () => resolve()
    })
    textMessage.init(document.querySelector(".game-container"))
  
   
}
else{
const textMessage2 = new TextMessageMinima({
    text: 'Objeto removido da Coleção',
    onComplete: () => resolve()
})
textMessage2.init(document.querySelector(".game-container"))
inv.push(new Violao2())
hasi3c5=false
setBool("hasi3c5", hasi3c5);
} 
}
saveInventory()}


if (objectid==="tambor"){
    if( hasi4c5===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi4c5=true;
    setBool("hasi4c5", hasi4c5);
    inv = inv.filter(object => {
      if (object.id === "tambor" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
} if (hasIngredient144===false) { 
    const textMessage2 = new TextMessageMinima({
        text: 'você não tem esse item no inventário',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))
}

}else{ if(inv.length > 13){
             
    const textMessage = new TextMessageMinima({
        text: 'Abra espaço no Inventário para tira item da coleção',
        onComplete: () => resolve()
    })
    textMessage.init(document.querySelector(".game-container"))
  
   
}
else{
const textMessage2 = new TextMessageMinima({
    text: 'Objeto removido da Coleção',
    onComplete: () => resolve()
})
textMessage2.init(document.querySelector(".game-container"))
inv.push(new Tambor())
hasi4c5=false
setBool("hasi4c5", hasi4c5);
} 
}
saveInventory()}


if (objectid==="bateria"){
    if( hasi5c5===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi5c5=true;
    setBool("hasi5c5", hasi5c5);
    inv = inv.filter(object => {
      if (object.id === "bateria" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
} if (hasIngredient144===false) { 
    const textMessage2 = new TextMessageMinima({
        text: 'você não tem esse item no inventário',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))
}

}else{ if(inv.length > 13){
             
    const textMessage = new TextMessageMinima({
        text: 'Abra espaço no Inventário para tira item da coleção',
        onComplete: () => resolve()
    })
    textMessage.init(document.querySelector(".game-container"))
  
   
}
else{
const textMessage2 = new TextMessageMinima({
    text: 'Objeto removido da Coleção',
    onComplete: () => resolve()
})
textMessage2.init(document.querySelector(".game-container"))
inv.push(new Drum())
hasi5c5=false
setBool("hasi5c5", hasi5c5);
} 
}
saveInventory()}

if (objectid==="caixaCantante"){
    if( hasi6c5===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi6c5=true;
    setBool("hasi6c5", hasi6c5);
    inv = inv.filter(object => {
      if (object.id === "caixaCantante" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
} if (hasIngredient144===false) { 
    const textMessage2 = new TextMessageMinima({
        text: 'você não tem esse item no inventário',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))
}

}else{ if(inv.length > 13){
             
    const textMessage = new TextMessageMinima({
        text: 'Abra espaço no Inventário para tira item da coleção',
        onComplete: () => resolve()
    })
    textMessage.init(document.querySelector(".game-container"))
  
   
}
else{
const textMessage2 = new TextMessageMinima({
    text: 'Objeto removido da Coleção',
    onComplete: () => resolve()
})
textMessage2.init(document.querySelector(".game-container"))
inv.push(new Caixa())
hasi6c5=false
setBool("hasi6c5", hasi6c5);
} 
}
saveInventory()}


if (objectid==="mistyguitar"){
    if( hasi7c5===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi7c5=true;
    setBool("hasi7c5", hasi7c5);
    inv = inv.filter(object => {
      if (object.id === "mistyguitar" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
} if (hasIngredient144===false) { 
    const textMessage2 = new TextMessageMinima({
        text: 'você não tem esse item no inventário',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))
}

}else{ if(inv.length > 13){
             
    const textMessage = new TextMessageMinima({
        text: 'Abra espaço no Inventário para tira item da coleção',
        onComplete: () => resolve()
    })
    textMessage.init(document.querySelector(".game-container"))
  
   
}
else{
const textMessage2 = new TextMessageMinima({
    text: 'Objeto removido da Coleção',
    onComplete: () => resolve()
})
textMessage2.init(document.querySelector(".game-container"))
inv.push(new MistyGuitar())
hasi7c5=false
setBool("hasi7c5", hasi7c5);
} 
}
saveInventory()}

if (objectid==="baixo"){
    if( hasi8c5===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi8c5=true;
    setBool("hasi8c5", hasi8c5);
    inv = inv.filter(object => {
      if (object.id === "baixo" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
} if (hasIngredient144===false) { 
    const textMessage2 = new TextMessageMinima({
        text: 'você não tem esse item no inventário',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))
}

}else{ if(inv.length > 13){
             
    const textMessage = new TextMessageMinima({
        text: 'Abra espaço no Inventário para tira item da coleção',
        onComplete: () => resolve()
    })
    textMessage.init(document.querySelector(".game-container"))
  
   
}
else{
const textMessage2 = new TextMessageMinima({
    text: 'Objeto removido da Coleção',
    onComplete: () => resolve()
})
textMessage2.init(document.querySelector(".game-container"))
inv.push(new Baixo())
hasi8c5=false
setBool("hasi8c5", hasi8c5);
} 
}
saveInventory()}

if (objectid==="piano"){
    if( hasi9c5===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi9c5=true;
    setBool("hasi9c5", hasi9c5);
    inv = inv.filter(object => {
      if (object.id === "piano" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
} if (hasIngredient144===false) { 
    const textMessage2 = new TextMessageMinima({
        text: 'você não tem esse item no inventário',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))
}

}else{ if(inv.length > 13){
             
    const textMessage = new TextMessageMinima({
        text: 'Abra espaço no Inventário para tira item da coleção',
        onComplete: () => resolve()
    })
    textMessage.init(document.querySelector(".game-container"))
  
   
}
else{
const textMessage2 = new TextMessageMinima({
    text: 'Objeto removido da Coleção',
    onComplete: () => resolve()
})
textMessage2.init(document.querySelector(".game-container"))
inv.push(new Piano())
hasi9c5=false
setBool("hasi9c5", hasi9c5);
} 
}
saveInventory()}

if (objectid==="distyguitar"){
    if( hasi10c5===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi10c5=true;
    setBool("hasi10c5", hasi10c5);
    inv = inv.filter(object => {
      if (object.id === "distyguitar" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
} if (hasIngredient144===false) { 
    const textMessage2 = new TextMessageMinima({
        text: 'você não tem esse item no inventário',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))
}

}else{ if(inv.length > 13){
             
    const textMessage = new TextMessageMinima({
        text: 'Abra espaço no Inventário para tira item da coleção',
        onComplete: () => resolve()
    })
    textMessage.init(document.querySelector(".game-container"))
  
   
}
else{
const textMessage2 = new TextMessageMinima({
    text: 'Objeto removido da Coleção',
    onComplete: () => resolve()
})
textMessage2.init(document.querySelector(".game-container"))
inv.push(new DistyGuitar())
hasi10c5=false
setBool("hasi10c5", hasi10c5);
} 
}
saveInventory()}

if (objectid==="buskyguitar"){
    if( hasi11c5===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi11c5=true;
    setBool("hasi11c5", hasi11c5);
    inv = inv.filter(object => {
      if (object.id === "buskyguitar" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
} if (hasIngredient144===false) { 
    const textMessage2 = new TextMessageMinima({
        text: 'você não tem esse item no inventário',
        onComplete: () => resolve()
    })
    textMessage2.init(document.querySelector(".game-container"))
}

}else{ if(inv.length > 13){
             
    const textMessage = new TextMessageMinima({
        text: 'Abra espaço no Inventário para tira item da coleção',
        onComplete: () => resolve()
    })
    textMessage.init(document.querySelector(".game-container"))
  
   
}
else{
const textMessage2 = new TextMessageMinima({
    text: 'Objeto removido da Coleção',
    onComplete: () => resolve()
})
textMessage2.init(document.querySelector(".game-container"))
inv.push(new BuskyGuitar())
hasi11c5=false
setBool("hasi11c5", hasi11c5);
} 
}
saveInventory()}

        const collectionPlant = new CollectionInstruments({
            onComplete: () => resolve()
        });
        collectionPlant.init(document.querySelector(".game-container"));
        const collectionAnterior = CollectionMenu({
            onComplete: () => resolve()
        });
        collectionAnterior.resolve(document.querySelector(".game-container"));
    

}

