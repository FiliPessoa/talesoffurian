class Bambu extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "bambu",
             src : '/image/ingredients/bambu.png',
             price:75
        }); 
        window.Bambu = Bambu;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Fruto1 extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "fruto1",
             src : '/image/ingredients/fruto.png',
             price:2,
             title:"Comer"
        
        }); 
       window.Fruto1 = Fruto1;
    }


     use(){
    

  if (stamina>=1000) {
    const ony = uiStack.find(ui => ui instanceof ItemBox);
    if (ony) ony.done();
    if(mission1Complete==true){
    const textFood = new TextMessage({
      text: 'Barriga Cheia',
      onComplete: () => resolve()
  })
   textFood.init(document.querySelector(".game-container"))
    
}
 
        if (quest1Progress1==true && quest1Progress2==true && quest1Progress3==true && quest1Progress4==false && mission1Complete==false){
  quest1Progress4 = true
 localStorage.setItem('quest1Progress4', quest1Progress4);}
   if(quest1Progress4==true && mission1Complete == false){
                      const quest1 = new QuestAprendendoAPescar({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof Inventory);
    if (eny) eny.done();
    const ony = uiStack.find(ui => ui instanceof ItemBox);
    if (ony) ony.done();
  }
  }else{
  
      let removedOne = false;

      inv = inv.filter(object => {
        if (object.id === "fruto1" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"

        }
        return true; // Keep all other items in the array
      });
      saveInventory()
      console.log("Fruta Comida")
      console.log("+50 de Stamina")
      showFloatText("+50 de Stamina", 400, 100, "rgb(97, 218, 75)");
      updateStamina(50)
 let hasIngredient1 = false;
 let newItem = null;
       inv.forEach((object) => {
  
       if (object.id === "fruto1") {
           hasIngredient1 = true;
           console.log(object.instanceId)
           newItem= object;
       }
  
  }) 
  
  if( hasIngredient1 === false){
const itemBox = uiStack.find(ui => ui instanceof ItemBox);
    if (itemBox) itemBox.done();
  }else{

    const itemBoxanterior = uiStack.find(ui => ui instanceof ItemBox);
    if (itemBoxanterior) itemBoxanterior.done();
    
        const itemBox = new ItemBox({
        id: newItem.id,
        instanceId: newItem.instanceId,
        price: newItem.price,
        src: newItem.src,
        item: newItem,
        onComplete: () => console.log('closed')
    });
    itemBox.init(document.querySelector(".game-container"));
  }




    const inventory = uiStack.find(ui => ui instanceof Inventory);
if (inventory) {
    inventory.refresh();
}
}}
    update(state) {
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Fruto2 extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "fruto2",
             src : '/image/ingredients/fruto2.png',
             price:20
        
        }); 
           window.Fruto2 = Fruto2;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Fruto3 extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "fruto3",
             src : '/image/ingredients/fruto3.png',
             price:5,
             title:"Comer"
        }); 
        window.Fruto3 = Fruto3;
    }
     use(){
     if (stamina>=1000) {
    const textFood = new TextMessage({
      text: 'Barriga Cheia',
      onComplete: () => resolve()
  })
  textFood.init(document.querySelector(".game-container"))
  }else{
    inv.forEach((object) => {
    
         if (object.id === 'fruto3') {
             hasIngredient1 = true;
             console.log("fruto found")
         }
    
    })
    
    if (hasIngredient1) {
        let removedOne = false;

        inv = inv.filter(object => {
          if (object.id === "fruto3" && !removedOne) {
            removedOne = true;
            return false; // This will remove the first occurrence of "garrafa"
          }
          return true; // Keep all other items in the array
        });
        console.log("Fruta Comida")
        console.log("+100 de Stamina")
         showFloatText("+100 de Stamina", 400, 100, "rgb(97, 218, 75)");
        updateStamina(100)} else {
            console.log("no igredients")

    }
     const inventory = uiStack.find(ui => ui instanceof Inventory);
if (inventory) {
    inventory.refresh();}
}
}

    update(state) {
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Casca extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "casca",
             src : '/image/ingredients/casca.png',
             price:15
        
        }); 
        window.Casca = Casca;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Folha extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "folha",
             src : '/image/ingredients/folha.png',
             price:10
        
        }); 
        window.Folha = Folha;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
} 
class Flor extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "flor",
             src : '/image/ingredients/flor.png',
             price:30
        
        }); 
        window.Flor = Flor;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Semente extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "semente",
             src : '/image/ingredients/semente.png',
             price:100
        }); 
        window.Semente = Semente;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Bud extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "bud",
             src : '/image/ingredients/bud.png',
             price:1000
        
        }); 
        window.Bud = Bud;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Couve extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "couve",
             src : '/image/ingredients/couve.png',
             price:5
        
        }); 
        window.Couve = Couve;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Gergelim extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "gergelim",
             src : '/image/ingredients/gergelim.png',
             price:10
        
        }); 
        window.Gergelim = Gergelim;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Batata extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "batata",
             src : '/image/ingredients/batata.png',
             price:15
        
        }); 
        window.Batata = Batata;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Tomate extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "tomate",
             src : '/image/ingredients/tomate.png',
             price:20
        
        }); 
        window.Tomate = Tomate;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Grao extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "grao",
             src : '/image/ingredients/grao.png',
             price:10
        
        }); 
        window.Grao = Grao;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class BagaSeca extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "bagaseca",
             src : '/image/ingredients/bagaseca.png',
             price:20
        
        }); 
        window.BagaSeca = BagaSeca;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Baga extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "baga",
             src : '/image/ingredients/baga.png',
             price:30
        
        }); 
        window.Baga = Baga;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Abobora extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "abobora",
             src : '/image/ingredients/abobora.png',
             price:40
        
        }); 
        window.Abobora = Abobora;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Farinha extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "farinha",
             src : '/image/ingredients/farinha.png',
             price:20
        
        }); 
        window.Farinha = Farinha;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Pao extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "pao",
             src : '/image/ingredients/pao.png',
             price:50
        
        }); 
        window.Pao = Pao;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Macarrao extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "pao",
             src : '/image/ingredients/macarrao.png',
             price:75
        
        }); 
        window.Macarrao = Macarrao;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}