let estoque3 = [
    new Vara(),
    new Pa(),
    new Faca(),
    new Vergalhão(),
    new Panela(),
    new Bottle()
];
let loja3asset = [
    `<img width="50" height="50"id="randomImage" src="/image/tools/vara.png" alt=""onclick="openBuyBox({ id: '${estoque3[0].id}', price: '${estoque3[0].price}' ,src: '${estoque3[0].sprite.image.src}' })">
    <img width="50" height="50"id="randomImage" src="/image/tools/pa.png" alt=""onclick="openBuyBox({ id: '${estoque3[1].id}', price: '${estoque3[1].price}' ,src: '${estoque3[1].sprite.image.src}' })">
    <img width="50" height="50"id="randomImage" src="/image/tools/faca.png" alt=""onclick="openBuyBox({ id: '${estoque3[2].id}', price: '${estoque3[2].price}' ,src: '${estoque3[2].sprite.image.src}' })">
    <img width="50" height="50"id="randomImage" src="/image/tools/vergalhao.png" alt=""onclick="openBuyBox({ id: '${estoque3[3].id}', price: '${estoque3[3].price}' ,src: '${estoque3[3].sprite.image.src}' })">
    <img width="50" height="50"id="randomImage" src="/image/tools/panela.png" alt=""onclick="openBuyBox({ id: '${estoque3[4].id}', price: '${estoque3[4].price}' ,src: '${estoque3[4].sprite.image.src}' })">
    <img width="50" height="50"id="randomImage" src="/image/tools/bottle.png" alt=""onclick="openBuyBox({ id: '${estoque3[5].id}', price: '${estoque3[5].price}' ,src: '${estoque3[5].sprite.image.src}' })">`
    
];

class Loja3 {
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
      

        this.element.innerHTML = loja3asset;
        selectEstoque=3;
        updateEstoque()
        if (selectEstoque==1) {
            estoque = estoque3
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
}function vara() {
    const varaforsell = new Vara();
    preço = varaforsell.price;

    if(totalAmount>=preço){
    inv.push(new Vara());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function pa() {
    const paforsell = new Pa();
    preço = paforsell.price;

    if(totalAmount>=preço){
    inv.push(new Pa());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function faca() {
    const facaforsell = new Faca();
    preço = facaforsell.price;

    if(totalAmount>=preço){
    inv.push(new Faca());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    } 
}
    function vergalhao() {
        const vergalhaoforsell = new Vergalhão();
        preço = vergalhaoforsell.price;
    
        if(totalAmount>=preço){
        inv.push(new Vergalhão());
        console.log('added item');}
        else{
            const textMessage = new TextMessageMinima({
                text: 'Sem Grana',
                onComplete: () => resolve()
            })
            textMessage.init(document.querySelector(".game-container"))
        }
        
    }
    function panela() {
        const panelaforsell = new Panela();
        preço = panelaforsell.price;
    
        if(totalAmount>=preço){
        inv.push(new Panela());
        console.log('added item');}
        else{
            const textMessage = new TextMessageMinima({
                text: 'Sem Grana',
                onComplete: () => resolve()
            })
            textMessage.init(document.querySelector(".game-container"))
        }
        
    }function garrafa() {
        const bottleforsell = new Bottle();
        preço = bottleforsell.price;
    
        if(totalAmount>=preço){
        inv.push(new Bottle());
        console.log('added item');}
        else{
            const textMessage = new TextMessageMinima({
                text: 'Sem Grana',
                onComplete: () => resolve()
            })
            textMessage.init(document.querySelector(".game-container"))
        }
        
    }