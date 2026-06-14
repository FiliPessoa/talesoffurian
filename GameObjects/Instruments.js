class Violao extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "violao",
             src : '/image/instrumentos/violao.png',
             price:2000,
             title:"Tocar"
        
        }); 
        window.Violao = Violao;
        
    }
  use() {
    return new Promise((resolve) => {
          if (getTopUI()?.done) {
            getTopUI().done();
        }

        const violaos = new Violaoz({
           riddim:0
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
class Violao2 extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "violao2",
             src : '/image/instrumentos/violao2.png',
             price:3000,
             title:"Tocar"
        
        }); 
        window.Violao2 = Violao2;
        
    }
  use() {
    return new Promise((resolve) => {
          if (getTopUI()?.done) {
            getTopUI().done();
        }

        const violaos = new Violaoz({
                    riddim:2,
            onComplete: () => resolve()
        });

        violaos.init(document.querySelector(".game-container"));

    });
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
class DistyGuitar extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "distyguitar",
             src : '/image/instrumentos/guitar1.png',
             price:5000,
             title:"Tocar"
        
        }); 
        window.DistyGuitar = DistyGuitar;
    }
     use() {
    return new Promise((resolve) => {
          if (getTopUI()?.done) {
            getTopUI().done();
        }

        const violaos = new Violaoz({
            riddim:1,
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
class MistyGuitar extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "mistyguitar",
             src : '/image/instrumentos/guitar2.png',
             price:15000,
             title:"Tocar"
        
        }); 
        window.MistyGuitar = MistyGuitar;
    }
      use() {
    return new Promise((resolve) => {
          if (getTopUI()?.done) {
            getTopUI().done();
        }

        const caixa = new GuitaSolo({
            onComplete: () => resolve()
        });

        caixa.init(document.querySelector(".game-container"));

 
    });
}
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class BuskyGuitar extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "buskyguitar",
             src : '/image/instrumentos/guitar.png',
             price:12000,
             title:"Tocar"
        
        }); 
        window.BuskyGuitar = BuskyGuitar;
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
class Baixo extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "baixo",
             src : '/image/instrumentos/baixo.png',
             price:15000,
             title:"Tocar"
        
        }); 
        window.Baixo = Baixo;
    }
    use() {
    return new Promise((resolve) => {
          if (getTopUI()?.done) {
            getTopUI().done();
        }

        const caixa = new Baixoz({
            onComplete: () => resolve()
        });

        caixa.init(document.querySelector(".game-container"));

 
    });
}
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Caixa extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "caixaCantante",
             src : '/image/instrumentos/caixa.png',
             price:5000,
             title:"Tocar"

        }); 
        window.Caixa = Caixa;
    }
      use() {
    return new Promise((resolve) => {
          if (getTopUI()?.done) {
            getTopUI().done();
        }

        const caixa = new CaixaCantante({
            onComplete: () => resolve()
        });

        caixa.init(document.querySelector(".game-container"));

 
    });
}

    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Tablet extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "tablet",
             src : '/image/instrumentos/tablet.png',
             price:50000,
             title:"Tocar"

        }); 
        window.Tablet = Tablet;
    }
      use() {
    return new Promise((resolve) => {
          if (getTopUI()?.done) {
            getTopUI().done();
        }

        const caixa = new Estudio({
            onComplete: () => resolve()
        });

        caixa.init(document.querySelector(".game-container"));

 
    });
}

    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Piano extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "piano",
             src : '/image/instrumentos/piano.png',
             price:7000,
             title:"Tocar"

        }); 
        window.Piano = Piano;
    }
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Tambor extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "tambor",
             src : '/image/instrumentos/tambor.png',
             price:5000,
             title:"Tocar"

        }); 
        window.Tambor = Tambor;
    }
     use() {
    return new Promise((resolve) => {
          if (getTopUI()?.done) {
            getTopUI().done();
        }

        const caixa = new Metronomo({
            onComplete: () => resolve()
        });

        caixa.init(document.querySelector(".game-container"));

 
    });
}
    update(state) {
        // Your update logic here
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}
class Drum extends InventoryObject {

    constructor(config) {
        super(config || {
             id : "bateria",
             src : '/image/instrumentos/drum.png',
             price:10000,
             title:"Tocar"

        }); 
        window.Drum = Drum;
    }
     use() {
    return new Promise((resolve) => {
          if (getTopUI()?.done) {
            getTopUI().done();
        }

        const violaos = new Bateria({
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
class Tape extends InventoryObject {

  constructor(config = {}) {

    const {
      color = "yellow", 
    } = config;

    super({
        
      id: "tape",
      src: `image/tapes/tape${color}.png`,
      price: 1000,
      displayName: config.displayName || "sem identificação",
      title:"play",
      ...config,
      
    });

    // 👇 dados musicais salvos
    this.musicData = config.musicData || null;
    this.color
  }

 use() {
      const itemBox = uiStack.find(ui => ui instanceof ItemBox);
    if (itemBox) itemBox.done();

      console.log("Tape musicData:", this.musicData);

  const studio = new Estudio({
    savedData: this.musicData
  });

  studio.init(document.querySelector(".game-container"));
}
}
 window.Tape = Tape;
class Pife extends InventoryObject {

    constructor(config = {}) {

        super({
            ...config,
            id: "pife",
            src: '/image/instrumentos/pife.png',
            price: 100,
            tom: config.tom ?? 1,
             title:"Tocar", 
            displayName: `Pife em ${config.tom ?? 1}`,
        });
          

        this.tom = config.tom;
         
           const tomLetter = 
        ["E",
        "F",
        "F#",
        "G",
        "G#",
        "A",
        "A#",
        "B",
        "C",
        "C#",
        "D",
        "D#",];
     this.displayName = `Pife em ${tomLetter[this.tom]}`;
          window.Pife = Pife;
    }

    use() {



          

        return new Promise((resolve) => {

            if (getTopUI()?.done) {
                getTopUI().done();
            }

            const pife = new Pifez({
                tom: this.tom, // acessível aqui
                onComplete: () => resolve()
            });

            pife.init(document.querySelector(".game-container"));
            

             if(quest2Progress4==true && quest2Progress5==false){
      quest2Progress5=true
       localStorage.setItem('quest2Progress5', quest2Progress5);
    }

        });
    }
}
class TomGenerator {

    static randomTom() {
        return Math.floor(Math.random() * 12);
    }

}