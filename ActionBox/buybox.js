let estoque = [];
let inventoryObject = [];
let selectEstoque = 0;

function updateEstoque(newEstoqueSelected) {
    estoque = newEstoqueSelected;
  }


class BuyBox {
    constructor({ id, price, src, i, onComplete }) {
        this.id = id;
        this.price = price * modificarDeCompra;
        this.src = src;
        this.onComplete = onComplete;
        this.element = null;
        this.hotkey = "U";
    }

    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("ConsoleLog");
        this.element.innerHTML = `
            <div class="username">${this.id}</div>
            <div class="money">$${this.price}</div>
            <div class="itens">
                <button class="butao1">buy</button>
                <button class="butao2">undo</button>
            </div>
            <div class="consoleL">
                <img width="100" height="100" id="inventaryImage" src='${this.src}' alt="">
            </div>`;
         
            
        this.element.querySelector(".butao1").addEventListener("click", () => {
            buy2(this.id);
        });

        this.element.querySelector(".butao2").addEventListener("click", () => {
               if (getTopUI() !== this) return;
    this.done();
        });

        this.actionuListener = new KeyPressListener("KeyU", () => {
 buy2(this.id);
        })

        this.actionListener = new KeyPressListener("Enter", () => {
               if (getTopUI() !== this) return;
    this.done();
        });
            let bb = uiStack.find(ui => ui instanceof BuyBox);

if (bb) {
    bb.done();
} 
    }

 
confirm(){
     buy2(this.id);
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
        acccct.textContent = `Fazer Ação (${this.hotkey})`;
    }
}

function buy2(indexOfObjectToRemove) {


    const ony = uiStack.find(ui => ui instanceof LegendaryBox);
    if (ony) ony.done();
    
    console.log(indexOfObjectToRemove)
    hasMoney=false;
    removedOne=false;
    const indexToRemove3 = estoque.findIndex((object) => object.id === indexOfObjectToRemove);
     const precio = estoque[indexToRemove3].price;
     
     console.log(precio)
     console.log(indexToRemove3)
     const totalAmount2 = inv.reduce((accumulator, inventoryObject) => {
        if (inventoryObject instanceof Moeda && typeof inventoryObject.amount === 'number') {
            return accumulator + inventoryObject.amount;
        }
        return accumulator;
    }, 0);
 
     if(totalAmount2>=precio){
        console.log(totalAmount2)
     inv.push(estoque[indexToRemove3]);

     console.log(indexOfObjectToRemove)
     console.log(quest5Progress1)
     console.log(quest5Progress2)
     
     showFloatText(`+$${precio}`, 450, 200, "rgb(255, 100, 100)");
     console.log('added item');
     inv = inv.filter(object => {
        if (object.id === "moeda" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"
        }
        return true; // Keep all other items in the array
      });
      inv.push( new Moeda(totalAmount2-precio));
     updateTotalAmount(totalAmount2-precio)
     console.log(`Sold object for ${precio} Moeda(s). Current Moeda amount: ${totalAmount2}`);
     const troco = inv.findIndex((object) => object.id === "moeda");
        saveInventory() 

        

         const eny = uiStack.find(ui => ui instanceof BuyBox);
    if (eny) eny.done();
      

        if(mission5Complete == true){
                const uty = uiStack.find(ui => ui instanceof ItemBox);
    if (uty) uty.done();
            
     const itemBox = new ItemBox({
        id: inv[troco].id,
        price: inv[troco].price,
        src: inv[troco].sprite.image.src,
        item: inv[troco],
      
        onComplete: () => console.log('closed')
    });

   itemBox.init(document.querySelector(".game-container"));
}

 if(indexOfObjectToRemove == "violao" && quest5Progress2 == false && mission5Complete == false){
    quest5Progress2 = true
      localStorage.setItem('quest5Progress2', quest5Progress2);
        const quest1 = new QuestComprarViolao({})
                      quest1.init( document.querySelector(".game-container"));
        }
  console.log(estoque)
          

}
    

     else{
         const textMessage = new TextMessageMinima({
             text: 'Sem Grana',
             onComplete: () => resolve()
         })
         textMessage.init(document.querySelector(".game-container"))
     }
 
    } 
    function openBuyBox(estoque) {
    console.log(estoque)
     
    
        const buyBox = new BuyBox({
            id: estoque.id,
            price: estoque.price,
            src: estoque.src,
          
            onComplete: () => console.log('closed')
        });
        buyBox.init(document.querySelector(".game-container"));

        
    }

    