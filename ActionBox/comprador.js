class Comprador {
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }

    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("InventoryVenda");
        let SellableObjects = '';
        if (inv.length > 0) {
            for (let i = 0; i < inv.length; i++) {
                const itemList = inv[i];
            //   SellableObjects += `<img width="50" height="50" id="inventaryImage" src="${itemList.sprite.image.src}" alt="" onclick="sell(${i})">\n`;
             SellableObjects += `<img width="50" height="50" id="inventaryImage" src="${itemList.sprite.image.src}" alt="" onclick="openSellBox({ id: '${itemList.id}', instanceId: '${itemList.instanceId}',price: '${itemList.price}' ,src: '${itemList.sprite.image.src}' ,displayName:'${itemList.displayName}' ,item:'${itemList}' })">\n`;
             }
        }
        
        this.element.innerHTML = SellableObjects;
        let inventory = uiStack.find(ui => ui instanceof Inventory);

if (inventory) {
    inventory.done();
} 

     while (uiStack.length > 0) {
        const ui = uiStack.pop();
        if (ui && typeof ui.done === "function") {
            ui.done();
        }
    }
      
        this.actionListener = new KeyPressListener("Enter", () => {
           const comprador = uiStack.find(ui => ui instanceof Comprador);
    const sellBox = uiStack.find(ui => ui instanceof SellBox);
    const itemBox = uiStack.find(ui => ui instanceof ItemBox);

    if (comprador) comprador.done();
    if (sellBox) sellBox.done();
    if (itemBox) itemBox.done();
        });
    }

    refresh() {
    if (!this.element) return;

    this.element.innerHTML = "";

    if (inv.length > 0) {
        for (let i = 0; i < inv.length; i++) {
            const item = inv[i];

            const img = document.createElement("img");
            img.width = 50;
            img.height = 50;
            img.src = item.sprite.image.src;

            img.onclick = () => {
                openSellBox({
                    id: item.id,
                    instanceId: item.instanceId,
                    price: item.price,
                    item: item,
                    src: item.sprite.image.src,
                    displayName: item.displayName
                });
            };

            this.element.appendChild(img);
        }
    }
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
        container.appendChild(this.element);
          pushUI(this);
    }
}
    
 
 

        function openSellBox(itemList) {
    
            const sellBox = new SellBox({
                id: itemList.id,
                instanceId: itemList.instanceId,
                price: itemList.price* window.modificarDeVenda,
                item:itemList,
                src: itemList.src,
                displayName: itemList.displayName,
              
                onComplete: () => console.log('closed')
            });
            sellBox.init(document.querySelector(".game-container"));
   
        console.log("itemList.id:", itemList.id);
    console.log("itemList.price:", itemList.price);
    console.log("itemList.src:", itemList.src);
     console.log("itemList.Name:", itemList.displayName);
     console.log("itemList:", itemList);
     console.log("itemList.instanceId:", itemList.instanceId);
  
    
    }
  