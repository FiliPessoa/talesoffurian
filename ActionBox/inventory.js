class Inventory {
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
        this.itemsContainer = null; // 🔥 container só dos itens
    }

    

    createBase() {

         const eny = uiStack.find(ui => ui instanceof Inventory);
    if (eny) eny.done();
        this.element = document.createElement("div");
        this.element.classList.add("InventoryPersonal");

        this.itemsContainer = document.createElement("div");
        this.itemsContainer.classList.add("InventoryItems");

        this.element.appendChild(this.itemsContainer);

       
    }
handleInput(key) {
    if (key === "Enter") {
        this.done();
    }
}
    renderItems() {
        // 🔥 limpa antes de redesenhar
        this.itemsContainer.innerHTML = "";

        if (inv.length > 0) {
            inv.forEach(itemList => {
                const img = document.createElement("img");
                img.width = 50;
                img.height = 50;
                img.src = itemList.sprite.image.src;

                img.onclick = () => {
                    openItemBox({
                        id: itemList.id,
                        instanceId: itemList.instanceId,
                        price: itemList.price,
                        src: itemList.sprite.image.src,
                        item: itemList
                    });
                };

                this.itemsContainer.appendChild(img);
            });
        }
    }

    refresh() {
        this.renderItems();
    }

  done() {
  if (!this.element) return;

  this.element.remove();
  this.element = null;

  removeUI(this);

  if (this.onComplete) this.onComplete();

 // console.log("STACK:", uiStack.map(ui => ui.constructor.name));
   
stopFloatHelp("closeInventory")
}

    init(container) {
        this.createBase();
        container.appendChild(this.element);
           pushUI(this);
        this.renderItems(); // 🔥 renderiza só os itens

          
      
    }
}

function isWorking() {
    console.log("yes")
         
  
  }
  
  function openItemBox(itemList) {
console.log(hasi1c1)
    // 🔥 Se o topo já for ItemBox, fecha ele corretamente
    const topUI = getTopUI();
    if (topUI instanceof ItemBox) {
        topUI.done();
    }

    const itemBox = new ItemBox({
        id: itemList.id,
        instanceId: itemList.instanceId,
        price: itemList.price,
        src: itemList.src,
        item: itemList,
        onComplete: () => console.log('closed')
    });
    itemBox.init(document.querySelector(".game-container"));
    console.log(itemList.instanceId)
    if(mission1Complete==false){
    window.ghahafd = itemList.id}
}