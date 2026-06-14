let estoque4 = [
    new Caixa(),
    new Piano(),
    new Pife(),
    new Tablet(),
];
let loja4asset = [
    `<img width="50" height="50"id="randomImage" src="/image/instrumentos/caixa.png" alt=""onclick="openBuyBox({ id: '${estoque4[0].id}', price: '${estoque4[0].price}' ,src: '${estoque4[0].sprite.image.src}' })"">
    <img width="50" height="50"id="randomImage" src="/image/instrumentos/piano.png" alt=""onclick="openBuyBox({ id: '${estoque4[1].id}', price: '${estoque4[1].price}' ,src: '${estoque4[1].sprite.image.src}' })"">
    <img width="50" height="50"id="randomImage" src="/image/instrumentos/pife.png" alt=""onclick="openBuyBox({ id: '${estoque4[2].id}', price: '${estoque4[2].price}' ,src: '${estoque4[2].sprite.image.src}' })"">
      <img width="50" height="50"id="randomImage" src="/image/instrumentos/tablet.png" alt=""onclick="openBuyBox({ id: '${estoque4[3].id}', price: '${estoque4[3].price}' ,src: '${estoque4[3].sprite.image.src}' })"">`
];

class Loja4 {
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }

    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("InventoryPersonal");

        // Create instances of Peixe1 and add them to the loja2 array
       
        // Add more instances as needed

        // Create an array of image elements based on the loja2 array
      

        this.element.innerHTML = loja4asset;
        selectEstoque=4;
        updateEstoque()
        if (selectEstoque==1) {
            estoque = estoque1
        }
        if (selectEstoque==2) {
            estoque = estoque2
        }
        if (selectEstoque==3) {
            estoque = estoque3
        }
        if (selectEstoque==4) {
            estoque = estoque4
        }

        this.actionListener = new KeyPressListener("Enter", () => {
         if (getTopUI() !== this) return;
    this.done();
        });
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
function caixa() {
    const caixaforsell = new caixa();
    preço = caixaforsell.price;

    if(totalAmount>=preço){
    inv.push(new Caixa());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function piano() {
    const pianoforsell = new Piano();
    preço = pianoforsell.price;

    if(totalAmount>=preço){
    inv.push(new Piano());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function pife() {
    const pifeforsell = new Pife();
    preço = pifeforsell.price;

    if(totalAmount>=preço){
    inv.push(new Pife());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}