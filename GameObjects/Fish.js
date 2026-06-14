class Fish extends InventoryObject {
    constructor(config) {
        super(config || {
            id : "peixe1",
            price:1
       
       }); 
    }

update(state) {}

startBehavior(state,behavior) {}

}
class Minhoca extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "minhoca",
             src : '/image/peixe/worm.png',
             price:1
        
        }); 
      window.Minhoca = Minhoca;
    }
    

       use(){
            console.log("Minhoca")
            console.log(this.instanceId)
         }

    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Peixe1 extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "peixe1",
             src : '/image/peixe/peixe1.png',
             price:1
        
        }); 
        window.Peixe1 = Peixe1;
    }

    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Peixe1Cozido extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "peixe1cozido",
             src : '/image/peixe/peixe1cozido.png',
             price:2,
             title:"Comer"
        
        }); 
     
    }

    use(){
            if (stamina>=1000) {
    const textFood = new TextMessage({
      text: 'Barriga Cheia',
      onComplete: () => resolve()
  })
  textFood.init(document.querySelector(".game-container"))
  }else{
console.log("peixe comido")
console.log("+100 de Stamina")
showFloatText("+100 de Stamina", 400, 100, "green");
      updateStamina(100)
  let removedOne = false;
  inv = inv.filter(object => {
    if (object.id  === "peixe1cozido" && !removedOne) {
      removedOne = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });
 saveInventory()
  quest1Progress3 = true
localStorage.setItem('quest1Progress3', quest1Progress3);
   
  let hasIngredient1 = false;
 let newItem = null;
       inv.forEach((object) => {
  
       if (object.id === "peixe1cozido") {
           hasIngredient1 = true;
           console.log(object.instanceId)
           newItem= object;
       }
  
  }) 
  
  if( hasIngredient1 === false){
const itemBox = uiStack.find(ui => ui instanceof ItemBox);
    if (itemBox) itemBox.done();

    if(quest1Progress3==true && mission1Complete == false){
                      const quest1 = new QuestAprendendoAPescar({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof Inventory);
    if (eny) eny.done();
                }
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

  }
         }

    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
   window.Peixe1Cozido = Peixe1Cozido;

class Peixe5 extends InventoryObject {
    constructor(config) {
        super(config || {
             id : "peixe5",
             src : '/image/peixe/peixe5.png',
             price:5
        
        }); 
        window.Peixe5 = Peixe5;
    }


update(state) {}

startBehavior(state,behavior) {}

}

class Peixe5Cozido extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "peixe5cozido",
             src : '/image/peixe/peixe5cozido.png',
             price:1,
             title:"Comer"
        
        }); 
     
    }

    use(){
            if (stamina>=1000) {
    const textFood = new TextMessage({
      text: 'Barriga Cheia',
      onComplete: () => resolve()
  })
  textFood.init(document.querySelector(".game-container"))
  }else{
console.log("peixe comido")
console.log("+150 de Stamina")
showFloatText("+150 de Stamina", 400, 100, "green");
      updateStamina(150)
  let removedOne = false;
  inv = inv.filter(object => {
    if (object.id  === "peixe5cozido" && !removedOne) {
      removedOne = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });
 saveInventory()
  let hasIngredient1 = false;
 let newItem = null;
       inv.forEach((object) => {
  
       if (object.id === "peixe5cozido") {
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

  }
         }

    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
   window.Peixe5Cozido = Peixe5Cozido;

class Peixe10 extends InventoryObject {
    constructor(config) {
        super(config || {
             id : "peixe10",
             src : '/image/peixe/peixe10.png',
             price:10
        
        }); 
        window.Peixe10 = Peixe10;
    }


update(state) {}

startBehavior(state,behavior) {}

}

class Peixe10Cozido extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "peixe10cozido",
             src : '/image/peixe/peixe10cozido.png',
             price:1,
             title:"Comer"
        
        }); 
     
    }

    use(){
            if (stamina>=1000) {
    const textFood = new TextMessage({
      text: 'Barriga Cheia',
      onComplete: () => resolve()
  })
  textFood.init(document.querySelector(".game-container"))
  }else{
console.log("peixe comido")
console.log("+200 de Stamina")
showFloatText("+200 de Stamina", 400, 100, "green");
      updateStamina(200)
  let removedOne = false;
  inv = inv.filter(object => {
    if (object.id  === "peixe10cozido" && !removedOne) {
      removedOne = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });
 saveInventory()
  let hasIngredient1 = false;
 let newItem = null;
       inv.forEach((object) => {
  
       if (object.id === "peixe10cozido") {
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

  }
         }

    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
   window.Peixe10Cozido = Peixe10Cozido;


class Peixe25 extends InventoryObject {
    constructor(config) {
        super(config || {
             id : "peixe25",
             src : '/image/peixe/peixe25.png',
             price:25
        
        }); 
        window.Peixe25 = Peixe25;
    }


update(state) {}

startBehavior(state,behavior) {}

}

class Peixe25Cozido extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "peixe25cozido",
             src : '/image/peixe/peixe25cozido.png',
             price:50,
             title:"Comer"
        
        }); 
     
    }

    use(){
            if (stamina>=1000) {
    const textFood = new TextMessage({
      text: 'Barriga Cheia',
      onComplete: () => resolve()
  })
  textFood.init(document.querySelector(".game-container"))
  }else{
console.log("peixe comido")
console.log("+250 de Stamina")
showFloatText("+250 de Stamina", 400, 100, "green");
      updateStamina(250)
  let removedOne = false;
  inv = inv.filter(object => {
    if (object.id  === "peixe25cozido" && !removedOne) {
      removedOne = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });
 saveInventory()
  let hasIngredient1 = false;
 let newItem = null;
       inv.forEach((object) => {
  
       if (object.id === "peixe25cozido") {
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

  }
         }

    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
   window.Peixe25Cozido = Peixe25Cozido;


class Peixe50 extends InventoryObject {
    constructor(config) {
        super(config || {
             id : "peixe50",
             src : '/image/peixe/peixe50.png',
             price:50
        
        }); 
        window.Peixe50 = Peixe50;
    }


update(state) {}

startBehavior(state,behavior) {}

}

class Peixe50Cozido extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "peixe50cozido",
             src : '/image/peixe/peixe50cozido.png',
             price:100,
             title:"Comer"
        
        }); 
     
    }

    use(){
            if (stamina>=1000) {
    const textFood = new TextMessage({
      text: 'Barriga Cheia',
      onComplete: () => resolve()
  })
  textFood.init(document.querySelector(".game-container"))
  }else{
console.log("peixe comido")
console.log("+300 de Stamina")
showFloatText("+300 de Stamina", 400, 100, "green");
      updateStamina(300)
  let removedOne = false;
  inv = inv.filter(object => {
    if (object.id  === "peixe50cozido" && !removedOne) {
      removedOne = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });
 saveInventory()
  let hasIngredient1 = false;
 let newItem = null;
       inv.forEach((object) => {
  
       if (object.id === "peixe50cozido") {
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

  }
         }

    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
   window.Peixe50Cozido = Peixe50Cozido;


class Peixe100 extends InventoryObject {
    constructor(config) {
        super(config || {
             id : "peixe100",
             src : '/image/peixe/peixe100.png',
             price:100
        
        }); 
        window.Peixe100 = Peixe100;
    }

update(state) {}

startBehavior(state,behavior) {}

}

class Peixe100Cozido extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "peixe100cozido",
             src : '/image/peixe/peixe100cozido.png',
             price:200,
             title:"Comer"
        
        }); 
     
    }

    use(){
            if (stamina>=1000) {
    const textFood = new TextMessage({
      text: 'Barriga Cheia',
      onComplete: () => resolve()
  })
  textFood.init(document.querySelector(".game-container"))
  }else{
console.log("peixe comido")
console.log("+350 de Stamina")
showFloatText("+350 de Stamina", 400, 100, "green");
      updateStamina(350)
  let removedOne = false;
  inv = inv.filter(object => {
    if (object.id  === "peixe100cozido" && !removedOne) {
      removedOne = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });
 saveInventory()
  let hasIngredient1 = false;
 let newItem = null;
       inv.forEach((object) => {
  
       if (object.id === "peixe100cozido") {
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

  }
         }

    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
   window.Peixe100Cozido = Peixe100Cozido;


class Peixe200 extends InventoryObject {
    constructor(config) {
        super(config || {
             id : "peixe200",
             src : '/image/peixe/peixe200.png',
             price:200
        
        }); 
        window.Peixe200 = Peixe200;
    }

update(state) {}

startBehavior(state,behavior) {}

}

class Peixe200Cozido extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "peixe200cozido",
             src : '/image/peixe/peixe200cozido.png',
             price:400,
             title:"Comer"
        
        }); 
     
    }

    use(){
            if (stamina>=1000) {
    const textFood = new TextMessage({
      text: 'Barriga Cheia',
      onComplete: () => resolve()
  })
  textFood.init(document.querySelector(".game-container"))
  }else{
console.log("peixe comido")
console.log("+400 de Stamina")
showFloatText("+400 de Stamina", 400, 100, "green");
      updateStamina(400)
  let removedOne = false;
  inv = inv.filter(object => {
    if (object.id  === "peixe200cozido" && !removedOne) {
      removedOne = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });
 saveInventory()
  let hasIngredient1 = false;
 let newItem = null;
       inv.forEach((object) => {
  
       if (object.id === "peixe200cozido") {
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

  }
         }

    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
   window.Peixe200Cozido = Peixe200Cozido;


class Peixe500 extends InventoryObject {
    constructor(config) {
        super(config || {
             id : "peixe500",
             src : '/image/peixe/peixe500.png',
             price:500
        
        }); 
        window.Peixe500 = Peixe500;
    }

update(state) {}

startBehavior(state,behavior) {}

}

class Peixe500Cozido extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "peixe500cozido",
             src : '/image/peixe/peixe500cozido.png',
             price:1000,
             title:"Comer"
        
        }); 
     
    }

    use(){
            if (stamina>=1000) {
    const textFood = new TextMessage({
      text: 'Barriga Cheia',
      onComplete: () => resolve()
  })
  textFood.init(document.querySelector(".game-container"))
  }else{
console.log("peixe comido")
console.log("+500 de Stamina")
showFloatText("+500 de Stamina", 400, 100, "green");
      updateStamina(500)
  let removedOne = false;
  inv = inv.filter(object => {
    if (object.id  === "peixe500cozido" && !removedOne) {
      removedOne = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
 });
 saveInventory()
  let hasIngredient1 = false;
 let newItem = null;
       inv.forEach((object) => {
  
       if (object.id === "peixe500cozido") {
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

  }
         }

    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
   window.Peixe500Cozido = Peixe500Cozido;
