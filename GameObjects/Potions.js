class BottleWine extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "garrafaroxa",
             src : '/image/potions/bottlewine.png',
             price:30,
             title:"Beber"
        }); 
        window.BottleWine = BottleWine;
    }
    use(){
    
    inv.forEach((object) => {
    
         if (object.id === 'garrafaroxa') {
             hasIngredient1 = true;
             console.log("cider found")
         }
    
    })
    
    if (hasIngredient1) {
     
        if (stamina>=1000) {
    const textFood = new TextMessage({
      text: 'Barriga Cheia',
      onComplete: () => resolve()
  })
  textFood.init(document.querySelector(".game-container"))
  }else{
     let removedOne = false;

      inv = inv.filter(object => {
        if (object.id === "garrafaroxa" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"
        }
        return true; // Keep all other items in the array
      });
      inv.push(new Bottle())
        console.log("Vinho Bebido")
        console.log("+200 de Stamina")
        showFloatText("+200 de Stamina", 300, 100, "green");
        updateStamina(200)} 
      const inventory = uiStack.find(ui => ui instanceof Inventory);
      saveInventory()
if (inventory) {
    inventory.refresh();
}}
}
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class BottleCider extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "garrafavermelha",
             src : '/image/potions/bottlecider.png',
             price:15,
             title:"Beber"
        }); 
        window.BottleCider = BottleCider;
    }

    use(){
    
    inv.forEach((object) => {
    
         if (object.id === 'garrafavermelha') {
             hasIngredient1 = true;
             console.log("cider found")
         }
    
    })
    
    if (hasIngredient1) {
        if (stamina>=1000) {
            if(quest3Progress5==false && mission3Complete==false){
       const ony = uiStack.find(ui => ui instanceof ItemBox);
    if (ony) ony.done();
            quest3Progress5 = true
            console.log(quest3Progress5)
            localStorage.setItem('quest3Progress5', quest3Progress5);

              const quest1 = new QuestIntroduçãoAlquimia({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof Inventory);
    if (eny) eny.done();
                      return
        }
    const textFood = new TextMessage({
      text: 'Barriga Cheia',
      onComplete: () => resolve()
  })
  textFood.init(document.querySelector(".game-container"))

  }else{
     let removedOne = false;

      inv = inv.filter(object => {
        if (object.id === "garrafavermelha" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"
        }
        return true; // Keep all other items in the array
      });
      inv.push(new Bottle())
        console.log("Cidra Bebida")
        console.log("+150 de Stamina")
        showFloatText("+150 de Stamina", 300, 100, "green");
        updateStamina(150)
         let hasIngredient1 = false;
 let newItem = null;
       inv.forEach((object) => {
  
       if (object.id === "garrafavermelha") {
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
    
if(quest3Progress5==false && mission3Complete==false){
       const ony = uiStack.find(ui => ui instanceof ItemBox);
    if (ony) ony.done();
            quest3Progress5 = true
            console.log(quest3Progress5)
            localStorage.setItem('quest3Progress5', quest3Progress5);

            const eny = uiStack.find(ui => ui instanceof Inventory);
    if (eny) eny.done();

              const quest1 = new QuestIntroduçãoAlquimia({})
                      quest1.init( document.querySelector(".game-container"));
        }
      saveInventory()
    } 
      
      const inventory = uiStack.find(ui => ui instanceof Inventory);
if (inventory) {
    inventory.refresh();
}}

}

    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class PoçãoForça extends InventoryObject {

    constructor(config) {
        const stptcoocked = false;
        super(config || {
             id : "strenghtpotion",
             src : '/image/potions/strenghtpotion.png',
             price:200,
             title:"Beber"
        }); 
        window.PoçãoForça = PoçãoForça;
        
    }
     use(){
    
    inv.forEach((object) => {
    
         if (object.id === 'strenghtpotion') {
             hasIngredient1 = true;
             console.log("cider found")
         }
    
    })
    
    if (hasIngredient1) {
      let removedOne = false;

      inv = inv.filter(object => {
        if (object.id === "strenghtpotion" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"
        }
        return true; // Keep all other items in the array
      });
 
     activatePowerEffect()
      console.log(invMax)
      inv.push(new Bottle())
   saveInventory()
       const inventory = uiStack.find(ui => ui instanceof Inventory);
    if (inventory) {
        inventory.refresh();
    }
    const itemBox22 = uiStack.find(ui => ui instanceof ItemBox);

if (itemBox22) itemBox22.done();
 showFloatText("Poção Bebida", 500, 150, "rgb(120, 60, 173)");
    }

}
    
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class PoçãoForçaRaw extends InventoryObject {

    constructor(config) {
        const stptcoocked = false;
        super(config || {
             id : "rawstrenghtpotion",
             src : '/image/potions/rawstrenghtpotion.png',
             price:30,
             title:"esvaziar"
        }); 
    }
     use(){
    
   
        let removedOne = false
      inv = inv.filter(object => {
        if (object.id === "rawstrenghtpotion" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"
        }
        return true; // Keep all other items in the array
      });
 
      inv.push(new Panela())
   saveInventory()
       const inventory = uiStack.find(ui => ui instanceof Inventory);
    if (inventory) {
        inventory.refresh();
    }
    const itemBox22 = uiStack.find(ui => ui instanceof ItemBox);

if (itemBox22) itemBox22.done();


}
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
   window.PoçãoForçaRaw = PoçãoForçaRaw;
class PoçãoSabedoria extends InventoryObject {
   
    constructor(config) {
        const wiptcoocked = false;
        super(config || {
             id : "wisepotion",
             src :'/image/potions/wisepotion.png',
             price:300,
             title:"Beber"
        }); 
        window.PoçãoSabedoria = PoçãoSabedoria;
    }

  use(){
    
    inv.forEach((object) => {
    
         if (object.id === 'wisepotion') {
             hasIngredient1 = true;
             console.log("cider found")
         }
    
    })
    
    if (hasIngredient1) {
      let removedOne = false;

      inv = inv.filter(object => {
        if (object.id === "wisepotion" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"
        }
        return true; // Keep all other items in the array
      });
 
    activateWiseEffect()
      inv.push(new Bottle())
   saveInventory()
       const inventory = uiStack.find(ui => ui instanceof Inventory);
    if (inventory) {
        inventory.refresh();
    }
    const itemBox22 = uiStack.find(ui => ui instanceof ItemBox);

if (itemBox22) itemBox22.done();
 showFloatText("Poção Bebida", 500, 150, "rgb(111, 82, 172)");
    }

}

    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}

class PoçãoSabedoriaRaw extends InventoryObject {

    constructor(config) {
        const stptcoocked = false;
        super(config || {
             id : "rawwisepotion",
             src : '/image/potions/rawwisepotion.png',
             price:30,
             title:"esvaziar"
        }); 
    }
       use(){
    
   
         let removedOne = false
      inv = inv.filter(object => {
        if (object.id === "rawwisepotion" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"
        }
        return true; // Keep all other items in the array
      });
 
      inv.push(new Panela())
   saveInventory()
       const inventory = uiStack.find(ui => ui instanceof Inventory);
    if (inventory) {
        inventory.refresh();
    }
    const itemBox22 = uiStack.find(ui => ui instanceof ItemBox);

if (itemBox22) itemBox22.done();


}
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
window.PoçãoSabedoriaRaw = PoçãoSabedoriaRaw;

class PoçãoRiqueza extends InventoryObject {

    constructor(config) {
        const weptcoocked = false;
        super(config || {
             id :"wealthpotion",
             src :'/image/potions/wealthpotion.png',
             price:400,
             title:"Beber"
        }); 
        window.PoçãoRiqueza = PoçãoRiqueza;
    }
        use(){
    
    inv.forEach((object) => {
    
         if (object.id === 'wealthpotion') {
             hasIngredient1 = true;
             console.log("cider found")
         }
    
    })
    
    if (hasIngredient1) {
      let removedOne = false;

      inv = inv.filter(object => {
        if (object.id === "wealthpotion" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"
        }
        return true; // Keep all other items in the array
      });
 
    activateWealthEffect()
      inv.push(new Bottle())
   saveInventory()
       const inventory = uiStack.find(ui => ui instanceof Inventory);
    if (inventory) {
        inventory.refresh();
    }
const itemBox22 = uiStack.find(ui => ui instanceof ItemBox);

if (itemBox22) itemBox22.done();
 showFloatText("Poção Bebida", 500, 150, "rgb(111, 82, 172)");
    }


}
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}

class PoçãoRiquezaRaw extends InventoryObject {

    constructor(config) {
        const stptcoocked = false;
        super(config || {
             id : "rawwealthpotion",
             src : '/image/potions/rawwealthpotion.png',
             price:30,
             title:"esvaziar"
        }); 
    }

    use(){
    
   
         let removedOne = false
      inv = inv.filter(object => {
        if (object.id === "rawwealthpotion" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"
        }
        return true; // Keep all other items in the array
      });
 
      inv.push(new Panela())
   saveInventory()
       const inventory = uiStack.find(ui => ui instanceof Inventory);
    if (inventory) {
        inventory.refresh();
    }
    const itemBox22 = uiStack.find(ui => ui instanceof ItemBox);

if (itemBox22) itemBox22.done();


}
  
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
window.PoçãoRiquezaRaw = PoçãoRiquezaRaw;
class CháTranquilidade extends InventoryObject {

    constructor(config) {
        const ctcoocked = false;
        super(config || {
             id : "calmtea",
             src : '/image/potions/calmtea.png',
             price:100,
             title:"Beber"
        }); 
        window.CháTranquilidade = CháTranquilidade;
    }
     use(){
    
    inv.forEach((object) => {
    
         if (object.id === 'calmtea') {
             hasIngredient1 = true;
             console.log("cider found")
         }
    
    })
    
    if (hasIngredient1) {
      let removedOne = false;

      inv = inv.filter(object => {
        if (object.id === "calmtea" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"
        }
        return true; // Keep all other items in the array
      });
 
    activateChillEffect()
      inv.push(new Bottle())
   saveInventory()
       const inventory = uiStack.find(ui => ui instanceof Inventory);
    if (inventory) {
        inventory.refresh();
    }
    const itemBox22 = uiStack.find(ui => ui instanceof ItemBox);

if (itemBox22) itemBox22.done();
 showFloatText("Poção Bebida", 500, 150, "rgb(111, 82, 172)");
    }

}
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class CháTranquilidadeRaw extends InventoryObject {

    constructor(config) {
        const stptcoocked = false;
        super(config || {
             id : "rawcalmtea",
             src : '/image/potions/rawcalmtea.png',
             price:30,
             title:"esvaziar"
        }); 
    }
       use(){
    
   
         let removedOne = false
      inv = inv.filter(object => {
        if (object.id === "rawcalmtea" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"
        }
        return true; // Keep all other items in the array
      });
 
      inv.push(new Panela())
   saveInventory()
       const inventory = uiStack.find(ui => ui instanceof Inventory);
    if (inventory) {
        inventory.refresh();
    }
    const itemBox22 = uiStack.find(ui => ui instanceof ItemBox);

if (itemBox22) itemBox22.done();


}
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
window.CháTranquilidadeRaw = CháTranquilidadeRaw;


