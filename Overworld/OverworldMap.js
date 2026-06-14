class OverworldMap{
    constructor(config){
        this.overworld = null;
        this.gameObjects = config.gameObjects;
        this.walls = config.walls || {};
        this.cutsceneSpaces = config.cutsceneSpaces || {};
        this.lowerImage=new Image();
        this.lowerImage.src = config.lowerSrc;

        this.useEdgeBackground = config.useEdgeBackground || false;

        this.upperImage=new Image();
        this.upperImage.src = config.upperSrc;

        this.isCutscenePlaying = false;

    }


    
    drawLowerImage(ctx, cameraPerson){

       if (this.useEdgeBackground) {
       ctx.fillStyle = "rgb(87, 192, 110)"; // cor dominante do mapa
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
       }
        ctx.drawImage(this.lowerImage,utils.withGrid(10)-cameraPerson.x,utils.withGrid(12) - cameraPerson.y)
    }
    drawUpperImage(ctx,cameraPerson){
      ctx.drawImage(this.upperImage,utils.withGrid(10)-cameraPerson.x,utils.withGrid(12) - cameraPerson.y)
    }
    isSpaceTaken(currentX, currentY, direction) {
      const {x,y} = utils.nextPosition(currentX,currentY,direction);
      return this.walls[`${x},${y}`] || false;
    }

    mountObjects() {
      Object.keys(this.gameObjects).forEach(key => {
         let object = this.gameObjects[key];
         object.id = key;
         object.mount(this);

    })
    }

    async startCutscene(events){

      this.isCutscenePlaying = true;

      for (let i=0; i<events.length;i++) {
         const eventHandler = new OverWorldEvent({
            event: events[i],
            map: this,

         })
         await eventHandler.init();
      }
     
      this.isCutscenePlaying = false;

      Object.values(this.gameObjects).forEach(object => object.doBehaviorEvent(this))

    }
    async nextCutscene(events){

      this.isCutscenePlaying = true;

      for (let i=0; i<events.length;i++) {
         const eventHandler = new OverWorldEvent({
            event: events[i],
            map: this,

         })
         await eventHandler.init();
      }
     
      this.isCutscenePlaying = false;

      Object.values(this.gameObjects).forEach(object => object.doBehaviorEvent(this))

    }
    

    checkForActionCutscene(){
      const hero = this.gameObjects["hero"];
      const nextCoords = utils.nextPosition(hero.x,hero.y,hero.direction);
      const match = Object.values(this.gameObjects).find(object => {
         return `${object.x},${object.y}` === `${nextCoords.x},${nextCoords.y}`
      });
      if (!this.isCutscenePlaying && match && match.talking.length) {
         this.startCutscene(match.talking[0].events)
      }
    }

    checkForFutstepCutscene() {
      const hero = this.gameObjects["hero"];
      const match = this.cutsceneSpaces[ `${hero.x},${hero.y}` ];
      if(!this.isCutscenePlaying && match ) {
         this.startCutscene(match[0].events)
      }
    }

    

    addWall(x,y) {
      this.walls[`${x},${y}`]=true;
    }
    removeWall(x,y) {
      delete this.walls[`${x},${y}`]
    }
    moveWall(wasX,wasY,direction) {
      this.removeWall(wasX,wasY);
      const {x,y} = utils.nextPosition(wasX, wasY, direction);
      this.addWall(x,y);
    }
}

window.OverworldMaps = {
   
    World: {
        id: "World",
      
        lowerSrc: "/image/maps/map.png",
        
        upperSrc: "",

          useEdgeBackground: true, // 👈 ADICIONE ISTO
         
        gameObjects:{
           
            
         //   character2: new Person({
         //    x:utils.withGrid(65), 
         //    y:utils.withGrid(61), 
         //    behaviorLoop:[
         //        {type:"stand",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //    {type:"walk",direction:"up"},
         //    //    {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"stand",direction:"up",time:1800},
         //    //  {type:"walk",direction:"up"},
         //    //  {type:"walk",direction:"up"},
         //    //  {type:"walk",direction:"up"},
         //    //  {type:"walk",direction:"up"},
         //    //  {type:"walk",direction:"up"},
         //    //  {type:"walk",direction:"up"},
         //    //  {type:"walk",direction:"up"},
         //    //  {type:"walk",direction:"up"},
         //    //  {type:"walk",direction:"up"},
         //    //  {type:"walk",direction:"up"},
         //    //  {type:"walk",direction:"up"},
         //    //  {type:"walk",direction:"up"},
         //    //  {type:"walk",direction:"up"},
         //    //  {type:"walk",direction:"up"},
         //    //  {type:"walk",direction:"right"},
         //    //  {type:"stand",direction:"left",time:100},
         //    //  {type:"stand",direction:"left",time:90000},
             
              
         //    ],
         //    talking: [
         //       {
         //          events: [
         //             {type:"textMessage", text:"Tem Algo Pra Vender?", faceHero: "character2"},
         //          ]
         //       }
         //    ]
            
      //   }),
      //    planta5: new GameObject({
      //     x:utils.withGrid(35),
      //     y:utils.withGrid(48),
      //     selectionHeight:241,
      //     selectionWidth:111,
      //     height:100,
      //     width:40,
      //     src:canabisGrow,
      //  }),
      tress: new GameObject({
         x:utils.withGrid(50),
         y:utils.withGrid(50),
         selectionHeight:100,
         selectionWidth:100,
         height:60,
         width:100,
         src:"/image/maps/tree.png"
      }),
      barco1: new GameObject({
         x:1370-utils.withGrid(29),
         y:1220+utils.withGrid(-25),
         selectionHeight:36,
         selectionWidth:53,
         height:60,
         width:100,
         src:"/image/objects/barco.png"
      }),
      // barco2: new GameObject({
      //    x:1346-utils.withGrid(24),
      //    y:1220+utils.withGrid(-15),
      //    selectionHeight:36,
      //    selectionWidth:53,
      //    height:60,
      //    width:100,
      //    src:"/image/objects/barco2.png"
      // }),
        lovetree1: new GameObject({
         x:1353-utils.withGrid(64),
         y:1230+utils.withGrid(-26),
         selectionHeight:280,
selectionWidth:300,
height:60,
width:70,
         src:"/image/objects/lovetree.png"
      }),
      winetree1: new GameObject({
         x:utils.withGrid(109), 
         y:utils.withGrid(46),    
         selectionHeight:280,
selectionWidth:320,
height:60,
width:70,
         src:"/image/objects/winetree.png"
      }),
      wisetree: new GameObject({
         x:utils.withGrid(37), 
                y:utils.withGrid(76),  
         selectionHeight:280,
selectionWidth:320,
height:60,
width:70,
         src:"/image/objects/wisetree.png"
      }),
      spirittree1: new GameObject({
         x:utils.withGrid(48), 
         y:utils.withGrid(91)+2,   
         selectionHeight:280,
selectionWidth:300,
height:120,
width:120,
         src:"/image/objects/spiritree.png"
      }),
      herotree1: new GameObject({
         x:utils.withGrid(15), 
         y:utils.withGrid(80),   
         selectionHeight:280,
selectionWidth:300,
height:160,
width:160,
         src:"/image/objects/herotree.png"
      }),
      strongtree1: new GameObject({
         x:utils.withGrid(66), 
         y:utils.withGrid(27),    
         selectionHeight:280,
selectionWidth:300,
height:160,
width:170,
         src:"/image/objects/strongtree.png"
      }),
               
             guitar2: new GameObject({
           x:utils.withGrid(78)-3,
               y:utils.withGrid(59),
               selectionHeight:512,
               selectionWidth:512,
               height:46,
               width:48,
               frameAdjustX:-740,
               frameAdjustY:-52,
               src:"/image/instrumentos/violao1.png"
          }),
          guitar3: new GameObject({
            x:utils.withGrid(90)-3,
               y:utils.withGrid(59),
               selectionHeight:512,
               selectionWidth:512,
               height:46,
               width:48,
               frameAdjustX:-740,
               frameAdjustY:-52,
               src:"/image/instrumentos/violao3.png"
       }),
       guitar4: new GameObject({
             x:utils.withGrid(86)-3,
               y:utils.withGrid(59),
               selectionHeight:512,
               selectionWidth:512,
               height:46,
               width:48,
               frameAdjustX:-740,
               frameAdjustY:-52,
               src:"/image/instrumentos/guitar2.png"
    }),
    tambor: new GameObject({
      x:utils.withGrid(80)+6,
      y:utils.withGrid(51)+2,
      selectionHeight:152,
      selectionWidth:185,
      height:25,
      width:30,
      src:"/image/instrument/tambor.png"
   }),
   bateria: new GameObject({
      x:utils.withGrid(88)+8,
      y:utils.withGrid(50)+6,
      selectionHeight:152,
      selectionWidth:185,
      height:40,
      width:55,
      src:"/image/instrument/drums.png"
   }),
      baixo: new GameObject({
               x:utils.withGrid(82)-2,
               y:utils.withGrid(59),
               selectionHeight:512,
               selectionWidth:512,
               height:50,
               width:50,
               frameAdjustX:-740,
               frameAdjustY:-52,
               src:"/image/instrumentos/baixo.png"
            }),
            violao3: new GameObject({
               x:utils.withGrid(86)-2,
               y:utils.withGrid(55),
               selectionHeight:512,
               selectionWidth:512,
               height:46,
               width:48,
               frameAdjustX:-740,
               frameAdjustY:-52,
               src:"/image/instrumentos/guitar.png"
            }),
            violao1: new GameObject({
               x:utils.withGrid(78)-3,
               y:utils.withGrid(55),
               selectionHeight:512,
               selectionWidth:512,
               height:46,
               width:48,
               frameAdjustX:-740,
               frameAdjustY:-52,
               src:"/image/instrumentos/violao.png"
            }),
            violao2: new GameObject({
               x:utils.withGrid(90)+1,
               y:utils.withGrid(55)+2,
               selectionHeight:512,
               selectionWidth:512,
               height:43,
               width:43,
               frameAdjustX:-740,
               frameAdjustY:-52,
               src:"/image/instrumentos/violao2.png"
            }),
           guitarramil: new GameObject({
               x:utils.withGrid(82)-2,
               y:utils.withGrid(55)+2,
               selectionHeight:512,
               selectionWidth:512,
               height:46,
               width:48,
               frameAdjustX:-740,
               frameAdjustY:-52,
               src:"/image/instrumentos/guitar1.png"
            }),
    loja1: new GameObject({
      x:utils.withGrid(78)-1,
      y:utils.withGrid(63)+10,
    selectionHeight:205,
    selectionWidth:235,
    height:40,
    width:51,
    src:"/image/instrument/mesa2.png"
 }),
//  loja2: new GameObject({
//    x:utils.withGrid(82)-1,
//    y:utils.withGrid(63)+10,
//  selectionHeight:205,
//  selectionWidth:235,
//  height:40,
//  width:51,
//  src:"/image/instrument/mesa.png"
// }),
// loja4: new GameObject({
//    x:utils.withGrid(90)-1,
//    y:utils.withGrid(63)+10,
//  selectionHeight:205,
//  selectionWidth:235,
//  height:40,
//  width:51,
//  src:"/image/instrument/mesa4.png"
// }),
loja6: new GameObject({
   x:utils.withGrid(90)-1,
   y:utils.withGrid(63)+10,
 selectionHeight:205,
 selectionWidth:235,
 height:40,
 width:51,
 src:"/image/instrument/mesa4.png"
}),
// loja7: new GameObject({
//    x:utils.withGrid(86)-1,
//    y:utils.withGrid(63)+10,
//  selectionHeight:205,
//  selectionWidth:235,
//  height:40,
//  width:51,
//  src:"/image/instrument/mesa7.png"
// }),
// loja8: new GameObject({
//    x:utils.withGrid(78)-1,
//    y:utils.withGrid(63)+10,
//  selectionHeight:205,
//  selectionWidth:235,
//  height:40,
//  width:51,
//  src:"/image/instrument/mesa8.png"
// }),
bottle: new GameObject({
   x:utils.withGrid(54),
   y:utils.withGrid(70),
  selectionHeight:163,
   selectionWidth:200,
   height:20,
   width:25,
   src:"/image/objects/panela.png"
}),
panela: new GameObject({
   x:utils.withGrid(43),
   y:utils.withGrid(125),
   selectionHeight:163,
   selectionWidth:200,
   height:20,
   width:25,
   src:"/image/objects/panela.png"
}),
            passaro: new GameObject({
               x:utils.withGrid(104),
                y:utils.withGrid(45),
               selectionHeight:146,
               selectionWidth:161,
               height:10,
               width:12,
               src:"/image/objects/passaro.png"
            }),
            vergalhao: new GameObject({
               x:utils.withGrid(53),
               y:utils.withGrid(65),
               selectionHeight:183,
               selectionWidth:183,
               height:50,
               width:30,
               src:"/image/objects/vergalhao.png"
            }),
            pa: new GameObject({
               x:utils.withGrid(19),
               y:utils.withGrid(13),
               selectionHeight:180,
               selectionWidth:380,
               height:40,
               width:70,
               src:"/image/objects/pa.png"
            }),
            faca: new GameObject({
               x:utils.withGrid(99),
               y:utils.withGrid(53),
               selectionHeight:183,
               selectionWidth:131,
               height:30,
               width:20,
               src:"/image/objects/faca.png"
            }),
          
            /*
             barco: new GameObject({
               x:1353-utils.withGrid(22),
               y:1220+utils.withGrid(-14),
               selectionHeight:36,
               selectionWidth:53,
               height:60,
               width:100,
               src:"/image/objects/barco2.png"
            }),
           */
            lovetree: new GameObject({
               x:utils.withGrid(50),
               y:utils.withGrid(50),
               selectionHeight:512,
               selectionWidth:512,
               height:60,
               width:100,
               src:"/image/tree/lovetree.png"
            }),
            
            fogueira: new GameObject({
               x:1360-utils.withGrid(34),
               y:1220+utils.withGrid(-10),
               selectionHeight:280,
      selectionWidth:219,
      height:60,
      width:40,
               src:"/image/objects/fogueira.png"
            }),
            fogueira2: new GameObject({
               x:1353-utils.withGrid(45),
               y:1230+utils.withGrid(46),
               selectionHeight:280,
      selectionWidth:219,
      height:60,
      width:40,
               src:"/image/objects/fogueira.png"
            }),
             hero: new Person({
               isPlayerControlled: true,   
             //    x:utils.withGrid(59), 
             //    y:utils.withGrid(53), 

              x:utils.withGrid(35), 
              y:utils.withGrid(97),  
                             
           }),
             vara: new GameObject({
                x:utils.withGrid(35),
                y:utils.withGrid(60),
                selectionHeight:183,
                selectionWidth:131,
                height:50,
                width:30,
                src:"/image/objects/vara.png"
             }),

     //         arvores: new GameObject({
     //          x:9+utils.withGrid(-11),
     //          y:9.99+utils.withGrid(1),
      //         selectionHeight:2048,
      //         selectionWidth:2048,
      //         height:2048,
      //         width:2048,
      //         frameAdjustX:-740,
      //         frameAdjustY:-52,
      //         src:"/image/maps/tree.png"
      //      }),
           
           
       
       },
       cutsceneSpaces:{
         // [utils.asGridCoord(14,25)]
          
          [utils.asGridCoord(79,63)] : [
            
             {
                events:[
                   {type:"xadrez", text:"xadrez"},
 
                ]
             }
          ],
          [utils.asGridCoord(85,76)] : [
            
            {
               events:[
                  {type:"pescaria", text:"Pescar"},

               ]
            }
         ],
[utils.asGridCoord(85,76)] : [
            
            {
               events:[
                  {type:"pescaria", text:"Pescar"},

               ]
            }
         ],
         [utils.asGridCoord(50,66)] : [
            
            {
               events:[
                  {type:"fogueira", text:"fogueira"},

               ]
            }
         ],
          [utils.asGridCoord(51,66)] : [
            
            {
               events:[
                  {type:"fogueira", text:"fogueira"},

               ]
            }
         ],
         [utils.asGridCoord(52,66)] : [
            
            {
               events:[
                  {type:"fogueira", text:"fogueira"},

               ]
            }
         ],
         [utils.asGridCoord(53,66)] : [
            
            {
               events:[
                  {type:"fogueira", text:"fogueira"},

               ]
            }
         ],
          [utils.asGridCoord(39,123)] : [
            
            {
               events:[
                  {type:"fogueira", text:"fogueira"},

               ]
            }
         ],
          [utils.asGridCoord(42,123)] : [
            
            {
               events:[
                  {type:"fogueira", text:"fogueira"},

               ]
            }
         ],
         [utils.asGridCoord(50,50)] : [
            
            {
               events:[
                  {type:"pescaria", text:"Pescar"},

               ]
            }
         ],
         [utils.asGridCoord(51,50)] : [
            
            {
               events:[
                  {type:"pescaria", text:"Pescar"},

               ]
            }
         ],
         [utils.asGridCoord(111,96)] : [
            
            {
               events:[
                {type:"changeMap", map:"Lake",
      x: 7,
      y: 15,
      direction: "down"
    }
               //  isFishinglvl ? {type:"changeMap", map:"Lake"}: {},


               ]
            }
         ],
         [utils.asGridCoord(50,57)] : [
            
            {
               events:[
                  {type:"pescaria", text:"Pescar"},

               ]
            }
         ], 
         [utils.asGridCoord(51,57)] : [
            
            {
               events:[
                  {type:"pescaria", text:"Pescar"},

               ]
            }
         ],
         [utils.asGridCoord(20,12)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Pá",
                  inventoryObject: new Pa()},

               ]
            }
         ], 


         [utils.asGridCoord(20,13)] : [
            
            {
               events:[
                  {type:"tesouro", text:"Tesouro"},
                  
            

           
            
                  {
                  type:"interactionBox", 
                  text: "tesouro",
                  id:"moeda",
                  inventoryObject: new PoçãoSabedoria()},

             
            
                  {
                   
                  type:"interactionBox", 
                  text: "tesouro",
                  id:"garrafa com pergaminho",
                  inventoryObject: new PoçãoRiqueza()},
                   {
                   
                  type:"interactionBox", 
                  text: "tesouro",
                  id:"garrafa com pergaminho",
                  inventoryObject: new Peixe500()},
                  {
                   
                  type:"interactionBox", 
                  text: "tesouro",
                  id:"garrafa com pergaminho",
                  inventoryObject: new BadgeMilhao()},
                  {
                   
                  type:"interactionBox", 
                  text: "tesouro",
                  id:"garrafa com pergaminho",
                  inventoryObject: new VaraLendaria()},
                  {
                   
                  type:"interactionBox", 
                  text: "tesouro",
                  id:"garrafa com pergaminho",
                  inventoryObject: new BastaoLendario()},
                    {
                   
                  type:"interactionBox", 
                  text: "tesouro",
                  id:"garrafa com pergaminho",
                  inventoryObject: new HarpaLendaria()},

                  ]
            }
         ], 
              [utils.asGridCoord(-4,38)] : [
            
            {
               events:[
                  {type:"tesouro", text:"Tesouro"},

           
            
                  {
                  type:"interactionBox", 
                  text: "tesouro",
                  id:"moeda",
                  inventoryObject: new Moeda(2000)},

             

                  ]
            }
         ], 
           [utils.asGridCoord(31,2)] : [
            
            {
               events:[
                  {type:"tesouro", text:"Tesouro"},

            
                  {
                   
                  type:"interactionBox", 
                  text: "tesouro",
                  id:"chave2",
                  inventoryObject: new Chave2()},

                  ]
            }
         ], 
             [utils.asGridCoord(53,75)] : [
            
            {
               events:[


                        {
                     type:"imageText", 
                     text:"Você encontrou um Pergaminho", 
                     src:'/image/tools/pergaminho.png',},

                    {
                   
                  type:"interactionBox", 
                  text: "Pergaminho",
                  id:"pergaminho",
                  inventoryObject: new Pergaminho()},
                  {
                   
                  type:"interactionBox", 
                  text: "tesouro",
                  id:"pergaminho",
                  inventoryObject: new Cifra()},
                  {
                   
                  type:"interactionBox", 
                  text: "tesouro",
                  id:"pergaminho",
                  inventoryObject: new Disquete1()},
                  {
                   
                  type:"interactionBox", 
                  text: "tesouro",
                  id:"pergaminho",
                  inventoryObject: new PifeLendario()},
                  {
                   
                  type:"interactionBox", 
                  text: "tesouro",
                  id:"pergaminho",
                  inventoryObject: new LegendaryGuitar()},

                  ]
            }
         ], 
         [utils.asGridCoord(35,97)] : [
            
            {
               events:[
                {
                     type:"imageText", 
                     text:"Você encontrou uma Jade do Rio", 
                     src:'image/cristais/lakestone.png'},

            
                  {
                   
                  type:"interactionBox", 
                  text: "Jade do Rio",
                  id:"jadedorio",
                  inventoryObject: new PedradoLago()},

                  ]
            }
         ], 
         [utils.asGridCoord(65,60)] : [
            
            {
               events:[
                  {type:"pescaria", text:"Tesouro"},

               ]
            }
         ], 
          [utils.asGridCoord(66,60)] : [
            
            {
               events:[
                  {type:"pescaria", text:"Tesouro"},

               ]
            }
         ], 
          [utils.asGridCoord(59,52)] : [
            
            {
               events:[
                  {type:"comprador", text:"Tesouro"},

               ]
            }
         ], 
          [utils.asGridCoord(58,52)] : [
            
            {
               events:[
                  {type:"comprador", text:"Tesouro"},

               ]
            }
         ], 
         // [utils.asGridCoord(65,53)] : [
            
         //    {
               
         //          events:[
         //             {type:"changeMap", map:"Church"},
                    
   
         //          ]
               
            
         // }
         // ], 
         [utils.asGridCoord(79,63)] : [
            
            {
               events:[
                  {type:"loja1", text:"Tesouro"},

               ]
            }
         ], 
         [utils.asGridCoord(83,59)] : [
            
            {
               events:[
                  {
                  type:"legendaryBox", 
                  text:"Baixo",
                  inventoryObject: new Baixo()},

               ],
            }
         ], 
          [utils.asGridCoord(89,50)] : [
            
            {
               events:[
                  {
                  type:"legendaryBox", 
                  text:"Bateria",
                  inventoryObject: new Drum()},

               ],
            }
         ], 
           [utils.asGridCoord(90,50)] : [
            
            {
               events:[
                  {
                  type:"legendaryBox", 
                  text:"Bateria",
                  inventoryObject: new Drum()},

               ],
            }
         ], 
           [utils.asGridCoord(81,50)] : [
            
            {
               events:[
                  {
                  type:"legendaryBox", 
                  text:"Tambor",
                  inventoryObject: new Tambor()},

               ],
            }
         ], 
         [utils.asGridCoord(87,59)] : [
            
            {
               events:[
                  {
                  type:"legendaryBox", 
                  text:"Solo Guitar",
                  inventoryObject: new MistyGuitar()},

               ],
            }
         ], 
           [utils.asGridCoord(91,63)] : [
            
            {
               events:[
                  {type:"loja4", text:"Tesouro"},

               ]
            }
         ], 
          [utils.asGridCoord(87,63)] : [
            
            {
               events:[
                  {type:"loja6", text:"Tesouro"},

               ]
            }
         ], 
         // [utils.asGridCoord(79,63)] : [
            
         //    {
         //       events:[
         //          {type:"loja8", text:"Tesouro"},

         //       ]
         //    }
         // ], 
         // [utils.asGridCoord(91,63)] : [
            
         //    {
         //       events:[
         //          {type:"loja4", text:"Tesouro"},

         //       ]
         //    }
         // ], 
         // [utils.asGridCoord(83,63)] : [
            
         //    {
         //       events:[
         //          {type:"loja2", text:"Tesouro"},

         //       ]
         //    }
         // ], 
       
         
         [utils.asGridCoord(99,60)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Bambu",
                  inventoryObject: new Bambu()},

               ]
            }
         ], 
         [utils.asGridCoord(101,61)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Bambu",
                  id:"bambu",
                  inventoryObject: new Bambu()},

               ]
            }
         ],  
          [utils.asGridCoord(103,60)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Bambu",
                  inventoryObject: new Bambu()},

               ]
            }
         ], 
         [utils.asGridCoord(105,59)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Bambu",
                  inventoryObject: new Bambu()},

               ]
            }
         ], 
         [utils.asGridCoord(107,61)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Bambu",
                  inventoryObject: new Bambu()},

               ]
            }
         ], 
         [utils.asGridCoord(109,60)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Bambu",
                  inventoryObject: new Bambu()},

               ]
            }
         ], 
         [utils.asGridCoord(110,46)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Fruto3",
                  inventoryObject: new Fruto3()},

               ]
            }
         ], 
         [utils.asGridCoord(111,46)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Fruto3",
                  inventoryObject: new Fruto3()},

               ]
            }
         ], 
         [utils.asGridCoord(112,46)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Fruto3",
                  inventoryObject: new Fruto3()},

               ]
            }
         ], 
         [utils.asGridCoord(21,51)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Fruto1",
                  inventoryObject: new Fruto1()},

               ]
            }
         ], 
         [utils.asGridCoord(22,51)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Fruto1",
                  inventoryObject: new Fruto1()},

               ]
            }
         ], 
         [utils.asGridCoord(23,51)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Fruto1",
                  inventoryObject: new Fruto1()},

               ]
            }
         ], 
         [utils.asGridCoord(24,51)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Fruto1",
                  inventoryObject: new Fruto1()},

               ]
            }
         ], 
         [utils.asGridCoord(38,76)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Folha",
                  inventoryObject: new Folha()},

               ]
            }
         ], 
         [utils.asGridCoord(39,76)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Folha",
                  inventoryObject: new Folha()},

               ]
            }
         ], 
         [utils.asGridCoord(40,76)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Folha",
                  inventoryObject: new Folha()},

               ]
            }
         ], 
         [utils.asGridCoord(34,60)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Vara de Pescar",
                  inventoryObject: new Vara(),
                  }
               ]
            }
         ], 
        [utils.asGridCoord(35,60)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Vara de Pescar",
                  inventoryObject: new Vara(),
                  }
               ]
            }
         ], 

         [utils.asGridCoord(36,60)] : [
            
            {
               events:[
                  {
                     type:"interactionBox", 
                     text:"Vara de Pescar",
                     inventoryObject: new Vara(),
                     }

               ]
            }
         ], 
              [utils.asGridCoord(53,64)] : [
            
            {
               events:[
                  {
                     type:"interactionBox", 
                     text:"Vergalhão",
                     inventoryObject: new Vergalhão(),
                     }

               ]
            }
         ], 
          [utils.asGridCoord(54,68)] : [
            
            {
               events:[
                  {
                     type:"interactionBox", 
                     text:"panela",
                     inventoryObject: new Panela(),
                     }

               ]
            }
         ], 
         [utils.asGridCoord(43,123)] : [
            
            {
               events:[
                  {
                     type:"interactionBox", 
                     text:"Panela",
                     inventoryObject: new Panela(),
                     }

               ]
            }
         ], 
         [utils.asGridCoord(99,52)] : [
            
            {
               events:[
                  {
                     type:"interactionBox", 
                     text:"Faca",
                     inventoryObject: new Faca(),
                     }

               ]
            }
         ], 
         [utils.asGridCoord(54,73)] : [
            
            {
               events:[
                  {type:"textMessage", text:"Você encontra uma garrafa de vidro selada com um pergaminho dentro"},
                //  {type:"textMessage", text:"O pergaminho diz:"},
                  //{type:"textMessage", text:"no pergaminho está escrito:"},
                 // {type:"textMessage", text:"Vá Para o Norte! Quando chegar onde o mar e o rio se encontram, encontrará um tesouro"},
                  //{type:"walk",who:"hero",direction:"left"},
                  //{type:"changeMap", map:"World"},
                  {
                     type:"interactionBox", 
                     text:"Pegar Garrafa",
                     id:"bottle",
                     inventoryObject: new BottlePerg()},
                
                 
   
               ]
            }
         ], 
         [utils.asGridCoord(33,51)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(34,51)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(35,51)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(36,51)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(37,51)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(38,51)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(33,50)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(34,50)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(35,50)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(36,50)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(37,50)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(38,50)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(33,49)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(34,49)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(35,49)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(36,49)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(37,49)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(38,49)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(33,48)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(34,48)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(35,48)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(36,48)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(37,48)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(38,48)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Minhoca",
                  inventoryObject: new Minhoca()},

               ]
            }
         ], 
         [utils.asGridCoord(71,33)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Casca",
                  inventoryObject: new Casca()},

               ]
            }
         ],  
         [utils.asGridCoord(72,33)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Casca",
                  inventoryObject: new Casca()},

               ]
            }
         ],  
         [utils.asGridCoord(51,95)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Flor",
                  inventoryObject: new Flor()},

               ]
            }
         ],  
         [utils.asGridCoord(52,95)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Flor",
                  inventoryObject: new Flor()},

               ]
            }
         ],  
         [utils.asGridCoord(19,86)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Fruta2",
                  inventoryObject: new Fruto2()},

               ]
            }
         ],  
         [utils.asGridCoord(20,86)] : [
            
            {
               events:[
                  {
                  type:"interactionBox", 
                  text:"Fruta2",
                  inventoryObject: new Fruto2()},

               ]
            }
         ],  
          [utils.asGridCoord(29,46)] : [
             {
                events:[
                   {type:"changeMap", map:"Galpao"
                   , x: 8,
      y: 25,
      direction: "down"},
                  
   
                ]
             }
          ],
        
          [utils.asGridCoord(95,37)] : [
             {
                events:[
                   {type:"changeMap", map:"Church", x: 8,
      y: 25,
      direction: "down"},
 
                ]
             }
          ],
        
         [utils.asGridCoord(79,55)] : [
            {
           
               events:[
                  {
                  type:"legendaryBox", 
                  text:"Violao1",
                  inventoryObject: new Violao()},

               ],
            
            }
         ],
         // [utils.asGridCoord(81,55)] : [
         //    {
           
         //       events:[
                
         //          {
         //          type:"interactionBox", 
         //          text:"${moeda.amount}",
         //          id:"moeda",
         //          inventoryObject: new Moeda(15)},

         //       ],
         //       events:[
                
         //          {
         //          type:"interactionBox", 
         //          text:"450",
         //          id:"moeda",
         //          inventoryObject: new Moeda(450)},

         //       ],
            
         //    }
         // ],
         [utils.asGridCoord(83,55)] : [
            {
             
               events:[
                  {
                     type:"legendaryBox", 
                  text:"Disty Guitar",
                  inventoryObject: new DistyGuitar()},

               ],
            }
         ],
         [utils.asGridCoord(87,55)] : [
            {
             
               events:[
                  {
                     type:"legendaryBox", 
                  text:"Busky Guitar",
                  inventoryObject: new BuskyGuitar()},

               ],
            }
         ],
         [utils.asGridCoord(91,55)] : [
            {
             
               events:[
                  {
                type:"legendaryBox", 
                  text:"Traveler's Guitar",
                  inventoryObject: new Violao2()},

               ],
            }
         ],
           [utils.asGridCoord(95,38)] : [
         {
            events:[
               {type:"storage", text:"inventario"},

            ]
         }
      ],

       [utils.asGridCoord(60,53)] : [
         {
            events:[
                {type:"initFlag"},
            ]
         }
      ],
      [utils.asGridCoord(60,54)] : [
         {
            events:[
                {type:"initFlag"},
            ]
         }
      ],
      [utils.asGridCoord(57,53)] : [
         {
            events:[
                {type:"initFlag"},
            ]
         }
      ],
      [utils.asGridCoord(57,54)] : [
         {
            events:[
                {type:"initFlag"},
            ]
         }
      ],
          
 
         },
       walls: {
           [utils.asGridCoord(64,52)] : true,
              [utils.asGridCoord(63,52)] : true,
              [utils.asGridCoord(62,52)] : true,
              [utils.asGridCoord(61,52)] : true,

              [utils.asGridCoord(64,55)] : true,
              [utils.asGridCoord(63,55)] : true,
              [utils.asGridCoord(62,55)] : true,
              [utils.asGridCoord(61,55)] : true,
              [utils.asGridCoord(60,55)] : true,

         [utils.asGridCoord(67,55)] : true,
         [utils.asGridCoord(67,56)] : true,
         [utils.asGridCoord(67,57)] : true,
         [utils.asGridCoord(67,58)] : true,
         [utils.asGridCoord(67,59)] : true,
         [utils.asGridCoord(67,60)] : true,
         [utils.asGridCoord(67,61)] : true,
         [utils.asGridCoord(67,62)] : true,
         [utils.asGridCoord(65,61)] : true,
         [utils.asGridCoord(66,61)] : true,
         [utils.asGridCoord(64,55)] : true,
         [utils.asGridCoord(64,56)] : true,
         [utils.asGridCoord(64,57)] : true,
         [utils.asGridCoord(64,58)] : true,
         [utils.asGridCoord(64,59)] : true,
         [utils.asGridCoord(64,60)] : true,
         [utils.asGridCoord(64,61)] : true,
         [utils.asGridCoord(64,62)] : true,
    
         [utils.asGridCoord(50,35)] : true,
         [utils.asGridCoord(51,35)] : true,
         [utils.asGridCoord(52,35)] : true,
         [utils.asGridCoord(53,35)] : true,
         [utils.asGridCoord(54,35)] : true,
         [utils.asGridCoord(55,35)] : true,
         [utils.asGridCoord(55,36)] : true,
         [utils.asGridCoord(56,37)] : true,
         [utils.asGridCoord(56,38)] : true,
         [utils.asGridCoord(57,39)] : true,
         [utils.asGridCoord(57,40)] : true,
         [utils.asGridCoord(58,41)] : true,
         [utils.asGridCoord(58,42)] : true,
         [utils.asGridCoord(59,43)] : true,
         [utils.asGridCoord(60,44)] : true,
         [utils.asGridCoord(61,45)] : true,
         [utils.asGridCoord(62,46)] : true,
         [utils.asGridCoord(63,47)] : true,
         [utils.asGridCoord(64,48)] : true,
         [utils.asGridCoord(65,48)] : true,
         [utils.asGridCoord(66,49)] : true,
         [utils.asGridCoord(67,49)] : true,
         [utils.asGridCoord(68,50)] : true,
         [utils.asGridCoord(69,50)] : true,
         [utils.asGridCoord(70,51)] : true,
         [utils.asGridCoord(71,52)] : true,
         [utils.asGridCoord(70,52)] : true,
         [utils.asGridCoord(69,52)] : true,
         [utils.asGridCoord(68,52)] : true,
         [utils.asGridCoord(67,52)] : true,
         [utils.asGridCoord(66,52)] : true,
         [utils.asGridCoord(65,52)] : true,
         [utils.asGridCoord(68,55)] : true,
         [utils.asGridCoord(69,55)] : true,
         [utils.asGridCoord(70,55)] : true,
         [utils.asGridCoord(71,55)] : true,
         [utils.asGridCoord(72,55)] : true,
         [utils.asGridCoord(72,56)] : true,
         [utils.asGridCoord(72,57)] : true,
         [utils.asGridCoord(72,58)] : true,
         [utils.asGridCoord(72,59)] : true,
         [utils.asGridCoord(72,60)] : true,
         [utils.asGridCoord(72,61)] : true,
         [utils.asGridCoord(72,62)] : true,
         [utils.asGridCoord(72,63)] : true,
         [utils.asGridCoord(72,64)] : true,
         [utils.asGridCoord(72,65)] : true,
         [utils.asGridCoord(72,66)] : true,
         [utils.asGridCoord(71,67)] : true,
         [utils.asGridCoord(71,68)] : true,
         [utils.asGridCoord(70,69)] : true,
         [utils.asGridCoord(69,70)] : true,
         [utils.asGridCoord(69,71)] : true,
         [utils.asGridCoord(70,72)] : true,
         [utils.asGridCoord(71,73)] : true,
         [utils.asGridCoord(72,74)] : true,
         [utils.asGridCoord(73,74)] : true,
         [utils.asGridCoord(74,75)] : true,
         [utils.asGridCoord(75,75)] : true,
         [utils.asGridCoord(76,75)] : true,
         [utils.asGridCoord(77,74)] : true,
         [utils.asGridCoord(78,73)] : true,
         [utils.asGridCoord(79,73)] : true,
         [utils.asGridCoord(80,72)] : true,
         [utils.asGridCoord(81,72)] : true,
         [utils.asGridCoord(82,72)] : true,
         [utils.asGridCoord(83,72)] : true,
         [utils.asGridCoord(84,72)] : true,
         [utils.asGridCoord(85,72)] : true,
         [utils.asGridCoord(86,73)] : true,
         [utils.asGridCoord(87,74)] : true,
         [utils.asGridCoord(87,75)] : true,
         [utils.asGridCoord(86,75)] : true,
         [utils.asGridCoord(85,75)] : true,
         [utils.asGridCoord(84,76)] : true,
         [utils.asGridCoord(84,77)] : true,
         [utils.asGridCoord(85,78)] : true,
         [utils.asGridCoord(86,78)] : true,
         [utils.asGridCoord(87,78)] : true,
         [utils.asGridCoord(86,79)] : true,
         [utils.asGridCoord(85,80)] : true,
         [utils.asGridCoord(84,81)] : true,
         [utils.asGridCoord(83,82)] : true,
         [utils.asGridCoord(82,82)] : true,
         [utils.asGridCoord(81,82)] : true,
         [utils.asGridCoord(80,82)] : true,
         [utils.asGridCoord(79,82)] : true,
         [utils.asGridCoord(78,82)] : true,
         [utils.asGridCoord(77,82)] : true,
         [utils.asGridCoord(76,81)] : true,
         [utils.asGridCoord(75,80)] : true,
         [utils.asGridCoord(74,80)] : true,
         [utils.asGridCoord(73,80)] : true,
         [utils.asGridCoord(72,81)] : true,
         [utils.asGridCoord(71,82)] : true,
         [utils.asGridCoord(71,83)] : true,
         [utils.asGridCoord(71,84)] : true,
         [utils.asGridCoord(71,85)] : true,
         [utils.asGridCoord(71,86)] : true,
         [utils.asGridCoord(72,87)] : true,
         [utils.asGridCoord(72,88)] : true,
         [utils.asGridCoord(73,89)] : true,
         [utils.asGridCoord(73,90)] : true,
         [utils.asGridCoord(74,91)] : true,
         [utils.asGridCoord(75,92)] : true,
         [utils.asGridCoord(76,93)] : true,
         [utils.asGridCoord(77,94)] : true,
         [utils.asGridCoord(78,95)] : true,
         [utils.asGridCoord(79,96)] : true,
         [utils.asGridCoord(79,97)] : true,
         [utils.asGridCoord(80,98)] : true,
         [utils.asGridCoord(81,99)] : true,
         [utils.asGridCoord(81,100)] : true,
         [utils.asGridCoord(82,101)] : true,
         [utils.asGridCoord(83,102)] : true,
         [utils.asGridCoord(84,103)] : true,
         [utils.asGridCoord(84,104)] : true,
         [utils.asGridCoord(85,105)] : true,
         [utils.asGridCoord(85,106)] : true,
         [utils.asGridCoord(85,107)] : true,
         [utils.asGridCoord(86,108)] : true,
         [utils.asGridCoord(87,109)] : true,
         [utils.asGridCoord(87,110)] : true,
         [utils.asGridCoord(87,111)] : true,
         [utils.asGridCoord(88,112)] : true,
         [utils.asGridCoord(88,113)] : true,
         [utils.asGridCoord(89,114)] : true,
         [utils.asGridCoord(89,115)] : true,
         [utils.asGridCoord(89,116)] : true,
         [utils.asGridCoord(89,117)] : true,
         [utils.asGridCoord(88,118)] : true,
         [utils.asGridCoord(88,119)] : true,
         [utils.asGridCoord(87,120)] : true,
         [utils.asGridCoord(86,121)] : true,
         [utils.asGridCoord(85,121)] : true,
         [utils.asGridCoord(84,122)] : true,
         [utils.asGridCoord(83,122)] : true,
         [utils.asGridCoord(82,122)] : true,
         [utils.asGridCoord(81,123)] : true,
         [utils.asGridCoord(80,123)] : true,
                  [utils.asGridCoord(79,123)] : true,
                  [utils.asGridCoord(78,123)] : true,
                  [utils.asGridCoord(77,123)] : true,
                  [utils.asGridCoord(76,123)] : true,
                  [utils.asGridCoord(75,123)] : true,
                  [utils.asGridCoord(74,123)] : true,
                  [utils.asGridCoord(73,123)] : true,
                  [utils.asGridCoord(72,123)] : true,
                  [utils.asGridCoord(71,123)] : true,
                  [utils.asGridCoord(70,123)] : true,
                  [utils.asGridCoord(69,123)] : true,
         [utils.asGridCoord(68,123)] : true,
         [utils.asGridCoord(67,122)] : true,
         [utils.asGridCoord(66,122)] : true,
         [utils.asGridCoord(65,122)] : true,
         [utils.asGridCoord(64,121)] : true,
         [utils.asGridCoord(63,121)] : true,
         [utils.asGridCoord(62,121)] : true,
         [utils.asGridCoord(61,120)] : true,
           [utils.asGridCoord(60,119)] : true,
           [utils.asGridCoord(59,118)] : true,
           [utils.asGridCoord(58,118)] : true,
           [utils.asGridCoord(57,118)] : true,
            [utils.asGridCoord(56,117)] : true,
         [utils.asGridCoord(56,116)] : true,
         [utils.asGridCoord(55,115)] : true,
         [utils.asGridCoord(55,114)] : true,
         [utils.asGridCoord(55,113)] : true,
         [utils.asGridCoord(55,112)] : true,
         [utils.asGridCoord(55,111)] : true,
         [utils.asGridCoord(55,110)] : true,
         [utils.asGridCoord(55,109)] : true,
         [utils.asGridCoord(55,108)] : true,
         [utils.asGridCoord(56,107)] : true,
         [utils.asGridCoord(56,106)] : true,
         [utils.asGridCoord(56,105)] : true,
         [utils.asGridCoord(56,104)] : true,
         [utils.asGridCoord(56,103)] : true,
         [utils.asGridCoord(56,102)] : true,
         [utils.asGridCoord(56,101)] : true,
         [utils.asGridCoord(56,100)] : true,
           [utils.asGridCoord(56,90)] : true,
             [utils.asGridCoord(56,91)] : true,
               [utils.asGridCoord(56,92)] : true,
                 [utils.asGridCoord(56,93)] : true,
                   [utils.asGridCoord(56,94)] : true,
                     [utils.asGridCoord(56,95)] : true,
                       [utils.asGridCoord(56,96)] : true,
                         [utils.asGridCoord(56,97)] : true,
                           [utils.asGridCoord(56,98)] : true,
                           [utils.asGridCoord(56,99)] : true,
[utils.asGridCoord(55,89)] : true,
[utils.asGridCoord(54,88)] : true,
[utils.asGridCoord(53,87)] : true,
[utils.asGridCoord(52,87)] : true,
[utils.asGridCoord(51,87)] : true,
[utils.asGridCoord(50,87)] : true,
[utils.asGridCoord(49,87)] : true,
[utils.asGridCoord(48,87)] : true,
[utils.asGridCoord(47,88)] : true,
[utils.asGridCoord(46,88)] : true,
[utils.asGridCoord(45,88)] : true,
[utils.asGridCoord(44,88)] : true,
[utils.asGridCoord(43,88)] : true,
[utils.asGridCoord(42,89)] : true,
[utils.asGridCoord(41,90)] : true,
[utils.asGridCoord(40,91)] : true,
[utils.asGridCoord(39,92)] : true,
[utils.asGridCoord(38,93)] : true,
[utils.asGridCoord(37,94)] : true,
[utils.asGridCoord(36,95)] : true,
[utils.asGridCoord(35,96)] : true,
[utils.asGridCoord(34,97)] : true,
[utils.asGridCoord(34,98)] : true,
[utils.asGridCoord(33,99)] : true,
[utils.asGridCoord(32,100)] : true,
[utils.asGridCoord(31,101)] : true,
[utils.asGridCoord(30,102)] : true,
[utils.asGridCoord(30,103)] : true,
[utils.asGridCoord(30,104)] : true,
[utils.asGridCoord(30,105)] : true,
[utils.asGridCoord(30,106)] : true,
[utils.asGridCoord(31,107)] : true,
[utils.asGridCoord(31,108)] : true,
[utils.asGridCoord(31,109)] : true,
[utils.asGridCoord(31,110)] : true,
[utils.asGridCoord(31,111)] : true,
[utils.asGridCoord(30,112)] : true,
[utils.asGridCoord(30,113)] : true,
[utils.asGridCoord(29,114)] : true,
[utils.asGridCoord(28,114)] : true,
[utils.asGridCoord(27,115)] : true,
[utils.asGridCoord(26,116)] : true,
[utils.asGridCoord(25,117)] : true,
[utils.asGridCoord(24,118)] : true,
[utils.asGridCoord(23,119)] : true,
[utils.asGridCoord(22,120)] : true,
[utils.asGridCoord(21,121)] : true,
[utils.asGridCoord(20,121)] : true,
[utils.asGridCoord(17,122)] : true,
[utils.asGridCoord(17,123)] : true,
[utils.asGridCoord(16,124)] : true,
[utils.asGridCoord(15,125)] : true,
[utils.asGridCoord(15,126)] : true,

[utils.asGridCoord(46,31)] : true,
[utils.asGridCoord(46,30)] : true,
[utils.asGridCoord(46,29)] : true,
[utils.asGridCoord(45,28)] : true,
[utils.asGridCoord(45,27)] : true,
[utils.asGridCoord(45,26)] : true,
[utils.asGridCoord(44,25)] : true,
[utils.asGridCoord(44,24)] : true,
[utils.asGridCoord(43,23)] : true,
[utils.asGridCoord(42,22)] : true,
[utils.asGridCoord(42,21)] : true,
[utils.asGridCoord(41,20)] : true,
[utils.asGridCoord(41,19)] : true,
[utils.asGridCoord(40,18)] : true,
[utils.asGridCoord(39,17)] : true,
[utils.asGridCoord(38,16)] : true,
[utils.asGridCoord(37,15)] : true,
[utils.asGridCoord(36,15)] : true,
[utils.asGridCoord(35,14)] : true,
[utils.asGridCoord(34,14)] : true,
[utils.asGridCoord(33,13)] : true,
[utils.asGridCoord(32,13)] : true,
[utils.asGridCoord(31,12)] : true,
[utils.asGridCoord(30,12)] : true,
[utils.asGridCoord(29,11)] : true,
[utils.asGridCoord(28,11)] : true,
[utils.asGridCoord(27,11)] : true,
[utils.asGridCoord(26,11)] : true,
[utils.asGridCoord(25,10)] : true,
[utils.asGridCoord(24,10)] : true,
[utils.asGridCoord(23,10)] : true,
[utils.asGridCoord(22,9)] : true,
[utils.asGridCoord(21,9)] : true,
[utils.asGridCoord(20,9)] : true,
[utils.asGridCoord(19,9)] : true,
[utils.asGridCoord(18,9)] : true,
[utils.asGridCoord(17,10)] : true,
[utils.asGridCoord(16,10)] : true,
[utils.asGridCoord(15,11)] : true,
[utils.asGridCoord(14,12)] : true,
[utils.asGridCoord(13,13)] : true,
[utils.asGridCoord(12,14)] : true,
[utils.asGridCoord(11,15)] : true,
[utils.asGridCoord(10,16)] : true,
[utils.asGridCoord(9,17)] : true,
[utils.asGridCoord(8,18)] : true,
[utils.asGridCoord(7,19)] : true,
[utils.asGridCoord(6,20)] : true,
[utils.asGridCoord(5,21)] : true,
[utils.asGridCoord(4,22)] : true,
[utils.asGridCoord(3,23)] : true,
[utils.asGridCoord(2,24)] : true,
[utils.asGridCoord(1,25)] : true,
[utils.asGridCoord(0,26)] : true,
[utils.asGridCoord(-1,27)] : true,
[utils.asGridCoord(-1,28)] : true,
[utils.asGridCoord(-2,29)] : true,
[utils.asGridCoord(-3,30)] : true,
[utils.asGridCoord(-4,31)] : true,
[utils.asGridCoord(-5,31)] : true,
[utils.asGridCoord(-6,32)] : true,
[utils.asGridCoord(-7,33)] : true,
[utils.asGridCoord(-8,33)] : true,



[utils.asGridCoord(47,32)] : true,
[utils.asGridCoord(48,32)] : true,
[utils.asGridCoord(49,32)] : true,
[utils.asGridCoord(50,32)] : true,
[utils.asGridCoord(51,32)] : true,
[utils.asGridCoord(52,32)] : true,
[utils.asGridCoord(53,32)] : true,
[utils.asGridCoord(54,32)] : true,
[utils.asGridCoord(53,31)] : true,
[utils.asGridCoord(53,30)] : true,
[utils.asGridCoord(52,29)] : true,
[utils.asGridCoord(52,28)] : true,
[utils.asGridCoord(51,27)] : true,
[utils.asGridCoord(51,26)] : true,
[utils.asGridCoord(50,25)] : true,
[utils.asGridCoord(49,24)] : true,
[utils.asGridCoord(49,23)] : true,
[utils.asGridCoord(48,22)] : true,
[utils.asGridCoord(48,21)] : true,
[utils.asGridCoord(47,20)] : true,
[utils.asGridCoord(47,19)] : true,
[utils.asGridCoord(46,18)] : true,
[utils.asGridCoord(45,17)] : true,
[utils.asGridCoord(44,16)] : true,
[utils.asGridCoord(44,15)] : true,
[utils.asGridCoord(43,14)] : true,
[utils.asGridCoord(43,13)] : true,
[utils.asGridCoord(42,12)] : true,
[utils.asGridCoord(41,12)] : true,
[utils.asGridCoord(40,11)] : true,
[utils.asGridCoord(39,11)] : true,
[utils.asGridCoord(38,10)] : true,
[utils.asGridCoord(37,9)] : true,
[utils.asGridCoord(36,9)] : true,
[utils.asGridCoord(35,8)] : true,
[utils.asGridCoord(34,7)] : true,
[utils.asGridCoord(33,7)] : true,
[utils.asGridCoord(32,6)] : true,
[utils.asGridCoord(31,6)] : true,
[utils.asGridCoord(30,6)] : true,
[utils.asGridCoord(29,5)] : true,
[utils.asGridCoord(28,4)] : true,
[utils.asGridCoord(27,4)] : true,
[utils.asGridCoord(26,3)] : true,
[utils.asGridCoord(25,3)] : true,
[utils.asGridCoord(24,2)] : true,
[utils.asGridCoord(24,1)] : true,
[utils.asGridCoord(25,0)] : true,
[utils.asGridCoord(26,-1)] : true,


         [utils.asGridCoord(49,35)] : true,
         [utils.asGridCoord(49,36)] : true,
         [utils.asGridCoord(49,37)] : true,
         [utils.asGridCoord(50,38)] : true,
         [utils.asGridCoord(50,39)] : true,
         [utils.asGridCoord(50,40)] : true,
         [utils.asGridCoord(50,41)] : true,
         [utils.asGridCoord(49,42)] : true,
         [utils.asGridCoord(48,43)] : true,
         [utils.asGridCoord(47,44)] : true,
         [utils.asGridCoord(46,45)] : true,
         [utils.asGridCoord(45,46)] : true,
         [utils.asGridCoord(44,47)] : true,
         [utils.asGridCoord(44,48)] : true,
         [utils.asGridCoord(44,49)] : true,
         [utils.asGridCoord(44,50)] : true,
         [utils.asGridCoord(44,51)] : true,
         [utils.asGridCoord(44,52)] : true,
         [utils.asGridCoord(45,52)] : true,
         [utils.asGridCoord(46,52)] : true,
         [utils.asGridCoord(47,52)] : true,
         [utils.asGridCoord(48,52)] : true,
         [utils.asGridCoord(49,52)] : true,
         [utils.asGridCoord(49,51)] : true,
         [utils.asGridCoord(49,50)] : true,
         [utils.asGridCoord(50,49)] : true,
       
         [utils.asGridCoord(50,58)] : true,
         [utils.asGridCoord(51,58)] : true,
         [utils.asGridCoord(52,57)] : true,
         [utils.asGridCoord(52,56)] : true,
         [utils.asGridCoord(52,55)] : true,
         [utils.asGridCoord(53,55)] : true,
         [utils.asGridCoord(54,55)] : true,
         [utils.asGridCoord(55,55)] : true,
         [utils.asGridCoord(56,55)] : true,
         [utils.asGridCoord(57,55)] : true,
         [utils.asGridCoord(58,55)] : true,
         [utils.asGridCoord(59,55)] : true,
         [utils.asGridCoord(60,52)] : true,
         [utils.asGridCoord(59,51)] : true,
         [utils.asGridCoord(58,51)] : true,
         [utils.asGridCoord(57,52)] : true,
         [utils.asGridCoord(56,52)] : true,
         [utils.asGridCoord(55,52)] : true,
         [utils.asGridCoord(54,52)] : true,
         [utils.asGridCoord(53,52)] : true,
         [utils.asGridCoord(52,52)] : true,
         [utils.asGridCoord(52,51)] : true,
         [utils.asGridCoord(52,50)] : true,
         [utils.asGridCoord(51,49)] : true,


         [utils.asGridCoord(49,57)] : true,
         [utils.asGridCoord(49,56)] : true,
         [utils.asGridCoord(49,55)] : true,
         [utils.asGridCoord(48,55)] : true,
         [utils.asGridCoord(47,55)] : true,
         [utils.asGridCoord(46,55)] : true,
         [utils.asGridCoord(45,55)] : true,
         [utils.asGridCoord(44,55)] : true,
         [utils.asGridCoord(44,56)] : true,
         [utils.asGridCoord(44,57)] : true,
         [utils.asGridCoord(44,58)] : true,
         [utils.asGridCoord(45,59)] : true,
         [utils.asGridCoord(46,60)] : true,
         [utils.asGridCoord(47,61)] : true,
         [utils.asGridCoord(48,61)] : true,
         [utils.asGridCoord(49,61)] : true,
         [utils.asGridCoord(50,61)] : true,
         [utils.asGridCoord(51,61)] : true,
         [utils.asGridCoord(52,61)] : true,
         [utils.asGridCoord(53,61)] : true,
         [utils.asGridCoord(54,62)] : true,
         [utils.asGridCoord(55,63)] : true,
         [utils.asGridCoord(56,64)] : true,
         [utils.asGridCoord(56,65)] : true,
         [utils.asGridCoord(56,66)] : true,
         [utils.asGridCoord(56,67)] : true,
         [utils.asGridCoord(56,68)] : true,
         [utils.asGridCoord(56,69)] : true,
         [utils.asGridCoord(56,70)] : true,
         [utils.asGridCoord(56,71)] : true,
         [utils.asGridCoord(56,72)] : true,
         [utils.asGridCoord(56,73)] : true,
         [utils.asGridCoord(56,74)] : true,
         [utils.asGridCoord(55,75)] : true,
         [utils.asGridCoord(55,76)] : true,
         [utils.asGridCoord(54,77)] : true,
         [utils.asGridCoord(54,78)] : true,
         [utils.asGridCoord(53,79)] : true,
         [utils.asGridCoord(53,80)] : true,
         [utils.asGridCoord(52,81)] : true,
[utils.asGridCoord(51,82)] : true,
[utils.asGridCoord(50,83)] : true,
[utils.asGridCoord(49,83)] : true,
[utils.asGridCoord(48,84)] : true,
[utils.asGridCoord(47,84)] : true,
[utils.asGridCoord(46,85)] : true,
[utils.asGridCoord(45,86)] : true,
[utils.asGridCoord(44,86)] : true,
[utils.asGridCoord(43,86)] : true,
[utils.asGridCoord(42,87)] : true,
[utils.asGridCoord(41,87)] : true,
[utils.asGridCoord(40,88)] : true,
[utils.asGridCoord(39,89)] : true,
[utils.asGridCoord(38,90)] : true,
[utils.asGridCoord(37,91)] : true,
[utils.asGridCoord(36,92)] : true,
[utils.asGridCoord(35,93)] : true,
[utils.asGridCoord(34,94)] : true,
[utils.asGridCoord(33,95)] : true,
//[utils.asGridCoord(33,96)] : true,
[utils.asGridCoord(32,97)] : true,
[utils.asGridCoord(31,98)] : true,
[utils.asGridCoord(30,99)] : true,
[utils.asGridCoord(29,100)] : true,
[utils.asGridCoord(28,101)] : true,
[utils.asGridCoord(27,102)] : true,
[utils.asGridCoord(26,102)] : true,
[utils.asGridCoord(25,103)] : true,
[utils.asGridCoord(24,104)] : true,
[utils.asGridCoord(24,105)] : true,
[utils.asGridCoord(23,106)] : true,
[utils.asGridCoord(23,107)] : true,
[utils.asGridCoord(22,108)] : true,
[utils.asGridCoord(22,109)] : true,
[utils.asGridCoord(22,110)] : true,
[utils.asGridCoord(22,111)] : true,
[utils.asGridCoord(22,112)] : true,
[utils.asGridCoord(22,113)] : true,
[utils.asGridCoord(22,114)] : true,
[utils.asGridCoord(22,115)] : true,
[utils.asGridCoord(22,116)] : true,
[utils.asGridCoord(22,117)] : true,
[utils.asGridCoord(21,118)] : true,
[utils.asGridCoord(20,119)] : true,
[utils.asGridCoord(20,120)] : true,
[utils.asGridCoord(17,121)] : true,
[utils.asGridCoord(16,121)] : true,
[utils.asGridCoord(15,122)] : true,
[utils.asGridCoord(14,122)] : true,
[utils.asGridCoord(13,123)] : true,
[utils.asGridCoord(12,123)] : true,

[utils.asGridCoord(11,123)] : true,
[utils.asGridCoord(10,124)] : true,
[utils.asGridCoord(9,124)] : true,
[utils.asGridCoord(8,125)] : true,
[utils.asGridCoord(7,125)] : true,
[utils.asGridCoord(6,126)] : true,
/*
[utils.asGridCoord(6,123)] : true,
[utils.asGridCoord(5,122)] : true,
[utils.asGridCoord(4,121)] : true,

//[utils.asGridCoord(3,120)] : true,  
[utils.asGridCoord(2,119)] : true,
[utils.asGridCoord(1,118)] : true,
[utils.asGridCoord(0,117)] : true,
[utils.asGridCoord(-1,116)] : true,
[utils.asGridCoord(-2,116)] : true,
[utils.asGridCoord(-3,115)] : true,
[utils.asGridCoord(-4,115)] : true,
[utils.asGridCoord(-5,114)] : true,
[utils.asGridCoord(-6,114)] : true,
[utils.asGridCoord(-7,113)] : true,
[utils.asGridCoord(-8,113)] : true,
*/
[utils.asGridCoord(-9,-2)] : true,
[utils.asGridCoord(-8,-2)] : true,
[utils.asGridCoord(-7,-2)] : true,
[utils.asGridCoord(-6,-2)] : true,
[utils.asGridCoord(-5,-2)] : true,
[utils.asGridCoord(-4,-2)] : true,
[utils.asGridCoord(-3,-2)] : true,
[utils.asGridCoord(-2,-2)] : true,
[utils.asGridCoord(-1,-2)] : true,
[utils.asGridCoord(0,-2)] : true,
[utils.asGridCoord(1,-2)] : true,
[utils.asGridCoord(2,-2)] : true,
[utils.asGridCoord(3,-2)] : true,
[utils.asGridCoord(4,-2)] : true,
[utils.asGridCoord(5,-2)] : true,
[utils.asGridCoord(6,-2)] : true,
[utils.asGridCoord(7,-2)] : true,
[utils.asGridCoord(8,-2)] : true,
[utils.asGridCoord(9,-2)] : true,
[utils.asGridCoord(10,-2)] : true,
[utils.asGridCoord(11,-2)] : true,
[utils.asGridCoord(12,-2)] : true,
[utils.asGridCoord(13,-2)] : true,
[utils.asGridCoord(14,-2)] : true,
[utils.asGridCoord(15,-2)] : true,
[utils.asGridCoord(16,-2)] : true,
[utils.asGridCoord(17,-2)] : true,
[utils.asGridCoord(18,-2)] : true,
[utils.asGridCoord(19,-2)] : true,
[utils.asGridCoord(20,-2)] : true,
[utils.asGridCoord(21,-2)] : true,
[utils.asGridCoord(22,-2)] : true,
[utils.asGridCoord(23,-2)] : true,
[utils.asGridCoord(24,-2)] : true,
[utils.asGridCoord(25,-2)] : true,
[utils.asGridCoord(26,-2)] : true,
[utils.asGridCoord(27,-2)] : true,
[utils.asGridCoord(28,-2)] : true,
[utils.asGridCoord(29,-2)] : true,
[utils.asGridCoord(30,-2)] : true,
[utils.asGridCoord(31,-2)] : true,
[utils.asGridCoord(32,-2)] : true,
[utils.asGridCoord(33,-2)] : true,
[utils.asGridCoord(34,-2)] : true,
[utils.asGridCoord(35,-2)] : true,
[utils.asGridCoord(36,-2)] : true,
[utils.asGridCoord(37,-2)] : true,
[utils.asGridCoord(38,-2)] : true,
[utils.asGridCoord(39,-2)] : true,
[utils.asGridCoord(40,-2)] : true,
[utils.asGridCoord(41,-2)] : true,
[utils.asGridCoord(42,-2)] : true,
[utils.asGridCoord(43,-2)] : true,
[utils.asGridCoord(44,-2)] : true,
[utils.asGridCoord(45,-2)] : true,
[utils.asGridCoord(46,-2)] : true,
[utils.asGridCoord(47,-2)] : true,
[utils.asGridCoord(48,-2)] : true,
[utils.asGridCoord(49,-2)] : true,
[utils.asGridCoord(50,-2)] : true,
[utils.asGridCoord(51,-2)] : true,
[utils.asGridCoord(52,-2)] : true,
[utils.asGridCoord(53,-2)] : true,
[utils.asGridCoord(54,-2)] : true,
[utils.asGridCoord(55,-2)] : true,
[utils.asGridCoord(56,-2)] : true,
[utils.asGridCoord(57,-2)] : true,
[utils.asGridCoord(58,-2)] : true,
[utils.asGridCoord(59,-2)] : true,
[utils.asGridCoord(60,-2)] : true,
[utils.asGridCoord(61,-2)] : true,
[utils.asGridCoord(62,-2)] : true,
[utils.asGridCoord(63,-2)] : true,
[utils.asGridCoord(64,-2)] : true,
[utils.asGridCoord(65,-2)] : true,
[utils.asGridCoord(66,-2)] : true,
[utils.asGridCoord(67,-2)] : true,
[utils.asGridCoord(68,-2)] : true,
[utils.asGridCoord(69,-2)] : true,
[utils.asGridCoord(70,-2)] : true,
[utils.asGridCoord(71,-2)] : true,
[utils.asGridCoord(72,-2)] : true,
[utils.asGridCoord(73,-2)] : true,
[utils.asGridCoord(74,-2)] : true,
[utils.asGridCoord(75,-2)] : true,
[utils.asGridCoord(76,-2)] : true,
[utils.asGridCoord(77,-2)] : true,
[utils.asGridCoord(78,-2)] : true,
[utils.asGridCoord(79,-2)] : true,
[utils.asGridCoord(80,-2)] : true,
[utils.asGridCoord(81,-2)] : true,
[utils.asGridCoord(82,-2)] : true,
[utils.asGridCoord(83,-2)] : true,
[utils.asGridCoord(84,-2)] : true,
[utils.asGridCoord(85,-2)] : true,
[utils.asGridCoord(86,-2)] : true,
[utils.asGridCoord(87,-2)] : true,
[utils.asGridCoord(88,-2)] : true,
[utils.asGridCoord(89,-2)] : true,
[utils.asGridCoord(90,-2)] : true,
[utils.asGridCoord(91,-2)] : true,
[utils.asGridCoord(92,-2)] : true,
[utils.asGridCoord(93,-2)] : true,
[utils.asGridCoord(94,-2)] : true,
[utils.asGridCoord(95,-2)] : true,
[utils.asGridCoord(96,-2)] : true,
[utils.asGridCoord(97,-2)] : true,
[utils.asGridCoord(98,-2)] : true,
[utils.asGridCoord(99,-2)] : true,
[utils.asGridCoord(100,-2)] : true,
[utils.asGridCoord(101,-2)] : true,
[utils.asGridCoord(102,-2)] : true,
[utils.asGridCoord(103,-2)] : true,
[utils.asGridCoord(104,-2)] : true,
[utils.asGridCoord(105,-2)] : true,
[utils.asGridCoord(106,-2)] : true,
[utils.asGridCoord(107,-2)] : true,
[utils.asGridCoord(108,-2)] : true,
[utils.asGridCoord(109,-2)] : true,
[utils.asGridCoord(110,-2)] : true,
[utils.asGridCoord(111,-2)] : true,
[utils.asGridCoord(112,-2)] : true,
[utils.asGridCoord(113,-2)] : true,
[utils.asGridCoord(114,-2)] : true,
[utils.asGridCoord(115,-2)] : true,
[utils.asGridCoord(116,-2)] : true,
[utils.asGridCoord(117,-2)] : true,
[utils.asGridCoord(118,-2)] : true,
[utils.asGridCoord(119,-2)] : true,
[utils.asGridCoord(120,-2)] : true,
[utils.asGridCoord(120,-2)] : true,
[utils.asGridCoord(120,-1)] : true,
[utils.asGridCoord(120,0)] : true,
[utils.asGridCoord(120,1)] : true,
[utils.asGridCoord(120,2)] : true,
[utils.asGridCoord(120,3)] : true,
[utils.asGridCoord(120,4)] : true,
[utils.asGridCoord(120,5)] : true,
[utils.asGridCoord(120,6)] : true,
[utils.asGridCoord(120,7)] : true,
[utils.asGridCoord(120,8)] : true,
[utils.asGridCoord(120,9)] : true,
[utils.asGridCoord(120,10)] : true,
[utils.asGridCoord(120,11)] : true,
[utils.asGridCoord(120,12)] : true,
[utils.asGridCoord(120,13)] : true,
[utils.asGridCoord(120,14)] : true,
[utils.asGridCoord(120,15)] : true,
[utils.asGridCoord(120,16)] : true,
[utils.asGridCoord(120,17)] : true,
[utils.asGridCoord(120,18)] : true,
[utils.asGridCoord(120,19)] : true,
[utils.asGridCoord(120,20)] : true,
[utils.asGridCoord(120,21)] : true,
[utils.asGridCoord(120,22)] : true,
[utils.asGridCoord(120,23)] : true,
[utils.asGridCoord(120,24)] : true,
[utils.asGridCoord(120,25)] : true,
[utils.asGridCoord(120,26)] : true,
[utils.asGridCoord(120,27)] : true,
[utils.asGridCoord(120,28)] : true,
[utils.asGridCoord(120,29)] : true,
[utils.asGridCoord(120,30)] : true,
[utils.asGridCoord(120,31)] : true,
[utils.asGridCoord(120,32)] : true,
[utils.asGridCoord(120,33)] : true,
[utils.asGridCoord(120,34)] : true,
[utils.asGridCoord(120,35)] : true,
[utils.asGridCoord(120,36)] : true,
[utils.asGridCoord(120,37)] : true,
[utils.asGridCoord(120,38)] : true,
[utils.asGridCoord(120,39)] : true,
[utils.asGridCoord(120,40)] : true,
[utils.asGridCoord(120,41)] : true,
[utils.asGridCoord(120,42)] : true,
[utils.asGridCoord(120,43)] : true,
[utils.asGridCoord(120,44)] : true,
[utils.asGridCoord(120,45)] : true,
[utils.asGridCoord(120,46)] : true,
[utils.asGridCoord(120,47)] : true,
[utils.asGridCoord(120,48)] : true,
[utils.asGridCoord(120,49)] : true,
[utils.asGridCoord(120,50)] : true,
[utils.asGridCoord(120,51)] : true,
[utils.asGridCoord(120,52)] : true,
[utils.asGridCoord(120,53)] : true,
[utils.asGridCoord(120,54)] : true,
[utils.asGridCoord(120,55)] : true,
[utils.asGridCoord(120,56)] : true,
[utils.asGridCoord(120,57)] : true,
[utils.asGridCoord(120,58)] : true,
[utils.asGridCoord(120,59)] : true,
[utils.asGridCoord(120,60)] : true,
[utils.asGridCoord(120,61)] : true,
[utils.asGridCoord(120,62)] : true,
[utils.asGridCoord(120,63)] : true,
[utils.asGridCoord(120,64)] : true,
[utils.asGridCoord(120,65)] : true,
[utils.asGridCoord(120,66)] : true,
[utils.asGridCoord(120,67)] : true,
[utils.asGridCoord(120,68)] : true,
[utils.asGridCoord(120,69)] : true,
[utils.asGridCoord(120,70)] : true,
[utils.asGridCoord(120,71)] : true,
[utils.asGridCoord(120,72)] : true,
[utils.asGridCoord(120,73)] : true,
[utils.asGridCoord(120,74)] : true,
[utils.asGridCoord(120,75)] : true,
[utils.asGridCoord(120,76)] : true,
[utils.asGridCoord(120,77)] : true,
[utils.asGridCoord(120,78)] : true,
[utils.asGridCoord(120,79)] : true,
[utils.asGridCoord(120,80)] : true,
[utils.asGridCoord(120,81)] : true,
[utils.asGridCoord(120,82)] : true,
[utils.asGridCoord(120,83)] : true,
[utils.asGridCoord(120,84)] : true,
[utils.asGridCoord(120,85)] : true,
[utils.asGridCoord(120,86)] : true,
[utils.asGridCoord(120,87)] : true,
[utils.asGridCoord(120,88)] : true,
[utils.asGridCoord(120,89)] : true,
[utils.asGridCoord(120,90)] : true,
[utils.asGridCoord(120,91)] : true,
[utils.asGridCoord(120,92)] : true,
[utils.asGridCoord(120,93)] : true,
[utils.asGridCoord(120,94)] : true,
[utils.asGridCoord(120,95)] : true,
[utils.asGridCoord(120,96)] : true,
[utils.asGridCoord(120,97)] : true,
[utils.asGridCoord(120,98)] : true,
[utils.asGridCoord(120,99)] : true,
[utils.asGridCoord(120,100)] : true,
[utils.asGridCoord(120,101)] : true,
[utils.asGridCoord(120,102)] : true,
[utils.asGridCoord(120,103)] : true,
[utils.asGridCoord(120,104)] : true,
[utils.asGridCoord(120,105)] : true,
[utils.asGridCoord(120,106)] : true,
[utils.asGridCoord(120,107)] : true,
[utils.asGridCoord(120,108)] : true,
[utils.asGridCoord(120,109)] : true,
[utils.asGridCoord(120,110)] : true,
[utils.asGridCoord(120,111)] : true,
[utils.asGridCoord(120,112)] : true,
[utils.asGridCoord(120,113)] : true,
[utils.asGridCoord(120,114)] : true,
[utils.asGridCoord(120,115)] : true,
[utils.asGridCoord(120,116)] : true,
[utils.asGridCoord(120,117)] : true,
[utils.asGridCoord(120,118)] : true,
[utils.asGridCoord(120,119)] : true,
[utils.asGridCoord(120,120)] : true,
[utils.asGridCoord(120,121)] : true,
[utils.asGridCoord(120,122)] : true,
[utils.asGridCoord(120,123)] : true,
[utils.asGridCoord(120,124)] : true,
[utils.asGridCoord(119,125)] : true,
[utils.asGridCoord(120,126)] : true,
[utils.asGridCoord(119,127)] : true,
[utils.asGridCoord(118,127)] : true,
[utils.asGridCoord(117,127)] : true,
[utils.asGridCoord(116,127)] : true,
[utils.asGridCoord(115,127)] : true,
[utils.asGridCoord(114,127)] : true,
[utils.asGridCoord(113,127)] : true,
[utils.asGridCoord(112,127)] : true,
[utils.asGridCoord(111,127)] : true,
[utils.asGridCoord(110,127)] : true,
[utils.asGridCoord(109,127)] : true,
[utils.asGridCoord(108,127)] : true,
[utils.asGridCoord(107,127)] : true,
[utils.asGridCoord(106,127)] : true,
[utils.asGridCoord(105,127)] : true,
[utils.asGridCoord(104,127)] : true,
[utils.asGridCoord(103,127)] : true,
[utils.asGridCoord(102,127)] : true,
[utils.asGridCoord(101,127)] : true,
[utils.asGridCoord(100,127)] : true,
[utils.asGridCoord(99,127)] : true,
[utils.asGridCoord(98,127)] : true,
[utils.asGridCoord(97,127)] : true,
[utils.asGridCoord(96,127)] : true,
[utils.asGridCoord(95,127)] : true,
[utils.asGridCoord(94,127)] : true,
[utils.asGridCoord(93,127)] : true,
[utils.asGridCoord(92,127)] : true,
[utils.asGridCoord(91,127)] : true,
[utils.asGridCoord(90,127)] : true,
[utils.asGridCoord(89,127)] : true,
[utils.asGridCoord(88,127)] : true,
[utils.asGridCoord(87,127)] : true,
[utils.asGridCoord(86,127)] : true,
[utils.asGridCoord(85,127)] : true,
[utils.asGridCoord(84,127)] : true,
[utils.asGridCoord(83,127)] : true,
[utils.asGridCoord(82,127)] : true,
[utils.asGridCoord(81,127)] : true,
[utils.asGridCoord(80,127)] : true,
[utils.asGridCoord(79,127)] : true,
[utils.asGridCoord(78,127)] : true,
[utils.asGridCoord(77,127)] : true,
[utils.asGridCoord(76,127)] : true,
[utils.asGridCoord(75,127)] : true,
[utils.asGridCoord(74,127)] : true,
[utils.asGridCoord(73,127)] : true,
[utils.asGridCoord(72,127)] : true,
[utils.asGridCoord(71,127)] : true,
[utils.asGridCoord(70,127)] : true,
[utils.asGridCoord(69,127)] : true,
[utils.asGridCoord(68,127)] : true,
[utils.asGridCoord(67,127)] : true,
[utils.asGridCoord(66,127)] : true,
[utils.asGridCoord(65,127)] : true,
[utils.asGridCoord(64,127)] : true,
[utils.asGridCoord(63,127)] : true,
[utils.asGridCoord(62,127)] : true,
[utils.asGridCoord(61,127)] : true,
[utils.asGridCoord(60,127)] : true,
[utils.asGridCoord(59,127)] : true,
[utils.asGridCoord(58,127)] : true,
[utils.asGridCoord(57,127)] : true,
[utils.asGridCoord(56,127)] : true,
[utils.asGridCoord(55,127)] : true,
[utils.asGridCoord(54,127)] : true,
[utils.asGridCoord(53,127)] : true,
[utils.asGridCoord(52,127)] : true,
[utils.asGridCoord(51,127)] : true,
[utils.asGridCoord(50,127)] : true,
[utils.asGridCoord(49,127)] : true,
[utils.asGridCoord(48,127)] : true,
[utils.asGridCoord(47,127)] : true,
[utils.asGridCoord(46,127)] : true,
[utils.asGridCoord(45,127)] : true,
[utils.asGridCoord(44,127)] : true,
[utils.asGridCoord(43,127)] : true,
[utils.asGridCoord(42,127)] : true,
[utils.asGridCoord(41,127)] : true,
[utils.asGridCoord(40,127)] : true,
[utils.asGridCoord(39,127)] : true,
[utils.asGridCoord(38,127)] : true,
[utils.asGridCoord(37,127)] : true,
[utils.asGridCoord(36,127)] : true,
[utils.asGridCoord(35,127)] : true,
[utils.asGridCoord(34,127)] : true,
[utils.asGridCoord(33,127)] : true,
[utils.asGridCoord(32,127)] : true,
[utils.asGridCoord(31,127)] : true,
[utils.asGridCoord(30,127)] : true,
[utils.asGridCoord(29,127)] : true,
[utils.asGridCoord(28,127)] : true,
[utils.asGridCoord(27,127)] : true,
[utils.asGridCoord(26,127)] : true,
[utils.asGridCoord(25,127)] : true,
[utils.asGridCoord(24,127)] : true,
[utils.asGridCoord(23,127)] : true,
[utils.asGridCoord(22,127)] : true,
[utils.asGridCoord(21,127)] : true,
[utils.asGridCoord(20,127)] : true,
[utils.asGridCoord(19,127)] : true,
[utils.asGridCoord(18,127)] : true,
[utils.asGridCoord(17,127)] : true,
[utils.asGridCoord(16,127)] : true,
[utils.asGridCoord(15,127)] : true,
[utils.asGridCoord(14,127)] : true,
[utils.asGridCoord(13,127)] : true,
[utils.asGridCoord(12,127)] : true,
[utils.asGridCoord(11,127)] : true,
[utils.asGridCoord(10,127)] : true,
[utils.asGridCoord(9,127)] : true,
[utils.asGridCoord(8,127)] : true,
[utils.asGridCoord(7,127)] : true,
[utils.asGridCoord(6,127)] : true,
[utils.asGridCoord(5,127)] : true,
[utils.asGridCoord(4,127)] : true,
[utils.asGridCoord(3,127)] : true,
[utils.asGridCoord(2,127)] : true,
[utils.asGridCoord(1,127)] : true,
[utils.asGridCoord(0,127)] : true,
[utils.asGridCoord(-1,127)] : true,
[utils.asGridCoord(-2,127)] : true,
[utils.asGridCoord(-3,127)] : true,
[utils.asGridCoord(-4,127)] : true,
[utils.asGridCoord(-5,127)] : true,
[utils.asGridCoord(-6,127)] : true,
[utils.asGridCoord(-7,127)] : true,
[utils.asGridCoord(-8,127)] : true,
[utils.asGridCoord(-9,127)] : true,
[utils.asGridCoord(-9,126)] : true,
[utils.asGridCoord(-9,125)] : true,
[utils.asGridCoord(-9,124)] : true,
[utils.asGridCoord(-9,123)] : true,
[utils.asGridCoord(-9,122)] : true,
[utils.asGridCoord(-9,121)] : true,
[utils.asGridCoord(-9,120)] : true,
[utils.asGridCoord(-9,119)] : true,
[utils.asGridCoord(-9,118)] : true,
[utils.asGridCoord(-9,117)] : true,
[utils.asGridCoord(-9,116)] : true,
[utils.asGridCoord(-9,115)] : true,
[utils.asGridCoord(-9,114)] : true,
[utils.asGridCoord(-9,113)] : true,
[utils.asGridCoord(-9,112)] : true,
[utils.asGridCoord(-9,111)] : true,
[utils.asGridCoord(-9,110)] : true,
[utils.asGridCoord(-9,109)] : true,
[utils.asGridCoord(-9,108)] : true,
[utils.asGridCoord(-9,107)] : true,
[utils.asGridCoord(-9,106)] : true,
[utils.asGridCoord(-9,105)] : true,
[utils.asGridCoord(-9,104)] : true,
[utils.asGridCoord(-9,103)] : true,
[utils.asGridCoord(-9,102)] : true,
[utils.asGridCoord(-9,101)] : true,
[utils.asGridCoord(-9,100)] : true,
[utils.asGridCoord(-9,99)] : true,
[utils.asGridCoord(-9,98)] : true,
[utils.asGridCoord(-9,97)] : true,
[utils.asGridCoord(-9,96)] : true,
[utils.asGridCoord(-9,95)] : true,
[utils.asGridCoord(-9,94)] : true,
[utils.asGridCoord(-9,93)] : true,
[utils.asGridCoord(-9,92)] : true,
[utils.asGridCoord(-9,91)] : true,
[utils.asGridCoord(-9,90)] : true,
[utils.asGridCoord(-9,89)] : true,
[utils.asGridCoord(-9,88)] : true,
[utils.asGridCoord(-9,87)] : true,
[utils.asGridCoord(-9,86)] : true,
[utils.asGridCoord(-9,84)] : true,
[utils.asGridCoord(-9,83)] : true,
[utils.asGridCoord(-9,82)] : true,
[utils.asGridCoord(-9,81)] : true,
[utils.asGridCoord(-9,80)] : true,
[utils.asGridCoord(-9,79)] : true,
[utils.asGridCoord(-9,78)] : true,
[utils.asGridCoord(-9,77)] : true,
[utils.asGridCoord(-9,76)] : true,
[utils.asGridCoord(-9,75)] : true,
[utils.asGridCoord(-9,74)] : true,
[utils.asGridCoord(-9,73)] : true,
[utils.asGridCoord(-9,72)] : true,
[utils.asGridCoord(-9,71)] : true,
[utils.asGridCoord(-9,70)] : true,
[utils.asGridCoord(-9,69)] : true,
[utils.asGridCoord(-9,68)] : true,
[utils.asGridCoord(-9,67)] : true,
[utils.asGridCoord(-9,66)] : true,
[utils.asGridCoord(-9,65)] : true,
[utils.asGridCoord(-9,64)] : true,
[utils.asGridCoord(-9,63)] : true,
[utils.asGridCoord(-9,62)] : true,
[utils.asGridCoord(-9,61)] : true,
[utils.asGridCoord(-9,60)] : true,
[utils.asGridCoord(-9,59)] : true,
[utils.asGridCoord(-9,58)] : true,
[utils.asGridCoord(-9,57)] : true,
[utils.asGridCoord(-9,56)] : true,
[utils.asGridCoord(-9,55)] : true,
[utils.asGridCoord(-9,54)] : true,
[utils.asGridCoord(-9,53)] : true,
[utils.asGridCoord(-9,52)] : true,
[utils.asGridCoord(-9,51)] : true,
[utils.asGridCoord(-9,50)] : true,
[utils.asGridCoord(-9,49)] : true,
[utils.asGridCoord(-9,48)] : true,
[utils.asGridCoord(-9,47)] : true,
[utils.asGridCoord(-9,46)] : true,
[utils.asGridCoord(-9,45)] : true,
[utils.asGridCoord(-9,44)] : true,
[utils.asGridCoord(-9,43)] : true,
[utils.asGridCoord(-9,42)] : true,
[utils.asGridCoord(-9,41)] : true,
[utils.asGridCoord(-9,40)] : true,
[utils.asGridCoord(-9,39)] : true,
[utils.asGridCoord(-9,38)] : true,
[utils.asGridCoord(-9,37)] : true,
[utils.asGridCoord(-9,36)] : true,
[utils.asGridCoord(-9,35)] : true,
[utils.asGridCoord(-9,34)] : true,
[utils.asGridCoord(-9,33)] : true,
[utils.asGridCoord(-9,32)] : true,
[utils.asGridCoord(-9,31)] : true,
[utils.asGridCoord(-9,30)] : true,
[utils.asGridCoord(-9,29)] : true,
[utils.asGridCoord(-9,28)] : true,
[utils.asGridCoord(-9,27)] : true,
[utils.asGridCoord(-9,26)] : true,
[utils.asGridCoord(-9,25)] : true,
[utils.asGridCoord(-9,24)] : true,
[utils.asGridCoord(-9,23)] : true,
[utils.asGridCoord(-9,22)] : true,
[utils.asGridCoord(-9,21)] : true,
[utils.asGridCoord(-9,20)] : true,
[utils.asGridCoord(-9,19)] : true,
[utils.asGridCoord(-9,18)] : true,
[utils.asGridCoord(-9,17)] : true,
[utils.asGridCoord(-9,16)] : true,
[utils.asGridCoord(-9,15)] : true,
[utils.asGridCoord(-9,14)] : true,
[utils.asGridCoord(-9,13)] : true,
[utils.asGridCoord(-9,12)] : true,
[utils.asGridCoord(-9,11)] : true,
[utils.asGridCoord(-9,10)] : true,
[utils.asGridCoord(-9,9)] : true,
[utils.asGridCoord(-9,8)] : true,
[utils.asGridCoord(-9,7)] : true,
[utils.asGridCoord(-9,6)] : true,
[utils.asGridCoord(-9,5)] : true,
[utils.asGridCoord(-9,4)] : true,
[utils.asGridCoord(-9,3)] : true,
[utils.asGridCoord(-9,2)] : true,
[utils.asGridCoord(-9,1)] : true,
[utils.asGridCoord(-9,0)] : true,
[utils.asGridCoord(-9,-1)] : true,
[utils.asGridCoord(99,70)] : true,
[utils.asGridCoord(99,69)] : true,
[utils.asGridCoord(99,68)] : true,
[utils.asGridCoord(99,67)] : true,
[utils.asGridCoord(99,66)] : true,
[utils.asGridCoord(99,65)] : true,
[utils.asGridCoord(99,64)] : true,
[utils.asGridCoord(99,63)] : true,
[utils.asGridCoord(100,63)] : true,
[utils.asGridCoord(100,64)] : true,
[utils.asGridCoord(101,63)] : true,
[utils.asGridCoord(101,64)] : true,
[utils.asGridCoord(102,63)] : true,
[utils.asGridCoord(102,64)] : true,
[utils.asGridCoord(103,63)] : true,
[utils.asGridCoord(103,64)] : true,
[utils.asGridCoord(104,63)] : true,
[utils.asGridCoord(104,64)] : true,
[utils.asGridCoord(105,63)] : true,
[utils.asGridCoord(105,64)] : true,
[utils.asGridCoord(106,63)] : true,
[utils.asGridCoord(106,64)] : true,
[utils.asGridCoord(107,63)] : true,
[utils.asGridCoord(107,64)] : true,
[utils.asGridCoord(108,63)] : true,
[utils.asGridCoord(108,64)] : true,
[utils.asGridCoord(109,63)] : true,
[utils.asGridCoord(109,64)] : true,
[utils.asGridCoord(110,63)] : true,
[utils.asGridCoord(110,64)] : true,
[utils.asGridCoord(111,63)] : true,
[utils.asGridCoord(111,64)] : true,
[utils.asGridCoord(112,63)] : true,
[utils.asGridCoord(112,64)] : true,
[utils.asGridCoord(113,63)] : true,
[utils.asGridCoord(113,64)] : true,
[utils.asGridCoord(114,63)] : true,
[utils.asGridCoord(114,64)] : true,
[utils.asGridCoord(115,63)] : true,
[utils.asGridCoord(115,64)] : true,
[utils.asGridCoord(116,64)] : true,
[utils.asGridCoord(116,65)] : true,
[utils.asGridCoord(117,65)] : true,
[utils.asGridCoord(116,66)] : true,
[utils.asGridCoord(117,66)] : true,
[utils.asGridCoord(116,67)] : true,
[utils.asGridCoord(117,67)] : true,
[utils.asGridCoord(116,68)] : true,
[utils.asGridCoord(117,68)] : true,
[utils.asGridCoord(116,69)] : true,
[utils.asGridCoord(117,69)] : true,
[utils.asGridCoord(116,70)] : true,
[utils.asGridCoord(117,70)] : true,
[utils.asGridCoord(116,71)] : true,
[utils.asGridCoord(117,71)] : true,
[utils.asGridCoord(116,72)] : true,
[utils.asGridCoord(117,72)] : true,
[utils.asGridCoord(116,73)] : true,
[utils.asGridCoord(117,73)] : true,
[utils.asGridCoord(116,74)] : true,
[utils.asGridCoord(117,74)] : true,
[utils.asGridCoord(116,75)] : true,
[utils.asGridCoord(117,75)] : true,
[utils.asGridCoord(116,76)] : true,
[utils.asGridCoord(117,76)] : true,
[utils.asGridCoord(116,77)] : true,
[utils.asGridCoord(117,77)] : true,
[utils.asGridCoord(116,78)] : true,
[utils.asGridCoord(117,78)] : true,
[utils.asGridCoord(116,79)] : true,
[utils.asGridCoord(117,79)] : true,
[utils.asGridCoord(116,80)] : true,
[utils.asGridCoord(117,80)] : true,
[utils.asGridCoord(116,81)] : true,
[utils.asGridCoord(117,81)] : true,
[utils.asGridCoord(116,82)] : true,
[utils.asGridCoord(117,82)] : true,
[utils.asGridCoord(116,83)] : true,
[utils.asGridCoord(117,83)] : true,
[utils.asGridCoord(116,84)] : true,
[utils.asGridCoord(117,84)] : true,
[utils.asGridCoord(116,85)] : true,
[utils.asGridCoord(117,85)] : true,
[utils.asGridCoord(116,86)] : true,
[utils.asGridCoord(117,86)] : true,
[utils.asGridCoord(116,87)] : true,
[utils.asGridCoord(117,87)] : true,
[utils.asGridCoord(116,88)] : true,
[utils.asGridCoord(117,88)] : true,
[utils.asGridCoord(116,89)] : true,
[utils.asGridCoord(115,89)] : true,
[utils.asGridCoord(115,90)] : true,
[utils.asGridCoord(114,89)] : true,
[utils.asGridCoord(114,90)] : true,
[utils.asGridCoord(113,89)] : true,
[utils.asGridCoord(113,90)] : true,
[utils.asGridCoord(112,89)] : true,
[utils.asGridCoord(112,90)] : true,
[utils.asGridCoord(111,89)] : true,
[utils.asGridCoord(111,90)] : true,
[utils.asGridCoord(110,89)] : true,
[utils.asGridCoord(110,90)] : true,
[utils.asGridCoord(109,89)] : true,
[utils.asGridCoord(109,90)] : true,
[utils.asGridCoord(108,89)] : true,
[utils.asGridCoord(108,90)] : true,
[utils.asGridCoord(107,89)] : true,
[utils.asGridCoord(107,90)] : true,
[utils.asGridCoord(106,89)] : true,
[utils.asGridCoord(106,90)] : true,
[utils.asGridCoord(105,89)] : true,
[utils.asGridCoord(105,90)] : true,
[utils.asGridCoord(104,89)] : true,
[utils.asGridCoord(104,90)] : true,
[utils.asGridCoord(103,89)] : true,
[utils.asGridCoord(103,90)] : true,
[utils.asGridCoord(102,89)] : true,
[utils.asGridCoord(102,90)] : true,
[utils.asGridCoord(101,89)] : true,
[utils.asGridCoord(101,90)] : true,
[utils.asGridCoord(100,89)] : true,
[utils.asGridCoord(100,90)] : true,
[utils.asGridCoord(99,90)] : true,
[utils.asGridCoord(99,89)] : true,
[utils.asGridCoord(99,88)] : true,
[utils.asGridCoord(99,87)] : true,
[utils.asGridCoord(99,86)] : true,
[utils.asGridCoord(99,85)] : true,
[utils.asGridCoord(99,84)] : true,
[utils.asGridCoord(99,83)] : true,
[utils.asGridCoord(119,101)] : true,
[utils.asGridCoord(118,101)] : true,
[utils.asGridCoord(117,101)] : true,
[utils.asGridCoord(116,101)] : true,
[utils.asGridCoord(115,102)] : true,
[utils.asGridCoord(114,103)] : true,
[utils.asGridCoord(113,104)] : true,
[utils.asGridCoord(112,105)] : true,
[utils.asGridCoord(111,105)] : true,
[utils.asGridCoord(110,105)] : true,
[utils.asGridCoord(109,104)] : true,
[utils.asGridCoord(108,103)] : true,
[utils.asGridCoord(107,102)] : true,
[utils.asGridCoord(107,101)] : true,
[utils.asGridCoord(106,101)] : true,
[utils.asGridCoord(105,100)] : true,
[utils.asGridCoord(104,100)] : true,
[utils.asGridCoord(103,100)] : true,
[utils.asGridCoord(102,100)] : true,
[utils.asGridCoord(101,101)] : true,
[utils.asGridCoord(100,101)] : true,
[utils.asGridCoord(99,102)] : true,
[utils.asGridCoord(98,103)] : true,
[utils.asGridCoord(97,104)] : true,
[utils.asGridCoord(96,105)] : true,
[utils.asGridCoord(95,106)] : true,
[utils.asGridCoord(95,107)] : true,
[utils.asGridCoord(94,108)] : true,
[utils.asGridCoord(94,109)] : true,
[utils.asGridCoord(94,110)] : true,
[utils.asGridCoord(93,111)] : true,
[utils.asGridCoord(93,112)] : true,
[utils.asGridCoord(93,113)] : true,
[utils.asGridCoord(93,114)] : true,
[utils.asGridCoord(94,115)] : true,
[utils.asGridCoord(94,116)] : true,
[utils.asGridCoord(94,117)] : true,
[utils.asGridCoord(95,118)] : true,
[utils.asGridCoord(96,118)] : true,
[utils.asGridCoord(97,119)] : true,
[utils.asGridCoord(98,119)] : true,
[utils.asGridCoord(99,120)] : true,
[utils.asGridCoord(99,121)] : true,
[utils.asGridCoord(100,122)] : true,
[utils.asGridCoord(101,123)] : true,
[utils.asGridCoord(102,124)] : true,
[utils.asGridCoord(103,125)] : true,
[utils.asGridCoord(104,126)] : true,
[utils.asGridCoord(88,37)] : true,
[utils.asGridCoord(89,37)] : true,
[utils.asGridCoord(90,37)] : true,
[utils.asGridCoord(91,37)] : true,
[utils.asGridCoord(92,37)] : true,
[utils.asGridCoord(93,37)] : true,
[utils.asGridCoord(94,37)] : true,
[utils.asGridCoord(95,37)] : true,
[utils.asGridCoord(96,37)] : true,
[utils.asGridCoord(97,37)] : true,
[utils.asGridCoord(98,37)] : true,
[utils.asGridCoord(99,37)] : true,
[utils.asGridCoord(100,37)] : true,
[utils.asGridCoord(101,37)] : true,
[utils.asGridCoord(102,37)] : true,
[utils.asGridCoord(102,36)] : true,
[utils.asGridCoord(102,35)] : true,
[utils.asGridCoord(102,34)] : true,
[utils.asGridCoord(102,33)] : true,
[utils.asGridCoord(102,32)] : true,
[utils.asGridCoord(102,31)] : true,
[utils.asGridCoord(102,30)] : true,
[utils.asGridCoord(103,30)] : true,
[utils.asGridCoord(103,29)] : true,
[utils.asGridCoord(103,28)] : true,
[utils.asGridCoord(103,27)] : true,
[utils.asGridCoord(103,26)] : true,
[utils.asGridCoord(103,25)] : true,
[utils.asGridCoord(103,24)] : true,
[utils.asGridCoord(103,23)] : true,
[utils.asGridCoord(103,22)] : true,
[utils.asGridCoord(103,21)] : true,
[utils.asGridCoord(102,21)] : true,
[utils.asGridCoord(101,20)] : true,
[utils.asGridCoord(100,19)] : true,
[utils.asGridCoord(99,18)] : true,
[utils.asGridCoord(98,17)] : true,
[utils.asGridCoord(97,17)] : true,
[utils.asGridCoord(96,16)] : true,
[utils.asGridCoord(95,16)] : true,
[utils.asGridCoord(94,16)] : true,
[utils.asGridCoord(93,17)] : true,
[utils.asGridCoord(92,17)] : true,
[utils.asGridCoord(91,18)] : true,
[utils.asGridCoord(90,19)] : true,
[utils.asGridCoord(89,20)] : true,
[utils.asGridCoord(88,21)] : true,
[utils.asGridCoord(87,21)] : true,
[utils.asGridCoord(87,22)] : true,
[utils.asGridCoord(87,23)] : true,
[utils.asGridCoord(87,24)] : true,
[utils.asGridCoord(87,25)] : true,
[utils.asGridCoord(87,26)] : true,
[utils.asGridCoord(87,27)] : true,
[utils.asGridCoord(87,28)] : true,
[utils.asGridCoord(87,29)] : true,
[utils.asGridCoord(87,30)] : true,
[utils.asGridCoord(88,31)] : true,
[utils.asGridCoord(88,32)] : true,
[utils.asGridCoord(88,33)] : true,
[utils.asGridCoord(88,34)] : true,
[utils.asGridCoord(88,35)] : true,
[utils.asGridCoord(88,36)] : true,

[utils.asGridCoord(21,46)] : true,
[utils.asGridCoord(22,46)] : true,
[utils.asGridCoord(23,46)] : true,
[utils.asGridCoord(24,46)] : true,
[utils.asGridCoord(25,46)] : true,
[utils.asGridCoord(26,46)] : true,
[utils.asGridCoord(27,46)] : true,
[utils.asGridCoord(28,46)] : true,
[utils.asGridCoord(29,45)] : true,
[utils.asGridCoord(30,46)] : true,
[utils.asGridCoord(31,46)] : true,
[utils.asGridCoord(32,46)] : true,
[utils.asGridCoord(33,46)] : true,
[utils.asGridCoord(34,46)] : true,
[utils.asGridCoord(35,46)] : true,
[utils.asGridCoord(36,46)] : true,
[utils.asGridCoord(37,46)] : true,
[utils.asGridCoord(37,45)] : true,
[utils.asGridCoord(37,44)] : true,
[utils.asGridCoord(37,43)] : true,
[utils.asGridCoord(37,42)] : true,
[utils.asGridCoord(37,41)] : true,
[utils.asGridCoord(37,40)] : true,
[utils.asGridCoord(37,39)] : true,
[utils.asGridCoord(37,38)] : true,
[utils.asGridCoord(37,37)] : true,
[utils.asGridCoord(37,36)] : true,
[utils.asGridCoord(37,35)] : true,
[utils.asGridCoord(37,34)] : true,
[utils.asGridCoord(37,33)] : true,
[utils.asGridCoord(37,32)] : true,
[utils.asGridCoord(37,31)] : true,
[utils.asGridCoord(37,30)] : true,
[utils.asGridCoord(37,29)] : true,
[utils.asGridCoord(37,28)] : true,
[utils.asGridCoord(37,27)] : true,
[utils.asGridCoord(37,26)] : true,
[utils.asGridCoord(36,25)] : true,
[utils.asGridCoord(35,24)] : true,
[utils.asGridCoord(34,23)] : true,
[utils.asGridCoord(33,23)] : true,
[utils.asGridCoord(32,22)] : true,
[utils.asGridCoord(31,22)] : true,
[utils.asGridCoord(30,21)] : true,
[utils.asGridCoord(29,21)] : true,
[utils.asGridCoord(28,21)] : true,
[utils.asGridCoord(27,22)] : true,
[utils.asGridCoord(26,22)] : true,
[utils.asGridCoord(25,23)] : true,
[utils.asGridCoord(24,23)] : true,
[utils.asGridCoord(23,24)] : true,
[utils.asGridCoord(22,25)] : true,
[utils.asGridCoord(22,25)] : true,
[utils.asGridCoord(21,26)] : true,
[utils.asGridCoord(21,27)] : true,
[utils.asGridCoord(21,28)] : true,
[utils.asGridCoord(21,29)] : true,
[utils.asGridCoord(21,30)] : true,
[utils.asGridCoord(21,31)] : true,
[utils.asGridCoord(21,32)] : true,
[utils.asGridCoord(21,33)] : true,
[utils.asGridCoord(21,34)] : true,
[utils.asGridCoord(21,35)] : true,
[utils.asGridCoord(21,36)] : true,
[utils.asGridCoord(21,37)] : true,
[utils.asGridCoord(21,38)] : true,
[utils.asGridCoord(21,39)] : true,
[utils.asGridCoord(21,40)] : true,
[utils.asGridCoord(21,41)] : true,
[utils.asGridCoord(21,42)] : true,
[utils.asGridCoord(21,43)] : true,
[utils.asGridCoord(21,44)] : true,
[utils.asGridCoord(21,45)] : true,
      }
    },
    

    Church: {
        id: "Church",
        lowerSrc:"/image/maps/church1.png",
        upperSrc: "",
        
        gameObjects:{
         caixote1: new GameObject({
            x:216-50+utils.withGrid(-6),
            y:142-12,
            selectionHeight:241,
            selectionWidth:113,
            height:50,
            width:21,
            src:"/image/objects/caixote.png"
         }),
         planta1: new GameObject({
            x:216-50+utils.withGrid(-6),
            y:142-12,
            selectionHeight:241,
            selectionWidth:111,
            height:50,
            width:21,
            src:"/image/objects/planta1.png"
         }),
         caixote2: new GameObject({
            x:216-50+utils.withGrid(-4),
            y:142-12,
            selectionHeight:241,
            selectionWidth:113,
            height:50,
            width:21,
            src:"/image/objects/caixote.png"
         }),
         planta2: new GameObject({
            x:216-50+utils.withGrid(-4),
            y:142-12,
            selectionHeight:241,
            selectionWidth:111,
            height:50,
            width:21,
            src:"/image/objects/planta2.png"
         }),
         caixote3: new GameObject({
            x:216+62-utils.withGrid(8),
            y:142-12,
            selectionHeight:241,
            selectionWidth:113,
            height:50,
            width:21,
            src:"/image/objects/caixote.png"
         }),
         planta3: new GameObject({
            x:216+62-utils.withGrid(8),
            y:142-12,
            selectionHeight:241,
            selectionWidth:111,
            height:50,
            width:21,
            src:"/image/objects/planta3.png"
         }),
         caixote4: new GameObject({
           x:216+62+utils.withGrid(-6),
           y:142-12,
           selectionHeight:241,
           selectionWidth:113,
           height:50,
           width:21,
           src:"/image/objects/caixote.png"
        }),
        planta4: new GameObject({
           x:216+62+utils.withGrid(-6),
           y:142-12,
           selectionHeight:241,
           selectionWidth:111,
           height:50,
           width:21,
           src:"/image/objects/planta4.png"
        }),
        
        violao: new GameObject({
         x:243-utils.withGrid(7),
         y:207-utils.withGrid(0),
         selectionHeight:232,
         selectionWidth:67,
         height:38,
         width:12,
         src:"/image/instrument/violao.png"
      }),
      
        hero: new Person({
            isPlayerControlled: true,
            x:utils.withGrid(8),
            y:utils.withGrid(25),
        }),
        character2: new Person({
         x:utils.withGrid(8), 
         y:utils.withGrid(25), 
         behaviorLoop:[
            
          
           
         ],
         talking: [
            {
               events: [
                  {type:"textMessage", text:"Entre e Fique a Vontade", faceHero: "character2"},
               ]
            }
         ]
         
     }),
         
         tambor: new GameObject({
            x:185+utils.withGrid(-4),
            y:217+utils.withGrid(6),
            selectionHeight:152,
            selectionWidth:185,
            height:25,
            width:30,
            src:"/image/instrument/tambor.png"
         }),
         mesa: new GameObject({
           x:192.5-utils.withGrid(6),
           y:267-15,
           selectionHeight:130,
           selectionWidth:219,
           height:30,
           width:81,
           src:"/image/objects/mesa.png"
        }),
        
         bud: new GameObject({
            x:212-utils.withGrid(6),
            y:250,
            selectionHeight:163,
            selectionWidth:112,
            height:10,
            width:5,
            src:"/image/objects/bud.png"
         }),
         cachimbo: new GameObject({
            x:204-utils.withGrid(6),
            y:261,
            selectionHeight:38,
            selectionWidth:132,
            height:3,
            width:9,
            src:"/image/objects/cachimbo.png"
         }),
         tarot: new GameObject({
           x:220-utils.withGrid(6),
           y:256,
           selectionHeight:186,
           selectionWidth:198,
           height:7,
           width:6,
           src:"/image/objects/tarot.png"
        }),
         moeda: new GameObject({
            x:231-utils.withGrid(6),
            y:260,
            selectionHeight:100,
            selectionWidth:100,
            height:10,
            width:10,
            src:"/image/objects/moeda.png"
         }),
         moeda2: new GameObject({
           x:228-utils.withGrid(6),
           y:255,
           selectionHeight:100,
           selectionWidth:100,
           height:10,
           width:10,
           src:"/image/objects/moeda.png"
        }),
        moeda3: new GameObject({
           x:234-utils.withGrid(6),
           y:255,
           selectionHeight:100,
           selectionWidth:100,
           height:10,
           width:10,
           src:"/image/objects/moeda.png"
        }),
         caixa: new GameObject({
            x:240-utils.withGrid(6),
            y:255,
            selectionHeight:50,
            selectionWidth:137,
            height:7,
            width:20,
            src:"/image/objects/caixa.png"
         }),             
        },
        cutsceneSpaces:{
        // [utils.asGridCoord(14,25)]
         [utils.asGridCoord(9,14)] : [
            {
               events:[
                  {type:"caixaCantante", text:"Caixa Cantante"},

               ]
            }
         ],
         [utils.asGridCoord(8,12)] : [
            {
               events:[
                  {type:"flor", text:"Violao"},

               ]
            }
         ],
         [utils.asGridCoord(8,14)] : [
            {
               events:[
                  {type:"tarot", text:"Oraculo"},

               ]
            }
         ],
         [utils.asGridCoord(7,14)] : [
            {
               events:[
                  {type:"textMessage", text:"Beck"},

               ]
            }
         ],
         [utils.asGridCoord(8,18)] : [
            {
               events:[
                  {type:"metronomo", text:"Tambor"},

               ]
            }
         ],
         [utils.asGridCoord(8,22)] : [
            {
               events:[
                  {type:"textMessage", text:"Meditar"},

               ]
            }
         ],
         [utils.asGridCoord(8,25)] : [
            {
               events:[
                  {type:"changeMap", map:"World", x: 95,
      y: 38,
      direction: "down"},

               ]
            }
         ]
         
         

        },
        walls: {
         [utils.asGridCoord(3,4)] : true,
         [utils.asGridCoord(4,4)] : true,
         [utils.asGridCoord(5,4)] : true,
         [utils.asGridCoord(6,4)] : true,
         [utils.asGridCoord(7,4)] : true,
         [utils.asGridCoord(8,4)] : true,
         [utils.asGridCoord(9,4)] : true,
         [utils.asGridCoord(10,4)] : true,
         [utils.asGridCoord(11,4)] : true,
         [utils.asGridCoord(12,4)] : true,
         [utils.asGridCoord(13,4)] : true,

         [utils.asGridCoord(3,4)] : true,
         [utils.asGridCoord(3,5)] : true,
         [utils.asGridCoord(3,6)] : true,
         [utils.asGridCoord(3,7)] : true,
         [utils.asGridCoord(3,8)] : true,
         [utils.asGridCoord(3,9)] : true,
         [utils.asGridCoord(3,10)] : true,
         [utils.asGridCoord(3,11)] : true,
         [utils.asGridCoord(3,12)] : true,
         [utils.asGridCoord(3,13)] : true,
         [utils.asGridCoord(3,14)] : true,
         [utils.asGridCoord(3,15)] : true,
         [utils.asGridCoord(3,16)] : true,
         [utils.asGridCoord(3,17)] : true,
         [utils.asGridCoord(3,18)] : true,
         [utils.asGridCoord(3,19)] : true,
         [utils.asGridCoord(3,20)] : true,
         [utils.asGridCoord(3,21)] : true,
         [utils.asGridCoord(3,22)] : true,
         [utils.asGridCoord(3,23)] : true,
         [utils.asGridCoord(3,24)] : true,
         [utils.asGridCoord(3,25)] : true,

         [utils.asGridCoord(13,4)] : true,
         [utils.asGridCoord(13,5)] : true,
         [utils.asGridCoord(13,6)] : true,
         [utils.asGridCoord(13,7)] : true,
         [utils.asGridCoord(13,8)] : true,
         [utils.asGridCoord(13,9)] : true,
         [utils.asGridCoord(13,10)] : true,
         [utils.asGridCoord(13,11)] : true,
         [utils.asGridCoord(13,12)] : true,
         [utils.asGridCoord(13,13)] : true,
         [utils.asGridCoord(13,14)] : true,
         [utils.asGridCoord(13,15)] : true,
         [utils.asGridCoord(13,16)] : true,
         [utils.asGridCoord(13,17)] : true,
         [utils.asGridCoord(13,18)] : true,
         [utils.asGridCoord(13,19)] : true,
         [utils.asGridCoord(13,20)] : true,
         [utils.asGridCoord(13,21)] : true,
         [utils.asGridCoord(13,22)] : true,
         [utils.asGridCoord(13,23)] : true,
         [utils.asGridCoord(13,24)] : true,
         [utils.asGridCoord(13,25)] : true,

         
         [utils.asGridCoord(4,9)] : true,
         [utils.asGridCoord(5,9)] : true,
         [utils.asGridCoord(6,9)] : true,
         [utils.asGridCoord(10,9)] : true,
         [utils.asGridCoord(11,9)] : true,
         [utils.asGridCoord(12,9)] : true,

         
         [utils.asGridCoord(4,25)] : true,
         [utils.asGridCoord(5,25)] : true,
         [utils.asGridCoord(6,25)] : true,
         [utils.asGridCoord(7,25)] : true,
         [utils.asGridCoord(8,26)] : true,
         [utils.asGridCoord(9,25)] : true,
         [utils.asGridCoord(10,25)] : true,
         [utils.asGridCoord(11,25)] : true,

         [utils.asGridCoord(6,15)] : true,
         [utils.asGridCoord(7,15)] : true,
         [utils.asGridCoord(8,15)] : true,
         [utils.asGridCoord(9,15)] : true,
         [utils.asGridCoord(10,15)] : true,
         [utils.asGridCoord(6,16)] : true,
         [utils.asGridCoord(7,16)] : true,
         [utils.asGridCoord(8,16)] : true,
         [utils.asGridCoord(9,16)] : true,
         [utils.asGridCoord(10,16)] : true,
      },
    },
    Galpao: {
        id: "Galpao",
      
      lowerSrc: "/image/maps/galpao.png",
      
      upperSrc: "",
      gameObjects:{
         
     guitar: new GameObject({
      x:260+utils.withGrid(-4),
      y:215+utils.withGrid(7),
    selectionHeight:68,
    selectionWidth:232,
    height:12,
    width:38,
    src:"/image/instrument/violao2.png"
 }),
armario1: new GameObject({
      x:210+utils.withGrid(-2),
      y:283-15+utils.withGrid(7),
      
      selectionHeight:280,
      selectionWidth:219,
      height:60,
      width:60,
      src:"/image/objects/estante.png"
   }),
   
   armario12: new GameObject({
      x:200+utils.withGrid(-10),
      y:283-15+utils.withGrid(7),
      
      selectionHeight:280,
      selectionWidth:219,
      height:60,
      width:60,
      src:"/image/objects/gaveta.png"
   }),  
   mesinha: new GameObject({
      x:193+utils.withGrid(-9),
      y:290-15+utils.withGrid(-2),
      
      selectionHeight:280,
      selectionWidth:219,
      height:33,
      width:33,
      src:"/image/objects/mesinha.png"
   }),
   caixa: new GameObject({
      x:248+utils.withGrid(-12),
      y:258+utils.withGrid(-1),
      selectionHeight:50,
      selectionWidth:137,
      height:7,
      width:20,
      src:"/image/objects/caixa.png"
   }),
  
   escrivainha1: new GameObject({
      x:181+utils.withGrid(-12),
      y:279-15+utils.withGrid(-9),
      selectionHeight:130,
      selectionWidth:219,
      height:35,
      width:301,
      src:"/image/objects/bancada.png"
   }),
   bancada1: new GameObject({
      x:182+utils.withGrid(-10),
      y:295-15+utils.withGrid(-9),
      selectionHeight:170,
      selectionWidth:219,
      height:70,
      width:82,
      src:"/image/objects/bancada1.png"
   }),
   bancada2: new GameObject({
      x:177+utils.withGrid(2),
      y:295-15+utils.withGrid(-9),
      selectionHeight:170,
      selectionWidth:219,
      height:70,
      width:82,
      src:"/image/objects/bancada1.png"
   }),
   mesa: new GameObject({
      x:200-utils.withGrid(0),
      y:271-utils.withGrid(2),
      selectionHeight:130,
      selectionWidth:219,
      height:28,
      width:25,
      src:"/image/objects/mesa.png"
   }),
   piano: new GameObject({
      x:255+utils.withGrid(-4),
      y:255+utils.withGrid(-1),
      selectionHeight:50,
      selectionWidth:137,
      height:14,
      width:40,
      src:"/image/objects/piano.png"
   }),
   // caixote4: new GameObject({
   //    x:216+62+utils.withGrid(-6),
   //    y:142-12,
   //    selectionHeight:241,
   //    selectionWidth:113,
   //    height:50,
   //    width:21,
   //    src:"/image/objects/caixote.png"
   // }),
   // planta4: new GameObject({
   //    x:216+62+utils.withGrid(-6),
   //    y:142-12,
   //    selectionHeight:241,
   //    selectionWidth:111,
   //    height:50,
   //    width:21,
   //    src:"/image/objects/planta4.png"
   // }),
     guitarra: new GameObject({
               x:utils.withGrid(1),
               y:utils.withGrid(9),
               selectionHeight:512,
               selectionWidth:512,
               height:50,
               width:50,
               frameAdjustX:-740,
               frameAdjustY:-52,
               src:"/image/instrument/guitar.png"
            }),
                baixo: new GameObject({
               x:utils.withGrid(13)-4,
               y:utils.withGrid(9),
               selectionHeight:512,
               selectionWidth:512,
               height:50,
               width:50,
               frameAdjustX:-740,
               frameAdjustY:-52,
               src:"/image/instrument/baixo.png"
            }),
             tabletEstudio: new GameObject({
               x:utils.withGrid(8)-10,
               y:utils.withGrid(7),
               selectionHeight:512,
               selectionWidth:512,
               height:35,
               width:35,
               frameAdjustX:-740,
               frameAdjustY:-52,
               src:"/image/instrumentos/tablet.png"
            }),
   hero: new Person({
      isPlayerControlled: true,
     // x:utils.withGrid(8),
     // y:utils.withGrid(25),
       x:utils.withGrid(5),
      y:utils.withGrid(8),
  }),   
  tambor: new GameObject({
   x:183+utils.withGrid(-9),
   y:200+utils.withGrid(7),
   selectionHeight:152,
   selectionWidth:185,
   height:40,
   width:55,
   src:"/image/instrument/drums.png"

}),
bottle: new GameObject({
   x:utils.withGrid(4),
   y:utils.withGrid(24),
   selectionHeight:163,
   selectionWidth:112,
   height:20,
   width:10,
   src:"/image/objects/bottle.png"
}),

tarot: new GameObject({
  x:utils.withGrid(6),
  y:utils.withGrid(8),
  selectionHeight:512,
  selectionWidth:512,
  height:50,
  width:50,
  src:"/image/peixe/peixe1.png"
}),


         
            

},
     cutsceneSpaces:{
      
       
  
  
       [utils.asGridCoord(8,25)] : [
          {
              events: [
    {
      type: "changeMap",
      map: "World",
      x: 29,
      y: 47,
      direction: "down"
    }
  ]
          }
       ],
       [utils.asGridCoord(12,24)] : [
         {
            events:[
               {type:"storage", text:"inventario"},

            ]
         }
      ],
      [utils.asGridCoord(13,24)] : [
         {
            events:[
               {type:"inventory", text:"inventario"},

            ]
         }
      ],
      [utils.asGridCoord(4,19)] : [
         {
            events:[
               {type:"metronomo", text:"Tambor"},

            ]
         }
      ],
        [utils.asGridCoord(12,19)] : [
         {
            events:[
               {type:"violao", text:"Tambor"},

            ]
         }
      ],
      [utils.asGridCoord(4,14)] : [
         {
            events:[
               {type:"caixaCantante", text:"Tambor"},

            ]
         }
      ],
   [utils.asGridCoord(4,8)] : [
         {
            events:[
               {type:"guita", text:"Tambor"},

            ]
         }
      ],
      [utils.asGridCoord(12,8)] : [
         {
            events:[
               {type:"baixo", text:"Tambor"},

            ]
         }
      ],
   
      [utils.asGridCoord(5,24)] : [
            
         {
            events:[
      
              {
                  type:"interactionBox", 
                  text:"bottle",
                  inventoryObject: new Bottle()},
                 
                
              

            ]
         }
      ], 
      [utils.asGridCoord(8,7)] : [
         {
            events:[
               {type:"estudio", text:"inventario"},

            ]
         }
      ],

      },
            walls: {
         [utils.asGridCoord(0,25)] : true,
           [utils.asGridCoord(1,25)] : true,
             [utils.asGridCoord(2,25)] : true,
               [utils.asGridCoord(3,25)] : true,
                 [utils.asGridCoord(4,25)] : true,
                   [utils.asGridCoord(5,25)] : true,
                     [utils.asGridCoord(6,25)] : true,
                       [utils.asGridCoord(7,25)] : true,
                          [utils.asGridCoord(8,26)] : true,
                           [utils.asGridCoord(9,25)] : true,
                             [utils.asGridCoord(10,25)] : true,
                               [utils.asGridCoord(11,25)] : true,
                                 [utils.asGridCoord(12,25)] : true,
                                   [utils.asGridCoord(13,25)] : true,
                                     [utils.asGridCoord(14,25)] : true,
                                       [utils.asGridCoord(15,25)] : true,
                                         [utils.asGridCoord(15,25)] : true,
                                           [utils.asGridCoord(15,25)] : true,
                                             [utils.asGridCoord(15,24)] : true,
                                               [utils.asGridCoord(15,23)] : true,
                                                 [utils.asGridCoord(15,22)] : true,
                                                   [utils.asGridCoord(15,21)] : true,
                                                     [utils.asGridCoord(15,20)] : true,

                                          [utils.asGridCoord(0,20)] : true,
           [utils.asGridCoord(1,20)] : true,
             [utils.asGridCoord(2,20)] : true,
               [utils.asGridCoord(3,20)] : true,
                 [utils.asGridCoord(4,20)] : true,
                   [utils.asGridCoord(5,20)] : true,
                     [utils.asGridCoord(6,20)] : true,
                       [utils.asGridCoord(7,20)] : true,
                      // [utils.asGridCoord(8,20)] : true,
                           [utils.asGridCoord(9,20)] : true,
                             [utils.asGridCoord(10,20)] : true,
                               [utils.asGridCoord(11,20)] : true,
                                 [utils.asGridCoord(12,20)] : true,
                                   [utils.asGridCoord(13,20)] : true,
                                     [utils.asGridCoord(14,20)] : true,
                                       [utils.asGridCoord(15,20)] : true,
                                         [utils.asGridCoord(16,20)] : true,
                                         [utils.asGridCoord(1,25)] : true,
                                           [utils.asGridCoord(1,25)] : true,
                                             [utils.asGridCoord(1,24)] : true,
                                               [utils.asGridCoord(1,23)] : true,
                                                 [utils.asGridCoord(1,22)] : true,
                                                   [utils.asGridCoord(1,21)] : true,
                                                     [utils.asGridCoord(1,20)] : true,

[utils.asGridCoord(6,18)] : true,
[utils.asGridCoord(6,17)] : true,
[utils.asGridCoord(6,16)] : true,
[utils.asGridCoord(6,15)] : true,

[utils.asGridCoord(6,13)] : true,
[utils.asGridCoord(6,12)] : true,
[utils.asGridCoord(6,11)] : true,
[utils.asGridCoord(6,10)] : true,
[utils.asGridCoord(6,9)] : true,

[utils.asGridCoord(7,9)] : true,
[utils.asGridCoord(9,9)] : true,
[utils.asGridCoord(10,9)] : true,

[utils.asGridCoord(10,18)] : true,
[utils.asGridCoord(10,17)] : true,
[utils.asGridCoord(10,16)] : true,
[utils.asGridCoord(10,15)] : true,

[utils.asGridCoord(10,13)] : true,
[utils.asGridCoord(10,12)] : true,
[utils.asGridCoord(10,11)] : true,
[utils.asGridCoord(10,10)] : true,
[utils.asGridCoord(10,9)] : true,

[utils.asGridCoord(5,10)] : true,
[utils.asGridCoord(4,10)] : true,
[utils.asGridCoord(3,10)] : true,
[utils.asGridCoord(2,10)] : true,

[utils.asGridCoord(11,10)] : true,
[utils.asGridCoord(12,10)] : true,
[utils.asGridCoord(13,10)] : true,
[utils.asGridCoord(14,10)] : true,

[utils.asGridCoord(11,15)] : true,
[utils.asGridCoord(12,15)] : true,
[utils.asGridCoord(13,15)] : true,
[utils.asGridCoord(14,15)] : true,

[utils.asGridCoord(5,15)] : true,
[utils.asGridCoord(4,15)] : true,
[utils.asGridCoord(3,15)] : true,
[utils.asGridCoord(2,15)] : true,

[utils.asGridCoord(3,7)] : true,
[utils.asGridCoord(3,8)] : true,
[utils.asGridCoord(3,9)] : true,

[utils.asGridCoord(4,6)] : true,
[utils.asGridCoord(5,6)] : true,
[utils.asGridCoord(6,6)] : true,
[utils.asGridCoord(7,6)] : true,
[utils.asGridCoord(8,6)] : true,
[utils.asGridCoord(9,6)] : true,
[utils.asGridCoord(10,6)] : true,
[utils.asGridCoord(11,6)] : true,
[utils.asGridCoord(12,6)] : true,

[utils.asGridCoord(13,6)] : true,
[utils.asGridCoord(13,7)] : true,
[utils.asGridCoord(13,8)] : true,
[utils.asGridCoord(13,9)] : true,

[utils.asGridCoord(1,19)] : true,
[utils.asGridCoord(1,18)] : true,
[utils.asGridCoord(1,17)] : true,
[utils.asGridCoord(1,16)] : true,
[utils.asGridCoord(1,15)] : true,
[utils.asGridCoord(1,14)] : true,
[utils.asGridCoord(1,13)] : true,
[utils.asGridCoord(1,12)] : true,
[utils.asGridCoord(1,11)] : true,
[utils.asGridCoord(1,10)] : true,

[utils.asGridCoord(15,19)] : true,
[utils.asGridCoord(15,18)] : true,
[utils.asGridCoord(15,17)] : true,
[utils.asGridCoord(15,16)] : true,
[utils.asGridCoord(15,15)] : true,
[utils.asGridCoord(15,14)] : true,
[utils.asGridCoord(15,13)] : true,
[utils.asGridCoord(15,12)] : true,
[utils.asGridCoord(15,11)] : true,
[utils.asGridCoord(15,10)] : true,
                                                   }


  },
   Tenda: {
      id: "Galpao",
      lowerSrc: "/image/maps/tenda.png",
      
      upperSrc: "",
      gameObjects:{
           bau: new GameObject({
               x:utils.withGrid(6)-4,
               y:utils.withGrid(12)+4,
               selectionHeight:512,
               selectionWidth:512,
               height:50,
               width:50,
               frameAdjustX:-740,
               frameAdjustY:-52,
               src:"/image/instrument/bau.png"
            }),
         hero: new Person({
         isPlayerControlled: true,
         x:utils.withGrid(7),
         y:utils.withGrid(15),
     }),  
        altar: new GameObject({
               x:utils.withGrid(6)-4,
               y:utils.withGrid(19),
               selectionHeight:512,
               selectionWidth:512,
               height:50,
               width:50,
               frameAdjustX:-740,
               frameAdjustY:-52,
               src:"/image/instrument/altar1.png"
            }),
   
      },
      cutsceneSpaces:{
           [utils.asGridCoord(8,15)] : [
          {
              events: [
    {
      type: "changeMap",
      map: "World",
      x: 29,
      y: 47,
      direction: "down"
    }
  ]
          }
       ],
         [utils.asGridCoord(7,19)] : [
          {
              events: [
    {
      type: "tarot",
    }
  ]
          }
       ],
      }
   
   
   },
  Lake: {
      id:"Lake",
   lowerSrc: "/image/maps/lake.png",
   
   upperSrc: "",
   gameObjects:{
      peixe1: new GameObject({
         x:utils.withGrid(8),
         y:utils.withGrid(10),
         
         selectionHeight:280,
         selectionWidth:219,
         height:60,
         width:50,
         src:"/image/objects/peixe1.png"
      }),
      peixe1v: new GameObject({
         x:utils.withGrid(15),
         y:utils.withGrid(15),
         
         selectionHeight:280,
         selectionWidth:219,
         height:60,
         width:50,
         src:"/image/objects/peixe1v.png"
      }),
      peixe2: new GameObject({
         x:utils.withGrid(17),
         y:utils.withGrid(12),
         
         selectionHeight:280,
         selectionWidth:219,
         height:70,
         width:50,
         src:"/image/objects/peixe5.png"
      }),
      peixe2v: new GameObject({
         x:utils.withGrid(2),
         y:utils.withGrid(12),
         
         selectionHeight:280,
         selectionWidth:219,
         height:70,
         width:50,
         src:"/image/objects/peixe5v.png"
      }),
      peixe3: new GameObject({
         x:utils.withGrid(-5),
         y:utils.withGrid(12),
         
         selectionHeight:280,
         selectionWidth:219,
         height:70,
         width:60,
         src:"/image/objects/peixe10.png"
      }),
      peixe3v: new GameObject({
         x:utils.withGrid(18),
         y:utils.withGrid(15),
         
         selectionHeight:280,
         selectionWidth:219,
         height:70,
         width:60,
         src:"/image/objects/peixe10v.png"
      }),
      peixe4: new GameObject({
         x:utils.withGrid(5),
         y:utils.withGrid(21),
         
         selectionHeight:280,
         selectionWidth:280,
         height:60,
         width:70,
         src:"/image/objects/peixe25.png"
      }),
      peixe4v: new GameObject({
         x:utils.withGrid(9),
         y:utils.withGrid(19),
         
         selectionHeight:280,
         selectionWidth:280,
         height:60,
         width:70,
         src:"/image/objects/peixe25v.png"
      }),
      peixe5: new GameObject({
         x:utils.withGrid(10),
         y:utils.withGrid(13),
         
         selectionHeight:280,
         selectionWidth:280,
         height:60,
         width:60,
         src:"/image/objects/peixe100.png"
      }),
      peixe5v: new GameObject({
         x:utils.withGrid(3),
         y:utils.withGrid(17),
         
         selectionHeight:280,
         selectionWidth:280,
         height:60,
         width:60,
         src:"/image/objects/peixe100v.png"
      }),
      peixe6v: new GameObject({
         x:utils.withGrid(16),
         y:utils.withGrid(19),
         
         selectionHeight:280,
         selectionWidth:280,
         height:50,
         width:50,
         src:"/image/objects/peixe200v.png"
      }),
      peixe6: new GameObject({
         x:utils.withGrid(-3),
         y:utils.withGrid(17),
         
         selectionHeight:280,
         selectionWidth:280,
         height:50,
         width:50,
         src:"/image/objects/peixe200.png"
      }),
      peixe7: new GameObject({
         x:utils.withGrid(0),
         y:utils.withGrid(15),
         
         selectionHeight:280,
         selectionWidth:280,
         height:60,
         width:60,
         src:"/image/objects/peixe50.png"
      }),
      peixe7v: new GameObject({
         x:utils.withGrid(13),
         y:utils.withGrid(11),
         
         selectionHeight:280,
         selectionWidth:280,
         height:60,
         width:60,
         src:"/image/objects/peixe50v.png"
      }),
      peixe8: new GameObject({
         x:utils.withGrid(-5),
         y:utils.withGrid(20),
         
         selectionHeight:280,
         selectionWidth:400,
         height:60,
         width:95,
         src:"/image/objects/peixe500.png"
      }),
      peixe8v: new GameObject({
         x:utils.withGrid(15),
         y:utils.withGrid(22),
         
         selectionHeight:280,
         selectionWidth:400,
         height:60,
         width:95,
         src:"/image/objects/peixe500v.png"
      }),
      // peixe9: new GameObject({
      //    x:utils.withGrid(-7),
      //    y:utils.withGrid(25)-10,
         
      //    selectionHeight:280,
      //    selectionWidth:400,
      //    height:120,
      //    width:200,
      //    src:"/image/objects/peixe1000.png"
      // }),
      // peixe9v: new GameObject({
      //    x:utils.withGrid(9),
      //    y:utils.withGrid(27)-10,
         
      //    selectionHeight:280,
      //    selectionWidth:400,
      //    height:120,
      //    width:200,
      //    src:"/image/objects/peixe1000v.png"
      // }),
      hero: new Person({
         isPlayerControlled: true,
         x:utils.withGrid(7),
         y:utils.withGrid(15),
     }),   
   },cutsceneSpaces:{  [utils.asGridCoord(7,7)] : [
      {
         events:[
            {type:"changeMap", map:"World",
      x: 110,
      y: 95,
      direction: "down"
    }
           

         ]
         
      }
   ],}},
   
    
}