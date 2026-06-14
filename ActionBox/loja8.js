let estoque8 = [
    new Peixe1(),
    new Peixe5(),
    new Peixe10(),
    new Peixe25(),
    new Peixe50(),
    new Peixe100(),
    new Peixe200(),
    new Peixe500(),
];
let loja8asset = [
    `<img width="50" height="50"id="randomImage" src="/image/peixe/peixe1.png" alt=""onclick="peixe1()">
    <img width="50" height="50"id="randomImage" src="/image/peixe/peixe5.png" alt=""onclick="peixe5()">
    <img width="50" height="50"id="randomImage" src="/image/peixe/peixe10.png" alt=""onclick="peixe10()">
    <img width="50" height="50"id="randomImage" src="/image/peixe/peixe25.png" alt=""onclick="peixe25()">
    <img width="50" height="50"id="randomImage" src="/image/peixe/peixe50.png" alt=""onclick="peixe50()">
    <img width="50" height="50"id="randomImage" src="/image/peixe/peixe100.png" alt=""onclick="peixe100()">
    <img width="50" height="50"id="randomImage" src="/image/peixe/peixe200.png" alt=""onclick="peixe200()">
    <img width="50" height="50"id="randomImage" src="/image/peixe/peixe500.png" alt=""onclick="peixe500()">`
];

class Loja8 {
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
      

        this.element.innerHTML = loja8asset;
        selectEstoque=8;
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
        if (selectEstoque==8) {
            estoque = estoque8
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
function peixe1() {
    const peixe1forsell = new Peixe1();
    preço = peixe1forsell.price;

    if(totalAmount>=preço){
    inv.push(new Peixe1());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function peixe5() {
    const peixe5forsell = new Peixe5();
    preço = peixe5forsell.price;

    if(totalAmount>=preço){
    inv.push(new Peixe5());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function peixe10() {
    const peixe10forsell = new Peixe10();
    preço = peixe10forsell.price;

    if(totalAmount>=preço){
    inv.push(new Peixe10());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function peixe25() {
    const peixe25forsell = new Peixe25();
    preço = peixe25forsell.price;

    if(totalAmount>=preço){
    inv.push(new Peixe25());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function peixe50() {
    const peixe50forsell = new Peixe50();
    preço = peixe50forsell.price;

    if(totalAmount>=preço){
    inv.push(new Peixe50());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function peixe100() {
    const peixe100forsell = new Peixe100();
    preço = peixe100forsell.price;

    if(totalAmount>=preço){
    inv.push(new Peixe100());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function peixe200() {
    const peixe200forsell = new Peixe200();
    preço = peixe200forsell.price;

    if(totalAmount>=preço){
    inv.push(new Peixe200());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}
function peixe500() {
    const peixe500forsell = new Peixe500();
    preço = peixe500forsell.price;

    if(totalAmount>=preço){
    inv.push(new Peixe500());
    console.log('added item');}
    else{
        const textMessage = new TextMessageMinima({
            text: 'Sem Grana',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
    }
    
}