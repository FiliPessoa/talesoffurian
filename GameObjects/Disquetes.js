
class Disquete1 extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "disqueteq",
             src : '/image/disquetes/disquete1.png',
             price:0,
             title:"Tocar",
             numero:1,

        }); 
        window.Disquete1 = Disquete1;
    }
     use() {
    return new Promise((resolve) => {
          if (getTopUI()?.done) {
            getTopUI().done();
        }

       const disquete = new Disquetes({
  disqueteObject:disquete1Info
});

disquete.init(document.querySelector(".game-container"));

 
    });
}
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}


class Disquete2 extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "disquete2",
             src : '/image/disquetes/disquete1.png',
             price:0,
             title:"Tocar",
             numero:1,

        }); 
        window.Disquete2 = Disquete2;
    }
     use() {
    return new Promise((resolve) => {
          if (getTopUI()?.done) {
            getTopUI().done();
        }

       const disquete = new Disquetes({
  disqueteObject:disquete2Info
});

disquete.init(document.querySelector(".game-container"));

 
    });
}
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}


class Cifra extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "disqueteq",
             src : '/image/disquetes/cifra.png',
             price:0,
             title:"Tocar",
             numero:1,

        }); 
        window.Cifra = Cifra;
    }
     use() {
    return new Promise((resolve) => {
       const top = getTopUI();

    if (top && top.blocksGameplay) return;

    const existingManualAlchemy = uiStack.find(ui => ui instanceof Cifras);

    if (existingManualAlchemy) {
        existingManualAlchemy.done(); // fecha
        return; // 🔥 PARA AQUI
    }
    const primeiraCifra = cifrasProntas[1];
    const manualAlchemy = new Cifras({
         cifraObj: primeiraCifra,
        onComplete: () => console.log('closed')
    })
    manualAlchemy.init( document.querySelector(".game-container"));

 
    });
}
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
