let estoque5 = [
    new BottleCider(),
    new BottleWine(),
    new CháTranquilidade(),
    new PoçãoForça(),
    new PoçãoSabedoria(),
    new PoçãoRiqueza(),
];
let loja5asset = [
    `<img width="50" height="50"id="randomImage" src="/image/potions/bottlecider.png" alt=""onclick="openBuyBox({ id: '${estoque5[0].id}', price: '${estoque5[0].price}' ,src: '${estoque5[0].sprite.image.src}' })">
    <img width="50" height="50"id="randomImage" src="/image/potions/bottlewine.png" alt=""onclick="openBuyBox({ id: '${estoque5[1].id}', price: '${estoque5[1].price}' ,src: '${estoque5[1].sprite.image.src}' })">
    <img width="50" height="50"id="randomImage" src="/image/potions/calmtea.png" alt=""onclick="openBuyBox({ id: '${estoque5[2].id}', price: '${estoque5[2].price}' ,src: '${estoque5[2].sprite.image.src}' })">
    <img width="50" height="50"id="randomImage" src="/image/potions/strenghtpotion.png" alt=""onclick="openBuyBox({ id: '${estoque5[3].id}', price: '${estoque5[3].price}' ,src: '${estoque5[3].sprite.image.src}' })">
    <img width="50" height="50"id="randomImage" src="/image/potions/wisepotion.png" alt=""onclick="openBuyBox({ id: '${estoque5[4].id}', price: '${estoque5[4].price}' ,src: '${estoque5[4].sprite.image.src}' })">
    <img width="50" height="50"id="randomImage" src="/image/potions/wealthpotion.png" alt=""onclick="openBuyBox({ id: '${estoque5[5].id}', price: '${estoque5[5].price}' ,src: '${estoque5[5].sprite.image.src}' })">`
];

class Loja5 {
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
      

        this.element.innerHTML = loja5asset;
        selectEstoque=5;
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
function bottlecider() {
    const ciderforsell = new BottleCider();
    preço = ciderforsell.price;

    if(totalAmount>=preço){
    inv.push(new BottleCider());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function bottlewine() {
    const wineforsell = new BottleWine();
    preço = wineforsell.price;

    if(totalAmount>=preço){
    inv.push(new BottleWine());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function calmtea() {
    const teaforsell = new CháTranquilidade();
    preço = teaforsell.price;

    if(totalAmount>=preço){
    inv.push(new CháTranquilidade());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function strenghtpotion() {
    const strenghtforsell = new PoçãoForça();
    preço = strenghtforsell.price;

    if(totalAmount>=preço){
    inv.push(new PoçãoForça());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function wisepotion() {
    const wiseforsell = new PoçãoSabedoria();
    preço = wiseforsell.price;

    if(totalAmount>=preço){
    inv.push(new PoçãoSabedoria());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function wealthpotion() {
    const wealthforsell = new PoçãoRiqueza();
    preço = wealthforsell.price;

    if(totalAmount>=preço){
    inv.push(new PoçãoRiqueza());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}