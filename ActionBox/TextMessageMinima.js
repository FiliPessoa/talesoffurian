class TextMessageMinima{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("TextMessageMini");

        this.element.innerHTML = (`
            <p class="TextMessage_p">${this.text}</p>
            <button class="TextMessage_button">ok</button>
        `)

         const itemBox = uiStack.find(ui => ui instanceof ItemBox);
    if (itemBox) itemBox.done();

     const sellBox = uiStack.find(ui => ui instanceof SellBox);
    if (sellBox) sellBox.done();

        this.element.querySelector("button").addEventListener("click", () => {
          const sellBox = uiStack.find(ui => ui instanceof TextMessageMinima);

        sellBox.done();
        });
        
        this.actionListener = new KeyPressListener("Enter", () => {

// const textBox = uiStack.find(u => u instanceof TextMessageMinima);

   // if (textBox) {
   //     bringToTop(textBox);
   // }

          if (getTopUI() !== this) return;
    this.done();
        })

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
           const ony = uiStack.find(ui => ui instanceof TextMessageMinima);
    if (ony) ony.done();
        this.createElement();
        container.appendChild(this.element);
          pushUI(this);
    }
}