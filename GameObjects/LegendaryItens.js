class BadgeFurian extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "badgeFurian",
             src : '/image/itensLendarios/badgeFurian.png',
             price:1
             
        
        }); 
        window.BadgeFurian = BadgeFurian;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}

class BadgeMilhao extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "badgeMilhao",
             src : '/image/itensLendarios/badgeMilhao.png',
             price:1
             
        
        }); 
        window.BadgeMilhao = BadgeMilhao;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}

class BastaoLendario extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "bastaoLendario",
             src : '/image/itensLendarios/bastaoLendario.png',
             price:1
             
        
        }); 
        window.BastaoLendario = BastaoLendario;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}

class VaraLendaria extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "varaLendaria",
             src : '/image/itensLendarios/varaLendaria.png',
             price:1
             
        
        }); 
        window.VaraLendaria = VaraLendaria;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}

class HarpaLendaria extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "harpaLendaria",
             src : '/image/itensLendarios/harpaLendaria.png',
             price:1
             
        
        }); 
        window.HarpaLendaria = HarpaLendaria;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}

class PifeLendario extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "pifeLendario",
             src : '/image/itensLendarios/pifeLendario.png',
             price:1,
             title:"Tocar"
        
        }); 
        window.PifeLendario = PifeLendario;
    }
     use() {



          

        return new Promise((resolve) => {

            if (getTopUI()?.done) {
                getTopUI().done();
            }

            const pife = new PifezLendário({
            });

            pife.init(document.querySelector(".game-container"));
            


        });
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}

class LegendaryGuitar extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "legendaryGuitar",
             src : 'image/itensLendarios/legendaryGuitar.png',
             price:10000,
             title:"Tocar"
        
        }); 
        window.LegendaryGuitar = LegendaryGuitar;
    }
     use() {
    return new Promise((resolve) => {
          if (getTopUI()?.done) {
            getTopUI().done();
        }

        const violaos = new Violaoz({
            onComplete: () => resolve()
        });

        violaos.init(document.querySelector(".game-container"));

    });
}
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}