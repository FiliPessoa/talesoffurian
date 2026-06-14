

class CollectionPife{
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
            <div class="fishFrame" id="pife1">
            <div class="collectionToms">  E </div>  
                <img width="80" height="80" id="randomImage" src="${hasi1c4 ? 'image/instrumentos/pife.png' : 'image/emptyCollection/bambu.png'}" onclick="addItemToPifeCollection('Pife em E')" alt="">
            </div>    
            <div class="collectionFrame">
            <div class="fishFrame">
            <div class="collectionToms">  F </div>  
                <img width="80" height="80" id="randomImage" src="${hasi2c4 ? 'image/instrumentos/pife.png' : 'image/emptyCollection/bambu.png'}" onclick="addItemToPifeCollection('Pife em F')" alt="">
                           
            </div>  
            <div class="collectionFrame">
            <div class="fishFrame">
            <div class="collectionToms">  F# </div>  
                <img width="80" height="80" id="randomImage" src="${hasi3c4 ? 'image/instrumentos/pife.png' : 'image/emptyCollection/bambu.png'}" onclick="addItemToPifeCollection('Pife em F#')" alt="">
            </div>     
            <div class="collectionFrame">
            <div class="fishFrame">
            <div class="collectionToms">  G </div>  
                <img width="80" height="80" id="randomImage" src="${hasi4c4 ? 'image/instrumentos/pife.png' : 'image/emptyCollection/bambu.png'}" onclick="addItemToPifeCollection('Pife em G')" alt="">
            </div>  
            <div class="collectionFrame">
            <div class="fishFrame">
            <div class="collectionToms">  G# </div>  
                <img width="80" height="80" id="randomImage" src="${hasi5c4 ? 'image/instrumentos/pife.png' : 'image/emptyCollection/bambu.png'}" onclick="addItemToPifeCollection('Pife em G#')" alt="">
            </div>  
            <div class="collectionFrame">
            <div class="fishFrame">
            <div class="collectionToms">  A </div>  
                <img width="80" height="80" id="randomImage" src="${hasi6c4 ? 'image/instrumentos/pife.png' : 'image/emptyCollection/bambu.png'}" onclick="addItemToPifeCollection('Pife em A')" alt="">
            </div>  
                <div class="collectionFrame">
            <div class="fishFrame">
            <div class="collectionToms">  A# </div>  
                <img width="80" height="80" id="randomImage" src="${hasi7c4 ? 'image/instrumentos/pife.png' : 'image/emptyCollection/bambu.png'}" onclick="addItemToPifeCollection('Pife em A#')" alt="">
            </div>  
             <div class="collectionFrame">
            <div class="fishFrame">
            <div class="collectionToms">  B </div>  
                <img width="80" height="80" id="randomImage" src="${hasi8c4 ? 'image/instrumentos/pife.png' : 'image/emptyCollection/bambu.png'}" onclick="addItemToPifeCollection('Pife em B')" alt="">
            </div>  
             <div class="collectionFrame">
            <div class="fishFrame">
            <div class="collectionToms">  C </div>  
                <img width="80" height="80" id="randomImage" src="${hasi9c4 ? 'image/instrumentos/pife.png' : 'image/emptyCollection/bambu.png'}" onclick="addItemToPifeCollection('Pife em C')" alt="">
            </div>  
             <div class="collectionFrame">
            <div class="fishFrame">
            <div class="collectionToms">  C# </div>  
                <img width="80" height="80" id="randomImage" src="${hasi10c4 ? 'image/instrumentos/pife.png' : 'image/emptyCollection/bambu.png'}" onclick="addItemToPifeCollection('Pife em C#')" alt="">
            </div>  
             <div class="collectionFrame">
            <div class="fishFrame">
            <div class="collectionToms">  D </div>  
                <img width="80" height="80" id="randomImage" src="${hasi11c4 ? 'image/instrumentos/pife.png' : 'image/emptyCollection/bambu.png'}" onclick="addItemToPifeCollection('Pife em D')" alt="">
            </div>  
             <div class="collectionFrame">
            <div class="fishFrame">
            <div class="collectionToms">  D# </div>  
                <img width="80" height="80" id="randomImage" src="${hasi12c4 ? 'image/instrumentos/pife.png' : 'image/emptyCollection/bambu.png'}" onclick="addItemToPifeCollection('Pife em D#')" alt="">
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


  

  function addItemToPifeCollection(objectid) {
    let hasIngredient144 = false; // Define the variable

  console.log(objectid)
  inv.forEach((object) => {
        if (object.displayName === objectid) {
            hasIngredient144 = true;
            console.log("item found");
             console.log(object)
        
        }
    });
if (objectid==="Pife em E"){
           
    if( hasi1c4===false){
if (hasIngredient144===true) { 
    console.log("object found");

    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi1c4=true;
    setBool("hasi1c4", hasi1c4);
    inv = inv.filter(object => {
      if (object.displayName === "Pife em E" && !removedOneaaa) {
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
     
 const pife = new Pife({
                tom: 0,
                
            });

        inv.push(pife)
hasi1c4=false
setBool("hasi1c4", hasi1c4);
}
}
saveInventory()}

if (objectid==="Pife em F"){
    if( hasi2c4===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi2c4=true;
    setBool("hasi2c4", hasi2c4);
    inv = inv.filter(object => {
      if (object.displayName === "Pife em F" && !removedOneaaa) {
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
 const pife = new Pife({
                tom: 1,
                
            });

        inv.push(pife)
hasi2c4=false
setBool("hasi2c4", hasi2c4);
}
}
saveInventory()}
if (objectid==="Pife em F#"){
    if( hasi3c4===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi3c4=true;
    setBool("hasi3c4", hasi3c4);
    inv = inv.filter(object => {
      if (object.displayName === "Pife em F#" && !removedOneaaa) {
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
 const pife = new Pife({
                tom: 2,
                
            });

        inv.push(pife)
hasi3c4=false
 setBool("hasi3c4", hasi3c4);
}
}
saveInventory()}


if (objectid==="Pife em G"){
    if( hasi4c4===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi4c4=true;
     setBool("hasi4c4", hasi4c4);
    inv = inv.filter(object => {
      if (object.displayName === "Pife em G" && !removedOneaaa) {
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
 const pife = new Pife({
                tom: 3,
                
            });

        inv.push(pife)
hasi4c4=false
setBool("hasi4c4", hasi4c4);
} 
}
saveInventory()}


if (objectid==="Pife em G#"){
    if( hasi5c4===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi5c4=true;
    setBool("hasi5c4", hasi5c4);
    inv = inv.filter(object => {
      if (object.displayName === "Pife em G#" && !removedOneaaa) {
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
 const pife = new Pife({
                tom: 4,
                
            });

        inv.push(pife)
hasi5c4=false
setBool("hasi5c4", hasi5c4);
} 
}
saveInventory()}


if (objectid==="Pife em A"){
    if( hasi6c4===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi6c4=true;
    setBool("hasi6c4", hasi6c4);
    inv = inv.filter(object => {
      if (object.displayName === "Pife em A" && !removedOneaaa) {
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
 const pife = new Pife({
                tom: 5,
                
            });

        inv.push(pife)
hasi6c4=false
setBool("hasi6c4", hasi6c4);
} 
}
saveInventory()}

if (objectid==="Pife em A#"){
    if( hasi7c4===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi7c4=true;
    setBool("hasi7c4", hasi7c4);
    inv = inv.filter(object => {
      if (object.displayName === "Pife em A#" && !removedOneaaa) {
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
 const pife = new Pife({
                tom: 6,
                
            });

        inv.push(pife)
hasi7c4=false
setBool("hasi7c4", hasi7c4);
} 
}
saveInventory()}


if (objectid==="Pife em B"){
    if( hasi8c4===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi8c4=true;
    setBool("hasi8c4", hasi8c4);
    inv = inv.filter(object => {
      if (object.displayName === "peixe500" && !removedOneaaa) {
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
 const pife = new Pife({
                tom: 7,
                
            });

        inv.push(pife)
hasi8c4=false
setBool("hasi8c4", hasi8c4);
} 
}
saveInventory()}

if (objectid==="Pife em C"){
    if( hasi9c4===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi9c4=true;
    setBool("hasi9c4", hasi9c4);
    inv = inv.filter(object => {
      if (object.displayName === "Pife em E" && !removedOneaaa) {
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
 const pife = new Pife({
                tom: 8,
                
            });

        inv.push(pife)
hasi9c4=false
setBool("hasi9c4", hasi9c4);
} 
}
saveInventory()}

if (objectid==="Pife em C#"){
    if( hasi10c4===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi10c4=true;
    setBool("hasi10c4", hasi10c4);
    inv = inv.filter(object => {
      if (object.displayName === "Pife em C#" && !removedOneaaa) {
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
 const pife = new Pife({
                tom: 9,
                
            });

        inv.push(pife)
hasi10c4=false
setBool("hasi10c4", hasi10c4);
} 
}
saveInventory()}

if (objectid==="Pife em D"){
    if( hasi11c4===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi11c4=true;
    setBool("hasi11c4", hasi11c4);
    inv = inv.filter(object => {
      if (object.displayName === "Pife em D" && !removedOneaaa) {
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
 const pife = new Pife({
                tom: 10,
                
            });

        inv.push(pife)
hasi11c4=false
setBool("hasi11c4", hasi11c4);
} 
}
saveInventory()}

if (objectid==="Pife em D#"){
    if( hasi12c4===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))

    hasi12c4=true;
    setBool("hasi12c4", hasi12c4);
    inv = inv.filter(object => {
      if (object.displayName === "Pife em D#" && !removedOneaaa) {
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
 const pife = new Pife({
                tom: 11,
                
            });

        inv.push(pife)
hasi12c4=false
setBool("hasi12c4", hasi12c4);
} 
}
saveInventory()}

  if(mission9Complete == false){
                     if (hasi1c4==true && hasi2c4==true && hasi3c4==true && hasi4c4==true && hasi5c4==true && hasi6c4==true && hasi7c4==true && hasi8c4==true && hasi9c4==true && hasi10c4==true && hasi11c4==true && hasi12c4==true){
   quest9Progress1 = true
    console.log(quest9Progress1)
     localStorage.setItem('quest9Progress1', quest9Progress1);
      const eny = uiStack.find(ui => ui instanceof CollectionPife);
    if (eny) eny.done();

                        const quest1 = new QuestCompletarColeçãoDePifes({ 
      })
       quest1.init( document.querySelector(".game-container"));
                 return
                    }
  
  }

   const oldCollection = uiStack.find(ui => ui instanceof CollectionPife); 

        const collectionPife = new CollectionPife({
     
        });

            
        collectionPife.init(document.querySelector(".game-container"));
        
       oldCollection.done(); 
}
