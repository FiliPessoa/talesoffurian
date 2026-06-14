
class CollectionMenu{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("Collection");
      
        this.element.innerHTML = `

        <div class="Collection2">
        <div class="LeftShelf">
            <div class="collectionList" onclick="selectCollection(${1})">Coleção de Plantas</div>
            <div class="collectionList"onclick="selectCollection(${2})">Coleção de Peixes</div>
            <div class="collectionList"onclick="selectCollection(${3})">Coleção de Poções</div>
        </div>
        <div class="LeftShelf">
            <div class="collectionList" onclick="selectCollection(${4})">Coleção de Pifes</div>
            <div class="collectionList" onclick="selectCollection(${5})">Coleção de Instrumentos</div>
            <div class="collectionList" onclick="selectCollection(${6})">Coleção de Reliquias</div>
        </div>
          <div class="LeftShelf">
            <div class="collectionList" >Coleção de Discos</div>
            <div class="collectionList">Coleção de Cifras</div>
            <div class="collectionList">Coleção de Livros</div>
        </div>
        </div>
        
        
        `;
        
      while (uiStack.length > 0) {
        const ui = uiStack.pop();
        if (ui && typeof ui.done === "function") {
            ui.done();
        }
    }
    
     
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

let collectionSelected = ""
let collectionIndex = 0
let collectionMenu = `

<div class="Collection2">
<div class="LeftShelf">
    <div class="collectionList" onclick="selectCollection(${1})">Coleção de Plantas</div>
    <div class="collectionList"onclick="selectCollection(${2})">Coleção de Peixes</div>
    <div class="collectionList"onclick="selectCollection(${3})">Coleção de Poções</div>
</div>
<div class="LeftShelf">
    <div class="collectionList" onclick="selectCollection(${4})">Coleção de Instrumentos</div>
    <div class="collectionList">Coleção de Tesouros</div>
    <div class="collectionList">Coleção de Ferramentas</div>
</div>
</div>


`;
  

  let fishCollection = `
       
  
  <div class=" collectionName" onclick="selectCollection(${0})"> Coleção de Peixes </div>
  <div class="collectionEstante">
      <div class="collectionFrame">
      <div class="fishFrame">
          <img width="80" height="80" id="randomImage" src="image/peixe/peixe1.png" alt="">
      </div>    
      <div class="collectionFrame">
      <div class="fishFrame">
          <img width="80" height="80" id="randomImage" src="image/peixe/peixe5.png" alt="">
      </div>  
      <div class="collectionFrame">
      <div class="fishFrame">
          <img width="80" height="80" id="randomImage" src="image/peixe/peixe10.png" alt="">
      </div>     
      <div class="collectionFrame">
      <div class="fishFrame">
          <img width="80" height="80" id="randomImage" src="image/peixe/peixe25.png" alt="">
      </div>  
      <div class="collectionFrame">
      <div class="fishFrame">
          <img width="80" height="80" id="randomImage" src="image/peixe/peixe50.png" alt="">
      </div>  
      <div class="collectionFrame">
      <div class="fishFrame">
          <img width="80" height="80" id="randomImage" src="image/peixe/peixe100.png" alt="">
      </div>  
      <div class="collectionFrame">
      <div class="fishFrame">
          <img width="80" height="80" id="randomImage" src="image/peixe/peixe200.png" alt="">
      </div>  
      <div class="collectionFrame">
      <div class="fishFrame">
          <img width="80" height="80" id="randomImage" src="image/peixe/peixe500.png" alt="">
      </div>      

  
`;

let plantsCollection = `
       
  
<div class=" collectionName" onclick="selectCollection(${0})"> Coleção de Plantas -------------------------------------- Voltar</div>
<div class="collectionEstante">
    <div class="collectionFrame">
    <div class="fishFrame">
    
    <img width="80" height="80" id="randomImage" src="${hasItem1111 ? 'image/ingredients/fruto.png' : ''}" alt="" onclick="addItemToCollection('fruto1')">
    </div>    
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/ingredients/fruto3.png" alt="">
    </div>  
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/ingredients/folha.png" alt="">
    </div>     
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/ingredients/casca.png" alt="">
    </div>  
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/ingredients/fruto2.png" alt="">
    </div>  
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/ingredients/flor.png" alt="">
    </div>  
       


`;

let potionCollection = `
       
  
<div class=" collectionName" onclick="selectCollection(${0})"> Coleção de Poção ---------------------------------------- Voltar</div>
<div class="collectionEstante">
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/potions/bottlecider.png" alt="">
    </div>    
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/potions/bottlewine.png" alt="">
    </div>  
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/potions/calmtea.png" alt="">
    </div>     
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/potions/strenghtpotion.png" alt="">
    </div>  
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/potions/wealthpotion.png" alt="">
    </div>  
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/potions/wisepotion.png" alt="">
    </div>  
       


`;

let instrumentsCollection = `
       
  
<div class=" collectionName" onclick="selectCollection(${0})"> Coleção de Instrumentos -------------------------------- Voltar</div>
<div class="collectionEstante">
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/instrumentos/pife.png" alt="">
    </div>     
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/instrumentos/caixa.png" alt="">
    </div>  
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/instrumentos/piano.png" alt="">
    </div>  
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/instrumentos/violao.png" alt="">
    </div>  
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/instrumentos/guitar.png" alt="">
    </div>  
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/instrumentos/guitar1.png" alt="">
    </div> 
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/instrumentos/guitar2.png" alt="">
    </div> 
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/instrumentos/tambor.png" alt="">
    </div>    
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/instrumentos/drum.png" alt="">
    </div>  


`;

let toolsCollection = `
       
  
<div class=" collectionName" onclick="selectCollection(${0})"> Coleção de Ferramentas --------------------------------- Voltar</div>
<div class="collectionEstante">

    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/tools/faca.png" alt="">
    </div>  
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/tools/pa.png" alt="">
    </div>     
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/tools/vara.png" alt="">
    </div>  
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/tools/vergalhao.png" alt="">
    </div>  
    <div class="collectionFrame">
    <div class="fishFrame">
        <img width="80" height="80" id="randomImage" src="image/tools/bottle.png" alt="">
    </div>    
  
       


`;




function  selectCollection(index) {
  
    collectionIndex=index
 console.log(collectionIndex)

 if (collectionIndex==0){
    collectionSelected=collectionMenu
}

if (collectionIndex==1){
    const collectionPlant = new CollectionPlant({
        
    });
    collectionPlant.init(document.querySelector(".game-container"));
    const collectionAnterior = CollectionMenu({
        
    });
    collectionAnterior.resolve(document.querySelector(".game-container"));
}

if (collectionIndex==2){
    const collectionPlant = new CollectionFish({
        
    });
    collectionPlant.init(document.querySelector(".game-container"));
    const collectionAnterior = CollectionMenu({
        
    });
    collectionAnterior.resolve(document.querySelector(".game-container"));
}
if (collectionIndex==3){
    const collectionPlant = new CollectionPotions({
        
    });
    collectionPlant.init(document.querySelector(".game-container"));
    const collectionAnterior = CollectionMenu({
        
    });
    collectionAnterior.resolve(document.querySelector(".game-container"));
}
if (collectionIndex==4){
    const collectionPlant = new CollectionPife({
       
    });
    collectionPlant.init(document.querySelector(".game-container"));
    const collectionAnterior = new CollectionMenu({
        
    });
    collectionAnterior.resolve(document.querySelector(".game-container"));
}
if (collectionIndex==5){
    const collectionPlant = new CollectionInstruments({
      
    });
    collectionPlant.init(document.querySelector(".game-container"));
    const collectionAnterior = CollectionMenu({
      
    });
    collectionAnterior.resolve(document.querySelector(".game-container"));
}
if (collectionIndex==6){
    const collectionPlant = new CollectionArtefacts({
        
    });
    collectionPlant.init(document.querySelector(".game-container"));
    const collectionAnterior = CollectionMenu({
        
    });
    collectionAnterior.resolve(document.querySelector(".game-container"));
}






if (collectionIndex==7){
   const collectionPlant = new CollectionInstruments({
        
    });
    collectionPlant.init(document.querySelector(".game-container"));
    const collectionAnterior = CollectionMenu({
        
    });
    collectionAnterior.resolve(document.querySelector(".game-container"));
}


        const collection = new CollectionMenu({
       
            
        })
        collection.init(document.querySelector(".game-container"))
    
    
}
hasIngredient144 = false;
removedOneaaa = true;


function addItemToCollection(objectid) {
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
    if (objectid==="fruto1"){
        if( hasi1c1===false){
    if (hasIngredient144===true) { 
        console.log("object found");
        let removedOneaaa = false;
       if(mission4Complete == true){
        const textMessage2 = new TextMessageMinima({
            text: 'Objeto Adicionado à Coleção',
            
        })
        textMessage2.init(document.querySelector(".game-container"))
       }
        hasi1c1 = true;
        setBool("hasi1c1", hasi1c1);
        
        inv = inv.filter(object => {
          if (object.id === "fruto1" && !removedOneaaa) {
            removedOneaaa = true;
            return false; // This will remove the first occurrence of "garrafa"
          }
          return true; // Keep all other items in the array
        });
        saveInventory()

                   if(quest4Progress1==true && mission4Complete == false){
   if (hasi1c1==true && hasi2c1==true && hasi3c1==true && hasi4c1==true && hasi5c1==true && hasi6c1==true){
   quest4Progress2 = true
    console.log(quest4Progress2)
  localStorage.setItem('quest4Progress2', quest4Progress2);

                      const quest1 = new QuestCompletarColeçãoDePlantas({})
                      quest1.init( document.querySelector(".game-container"));
                    
                       const eny = uiStack.find(ui => ui instanceof CollectionPlant);
    if (eny) eny.done();
                      
  }else{
                
                      const quest1 = new QuestCompletarColeçãoDePlantas({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof CollectionPlant);
    if (eny) eny.done();
}
  
  }

    } if (hasIngredient144===false) { 
        const textMessage2 = new TextMessageMinima({
            text: 'você não tem esse item no inventário',
            
        })
        textMessage2.init(document.querySelector(".game-container"))
    }

}else{
    if(inv.length > 13){
             
        const textMessage = new TextMessageMinima({
            text: 'Abra espaço no Inventário para tirar item da coleção',
            
        })
        textMessage.init(document.querySelector(".game-container"))
      
       
    }
    else{
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto removido da Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))
    inv.push(new Fruto1())
    
     hasi1c1 = false;
        setBool("hasi1c1", hasi1c1);
        saveInventory()
}
}}

if (objectid==="fruto3"){
    if( hasi2c1===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   if(mission4Complete == true){
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))
   }
    hasi2c1=true;
     setBool("hasi2c1", hasi2c1);

    inv = inv.filter(object => {
      if (object.id === "fruto3" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
    saveInventory()

    if(quest4Progress1==true && mission4Complete == false){
                     if (hasi1c1==true && hasi2c1==true && hasi3c1==true && hasi4c1==true && hasi5c1==true && hasi6c1==true){
   quest4Progress2 = true
    console.log(quest4Progress2)
     localStorage.setItem('quest4Progress2', quest4Progress2);
 

                      const quest1 = new QuestCompletarColeçãoDePlantas({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof CollectionPlant);
    if (eny) eny.done();
  }else{  const quest1 = new QuestCompletarColeçãoDePlantas({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof CollectionPlant);
    
    if (eny) eny.done();}
  
  }
console.log("e aqui?")
} if (hasIngredient144===false) { 
    const textMessage2 = new TextMessageMinima({
        text: 'você não tem esse item no inventário',
        
    })
    textMessage2.init(document.querySelector(".game-container"))
}

}else{ 
    console.log("tachegandoaqui")
    if(inv.length > 13){
             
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
inv.push(new Fruto3())
hasi2c1=false
 setBool("hasi2c1", hasi2c1);
 saveInventory()
}
}}


if (objectid==="folha"){
    if( hasi3c1===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   if(mission4Complete == true){
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))
   }
    hasi3c1=true;
     setBool("hasi3c1", hasi3c1);
    
    inv = inv.filter(object => {
      if (object.id === "folha" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
    saveInventory()

     if(quest4Progress1==true && mission4Complete == false){
          if (hasi1c1==true && hasi2c1==true && hasi3c1==true && hasi4c1==true && hasi5c1==true && hasi6c1==true){
   quest4Progress2 = true
    console.log(quest4Progress2)
 localStorage.setItem('quest4Progress2', quest4Progress2);

                      const quest1 = new QuestCompletarColeçãoDePlantas({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof CollectionPlant);

    if (eny) eny.done();
  }else{ 
                      const quest1 = new QuestCompletarColeçãoDePlantas({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof CollectionPlant);
 
    if (eny) eny.done();}
  
  }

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
inv.push(new Folha())
hasi3c1=false
 setBool("hasi3c1", hasi3c1);
 saveInventory()
}
}}


if (objectid==="casca"){
    if( hasi4c1===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   if(mission4Complete == true){
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))
   }
    hasi4c1=true;
     setBool("hasi4c1", hasi4c1);
     
    inv = inv.filter(object => {
      if (object.id === "casca" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
    saveInventory()

    if(quest4Progress1==true && mission4Complete == false){
          if (hasi1c1==true && hasi2c1==true && hasi3c1==true && hasi4c1==true && hasi5c1==true && hasi6c1==true){
   quest4Progress2 = true
    console.log(quest4Progress2)
 localStorage.setItem('quest4Progress2', quest4Progress2);

                      const quest1 = new QuestCompletarColeçãoDePlantas({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof CollectionPlant);

    if (eny) eny.done();
  }else{
                      const quest1 = new QuestCompletarColeçãoDePlantas({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof CollectionPlant);
 
    if (eny) eny.done();}
  
  }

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
inv.push(new Casca())
hasi4c1=false
 setBool("hasi4c1", hasi4c1);
 saveInventory()
}
}}


if (objectid==="fruto2"){
    if( hasi5c1===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   if(mission4Complete == true){
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))
   }
    hasi5c1=true;
     setBool("hasi5c1", hasi5c1);
           
    inv = inv.filter(object => {
      if (object.id === "fruto2" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
    saveInventory()

     if(quest4Progress1==true && mission4Complete == false){
                if (hasi1c1==true && hasi2c1==true && hasi3c1==true && hasi4c1==true && hasi5c1==true && hasi6c1==true){
   quest4Progress2 = true
    console.log(quest4Progress2)
 localStorage.setItem('quest4Progress2', quest4Progress2);

                      const quest1 = new QuestCompletarColeçãoDePlantas({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof CollectionPlant);
   
    if (eny) eny.done();
  }else{
                      const quest1 = new QuestCompletarColeçãoDePlantas({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof CollectionPlant);

    if (eny) eny.done();}
  
  }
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
inv.push(new Fruto2())
hasi5c1=false
 setBool("hasi5c1", hasi5c1);
 saveInventory()
}
}}

if (objectid==="flor"){
    if( hasi6c1===false){
if (hasIngredient144===true) { 
    console.log("object found");
    let removedOneaaa = false;
   if(mission4Complete == true){
    const textMessage2 = new TextMessageMinima({
        text: 'Objeto Adicionado à Coleção',
        
    })
    textMessage2.init(document.querySelector(".game-container"))
   }
    hasi6c1=true;
     setBool("hasi6c1", hasi6c1);
     
    inv = inv.filter(object => {
      if (object.id === "flor" && !removedOneaaa) {
        removedOneaaa = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
    saveInventory()

    if(quest4Progress1==true && mission4Complete == false){
           if (hasi1c1==true && hasi2c1==true && hasi3c1==true && hasi4c1==true && hasi5c1==true && hasi6c1==true){
   quest4Progress2 = true
    console.log(quest4Progress2)
 localStorage.setItem('quest4Progress2', quest4Progress2);

                      const quest1 = new QuestCompletarColeçãoDePlantas({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof CollectionPlant);
    if (eny) eny.done();
  }else{
                      const quest1 = new QuestCompletarColeçãoDePlantas({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof CollectionPlant);
    if (eny) eny.done();
}

  
  }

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
inv.push(new Flor())
hasi6c1=false
 setBool("hasi6c1", hasi6c1);
 saveInventory()
}
}}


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
}}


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
}}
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
}}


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
}}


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
}}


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
}}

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
}}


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
}}
    if (collectionIndex==1){

           const oldCollection = uiStack.find(ui => ui instanceof CollectionPlant); 

        const collectionPlant = new CollectionPlant({
            
        });

            
        collectionPlant.init(document.querySelector(".game-container"));
        
       oldCollection.done();  

        const collectionAnterior = new CollectionMenu({
            
        });
        collectionAnterior.resolve(document.querySelector(".game-container"));
    }
    if (collectionIndex==2){
        const collectionPlant = new CollectionFish({
            
        });
        collectionPlant.init(document.querySelector(".game-container"));
        const collectionAnterior = CollectionMenu({
            
        });
        collectionAnterior.resolve(document.querySelector(".game-container"));
    }


    if (hasi1c1==true && hasi2c1==true && hasi3c1==true && hasi4c1==true && hasi5c1==true && hasi6c1==true){
        const itemBox = new ItemBox({
            id: "moeda",
            price: 1000,
            src: "image/peixe/moeda.png",
          
            onComplete: () => console.log('closed')
        });
        itemBox.init(document.querySelector(".game-container"));
        console.log("Premio: 1000 moedas")
    }
}

