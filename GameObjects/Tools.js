class Vara extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "vara",
             src : '/image/tools/vara.png',
             price:1
             
        
        }); 
        window.Vara = Vara;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Vergalhão extends InventoryObject {

    constructor(config) {
        const isHot=false;
        
        super(config || {
             id : isHot ?"vergalhaoquente" : "vergalhao",
             src : isHot ? '/image/tools/vergalhaoquente.png' :'/image/tools/vergalhao.png' ,
             price:1
             
        
        }); 
        this.isHot=isHot;
        this.heatCharges = 0;
        window.Vergalhão = Vergalhão;
    }
    update(state) {
   

           
     
    }
setHotState(isHot) {

    this.isHot = isHot;

    if (isHot) {
        this.id = "vergalhaoquente";
        this.sprite.image.src = "/image/tools/vergalhaoquente.png";
        this.heatCharges = invMax;
    } else {
        this.id = "vergalhao";
        this.sprite.image.src = "/image/tools/vergalhao.png";
        this.heatCharges = 0;
    }
}

    startBehavior(state, behavior) {
        // Your behavior logic here
    }

        
}
class Pa extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "Pa",
             src : '/image/tools/pa.png',
             price:1
             
        
        }); 
        window.Pa = Pa;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Faca extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "Faca",
             src : '/image/tools/faca.png',
             price:1
        
        });
        window.Faca = Faca; 
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Cachimbo extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "Cachimbo",
             src : '/image/tools/cachimbo.png',
             price:500
        
        }); 
        window.Cachimbo = Cachimbo;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Cachimbo2 extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "Cachimbo2",
             src : '/image/tools/cachimbo2.png',
             price:1000
        
        }); 
        window.Cachimbo2 = Cachimbo2;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Bong extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "Bong",
             src : '/image/tools/bong.png',
             price:2000
        
        }); 
        window.Bong = Bong;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Panela extends InventoryObject {
    constructor(config) {
        const hasWater = false;
        super(config || {
             id : hasWater ? "panelacomagua" : "panela",
             src : hasWater ? '/image/tools/panelacomagua.png' :'/image/tools/panela.png',
             price:1
        
        }); 
        window.Panela = Panela;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Bottle extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "garrafa",
             src : '/image/tools/bottle.png',
             price:1
        
        }); 
           window.Bottle = Bottle;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class BottlePerg extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "garrafa com pergaminho",
             src : '/image/tools/bottlePerg.png'
        
        }); 
        window.BottlePerg = BottlePerg;
    }
    performAction() {
        inv.splice(indexToRemove, 1);
        inv.push(new Bottle())
        inv.push(new Pergaminho())
    }
    update(state) {
    
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}

class Pergaminho extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "pergaminho",
             src : '/image/tools/pergaminho.png',
           
        
        }); 
        window.Pergaminho = Pergaminho;
    }
     use() {
    return new Promise((resolve) => {
          if (getTopUI()?.done) {
            getTopUI().done();
        }

        const text = new TextMessagesMedium({
              text:"在河岸出现一颗玉\n王的水晶富之道\n在河岸会看到河玉",
              text2:"na beira do rio aparece uma jade\n a joia dos reis, o caminho para a riqueza\n na beira do rio você pode encontrar a jade do rio",
            onComplete: () => resolve()
        });

        text.init(document.querySelector(".game-container"));

 
    });
}
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}

class PedradoLago extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "jade",
             src : '/image/cristais/lakestone.png',
             price:500
        }); 
        window.PedradoLago = PedradoLago;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
