
class OverWorldEvent{
    constructor({ map,event}) {
        this.map = map;
        this.event = event;
    }
    stand(resolve) {
        const who = this.map.gameObjects[ this.event.who ];
        who.startBehavior({
         map: this.map
        }, {
         type:"stand",
         direction: this.event.direction,
         time: this.event.time
        }) 
        const completeHandler = e => {
         if(e.detail.whoId === this.event.who){
             document.removeEventListener("PersonStandingComplete", completeHandler);
             resolve();
         }
 
        }
        document.addEventListener("PersonStandingComplete",completeHandler)

    }
    walk(resolve){
        const who = this.map.gameObjects[this.event.who];
       who.startBehavior({
        map:this.map
       }, {
        type:"walk",
        direction: this.event.direction,
        retry:true
       }) 
       const completeHandler = e => {
        if(e.detail.whoId === this.event.who){
            document.removeEventListener("PersonWalkingComplete", completeHandler);
            resolve();
        }

       }
       document.addEventListener("PersonWalkingComplete",completeHandler)

    }

    interactionBox(resolve) {

        if(this.event.faceHero){
            const obj = this.map.gameObjects[this.event.faceHero];
            obj.direction = utils.oppositeDirection(this.map.gameObjects["hero"].direction);
        }
       
        const interactionBox = new InteractionBox({
            text: this.event.text,
            id: this.event.id,
            inventoryObject: this.event.inventoryObject,
            onComplete: () => resolve()
        })
        
        
        interactionBox.init( document.querySelector(".game-container"))
    }
    legendaryBox(resolve) {

        if(this.event.faceHero){
            const obj = this.map.gameObjects[this.event.faceHero];
            obj.direction = utils.oppositeDirection(this.map.gameObjects["hero"].direction);
        }
       
        const legendaryBox = new LegendaryBox({
            text: this.event.text,
            id: this.event.id,
            inventoryObject: this.event.inventoryObject,
            onComplete: () => resolve()
        })
        
        legendaryBox.init( document.querySelector(".game-container"))
    }
    textMessage(resolve) {
        if(this.event.faceHero){
            const obj = this.map.gameObjects[this.event.faceHero];
            obj.direction = utils.oppositeDirection(this.map.gameObjects["hero"].direction);
        }
        
       const message = new TextMessage2({
            text: this.event.text,
            cutsceneMode: true,
            onComplete: () => resolve()
            
        })

        pushUI(message);
        message.init( document.querySelector(".game-container"))

        
    }

    actionBox(resolve) {
        const box = new ActionBox({
            text: this.event.text,
            onComplete: () => resolve()
        })
        box.init( document.querySelector(".game-container"))
    }

    map(resolve) {
        
     const mapa = new Map({
         markers: [[120, 120],[120, 105],[150, 130],[189, 159]],
            onComplete: () => console.log('closed'),

            
        })
        mapa.init( document.querySelector(".game-container"));
    }

    caixaCantante(resolve) {
        const caixabox = new CaixaCantante({
            onComplete: () => resolve()
        })
        caixabox.init( document.querySelector(".game-container"))
    }
    metronomo(resolve) {
        const percussao33 = new Bateria({
            onComplete: () => resolve()
        })
        percussao33.init( document.querySelector(".game-container"))
    }
     estudio(resolve) {
        const estudio = new Estudio({
            onComplete: () => resolve()
        })
        estudio.init( document.querySelector(".game-container"))
    }
     guita(resolve) {
        const solo = new GuitaSolo({
            onComplete: () => resolve()
        })
        solo.init( document.querySelector(".game-container"))
    }
    baixo(resolve) {
        const bass = new Baixoz({
            onComplete: () => resolve()
        })
        bass.init( document.querySelector(".game-container"))
    }
     braçoCompleto(resolve) {
        const complet = new BraçoCompleto({
            onComplete: () => resolve()
        })
        complet.init( document.querySelector(".game-container"))
    }
     violao(resolve) {
        const violaos = new Violaoz({
            onComplete: () => resolve()
        })
        violaos.init( document.querySelector(".game-container"))
    }
    hihat(resolve) {
        const percussao = new Hihat({
            onComplete: () => resolve()
        })
        percussao.init( document.querySelector(".game-container"))
    }
    kick(resolve) {
        const percussao = new Kick({
            onComplete: () => resolve()
        })
        percussao.init( document.querySelector(".game-container"))
    }
    clap(resolve) {
        const percussao = new Clap({
            onComplete: () => resolve()
        })
        percussao.init( document.querySelector(".game-container"))
    }
   flor(resolve) {
        const violao = new Flores({
            onComplete: () => resolve()
        })
        violao.init( document.querySelector(".game-container"))
    }
    
    pescaria(resolve) {
        let hasIsca = false;
        let hasVara = false;
        if(inv.length > 0) {
        inv.forEach((object) => {
             if (object.id === 'minhoca') {
                 hasIsca = true;
             }
             if (object.id === 'fruto1') {
                 hasIsca = true;
             }
             if (object.id === 'peixe1') {
                 hasIsca = true;
             }
             if (object.id === 'peixe5') {
                 hasIsca = true;
             }
             if (object.id === 'peixe50') {
                 hasIsca = true;
             }
            if (object.id === 'vara') {
                hasVara = true;
            }
        })
        
       if (hasIsca == true && hasVara == true) {

    
            const fishinvin = new FishingInventory({
                onComplete: () => resolve()
            });
    
            fishinvin.init(document.querySelector(".game-container"));
     
        const pescar = new Pescaria({
            onComplete: () => resolve()
        });
 pescar.init(document.querySelector(".game-container"));
        
            return
            }
        }
        const pescar = new TextMessage({
            text: 'sem minhoca ou vara',
            onComplete: () => resolve()
        })
        pescar.init(document.querySelector(".game-container"))
        };
    

    tesouro(resolve) {
        const invper = new InventarioPersonagem({
            onComplete: () => resolve()
        })
        invper.init( document.querySelector(".game-container"))
    }

     imageText(resolve) {
         const manualFishing2 = new TextMessageWImage({
          text: this.event.text,
          src: this.event.src,
           onComplete: () => resolve()
      })
         manualFishing2.init( document.querySelector(".game-container"))
    }

     fogueira(resolve) {
        const fogueira = new Fogueira({
            onComplete: () => resolve()
        })
        fogueira.init( document.querySelector(".game-container"))
    }
    comprador(resolve) {
        const comprador = new Comprador({
            onComplete: () => resolve()
        })
        comprador.init( document.querySelector(".game-container"))
    }
    loja1(resolve) {
        const loja1 = new Loja1({
            onComplete: () => resolve()
        })
        loja1.init( document.querySelector(".game-container"))
    }
    loja2(resolve) {
        const loja2 = new Loja2({
            onComplete: () => resolve()
        })
        loja2.init( document.querySelector(".game-container"))
    }
    loja3(resolve) {
        const loja3 = new Loja3({
            onComplete: () => resolve()
        })
        loja3.init( document.querySelector(".game-container"))
    }
    loja4(resolve) {
        const loja4 = new Loja4({
            onComplete: () => resolve()
        })
        loja4.init( document.querySelector(".game-container"))
    }
    loja5(resolve) {
        const loja5 = new Loja5({
            onComplete: () => resolve()
        })
        loja5.init( document.querySelector(".game-container"))
    }
    loja6(resolve) {
        const loja6 = new Loja6({
            onComplete: () => resolve()
        })
        loja6.init( document.querySelector(".game-container"))
    }
    loja8(resolve) {
        const loja8 = new Loja8({
            onComplete: () => resolve()
        })
        loja8.init( document.querySelector(".game-container"))
    }
    tarot(resolve) {
        const cartas = new Tarot({
            onComplete: () => resolve()
        })
        cartas.init( document.querySelector(".game-container"))
    }

    beatBox(resolve) {
        const beat = new BeatBox({
            onComplete: () => resolve()
        })
        beat.init( document.querySelector(".game-container"))
    }

    initFlag(resolve) {
    console.log("chegou?");

    if (!window.progressFlag && !quest1Progress1) {
        window.progressFlag = true;
        localStorage.setItem('progressFlag', window.progressFlag);
        runStory();
        console.log(window.progressFlag);
    }

    resolve(); // ⭐ FINALIZA O EVENTO
}
     
  questMenu(event, resolve) {

  // corrige chamada do executor
  if (typeof event === "function") {
    resolve = event;
  }

  // 🔥 pega o evento verdadeiro do OverworldEvent
  event = this.event || {};

  console.log("EVENT REAL:", event);

  const container = document.querySelector(".game-container");

  const QUESTS = {
    quest1: QuestAprendendoAPescar,
    quest2: QuestIntroduçãoAlquimia,
    quest3: QuestFazerPife,
    quest4: QuestCompletarColeçãoDePlantas,
    quest5: QuestComprarViolao,
  };

  // ✅ abrir quest direta
  if (event.quest && QUESTS[event.quest]) {

    const QuestClass = QUESTS[event.quest];

    const quest = new QuestClass({
      onComplete: () => resolve?.()
    });

    pushUI(quest);
    quest.init(container);
    return;
  }

  // ✅ abrir menu
  const menu = new QuestMenu({
    options: Object.entries(QUESTS),

    onSelect: ([key, QuestClass]) => {
      menu.close();

      const quest = new QuestClass({
        onComplete: () => resolve?.()
      });

      pushUI(quest);
      quest.init(container);
    },

    onCancel: () => resolve?.()
  });

  pushUI(menu);
  menu.init(container);
}


   changeMap(resolve) {




   
      

          if(quest3Progress1==false){
             const textM = new TextMessage({
            text: 'Você ainda não pode entrar aqui',
            onComplete: () => resolve()
        })
    textM.init(document.querySelector(".game-container"))
          }



        if(quest3Progress1==true && quest3Progress2==false){
   quest3Progress2 = true
    console.log(quest3Progress2)
    localStorage.setItem('quest3Progress2', quest3Progress2);    
  const quest1 = new QuestIntroduçãoAlquimia({})
    quest1.init( document.querySelector(".game-container"));
    updateStamina(-150)
  }


 const spawn = {
    x: this.event.x,
    y: this.event.y,
    direction: this.event.direction
  };

  this.map.overworld.startMap(
    window.OverworldMaps[this.event.map],
    spawn
  );

  window.overworld.map.isCutscenePlaying = false;

  resolve();


    }

    storage(resolve) {
               if(mission3Complete==true && quest2Progress2==false && stamina<1000){
       const textM = new TextMessage({
            text: 'Antes de guardar suas coisas para a missão do pife coma até ficar de barriga cheia',
            onComplete: () => resolve()
        })
    textM.init(document.querySelector(".game-container"))
   return
  }
        const storage = new Storage({
            onComplete: () => resolve()
        })
        storage.init( document.querySelector(".game-container"))
        const halfMenu = new HalfMenu({
            onComplete: () => resolve()
        });

        halfMenu.init(document.querySelector(".game-container"));
        return
    }
    inventory(resolve) {
        const inventory = new Inventory({
            onComplete: () => resolve()
        })
        inventory.init( document.querySelector(".game-container"))
    }
    xadrez(resolve) {
        const xadrez = new Xadrez({
            onComplete: () => resolve()
        })
        xadrez.init( document.querySelector(".game-container"))
    }
    

    init(){
        return new Promise(resolve => {
            this[this.event.type](resolve)
        })
    }
}