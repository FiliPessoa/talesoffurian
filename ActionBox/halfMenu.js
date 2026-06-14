
class HalfMenu{
  constructor({ text, onComplete }) {
      this.text = text;
      this.onComplete = onComplete;
      this.element = null;
  }
  createElement() {
      this.element = document.createElement("div");
      this.element.classList.add("InventoryBank");
      let imagesHtml = '';
      if (inv.length > 0) {
          for (let i = 0; i < inv.length; i++) {
              const item = inv[i];
              imagesHtml += `<img width="50" height="50" id="inventaryImage" src="${item.sprite.image.src}" alt="" onclick="addObjectToStorage(${i})">\n`;
          }
      }
      
      this.element.innerHTML = imagesHtml;
      
      
      const images = this.element.querySelectorAll("#inventaryImage");

images.forEach((img, index) => {

  img.addEventListener("contextmenu", (event) => {
    event.preventDefault();

    const invList = inv[index];

    const itemBox = new InvBox({
      id: invList.id,
      instanceId: invList.instanceId,
      price: invList.price,
      src: invList.sprite.image.src,
      item: invList,
      onComplete: () => console.log("closed")
    });

    itemBox.init(document.querySelector(".game-container"));
  });

});
                let invLength = inv.length
      if(quest3Progress2 == false){
          if(invLength==0){
          
    const ony = uiStack.find(ui => ui instanceof Storage);
    if (ony) ony.done();
            quest3Progress2 = true
            console.log(quest3Progress2)
            refreshQuest3Progress(quest3Progress2)  
              const quest1 = new QuestIntroduçãoAlquimia({})
    quest1.init( document.querySelector(".game-container")); 

      const eny = uiStack.find(ui => ui instanceof currentHalfMenu);
    if (eny) eny.done();
          }
        }


      this.actionListener = new KeyPressListener("Enter", () => {
          const hasStorage = uiStack.find(ui => ui instanceof Storage);
    const hasHalfMenu = uiStack.find(ui => ui instanceof HalfMenu);

    if (hasStorage && hasHalfMenu) {

        hasStorage.done();
        hasHalfMenu.done();

    } else {
        const topUI = uiStack[uiStack.length - 1];
        if (topUI) topUI.done();
    }
      })
      
        
 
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
                addObjectToStorage(i);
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
      while (uiStack.length > 0) {
        const ui = uiStack.pop();
        if (ui && typeof ui.done === "function") {
            ui.done();
        }
    }

    if (this.onComplete) this.onComplete();

   // console.log("STACK:", uiStack.map(ui => ui.constructor.name));
}


  init(container) {
      this.createElement();
      container.appendChild(this.element)
     pushUI(this);
  }
}

function addObjectToStorage(indexToRemove) {
  if (storage.length >= bankMax){
     const nextLvl = new TextMessage({
        text:  "Banco Cheio",
        onComplete: () => resolve()
    })
    nextLvl.init(document.querySelector(".game-container"))
    
    console.log("banco cheio")
    return
}else{
  console.log(inv[indexToRemove].instanceId)
  
    let hasMoney = inv.some(object => object.id === "moeda");
    let hasStorageMoney = storage.some(object => object.id === "moeda");



    let storageMoney = hasStorageMoney ? storage.findIndex((object) => object.id === "moeda"):"";
    let invMoney = hasMoney ? inv.findIndex((object) => object.id === "moeda"): "";

    const storageprice = hasStorageMoney ? storage[storageMoney].price : "";
    const invprice =  hasMoney ? inv[invMoney].price : ""; 


  let removedOne9 = false;
 

if (inv[indexToRemove].id==="moeda"){

 
      if (hasStorageMoney === true) {


        const moeda = new Moeda(invprice+storageprice);
storage.push(moeda);
                 
      let removedOne = false;  
     
storage = storage.filter(object => {
  if (object.id === "moeda" && !removedOne) {
    removedOne = true;
   
    
    return false;
  }
 
  return true; 
  
}
);

console.log(invprice)
console.log(storageprice)
console.log(invprice+storageprice)


}else{ 
console.log(invprice)
   const moeda2 = new Moeda(invprice);
   storage.push(moeda2); 
   // Log the amount of the Moeda object

} 

console.log("item removido do inventario")

  let removedOne9 = false

   inv = inv.filter(object => {
      if (object.instanceId === inv[indexToRemove].instanceId && !removedOne9) {
        removedOne9 = true;
        return false; 
      }
      return true; 
    });

}else{
  storage.push(inv[indexToRemove]);

  inv = inv.filter(object => {
    if (object.instanceId === inv[indexToRemove].instanceId && !removedOne9) {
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

let invLength = inv.length

      if(quest2Progress1==false){
let staminaFull = false
   console.log(invLength)
   if(stamina>=1000){
    staminaFull = true;
   }
if(staminaFull==true && invLength==0){

  quest2Progress1=true
   localStorage.setItem('quest2Progress1', quest2Progress1);
    const quest1 = new QuestFazerPife({})
                      quest1.init( document.querySelector(".game-container"));
                         const eny = uiStack.find(ui => ui instanceof currentHalfMenu);
    if (eny) eny.done();
const ony = uiStack.find(ui => ui instanceof currentStorage);
    if (ony) ony.done();
   
}}
}
}


class InvBox {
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
        this.element.classList.add("ConsoleLogInv");
        this.element.innerHTML = `
            <div class="infris333">${this.item.displayName ?? this.item.id}</div>
            <div class="infris333">$${this.price}</div>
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