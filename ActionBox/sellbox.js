class SellBox {
    constructor({ id, instanceId, price, item,src, displayName, onComplete }) {
        this.id = id;
        this.instanceId = instanceId;
        this.price = price;
        this.item = item;
        this.src = src;
        this.displayName = item.displayName !== "undefined" ? item.displayName : item.id;
        this.onComplete = onComplete;
        this.element = null;
        this.hotkey = "Vender (U)";
    }

    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("ConsoleLog");
        this.element.innerHTML = `
            <div class="username">
  ${this.item.displayName && this.item.displayName !== "undefined" ? this.item.displayName : this.item.id}
</div>
            <div class="money">$${this.price}</div>
            <div class="itens">
                <button class="butao1">sell</button>
                <button class="butao2">undo</button>
            </div>
            <div class="consoleL">
                <img width="100" height="100" id="inventaryImage" src='${this.src}' alt="">
            </div>`;
         
            
        this.element.querySelector(".butao1").addEventListener("click", () => {
            sell(this.instanceId);
        });

        this.element.querySelector(".butao2").addEventListener("click", () => {
            Amount();
        });

          this.actionListener = new KeyPressListener("KeyU", () => {
             sell(this.instanceId);
        });
        
       this.actionListener = new KeyPressListener("Enter", () => {
             if (getTopUI() !== this) return;
    this.done();
        });
   
    }


    confirm(){
         sell(this.instanceId);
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
           const existingSellBoxes = uiStack.filter(
        ui => ui instanceof SellBox && ui !== this
    );

    existingSellBoxes.forEach(box => box.done());

        this.createElement();
        container.appendChild(this.element);
          pushUI(this);
          acccct.textContent = `${this.hotkey}`;
    }
}

function sell(indexOfObjectToRemove) {
    hasMoney=false;
    console.log("/////")
    console.log(indexOfObjectToRemove)
    console.log("/////")
    const indexToRemove1 = inv.findIndex((object) => object.instanceId === indexOfObjectToRemove);
    console.log(indexToRemove1)
     const price = inv[indexToRemove1].price;
     const ObjectId = inv[indexToRemove1].id;
     const sourceImage = inv[indexToRemove1].sprite.image.src;
     const totalAmount2 = inv.reduce((accumulator, inventoryObject) => {
        if (inventoryObject instanceof Moeda && typeof inventoryObject.amount === 'number') {
            return accumulator + inventoryObject.amount;
        }
        return accumulator;
    }, 0);
    if (ObjectId === 'moeda') {
           /////////////////////////////////
        const itemBox = new ItemBox({
            id: ObjectId,
            price: price,
            src: sourceImage,

            
          
            onComplete: () => console.log('closed')

        });
        itemBox.init(document.querySelector(".game-container"));
        
    

    }else{
        inv.forEach((object) => {
  
            if (object.id === indexOfObjectToRemove) {
                hasItem = true;
                console.log("fruto found")
            }else{console.log("fruto not found")}
       
       })

    inv.forEach((object) => {
        if (object.id === 'moeda') {
            hasMoney = true;
            if (object.inventoryObject && object.inventoryObject.amount) {
                totalAmount2 += object.inventoryObject.amount;
               
            }
        }
    });
     // Remove the object
     inv.splice(indexToRemove1, 1);
     showFloatText(`+$${price}`, 450, 250, "rgb(97, 218, 75)");
     // Add a Moeda with the amount equal to the price

       if(quest2Progress5==true && quest2Progress6==false && mission2Complete == false){
      quest2Progress6=true
       localStorage.setItem('quest2Progress6', quest2Progress6);
    }

     inv.forEach((object) => {
        if (object.id === 'moeda') {
            hasMoney = true;
        }
    })
        if (hasMoney == true) {
          
  console.log(price)
  let removedOne = false;

  inv = inv.filter(object => {
    if (object.id === "moeda" && !removedOne) {
      removedOne = true;
      return false; // This will remove the first occurrence of "garrafa"
    }
    return true; // Keep all other items in the array
  });
  const moeda = new Moeda(totalAmount2+price);
        inv.push(moeda);

}else{ const moeda = new Moeda(price);
        inv.push(moeda);
     // Log the amount of the Moeda object
}
updateTotalAmount(totalAmount2+price);
     console.log(`Sold object for ${price} Moeda(s). Current Moeda amount: ${totalAmount}`);
     const troco = inv.findIndex((object) => object.id === "moeda");
     hasSellItem = false

     inv.forEach((object) => {
   
         if (object.id === indexOfObjectToRemove) {
             hasSellItem = true;
         }
    
    })
     if (hasSellItem===true){
         const sellBox = uiStack.find(ui => ui instanceof SellBox);

if (sellBox) sellBox.done();
        const itemBox1 = new SellBox({
            id: ObjectId,
            price: price,
            src: sourceImage,
          
            onComplete: () => console.log('closed')
        });
         itemBox1.init(document.querySelector(".game-container"));
        // const itemBox = new ItemBox({
        //     id: inv[troco].id,
        //     price: inv[troco].price,
        //     src: inv[troco].sprite.image.src,
          
        //     onComplete: () => console.log('closed')
        // });
        // itemBox.init(document.querySelector(".game-container"));
        
   


if (comprador) comprador.refresh();
            console.log(hasSellItem)

         

             
  saveInventory() 
     }else{
           const sellBox = uiStack.find(ui => ui instanceof SellBox);

if (sellBox) sellBox.done();

const itemBox22 = uiStack.find(ui => ui instanceof ItemBox);

if (itemBox22) itemBox22.done();


 if(quest2Progress6==false && mission2Complete==true){

     const itemBox = new ItemBox({
        id: inv[troco].id,
        price: inv[troco].price,
        src: inv[troco].sprite.image.src,
        item: inv[troco],
      
        onComplete: () => console.log('closed')
    });
    itemBox.init(document.querySelector(".game-container"));
 }
   const comprador = uiStack.find(ui => ui instanceof Comprador);
if (comprador) comprador.refresh();
saveInventory() 
      
    }
}
// const comprador = new Comprador({

// onComplete: () => console.log('closed')
// });
// comprador.init(document.querySelector(".game-container"));
console.log(quest2Progress6)
console.log(mission2Complete)
    if(quest2Progress6==true && mission2Complete==false){
                  const comprador = uiStack.find(ui => ui instanceof Comprador);
if (comprador) comprador.done();
      const quest1 = new QuestFazerPife({})
                      quest1.init( document.querySelector(".game-container"));
    }

    } 