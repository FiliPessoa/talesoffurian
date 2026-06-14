class Storage{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    createElement() {
         let inventory = uiStack.find(ui => ui instanceof Inventory);

if (inventory) {
    inventory.done();
} 
        this.element = document.createElement("div");
        this.element.classList.add("Bank");
        let storageItem = '';
        if (storage.length > 0) {
            for (let j = 0; j < storage.length; j++) {
                const storageList = storage[j];
             storageItem += `<img width="50" height="50" id="inventaryImage" src="${storageList.sprite.image.src}" alt="" onclick="addObjectToInv(${j})">\n`;
             }
        }
        
        this.element.innerHTML = storageItem;

        this.actionListener = new KeyPressListener("Enter", () => {
             if (getTopUI() !== this) return;
    this.done();
        })


        document.querySelector(".game-container")
  .addEventListener("contextmenu", (e) => {
    e.preventDefault();
  });
        
            this.element.innerHTML = storageItem;

// pega as imagens que já existem
const images = this.element.querySelectorAll("#inventaryImage");

images.forEach((img, index) => {

  img.addEventListener("contextmenu", (event) => {
    event.preventDefault();

    const storageList = storage[index];

    const itemBox = new BankBox({
      id: storageList.id,
      instanceId: storageList.instanceId,
      price: storageList.price,
      src: storageList.sprite.image.src,
      item: storageList,
      onComplete: () => console.log("closed")
    });

    itemBox.init(document.querySelector(".game-container"));
  });

});
                   
     
    

        
            
   
      }

    refresh() {
    if (!this.element) return;

    this.element.innerHTML = "";

    if (storage.length > 0) {
        for (let j = 0; j < storage.length; j++) {
            const item = storage[j];

            const img = document.createElement("img");
            img.width = 50;
            img.height = 50;
            img.src = item.sprite.image.src;

            img.onclick = () => {
                addObjectToInv(j);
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

function addObjectToInv(indexToRemove7) {
if (inv.length >= invMax+1){
     const nextLvl = new TextMessage({
        text:  "Inventario Cheio",
        onComplete: () => resolve()
    })
    nextLvl.init(document.querySelector(".game-container"))
    
    console.log("inventario cheio")
    return
}else{
console.log(inv.length)

    let hasMoney = inv.some(object => object.id === "moeda");
    let hasStorageMoney = storage.some(object => object.id === "moeda");



    let storageMoney = hasStorageMoney ? storage.findIndex((object) => object.id === "moeda"):"";
    let invMoney = hasMoney ? inv.findIndex((object) => object.id === "moeda"): "";

    const storageprice = hasStorageMoney ? storage[storageMoney].price : "";
    const invprice =  hasMoney ? inv[invMoney].price : ""; 


    let removedOne9 = false;
   
if (storage[indexToRemove7].id==="moeda"){

 console.log(storageprice)
   

    if(hasMoney == true){
       
    
        let removedOne = false;       
 inv = inv.filter(object => {
    if (object.id === "moeda" && !removedOne) {
      removedOne = true;
     
      
      return false; 
    }
   
    return true;
    
  }
);
const moeda = new Moeda(invprice+storageprice);
inv.push(moeda);  
    }else{
      
const moeda2 = new Moeda(storageprice);
inv.push(moeda2); 
        
    }


  let removedOne9 = false

storage = storage.filter(object => {
    if (object.id === storage[indexToRemove7].id && !removedOne9) {
      removedOne9 = true;
      return false; 
    }
    return true; 
  });
 


}else{
    inv.push(storage[indexToRemove7]);
    storage = storage.filter(object => {
      if (object.instanceId === storage[indexToRemove7].instanceId && !removedOne9) {
        removedOne9 = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });

  
}
    
   saveStorage()
    saveInventory()
    console.log('Object added to storage');
    // Call the function to update the inventory display
    // updateInventoryDisplay();
    const currentHalfMenu = uiStack.find(ui => ui instanceof HalfMenu);
const currentStorage = uiStack.find(ui => ui instanceof Storage);

if (currentHalfMenu) currentHalfMenu.refresh();
if (currentStorage) currentStorage.refresh();
 
}}





class BankBox {
    constructor({ id, instanceId,price, src, item, onComplete }) {
  this.id = id;
  this.instanceId = instanceId;
  this.price = price;
  this.src = src;
  this.item = item.item || item; 
  this.onComplete = onComplete;
  this.element = null;
}

    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("ConsoleLogBank");
        this.element.innerHTML = `
            <div class="infris">${this.item.displayName ?? this.item.id}</div>
            <div class="infris">$${this.price}</div>
         `;
         
            console.log(this.item)
    

     

    this.actionListener = new KeyPressListener("Enter", () => {
        if (getTopUI() !== this) return;
        this.done();
    });
  
    }

 
    

 done() {
  if (!this.element) return;

  if (this.enterListener) this.enterListener.unbind();
    if (this.uListener) this.uListener.unbind();

  this.element.remove();
  this.element = null;

  removeUI(this);

  if (this.onComplete) this.onComplete();

  //console.log("STACK:", uiStack.map(ui => ui.constructor.name));
}

    init(container) {
        this.createElement();
        container.appendChild(this.element);
        pushUI(this);
    }
}