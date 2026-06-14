
class CollectionPotions{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("Collection");
      
        this.element.innerHTML = `
       
  
        <div class=" collectionName" onclick="selectCollection(${0})"> Coleção de Poções</div>
        <div class="collectionEstante">
            <div class="collectionFrame">
            <div class="fishFrame">
                             <div class="collectionNames">  Suco 1 </div>  
                <img width="80" height="80" id="randomImage" src="${hasi1c3 ? '/image/potions/bottlecider.png' : 'image/emptyCollection/bottle.png'}" onclick="addItemToPotionCollection('garrafavermelha')" alt="">

            </div>    
            <div class="collectionFrame">
            <div class="fishFrame">
            <div class="collectionNames">  Suco 2 </div>  
                <img width="80" height="80" id="randomImage" src="${hasi2c3 ? '/image/potions/bottlewine.png' : 'image/emptyCollection/bottle.png'}" onclick="addItemToPotionCollection('garrafaroxa')" alt="">
            </div>  
            <div class="collectionFrame">
            <div class="fishFrame">
            <div class="collectionNames">  Calma </div>  
                <img width="80" height="80" id="randomImage" src="${hasi3c3 ? '/image/potions/calmtea.png' : 'image/emptyCollection/bottle.png'}" onclick="addItemToPotionCollection('calmtea')" alt="">
            </div>     
            <div class="collectionFrame">
            <div class="fishFrame">
            <div class="collectionNames">  Sabedoria </div>  
                <img width="80" height="80" id="randomImage" src="${hasi4c3 ? '/image/potions/wisepotion.png' : 'image/emptyCollection/bottle.png'}" onclick="addItemToPotionCollection('wisepotion')" alt="">
            </div>  
            <div class="collectionFrame">
            <div class="fishFrame">
            <div class="collectionNames">  Força </div>  
                <img width="80" height="80" id="randomImage" src="${hasi5c3 ? '/image/potions/strenghtpotion.png' : 'image/emptyCollection/bottle.png'}" onclick="addItemToPotionCollection('strenghtpotion')" alt="">
            </div>  
            <div class="collectionFrame">
            <div class="fishFrame">
            <div class="collectionNames">  Dinheiro </div>  
                <img width="80" height="80" id="randomImage" src="${hasi6c3 ? '/image/potions/wealthpotion.png' : 'image/emptyCollection/bottle.png'}" onclick="addItemToPotionCollection('wealthpotion')" alt="">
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
        this.createElement();
        container.appendChild(this.element)
         pushUI(this);
    }
}


  

  function addItemToPotionCollection(objectid) {
    let hasIngredient144 = false; // Define the variable
  
  console.log(objectid)
  inv.forEach((object) => {
        if (object.id === objectid) {
            hasIngredient144 = true;
            console.log("item found");
             console.log(object)
        
        }
    });
if (objectid==="garrafavermelha"){
     
    if( hasi1c3===false){
if (hasIngredient144===true) { 
    console.log("object found");

    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi1c3=true;
    setBool("hasi1c3", hasi1c3);
    inv = inv.filter(object => {
      if (object.id === "garrafavermelha" && !removedOneaaa) {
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
 const potion = new BottleCider();

        inv.push(potion)
hasi1c3=false
setBool("hasi1c3", hasi1c3);
}
}
saveInventory()}

if (objectid==="garrafaroxa"){
    if( hasi2c3===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi2c3=true;
    setBool("hasi2c3", hasi2c3);
    inv = inv.filter(object => {
      if (object.id === "garrafaroxa" && !removedOneaaa) {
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
 const potion = new BottleWine()

        inv.push(potion)
hasi2c3=false
setBool("hasi2c3", hasi2c3);
}
}
saveInventory()}
if (objectid==="calmtea"){
    if( hasi3c3===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi3c3=true;
    setBool("hasi3c3", hasi3c3);
    inv = inv.filter(object => {
      if (object.id === "calmtea" && !removedOneaaa) {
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
 const potion = new CháTranquilidade();

        inv.push(potion)
hasi3c3=false
 setBool("hasi3c3", hasi3c3);
}
}
saveInventory()}


if (objectid==="wisepotion"){
    if( hasi4c3===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi4c3=true;
     setBool("hasi4c3", hasi4c3);
    inv = inv.filter(object => {
      if (object.id === "wisepotion" && !removedOneaaa) {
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
 const potion = new PoçãoSabedoria()

        inv.push(potion)
hasi4c3=false
setBool("hasi4c3", hasi4c3);
} 
}
saveInventory()}


if (objectid==="strenghtpotion"){
    if( hasi5c3===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi5c3=true;
    setBool("hasi5c3", hasi5c3);
    inv = inv.filter(object => {
      if (object.id === "strenghtpotion" && !removedOneaaa) {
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
 const potion = new PoçãoForça()

        inv.push(potion)
hasi5c3=false
setBool("hasi5c3", hasi5c3);
} 
}
saveInventory()}


if (objectid==="wealthpotion"){
    if( hasi6c3===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi6c3=true;
    setBool("hasi6c3", hasi6c3);
    inv = inv.filter(object => {
      if (object.id === "wealthpotion" && !removedOneaaa) {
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
 const potion = new PoçãoRiqueza()

        inv.push(potion)
hasi6c3=false
setBool("hasi6c3", hasi6c3);
} 
}
saveInventory()}

 if(mission12Complete == false){
                     if (hasi1c3==true && hasi2c3==true && hasi3c3==true && hasi4c3==true && hasi3c3==true && hasi6c3==true){
   quest12Progress1 = true
    console.log(quest12Progress1)
     localStorage.setItem('quest12Progress1', quest12Progress1);
      const eny = uiStack.find(ui => ui instanceof CollectionPotions);
    if (eny) eny.done();

                        const quest1 = new QuestCompletarColeçãoDePoçoes({ 
      })
       quest1.init( document.querySelector(".game-container"));
                 return
                    }
  
  }

   const oldCollection = uiStack.find(ui => ui instanceof CollectionPotions); 

        const collectionpotion = new CollectionPotions({
            
        });

            
        collectionpotion.init(document.querySelector(".game-container"));
        
       oldCollection.done(); 
}

  