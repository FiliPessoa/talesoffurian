//<img width="120" height="120" id="displayImage" src="${item.sprite.image.src}" alt="">\
class LegendaryBox{
    constructor({ text, onComplete, inventoryObject}) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
        this.inventoryObject = inventoryObject;
        this.hotkey = "P";
    }
    createElement() {

         const eny = uiStack.find(ui => ui instanceof Inventory);
    if (eny) eny.done();


        this.element = document.createElement("div");
        this.element.classList.add("TextMessage1");

        this.element.innerHTML = (`
     <div class="quadro"> <div class="imagem">
     <img width="120" height="120" id="source" src=${this.inventoryObject.sprite.image.src} alt="">
   
     </div>
     <div class="addtoinventory"> 
            <p class="TextMessage_p">${this.text}</p>
            <button class="TextMessage1_button" onclick="openBuyBox({ id: '${this.inventoryObject.id}', price: '${this.inventoryObject.price}' ,src: '${this.inventoryObject.sprite.image.src}' })">Comprar</button>
            <button class="TextMessage1_button" onclick="clearLvls()">Voltar</button></div></div>
        `)
      
       
        estoque[0] = this.inventoryObject;
        this.actionListener = new KeyPressListener("Enter", () => {
           this.actionListener.unbind();
           this.done();
        })
        this.actionListener = new KeyPressListener("KeyL", () => {
            this.actionListener.unbind();
            this.done();
         })
         this.actionpListener = new KeyPressListener("KeyP", () => {
              openBuyBox({
        id: this.inventoryObject.id,
        price: this.inventoryObject.price,
        src: this.inventoryObject.sprite.image.src
    });
         })
 
    }
    confirm() {
    openBuyBox({
        id: this.inventoryObject.id,
        price: this.inventoryObject.price,
        src: this.inventoryObject.sprite.image.src
    });
}
      done() {
    // 🔒 evita rodar duas vezes
    if (!this.element) return;

    // 🔥 desbind dos listeners
    if (this.enterListener) this.enterListener.unbind();

    // 🔥 remove do DOM
    this.element.remove();
    this.element = null;

    // 🔥 remove ESTA instância da stack (não o topo)
    removeUI(this);

    if (this.onComplete) this.onComplete();

   // console.log("STACK:", uiStack.map(ui => ui.constructor.name));
     if (this.actionpListener) this.actionpListener.unbind();
}

      init(container) {
        this.createElement();
        container.appendChild(this.element)
         pushUI(this);
         acccct.textContent = `Fazer Ação (${this.hotkey})`;
    }
}

