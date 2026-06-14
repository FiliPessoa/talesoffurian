class InventoryToMerge{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("InventoryPersonal");
        let imagesHtml = '';
        if (inv.length > 0) {
            for (let i = 0; i < inv.length; i++) {
                const itemList = inv[i];
             imagesHtml += `<img width="50" height="50" id="inventaryImage" src="${itemList.sprite.image.src}" alt="" onclick="selectItem('${i}')">\n`;
             }
        }
        
        this.element.innerHTML = imagesHtml;
        
    
     
        this.actionListener = new KeyPressListener("Enter", () => {
           this.actionListener.unbind();
           this.done();
        })
      
          
   
      }
    done() {
        this.element.remove();
        this.onComplete();


    }
 

    init(container) {
        this.createElement();
        container.appendChild(this.element)
       
    }
}

class InventoryToMerge1{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("InventoryPersonal");
        let imagesHtml = '';
        if (inv.length > 0) {
            for (let i = 0; i < inv.length; i++) {
                const itemList = inv[i];
             imagesHtml += `<img width="50" height="50" id="inventaryImage" src="${itemList.sprite.image.src}" alt="" onclick="selectItem1('${i}')">\n`;
             }
        }
        
        this.element.innerHTML = imagesHtml;
        
    
     
        this.actionListener = new KeyPressListener("Enter", () => {
           if (getTopUI() !== this) return;
    this.done();
        })
      
          
   
      }
   done() {
    // 🔒 evita rodar duas vezes
    if (!this.element) return;

    // 🔥 desbind dos listeners
    if (this.enterListener) this.enterListener.unbind();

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
        container.appendChild(this.element)
        pushUI(this);
    }
}

class InventoryToMerge2{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("InventoryPersonal");
        let imagesHtml = '';
        if (inv.length > 0) {
            for (let i = 0; i < inv.length; i++) {
                const itemList = inv[i];
             imagesHtml += `<img width="50" height="50" id="inventaryImage" src="${itemList.sprite.image.src}" alt="" onclick="selectItem2('${i}')">\n`;
             }
        }
        
        this.element.innerHTML = imagesHtml;
        
    
     
        this.actionListener = new KeyPressListener("Enter", () => {
           if (getTopUI() !== this) return;
    this.done();
        })
      
          
   
      }
   done() {
    // 🔒 evita rodar duas vezes
    if (!this.element) return;

    // 🔥 desbind dos listeners
    if (this.enterListener) this.enterListener.unbind();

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
        container.appendChild(this.element)
        pushUI(this);
    }
}


function selectItem1(index) {

    const obj = inv[index];

    selectedItems[0] = {
        object: obj,
        src: obj.sprite.image.src,
        id: obj.id
    };

    for (let i = uiStack.length - 1; i >= 0; i--) {
    if (uiStack[i] instanceof MergeBox) {
        uiStack[i].done();
    }
}
    // cria UMA vez
    if (!mergeBox || !mergeBox.element) {
    mergeBox = new MergeBox({
        id1: selectedItems[0].id,
        src1: selectedItems[0].src
    });

    mergeBox.init(document.querySelector(".game-container"));
} else {
    mergeBox.updateSlot1(selectedItems[0]);
}
  for (let i = uiStack.length - 1; i >= 0; i--) {
        if (uiStack[i] instanceof InventoryToMerge1) {
            uiStack[i].done();
        }
    }
    
}
function selectItem2(index) {

    const obj = inv[index];

    const item = {
        object: obj,
        src: obj.sprite.image.src,
        id: obj.id
    };


    // ✅ se não existe OU foi destruído
    if (!mergeBox || !mergeBox.element || !mergeBox.id1) {
        console.log("slot1 vazio → redirecionando");
        selectItem1(index);
        return;
    }

    // fluxo normal
    selectedItems[1] = item;

    mergeBox.updateSlot2(item);

    // remove InventoryToMerge2 da stack
    for (let i = uiStack.length - 1; i >= 0; i--) {
        if (uiStack[i] instanceof InventoryToMerge2) {
            uiStack[i].done();
        }
    }

    let resultado = null;

if (
  (selectedItems[0].id === 'vergalhaoquente' || selectedItems[1].id === 'vergalhaoquente') &&
  (selectedItems[0].id === 'bambu' || selectedItems[1].id === 'bambu')
) {
  resultado = new Pife();
  
  mergeBox.updateSlot3({
  object: resultado,
  id: resultado.id,
  src: resultado.sprite.image.src
});
}
 if (
  (selectedItems[0].id === 'garrafa' || selectedItems[1].id === 'garrafa') &&
  (selectedItems[0].id === 'fruto3' || selectedItems[1].id === 'fruto3')
) {
         resultado = new BottleWine();
  mergeBox.updateSlot3({
  object: resultado,
  id: resultado.id,
  src: resultado.sprite.image.src
    } ) 
}
 if (
  (selectedItems[0].id === 'garrafa' || selectedItems[1].id === 'garrafa') &&
  (selectedItems[0].id === 'fruto1' || selectedItems[1].id === 'fruto1')
) {
         resultado = new BottleCider();
  mergeBox.updateSlot3({
  object: resultado,
  id: resultado.id,
  src: resultado.sprite.image.src
    } ) 
}
if (
  (selectedItems[0].id === 'panela' || selectedItems[1].id === 'panela') &&
  (selectedItems[0].id === 'casca' || selectedItems[1].id === 'casca')
) {
  resultado = new PoçãoForçaRaw();
  
  mergeBox.updateSlot3({
  object: resultado,
  id: resultado.id,
  src: resultado.sprite.image.src
});

}
if (
  (selectedItems[0].id === 'panela' || selectedItems[1].id === 'panela') &&
  (selectedItems[0].id === 'fruto2' || selectedItems[1].id === 'fruto2')
) {
  resultado = new PoçãoRiquezaRaw();
  
  mergeBox.updateSlot3({
  object: resultado,
  id: resultado.id,
  src: resultado.sprite.image.src
});

}
if (
  (selectedItems[0].id === 'panela' || selectedItems[1].id === 'panela') &&
  (selectedItems[0].id === 'folha' || selectedItems[1].id === 'folha')
) {
  resultado = new CháTranquilidadeRaw();
  
  mergeBox.updateSlot3({
  object: resultado,
  id: resultado.id,
  src: resultado.sprite.image.src
});

}
if (
  (selectedItems[0].id === 'panela' || selectedItems[1].id === 'panela') &&
  (selectedItems[0].id === 'flor' || selectedItems[1].id === 'flor')
) {
  resultado = new PoçãoSabedoriaRaw();
  
  mergeBox.updateSlot3({
  object: resultado,
  id: resultado.id,
  src: resultado.sprite.image.src
});

}
}
 

function reOpenMergeBox1(item1) {
console.log(selectedItems[0].object)
    const invToMerge = new MergeBox({
        object1: item1.object,
        src1: item1.src,
        id1: item1.id,
        
        // Add other parameters as needed
        onComplete: () => console.log('closed')
    });
// console.log(object1)

    invToMerge.init(document.querySelector(".game-container"));
}

function reOpenMergeBox2(item2) {
console.log(selectedItems[1].object)
    const invToMerge = new MergeBox({
        object2: item2.object,
        src2: item2.src,
        id2: item2.id,
        
        // Add other parameters as needed
        onComplete: () => console.log('closed')
    });
// console.log(object1)

    invToMerge.init(document.querySelector(".game-container"));
}
