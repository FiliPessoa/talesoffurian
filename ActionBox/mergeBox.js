let mergeBox = null;
let selectedItems = [];
function selectedItemsReset(){
    selectedItems = []
}

class MergeBox{
    constructor({ object1,object2,id1,src1,id2,src2,id3,src3,text, onComplete}) {
        this.object1 = object1;
        this.object2 = object2;
        this.id1 = id1;
        this.src1 = src1;
        this.id2 = id2;
        this.src2 = src2;
        this.id3 = id3;
        this.src3 = src3;
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
        this.hotkey = "Misturar (U)";
    }
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("TextMessage");

        this.element.innerHTML = (`
     <div class="quadro"> <div class="imagem"onclick="openSelection1Inv()">
     <img width="120" height="120" id='${this.id1}' src='${this.src1}' alt=""onclick="openSelection1Inv()" >
            </div></div>
     </div>
    
            <div class="quadro3"> <div class="imagem3"onclick="openSelection2Inv()">
            <img width="120" height="120" id='${this.id2}' src='${this.src2}' alt=""onclick="openSelection2Inv()" >
            </div></div>

            <div class="mergeinventory"> 
            <p class="TextMessage_p">${this.text}</p>
            <button class="misturar">Misturar</button>
            <button class="voltar">Voltar</button></div>
            <div class="quadro2"> <div class="imagem2">
            <img width="120" height="120" id='${this.id3}' src='${this.src3}' alt="">
            </div>
        `)

         while (uiStack.length > 0) {
        const ui = uiStack.pop();
        if (ui && typeof ui.done === "function") {
            ui.done();
        }
    }

        this.element.querySelector(".voltar").addEventListener("click", () => {
           if (getTopUI() !== this) return;
    this.done();
            selectedItems = []
        });

        this.element.querySelector(".misturar").addEventListener("click", () => {
            misturar()
        });
       
        this.enterListener = new KeyPressListener("Enter", () => {
            if (getTopUI() !== this) return;
    this.done();
           selectedItems = []
        })
        this.lListener = new KeyPressListener("KeyL", () => {
             if (getTopUI() !== this) return;
    this.done();
            selectedItems = []
            // const firstItem = this.object1
            // inv.push(new firstItem)
         })
         this.uListener = new KeyPressListener("KeyU", () => {
            misturar()
         })

         

    }

updateSlot1(item) {
    this.id1 = item.id;
    this.src1 = item.src;

    const img = this.element.querySelector(".imagem img");

    img.id = this.id1;
    img.src = this.src1;
}

updateSlot2(item) {
    this.id2 = item.id;
    this.src2 = item.src;

    const img = this.element.querySelector(".imagem3 img");

    img.id = this.id2;
    img.src = this.src2;
}

updateSlot3(item) {
    this.id3 = item.id;
    this.src3 = item.src;

    if (!this.element) return; // segurança

    const img = this.element.querySelector(".imagem2 img");

    if (!img) return; // evita erro null

    img.id = this.id3;
    img.src = this.src3;
}

confirm(){
    misturar()
}

done() {
    if (!this.element) return;

    if (this.enterListener) this.enterListener.unbind();
    if (this.lListener) this.lListener.unbind();

    this.element.remove();
    this.element = null;

    removeUI(this);

    // ⭐⭐⭐ ESSENCIAL
    if (mergeBox === this) {
        mergeBox = null;
    }

    if (this.onComplete) this.onComplete();
      if(quest2Progress4==true && quest2Progress5==false){
      const quest1 = new QuestFazerPife({})
                      quest1.init( document.querySelector(".game-container"));
                    
    }
  
}


    init(container) {
        this.createElement();
        container.appendChild(this.element)
         pushUI(this);
acccct.textContent = `${this.hotkey}`;
     
    }
}





function openSelection1Inv() { 
    const invToMerge1 = new InventoryToMerge1({

        onComplete: () => console.log('closed')
    });

    invToMerge1.init(document.querySelector(".game-container"));
}
function openSelection2Inv() { 
    const invToMerge2 = new InventoryToMerge2({

        onComplete: () => console.log('closed')
    });

    invToMerge2.init(document.querySelector(".game-container"));
}


 let allowLvlText = false
function misturar(){
    allowLvlText = false
// console.log(selectedItems[1].id)

// let randomNum = Math.floor(Math.random() * 2);

// Logic to fail two out of three times
// console.log(randomNum)
// if (randomNum == 1) {
//     console.log("Action failed.");
//     selectedItemsReset()
//     const inventory = new MergeBox({
  
//         onComplete: () => console.log('closed')
//     });
//     inventory.init(document.querySelector(".game-container"));
//        updateStamina(-15)
//        console.log("-15 de Stamina")
// } else {

    if (stamina<0){
          for (let i = uiStack.length - 1; i >= 0; i--) {
    if (uiStack[i] instanceof MergeBox) {
        uiStack[i].done();
    }}
      const nextLvl = new TextMessage({
        text:  "Sem Stamina, Coma Alguma Coisa",
        onComplete: () => resolve()
        
    })
    nextLvl.init(document.querySelector(".game-container"))
    
   }else{
    if (
  (selectedItems[0].id === 'garrafa' || selectedItems[1].id === 'garrafa') &&
  (selectedItems[0].id === 'fruto1' || selectedItems[1].id === 'fruto1')
) {
        prepareCider()
        selectedItemsReset()
     
        if(quest3Progress3==true && quest3Progress4==false){
            quest3Progress4 = true
            console.log(quest3Progress4)
            localStorage.setItem('quest3Progress4', quest3Progress4);

              const quest1 = new QuestIntroduçãoAlquimia({})
                      quest1.init( document.querySelector(".game-container"));
        }

          for (let i = uiStack.length - 1; i >= 0; i--) {
    if (uiStack[i] instanceof MergeBox) {
        uiStack[i].done();
    }

    if(mission3Complete==true){
        if(allowLvlText==false){
      const inv = new Inventory({

        onComplete: () => console.log('closed')
    });
  
    inv.init(document.querySelector(".game-container"));
    }}
  saveInventory() 
  allowLvlText==false
}     
     }
      if (
  (selectedItems[0].id === 'garrafa' || selectedItems[1].id === 'garrafa') &&
  (selectedItems[0].id === 'fruto3' || selectedItems[1].id === 'fruto3')
) {
    if(alchemylvl<=4){
     const nextLvl = new TextMessage({
        text:  "Você não tem lvl para fazer Vinho",
        onComplete: () => resolve()
    })
    nextLvl.init(document.querySelector(".game-container"))
    console.log("sem lvl")
    return
}else{
        prepareWine()
        selectedItemsReset()
          for (let i = uiStack.length - 1; i >= 0; i--) {
    if (uiStack[i] instanceof MergeBox) {
        uiStack[i].done();
    }
  if(allowLvlText==false){
          const inv = new Inventory({

        onComplete: () => console.log('closed')
    });
 
    inv.init(document.querySelector(".game-container"));
          }
          allowLvlText=false
     saveInventory() 
}
     }}
    if (
  (selectedItems[0].id === 'vergalhaoquente' || selectedItems[1].id === 'vergalhaoquente') &&
  (selectedItems[0].id === 'bambu' || selectedItems[1].id === 'bambu')
) {
        makePife()
        selectedItemsReset()
          for (let i = uiStack.length - 1; i >= 0; i--) {
    if (uiStack[i] instanceof MergeBox) {
        uiStack[i].done();
    }

    saveInventory() 
         if(quest2Progress4==true && quest2Progress5==false){
            return
       }
         if(allowLvlText==false){
        const inv = new Inventory({

        onComplete: () => console.log('closed')
    });
    inv.init(document.querySelector(".game-container"));
}
allowLvlText=false
}
     } 
     if (
  (selectedItems[0].id === 'vergalhao' || selectedItems[1].id === 'vergalhao') &&
  (selectedItems[0].id === 'bambu' || selectedItems[1].id === 'bambu')
) {
 const nextLvl = new TextMessage({
        text:  "Esquentar Vergalhão",
        onComplete: () => resolve()
    })
    nextLvl.init(document.querySelector(".game-container"))
    for (let i = uiStack.length - 1; i >= 0; i--) {
    if (uiStack[i] instanceof MergeBox) {
        uiStack[i].done();
    }}
}
       if (
  (selectedItems[0].id === 'panela' || selectedItems[1].id === 'panela') &&
  (selectedItems[0].id === 'casca' || selectedItems[1].id === 'casca')
) 
    {
        if(alchemylvl<=14){
     const nextLvl = new TextMessage({
        text:  "Você não tem lvl para fazer Poção de Força",
        onComplete: () => resolve()
    })
    nextLvl.init(document.querySelector(".game-container"))
    console.log("sem lvl")
   for (let i = uiStack.length - 1; i >= 0; i--) {
    if (uiStack[i] instanceof MergeBox) {
        uiStack[i].done();
    }}
    return
}else{
        makeStrenghtPotion()
        selectedItemsReset()
          for (let i = uiStack.length - 1; i >= 0; i--) {
    if (uiStack[i] instanceof MergeBox) {
        uiStack[i].done();
    }}

      if(allowLvlText==false){
          const inv = new Inventory({

        onComplete: () => console.log('closed')
    });

    inv.init(document.querySelector(".game-container"));
      }
      allowLvlText=false
      saveInventory() 

}
}
        if (
  (selectedItems[0].id === 'panela' || selectedItems[1].id === 'panela') &&
  (selectedItems[0].id === 'flor' || selectedItems[1].id === 'flor')
) {
     if(alchemylvl<=20){
     const nextLvl = new TextMessage({
        text:  "Você não tem lvl para fazer Poção de sabedoria",
        onComplete: () => resolve()
    })
    nextLvl.init(document.querySelector(".game-container"))
    console.log("sem lvl")
      for (let i = uiStack.length - 1; i >= 0; i--) {
    if (uiStack[i] instanceof MergeBox) {
        uiStack[i].done();
    }}
    return
}else{
        makeWisePotion()
        selectedItemsReset()
          for (let i = uiStack.length - 1; i >= 0; i--) {
    if (uiStack[i] instanceof MergeBox) {
        uiStack[i].done();
    }}
      if(allowLvlText==false){
          const inv = new Inventory({

        onComplete: () => console.log('closed')
    });

    inv.init(document.querySelector(".game-container"));
      }
        saveInventory() 
        allowLvlText=false
     }}
         if (
  (selectedItems[0].id === 'panela' || selectedItems[1].id === 'panela') &&
  (selectedItems[0].id === 'fruto2' || selectedItems[1].id === 'fruto2')
) {
    if(alchemylvl<=40){
     const nextLvl = new TextMessage({
        text:  "Você não tem lvl para fazer Poção de riqueza",
        onComplete: () => resolve()
    })
    nextLvl.init(document.querySelector(".game-container"))
    console.log("sem lvl")
    for (let i = uiStack.length - 1; i >= 0; i--) {
    if (uiStack[i] instanceof MergeBox) {
        uiStack[i].done();
    }}
    return
}else{
        makeWealthPotion()
        selectedItemsReset()
          for (let i = uiStack.length - 1; i >= 0; i--) {
    if (uiStack[i] instanceof MergeBox) {
        uiStack[i].done();
    }
      if(allowLvlText==false){
          const inv = new Inventory({

        onComplete: () => console.log('closed')
    });
  
    inv.init(document.querySelector(".game-container"));
}
saveInventory() 
allowLvlText=false
}
     }}
       if (
  (selectedItems[0].id === 'panela' || selectedItems[1].id === 'panela') &&
  (selectedItems[0].id === 'folha' || selectedItems[1].id === 'folha')
) {
    if(alchemylvl<=10){
     const nextLvl = new TextMessage({
        text:  "Você não tem lvl para fazer chá",
        onComplete: () => resolve()
    })
    nextLvl.init(document.querySelector(".game-container"))
    console.log("sem lvl")
     for (let i = uiStack.length - 1; i >= 0; i--) {
    if (uiStack[i] instanceof MergeBox) {
        uiStack[i].done();
    }}
    return
}else{
        makeCalmTea()
        selectedItemsReset()
          for (let i = uiStack.length - 1; i >= 0; i--) {
    if (uiStack[i] instanceof MergeBox) {
        uiStack[i].done();
    }
     if(allowLvlText==false){
          const inv = new Inventory({

        onComplete: () => console.log('closed')
    });

    inv.init(document.querySelector(".game-container"));
}
  saveInventory() 
  allowLvlText=false
          }
     }}

    
     else{
     
         const nextLvl = new TextMessage({
        text:  "estes itens não se misturam",
        onComplete: () => resolve()
    })
    nextLvl.init(document.querySelector(".game-container"))
    
     }
            
// }

    }  

}
