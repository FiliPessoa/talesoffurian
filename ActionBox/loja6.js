let estoque6 = [
    new Disquete1(),
    new Disquete2(),
];
let loja6asset = [
    `<img width="50" height="50"id="randomImage" src="/image/disquetes/disquete1.png" alt=""onclick="openBuyBox({ id: '${estoque6[0].id}', price: '${estoque6[0].price}' ,src: '${estoque6[0].sprite.image.src}' })">
    <img width="50" height="50"id="randomImage" src="/image/disquetes/disquete1.png" alt=""onclick="openBuyBox({ id: '${estoque6[1].id}', price: '${estoque6[1].price}' ,src: '${estoque6[1].sprite.image.src}' })">`
];

class Loja6 {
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
      

        this.element.innerHTML = loja6asset;
        selectEstoque=6;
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
        if (selectEstoque==5) {
            estoque = estoque5
        } if (selectEstoque==6) {
            estoque = estoque6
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
function couve() {
    const couveforsell = new Couve();
    preço = couveforsell.price;

    if(totalAmount>=preço){
    inv.push(new Couve());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function gergelim() {
    const gergelimforsell = new Gergelim();
    preço = gergelimforsell.price;

    if(totalAmount>=preço){
    inv.push(new Gergelim());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function batata() {
    const batataforsell = new Batata();
    preço = batataforsell.price;

    if(totalAmount>=preço){
    inv.push(new Batata());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function tomate() {
    const strenghtforsell = new Tomate();
    preço = strenghtforsell.price;

    if(totalAmount>=preço){
    inv.push(new Tomate());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function grao() {
    const graoforsell = new Grao();
    preço = graoforsell.price;

    if(totalAmount>=preço){
    inv.push(new Grao());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function bagaseca() {
    const bagasecaforsell = new BagaSeca();
    preço = bagasecaforsell.price;

    if(totalAmount>=preço){
    inv.push(new BagaSeca());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function baga() {
    const bagaforsell = new Baga();
    preço = bagaforsell.price;

    if(totalAmount>=preço){
    inv.push(new Baga());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function abobora() {
    const aboboraforsell = new Abobora();
    preço = aboboraforsell.price;

    if(totalAmount>=preço){
    inv.push(new Abobora());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}