
class FishingInventory{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("fishInv");
        let imagesHtml = '';
        if (inv.length > 0) {
            for (let i = 0; i < inv.length; i++) {
                const item = inv[i];
                imagesHtml += `<img width="50" height="50" id="inventaryImage" src="${item.sprite.image.src}" alt="" onclick="removeObjectByIndex(${i})">\n`;
            }
        }
        
        this.element.innerHTML = imagesHtml;
        
        // var imageButton = document.getElementById("inventaryImage");
        // let hasVara = false;
        // // Add a click event listener to the image
        // imageButton.addEventListener("click", function() {
        //     hasVara=true
        // });
         this.actionListener = new KeyPressListener("Enter", () => {
             if (getTopUI() !== this) return;
    this.done();
    while(getTopUI() instanceof Pescaria) {
    getTopUI().done();
}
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
