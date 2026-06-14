class ItemBox {
    constructor({ id, instanceId,price, src, item, onComplete }) {
  this.id = id;
  this.instanceId = instanceId;
  this.price = price;
  this.src = src;
  this.item = item.item || item; 
  this.onComplete = onComplete;
  this.element = null;
  this.hotkey = " (U)";
}

    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("ConsoleLog");
        this.element.innerHTML = `
            <div class="username">${this.item.displayName ?? this.item.id}</div>
            <div class="money">$${this.price}</div>
            <div class="itens">
                <button class="butao1">use</button>
                <button class="butao2">drop</button>
            </div>
            <div class="consoleL">
                <img width="100" height="100" id="inventaryImage" src='${this.src}' alt="">
            </div>`;
         
            console.log(this.item)
       this.element.querySelector(".butao1").addEventListener("click", () => {

    this.item.use();   // chama a função específica do item


    //this.element.remove();
   // this.done();

});


const botaoName = this.element.querySelector(".butao1");
botaoName.textContent=this.item.title || "Usar"
if(this.item.title=="Tocar"){
this.hotkey = " (P)"
}

  acccct.textContent = ` ${this.item.title || "Usar"}${this.hotkey}`;

        this.element.querySelector(".butao2").addEventListener("click", () => {
            console.log(this.instanceId)
            removeObjectByIndex(this.item);
            saveInventory()
        });

       

    this.actionListener = new KeyPressListener("Enter", () => {
        if (getTopUI() !== this) return;
        this.done();
         if(window.ghahafd == "peixe1cozido" && quest1Progress3==true && mission1Complete == false){
                      const quest1 = new QuestAprendendoAPescar({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof Inventory);
    if (eny) eny.done();
  }
    });
    this.uListener = new KeyPressListener("KeyU", () => {
        this.item.use()
    });
    }

 
    confirm(){
         this.item.use()
    }

 done() {
  if (!this.element) return;

  if (this.enterListener) this.enterListener.unbind();
    if (this.uListener) this.uListener.unbind();

  this.element.remove();
  this.element = null;

  removeUI(this);

  if (this.onComplete) this.onComplete();

  stopFloatHelp("itemBoxUse")
  stopFloatHelp("itemBoxDrop")

 
  //console.log("STACK:", uiStack.map(ui => ui.constructor.name));
}

    init(container) {
        this.createElement();
        container.appendChild(this.element);
        pushUI(this);
       
    }
    
}
//  function openItemBox(itemList, index) {
//      const itemBox = new ItemBox({
//          id: itemList.id,
//          price: itemList.price,
//          src: itemList.src,
//          indexToRemove: index, // Pass the selected index
//          onComplete: () => console.log('closed')
//      });

//      itemBox.init(document.querySelector(".game-container"));

//      console.log("itemList.id:", itemList.id);
//      console.log("itemList.price:", itemList.price);
//      console.log("itemList.src:", itemList.src);
//      console.log("Value of index:",index);
//  }

// Function to remove the selected object
function removeObjectByIndex(item) {
    let instanceId = item.instanceId
    const index = inv.findIndex(object => object.instanceId === instanceId);
    if (index === -1) return;

    inv.splice(index, 1);

    const inventory = uiStack.find(ui => ui instanceof Inventory);
    if (inventory) {
        inventory.refresh();
    }
     
    const itemBox = uiStack.find(ui => ui instanceof ItemBox);
    if (itemBox) itemBox.done();

 let hasIngredient1 = false;
       inv.forEach((object) => {
  
       if (object.id === item.id) {
           hasIngredient1 = true;
           console.log(object.instanceId)
           newItem= object;
       }
  
  }) 
  
  if( hasIngredient1 === false){
const itemBox = uiStack.find(ui => ui instanceof ItemBox);


    if (itemBox) itemBox.done();
  }else{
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

}