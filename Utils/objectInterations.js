let hasIngredient1 = false;
let hasIngredient2 = false;

function prepareCider(){
  firstLvl=alchemylvl
    selectedItems.forEach((object) => {
    
        if (object.id === 'fruto1') {
            hasIngredient1 = true;
            console.log("fruto found")
        }
      if (object.id === 'garrafa') {
           hasIngredient2 = true;
           console.log("bottle found")
       }
   })
   
   if (hasIngredient1 == true && hasIngredient2 == true) {
    
       let removedOneFruto1 = false;

        inv = inv.filter(object => {
     if (object.id === "fruto1" && !removedOneFruto1) {
      console.log(object.id)
       removedOneFruto1 = true;
       return false; // This will remove the first occurrence of "garrafa"
     }
     return true; // Keep all other items in the array
   });
      let removedOneGarrafa = false;

      inv = inv.filter(object => {
     if (object.id === "garrafa" && !removedOneGarrafa) {
      console.log(object.id)
       removedOneGarrafa = true;
       return false; // This will remove the first occurrence of "garrafa"
     }
     return true; // Keep all other items in the array
   });

       inv.push(new BottleCider())
       updateAlchemyxp(10)
       showFloatText("+10 Xp de Alquimia", 400, 100, "rgb(97, 218, 75)");
       updateStamina(-15)
       showFloatText("-15 de Stamina", 100, 100, "white");
       console.log("-15 de Stamina")
       console.log("Potion Ceated")
       console.log("+10 Xp")} else {
           console.log("no igredients")

   }
     const inventory = uiStack.find(ui => ui instanceof Inventory);
if (inventory) {
    inventory.refresh();
}
secondLvl=alchemylvl

if(firstLvl!=secondLvl){
 if(firstLvl!=secondLvl && alchemylvl==5){
   const manualFishing2 = new TextMessageWImage({
          text:"Para Aprender a Fazer Vinho entre no menu do Level de Alquimia e clique em: Lvl5 - Vinho",
          src:'image/misc/1.png',
          onComplete: () => console.log('closed')
      })
      manualFishing2.init( document.querySelector(".game-container"));
         const manualFishing = new TextMessageWImage({
          text:"Agora Você Pode Fazer Vinho",
          src:'/image/potions/bottlewine.png',
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
    }
     if(firstLvl!=secondLvl && alchemylvl==10){
         const manualFishing = new TextMessageWImage({
          text:"Agora Você Pode Fazer Chá da Tranquilidade",
          src:'/image/potions/calmtea.png',
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
    }
     if(firstLvl!=secondLvl && alchemylvl==15){
         const manualFishing = new TextMessageWImage({
          text:"Agora Você Pode Fazer a Poção de Força",
          src:'/image/potions/strenghtpotion.png',
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
    }
     if(firstLvl!=secondLvl && alchemylvl==20){
         const manualFishing = new TextMessageWImage({
          text:"Agora Você Pode Fazer a Poção da Riqueza",
          src:'/image/potions/wealthpotion.png',
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
    }
    if(firstLvl!=secondLvl && alchemylvl==30){
         const manualFishing = new TextMessageWImage({
          text:"Agora Você Pode Entrar na Tenda",
          src:'/image/maps/tenda.png',
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
    }
     if(firstLvl!=secondLvl && alchemylvl==40){
         const manualFishing = new TextMessageWImage({
          text:"Agora Você Pode Fazer a Poção da Sabedoria",
          src:'/image/potions/wisepotion.png',
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
    }
    if(firstLvl!=secondLvl && alchemylvl==50){
         const manualFishing = new TextMessageWImage({
          text:"Agora Você Pode Entrar no Templo",
          src:'/image/maps/church.png',
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
    }
  const nextLvl = new TextMessage({
      text:  "Congratulations you are now level "+alchemylvl+" in alchemy",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
 allowLvlText = true
}
if(firstLvl!=secondLvl && secondLvl==5){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer Vinho",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==10){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer o Chá da Tranquilidade",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==15){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer a Poção da Força",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==20){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer a Poção da Sabedoria",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==30){
  const nextLvl = new TextMessage({
      text:  "Agora você pode acessar a Tenda",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==40){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer a Poção da Riqueza",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==50){
  const nextLvl = new TextMessage({
      text:  "Agora você pode acessar a Igreja",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
}

function prepareWine(){
    firstLvl=alchemylvl
    selectedItems.forEach((object) => {
    
        if (object.id === 'fruto3') {
            hasIngredient1 = true;
            console.log("fruto found")
        }
      if (object.id === 'garrafa') {
           hasIngredient2 = true;
           console.log("bottle found")
       }
   })
   
   if (hasIngredient1 == true && hasIngredient2 == true) {
    
       let removedOneFruto3 = false;

       inv = inv.filter(object => {
     if (object.id === "fruto3" && !removedOneFruto3) {
      console.log(object.id)
       removedOneFruto3 = true;
       return false; // This will remove the first occurrence of "garrafa"
     }
     return true; // Keep all other items in the array
   });
      let removedOneGarrafa = false;

inv = inv.filter(object => {
     if (object.id === "garrafa" && !removedOneGarrafa) {
      console.log(object.id)
       removedOneGarrafa = true;
       return false; // This will remove the first occurrence of "garrafa"
     }
     return true; // Keep all other items in the array
   });
       inv.push(new BottleWine())
       updateAlchemyxp(20)
       showFloatText("+20 Xp de Alquimia", 400, 100, "rgb(97, 218, 75)");
        updateStamina(-15)
        console.log("-15 de Stamina")
        showFloatText("-15 de Stamina", 100, 100, "white");
       console.log("Potion Ceated")
       console.log("+20 Xp")} else {
           console.log("no igredients")

   }
    const inventory = uiStack.find(ui => ui instanceof Inventory);
if (inventory) {
    inventory.refresh();
}


secondLvl=alchemylvl

if(firstLvl!=secondLvl){
  
  const nextLvl = new TextMessage({
      text:  "Congratulations you are now level "+alchemylvl+" in alchemy",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
 allowLvlText = true
}
if(firstLvl!=secondLvl && secondLvl==5){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer Vinho",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==10){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer o Chá da Tranquilidade",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==15){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer a Poção da Força",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==20){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer a Poção da Sabedoria",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==30){
  const nextLvl = new TextMessage({
      text:  "Agora você pode acessar a Tenda",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==40){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer a Poção da Riqueza",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==50){
  const nextLvl = new TextMessage({
      text:  "Agora você pode acessar a Igreja",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
}



function makePife(){
firstLvl=musiclvl
  if(musiclvl<15){
    x=2
  }
    if(musiclvl>=15){
    x=0
  }


   let randomNum = Math.floor(Math.random() * x);

   console.log(randomNum);
 if (randomNum == 1) {
     let removedOnebambu = false;
  inv = inv.filter(object => {
     if (object.id === "bambu" && !removedOnebambu) {
      console.log(object.id)
       removedOnebambu = true;
       return false; // This will remove the first occurrence of "garrafa"
     }
     return true; // Keep all other items in the array
   });
    let vergalhao = null
     selectedItems.forEach((object2) => {
    
       
       if (object2.id === 'vergalhaoquente') {
    vergalhao = object2.object; 

   window.marcadorCalor = vergalhao.heatCharges
    hasIngredient2 = true;

    

    if(marcadorCalor <= 1){
      vergalhao.setHotState(false)
    }
}})
vergalhao.heatCharges = marcadorCalor - 1
     console.log("Action failed.");
     console.log(vergalhao.heatCharges);
     const inventory = new MergeBox({
  
         onComplete: () => console.log('closed')
     });
     inventory.init(document.querySelector(".game-container"));
     
   showFloatText("Bambu Rachou", 400, 100, "rgb(255, 100, 100)");
        updateStamina(-15)
        console.log("-15 de Stamina")
        showFloatText("-15 de Stamina", 100, 100, "white");
 } else {
    
  selectedItems.forEach((object1) => {
    
         if (object1.id === 'bambu') {
             hasIngredient1 = true;
             console.log("bambu found")
         }
      
    })

 let vergalhao = null
     selectedItems.forEach((object2) => {
    
       
       if (object2.id === 'vergalhaoquente') {
    vergalhao = object2.object; 

   marcadorCalor = vergalhao.heatCharges
    hasIngredient2 = true;
}
        if (object2.id === 'vergalhao') {
          const textMessage = new TextMessageMinima({
            text: 'Esquentar Vergalhão',
            onComplete: () => resolve()
        })
        textMessage.init(document.querySelector(".game-container"))
      }
      
    })
    
    if (hasIngredient1 == true && hasIngredient2 == true) {

      let removedOnebambu = false;
   
     
   selectedItems = selectedItems.filter(object => {
     if (object.id === "bambu" && !removedOnebambu) {
      console.log(object.id)
      console.log(marcadorCalor)
       removedOnebambu = true;
       return false; // This will remove the first occurrence of "garrafa"
     }
     return true; // Keep all other items in the array
   });
   removedOnebambu = false;
   inv = inv.filter(object => {
     if (object.id === "bambu" && !removedOnebambu) {
       removedOnebambu = true;
       return false; // This will remove the first occurrence of "garrafa"
     }
     return true; // Keep all other items in the array
   });
   //let removedOnevergalhaoquente = false;
   
   //selectedItems = selectedItems.filter(object => {
   //if (object.id === "vergalhaoquente" && !removedOnevergalhaoquente) {
   //removedOnevergalhaoquente = true;
   //return false; // This will remove the first occurrence of "garrafa"
   //}
   //return true; // Keep all other items in the array
   //});
      const pife = new Pife({
                tom: TomGenerator.randomTom(),
                onComplete: () => resolve()
            });

        inv.push(pife)
        console.log(pife.tom)
        updateMusicxp(15)
        showFloatText("+15 Xp de Musica", 400, 100, "rgb(97, 218, 75)");
        updateStamina(-15)
        showFloatText("-15 de Stamina", 100, 100, "white");
        vergalhao.heatCharges = marcadorCalor - 1
        console.log(vergalhao.heatCharges)
        console.log("Pife Ceated")
        console.log("-15 de Stamina")
        console.log("+15 Xp")

      if (vergalhao.heatCharges <= 0) {
    vergalhao.setHotState(false);
}

        stamina=stamina-15;} else {
            console.log("no igredients")

    }
    const inventory2 = uiStack.find(ui => ui instanceof Inventory);
if (inventory2) {
    inventory2.refresh();
}
}
console.log(quest2Progress3)
    console.log(quest2Progress4)
    console.log(window.marcadorCalor)
    if(quest2Progress3==true && quest2Progress4==false && window.marcadorCalor <= 1){
      quest2Progress4=true
      localStorage.setItem('quest2Progress4', quest2Progress4);
    
    }

    secondLvl=musiclvl
if(firstLvl!=secondLvl){
  
  const nextLvl = new TextMessage({
      text:  "Congratulations you are now level "+musiclvl+" in music",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
 allowLvlText = true
}
}



 


function eatMaça(){
    
  inv.forEach((object) => {
  
       if (object.id === 'fruto1') {
           hasIngredient1 = true;
           console.log("fruto found")
       }
  
  })
  if (stamina>=1000) {
    const textFood = new TextMessage({
      text: 'Barriga Cheia',
      onComplete: () => resolve()
  })
  textFood.init(document.querySelector(".game-container"))
  }else{
  if (hasIngredient1) {
      let removedOne = false;

      inv = inv.filter(object => {
        if (object.id === "fruto1" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"
        }
        return true; // Keep all other items in the array
      });
      console.log("Fruta Comida")
      console.log("+50 de Stamina")
      updateStamina(50)
    } else {
          console.log("no igredients")
         
          const hasFruto1 = inv.some(object => object.id === 'fruto1');

if (!hasFruto1) {
    const itemBox = uiStack.find(ui => ui instanceof ItemBox);
    if (itemBox) itemBox.done();
}

  }
    const inventory = uiStack.find(ui => ui instanceof Inventory);
if (inventory) {
    inventory.refresh();
}
}}

function eatUva(){
    
    inv.forEach((object) => {
    
         if (object.id === 'fruto3') {
             hasIngredient1 = true;
             console.log("fruto found")
         }
    
    })
    
    if (hasIngredient1) {
        let removedOne = false;

        inv = inv.filter(object => {
          if (object.id === "fruto3" && !removedOne) {
            removedOne = true;
            return false; // This will remove the first occurrence of "garrafa"
          }
          return true; // Keep all other items in the array
        });
        console.log("Fruta Comida")
        console.log("+100 de Stamina")
        updateStamina(100)} else {
            console.log("no igredients")

    }
     const inventory = uiStack.find(ui => ui instanceof Inventory);
if (inventory) {
    inventory.refresh();
}
}

function eatCouve(){
    
  inv.forEach((object) => {
  
       if (object.id === 'couve') {
           hasIngredient1 = true;
           console.log("fruto found")
       }
  
  })
  
  if (hasIngredient1) {
      let removedOne = false;

      inv = inv.filter(object => {
        if (object.id === "couve" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"
        }
        return true; // Keep all other items in the array
      });
      console.log("Fruta Comida")
      console.log("+200 de Stamina")
      updateStamina(200)} else {
          console.log("no igredients")

  }
  const inventory = uiStack.find(ui => ui instanceof Inventory);
if (inventory) {
    inventory.refresh();
}
}

function eatGergelim(){
    
  inv.forEach((object) => {
  
       if (object.id === 'gergelim') {
           hasIngredient1 = true;
           console.log("fruto found")
       }
  
  })
  
  if (hasIngredient1) {
      let removedOne = false;

      inv = inv.filter(object => {
        if (object.id === "gergelim" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"
        }
        return true; // Keep all other items in the array
      });
      console.log("Fruta Comida")
      console.log("+250 de Stamina")
      updateStamina(250)} else {
          console.log("no igredients")

  }
  const inventory = uiStack.find(ui => ui instanceof Inventory);
if (inventory) {
    inventory.refresh();
}
}

function eatBatata(){
    
  inv.forEach((object) => {
  
       if (object.id === 'batata') {
           hasIngredient1 = true;
           console.log("fruto found")
       }
  
  })
  
  if (hasIngredient1) {
      let removedOne = false;

      inv = inv.filter(object => {
        if (object.id === "batata" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"
        }
        return true; // Keep all other items in the array
      });
      console.log("Fruta Comida")
      console.log("+450 de Stamina")
      updateStamina(450)} else {
          console.log("no igredients")

  }
   const inventory = uiStack.find(ui => ui instanceof Inventory);
if (inventory) {
    inventory.refresh();
}
}

function eatTomate(){
    
  inv.forEach((object) => {
  
       if (object.id === 'tomate') {
           hasIngredient1 = true;
           console.log("fruto found")
       }
  
  })
  
  if (hasIngredient1) {
      let removedOne = false;

      inv = inv.filter(object => {
        if (object.id === "tomate" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"
        }
        return true; // Keep all other items in the array
      });
      console.log("Fruta Comida")
      console.log("+600 de Stamina")
      updateStamina(600)} else {
          console.log("no igredients")

  }
   const inventory = uiStack.find(ui => ui instanceof Inventory);
if (inventory) {
    inventory.refresh();
}
}
function eatGrao(){
    
  inv.forEach((object) => {
  
       if (object.id === 'grao') {
           hasIngredient1 = true;
           console.log("fruto found")
       }
  
  })
  
  if (hasIngredient1) {
      let removedOne = false;

      inv = inv.filter(object => {
        if (object.id === "grao" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"
        }
        return true; // Keep all other items in the array
      });
      console.log("Fruta Comida")
      console.log("+300 de Stamina")
      updateStamina(300)} else {
          console.log("no igredients")

  }
    const inventory = uiStack.find(ui => ui instanceof Inventory);
if (inventory) {
    inventory.refresh();
}
}

function eatAbobora(){
    
  inv.forEach((object) => {
  
       if (object.id === 'abobora') {
           hasIngredient1 = true;
           console.log("fruto found")
       }
  
  })
  
  if (hasIngredient1) {
      let removedOne = false;

      inv = inv.filter(object => {
        if (object.id === "abobora" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"
        }
        return true; // Keep all other items in the array
      });
      console.log("Fruta Comida")
      console.log("+800 de Stamina")
      updateStamina(800)} else {
          console.log("no igredients")

  }
   const inventory = uiStack.find(ui => ui instanceof Inventory);
if (inventory) {
    inventory.refresh();
}
}

function eatPao(){
    
  inv.forEach((object) => {
  
       if (object.id === 'pao') {
           hasIngredient1 = true;
           console.log("fruto found")
       }
  
  })
  
  if (hasIngredient1) {
      let removedOne = false;

      inv = inv.filter(object => {
        if (object.id === "pao" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"
        }
        return true; // Keep all other items in the array
      });
      console.log("Fruta Comida")
      console.log("+1000 de Stamina")
      updateStamina(1000)} else {
          console.log("no igredients")

  }
    const inventory = uiStack.find(ui => ui instanceof Inventory);
if (inventory) {
    inventory.refresh();
}
}

function eatMacarrao(){
    
  inv.forEach((object) => {
  
       if (object.id === 'macarrao') {
           hasIngredient1 = true;
           console.log("fruto found")
       }
  
  })
  
  if (hasIngredient1) {
      let removedOne = false;

      inv = inv.filter(object => {
        if (object.id === "macarrao" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"
        }
        return true; // Keep all other items in the array
      });
      console.log("Fruta Comida")
      console.log("+1500 de Stamina")
      updateStamina(1500)} else {
          console.log("no igredients")

  }
  const inventory = uiStack.find(ui => ui instanceof Inventory);
if (inventory) {
    inventory.refresh();
}
}

function drinkCider(){
    
    inv.forEach((object) => {
    
         if (object.id === 'garrafavermelha') {
             hasIngredient1 = true;
             console.log("cider found")
         }
    
    })
    
    if (hasIngredient1) {
      let removedOne = false;

      inv = inv.filter(object => {
        if (object.id === "garrafavermelha" && !removedOne) {
          removedOne = true;
          return false; // This will remove the first occurrence of "garrafa"
        }
        return true; // Keep all other items in the array
      });
      inv.push(new Bottle())
        console.log("Cidra Bebida")
        console.log("+150 de Stamina")
        updateStamina(150)} else {
            console.log("no igredients")

    }
      const inventory = uiStack.find(ui => ui instanceof Inventory);
if (inventory) {
    inventory.refresh();
}
}

function OpenText(){
    const message = new TextMessage({
        text: "Vá Para o Norte! Quando chegar onde o mar e o rio se encontram, encontrará um tesouro",
        onComplete: () => resolve()
    })
    message.init( document.querySelector(".game-container"))
    
}

function drinkWine(){
    
  inv.forEach((object) => {
  
       if (object.id === 'garrafaroxa') {
           hasIngredient1 = true;
           console.log("wine found")
       }
  
  })
  
  if (hasIngredient1) {
    let removedOne = false;

    inv = inv.filter(object => {
      if (object.id === "garrafaroxa" && !removedOne) {
        removedOne = true;
        return false; // This will remove the first occurrence of "garrafa"
      }
      return true; // Keep all other items in the array
    });
    inv.push(new Bottle())
      console.log("Vinho Bebido")
      console.log("+300 de Stamina")
      updateStamina(300)} else {
          console.log("no igredients")

  }
  const inventory = uiStack.find(ui => ui instanceof Inventory);
if (inventory) {
    inventory.refresh();
}
}

function OpenText(){
  const message = new TextMessage({
      text: "Vá Para o Norte! Quando chegar onde o mar e o rio se encontram, encontrará um tesouro",
      onComplete: () => resolve()
  })
  message.init( document.querySelector(".game-container"))
  
}


function makeStrenghtPotion(){
    firstLvl=alchemylvl
  selectedItems.forEach((object) => {
    
    if (object.id === 'casca') {
        hasIngredient1 = true;
        console.log("fruto found")
    }
  if (object.id === 'panela') {
       hasIngredient2 = true;
       console.log("bottle found")
   }
})

if (hasIngredient1 == true && hasIngredient2 == true) {

   let removedOnecasca = false;

  
inv = inv.filter(object => {
  if (object.id === "casca" && !removedOnecasca) {
    removedOnecasca = true;
    return false; // This will remove the first occurrence of "panela"
  }
  return true; // Keep all other items in the array
});

 let removedOnepanela = false;

  
inv = inv.filter(object => {
  if (object.id === "panela" && !removedOnepanela) {
    removedOnepanela = true;
    return false; // This will remove the first occurrence of "panela"
  }
  return true; // Keep all other items in the array
});


   inv.push(new PoçãoForçaRaw())
   updateAlchemyxp(30)
   showFloatText("+30 Xp de Alquimia", 400, 100, "rgb(97, 218, 75)");
   console.log("+30 Xp")
    updateStamina(-15)
        console.log("-15 de Stamina")
        showFloatText("-15 de Stamina", 100, 100, "white");
   console.log("Potion Ceated")
   } else {
       console.log("no igredients")

}
  const inventory = uiStack.find(ui => ui instanceof Inventory);
if (inventory) {
    inventory.refresh();
}
secondLvl=alchemylvl

if(firstLvl!=secondLvl){
  
  const nextLvl = new TextMessage({
      text:  "Congratulations you are now level "+alchemylvl+" in alchemy",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
 allowLvlText = true
}
if(firstLvl!=secondLvl && secondLvl==5){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer Vinho",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==10){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer o Chá da Tranquilidade",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==15){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer a Poção da Força",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==20){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer a Poção da Sabedoria",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==30){
  const nextLvl = new TextMessage({
      text:  "Agora você pode acessar a Tenda",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==40){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer a Poção da Riqueza",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==50){
  const nextLvl = new TextMessage({
      text:  "Agora você pode acessar a Igreja",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
}


function makeWisePotion(){
    
firstLvl=alchemylvl
  selectedItems.forEach((object) => {
    
    if (object.id === 'flor') {
        hasIngredient1 = true;
        console.log("fruto found")
    }
  if (object.id === 'panela') {
       hasIngredient2 = true;
       console.log("bottle found")
   }
})

if (hasIngredient1 == true && hasIngredient2 == true) {

   let removedOneflor = false;

  
inv = inv.filter(object => {
  if (object.id === "flor" && !removedOneflor) {
    removedOneflor = true;
    return false; // This will remove the first occurrence of "panela"
  }
  return true; // Keep all other items in the array
});

 let removedOnepanela = false;

  
inv = inv.filter(object => {
  if (object.id === "panela" && !removedOnepanela) {
    removedOnepanela = true;
    return false; // This will remove the first occurrence of "panela"
  }
  return true; // Keep all other items in the array
});


   inv.push(new PoçãoSabedoriaRaw())
   updateAlchemyxp(35)
   showFloatText("+35 Xp de Alquimia", 400, 100, "rgb(97, 218, 75)");
   console.log("+35 Xp")
    updateStamina(-15)
        console.log("-15 de Stamina")
        showFloatText("-15 de Stamina", 100, 100, "white");
   console.log("Potion Ceated")
   } else {
       console.log("no igredients")

}
  const inventory = uiStack.find(ui => ui instanceof Inventory);
if (inventory) {
    inventory.refresh();
}
secondLvl=alchemylvl

if(firstLvl!=secondLvl){
  
  const nextLvl = new TextMessage({
      text:  "Congratulations you are now level "+alchemylvl+" in alchemy",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
 allowLvlText = true
}
if(firstLvl!=secondLvl && secondLvl==5){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer Vinho",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==10){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer o Chá da Tranquilidade",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==15){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer a Poção da Força",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==20){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer a Poção da Sabedoria",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==30){
  const nextLvl = new TextMessage({
      text:  "Agora você pode acessar a Tenda",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==40){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer a Poção da Riqueza",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==50){
  const nextLvl = new TextMessage({
      text:  "Agora você pode acessar a Igreja",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
}



function makeWealthPotion(){
      firstLvl=alchemylvl
  selectedItems.forEach((object) => {
    
    if (object.id === 'fruto2') {
        hasIngredient1 = true;
        console.log("fruto found")
    }
  if (object.id === 'panela') {
       hasIngredient2 = true;
       console.log("bottle found")
   }
})

if (hasIngredient1 == true && hasIngredient2 == true) {

   let removedOnefruto2 = false;

  
inv = inv.filter(object => {
  if (object.id === "fruto2" && !removedOnefruto2) {
    removedOnefruto2 = true;
    return false; // This will remove the first occurrence of "panela"
  }
  return true; // Keep all other items in the array
});

 let removedOnepanela = false;

  
inv = inv.filter(object => {
  if (object.id === "panela" && !removedOnepanela) {
    removedOnepanela = true;
    return false; // This will remove the first occurrence of "panela"
  }
  return true; // Keep all other items in the array
});


   inv.push(new PoçãoRiquezaRaw())
   updateAlchemyxp(40)
   console.log("+40 Xp")
   showFloatText("+40 Xp de Alquimia", 400, 100, "rgb(97, 218, 75)");
    updateStamina(-15)
        console.log("-15 de Stamina")
        showFloatText("-15 de Stamina", 100, 100, "white");
   console.log("Potion Ceated")
   } else {
       console.log("no igredients")

}
  const inventory = uiStack.find(ui => ui instanceof Inventory);
if (inventory) {
    inventory.refresh();
}
secondLvl=alchemylvl

if(firstLvl!=secondLvl){
  
  const nextLvl = new TextMessage({
      text:  "Congratulations you are now level "+alchemylvl+" in alchemy",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
 allowLvlText = true
}
if(firstLvl!=secondLvl && secondLvl==5){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer Vinho",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==10){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer o Chá da Tranquilidade",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==15){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer a Poção da Força",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==20){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer a Poção da Sabedoria",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==30){
  const nextLvl = new TextMessage({
      text:  "Agora você pode acessar a Tenda",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==40){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer a Poção da Riqueza",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==50){
  const nextLvl = new TextMessage({
      text:  "Agora você pode acessar a Igreja",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
}

function makeCalmTea(){
  firstLvl=alchemylvl
  selectedItems.forEach((object) => {
    
    if (object.id === 'folha') {
        hasIngredient1 = true;
        console.log("fruto found")
    }
  if (object.id === 'panela') {
       hasIngredient2 = true;
       console.log("bottle found")
   }
})

if (hasIngredient1 == true && hasIngredient2 == true) {

   let removedOnefolha = false;

  
inv = inv.filter(object => {
  if (object.id === "folha" && !removedOnefolha) {
    removedOnefolha = true;
    return false; // This will remove the first occurrence of "panela"
  }
  return true; // Keep all other items in the array
});

 let removedOnepanela = false;

  
inv = inv.filter(object => {
  if (object.id === "panela" && !removedOnepanela) {
    removedOnepanela = true;
    return false; // This will remove the first occurrence of "panela"
  }
  return true; // Keep all other items in the array
});


   inv.push(new CháTranquilidadeRaw())
   updateAlchemyxp(25)
   showFloatText("+25 Xp de Alquimia", 400, 100, "rgb(97, 218, 75)");
   console.log("+25 Xp")
    updateStamina(-15)
        console.log("-15 de Stamina")
        showFloatText("-15 de Stamina", 100, 100, "white");
   console.log("Potion Ceated")
   } else {
       console.log("no igredients")

}
  const inventory = uiStack.find(ui => ui instanceof Inventory);
if (inventory) {
    inventory.refresh();
}
secondLvl=alchemylvl

if(firstLvl!=secondLvl){
  
  const nextLvl = new TextMessage({
      text:  "Congratulations you are now level "+alchemylvl+" in alchemy",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
 allowLvlText = true
}
if(firstLvl!=secondLvl && secondLvl==5){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer Vinho",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==10){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer o Chá da Tranquilidade",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==15){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer a Poção da Força",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==20){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer a Poção da Sabedoria",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==30){
  const nextLvl = new TextMessage({
      text:  "Agora você pode acessar a Tenda",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==40){
  const nextLvl = new TextMessage({
      text:  "Agora você pode fazer a Poção da Riqueza",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
if(firstLvl!=secondLvl && secondLvl==50){
  const nextLvl = new TextMessage({
      text:  "Agora você pode acessar a Igreja",
      onComplete: () => resolve()
  })
  nextLvl.init(document.querySelector(".game-container"))
}
}