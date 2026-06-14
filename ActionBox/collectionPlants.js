

class CollectionPlant{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("Collection");
      
        this.element.innerHTML = `
       
  
        <div class=" collectionName" onclick="selectCollection(${0})"> Coleção de Plantas</div>
        <div class="collectionEstante">
            <div class="collectionFrame">
            <div class="fishFrame">
            
            <img width="80" height="80" id="randomImage" src="${hasi1c1 ? 'image/ingredients/fruto.png' : 'image/emptyCollection/fruto.png'}" alt="" onclick="addItemToCollection('fruto1')">
            </div>    
            <div class="collectionFrame">
            <div class="fishFrame">
                <img width="80" height="80" id="randomImage" src="${hasi2c1 ? 'image/ingredients/fruto3.png' : 'image/emptyCollection/fruto3.png'}" alt="" onclick="addItemToCollection('fruto3')">
            </div>  
            <div class="collectionFrame">
            <div class="fishFrame">
            <img width="80" height="80" id="randomImage" src="${hasi3c1 ? 'image/ingredients/folha.png' : 'image/emptyCollection/folha.png'}" alt="" onclick="addItemToCollection('folha')">
            </div>     
            <div class="collectionFrame">
            <div class="fishFrame">
            <img width="80" height="80" id="randomImage" src="${hasi4c1 ? 'image/ingredients/casca.png' : 'image/emptyCollection/casca.png'}" alt="" onclick="addItemToCollection('casca')">
            </div>  
            <div class="collectionFrame">
            <div class="fishFrame">
            <img width="80" height="80" id="randomImage" src="${hasi5c1 ? 'image/ingredients/fruto2.png' : 'image/emptyCollection/fruto2.png'}" alt="" onclick="addItemToCollection('fruto2')">
            </div>  
            <div class="collectionFrame">
            <div class="fishFrame">
            <img width="80" height="80" id="randomImage" src="${hasi6c1 ? 'image/ingredients/flor.png' : 'image/emptyCollection/flor.png'}" alt="" onclick="addItemToCollection('flor')">
            </div>  
               
        
        
        `;
        
     

  
     
        this.actionListener = new KeyPressListener("Enter", () => {

       if(quest4Progress1==false && mission4Complete == false){
           quest4Progress1 = true
 localStorage.setItem('quest4Progress1', quest4Progress1);
                      const quest1 = new QuestCompletarColeçãoDePlantas({})
                      quest1.init( document.querySelector(".game-container"));
                        const enu = uiStack.find(ui => ui instanceof CollectionPlant);
    if (enu) enu.done();
  if (eny) eny.done();
    const ony = uiStack.find(ui => ui instanceof TextMessageMinima);
    if (ony) ony.done();
  }
             if (getTopUI() !== this) return;
    this.done();
     
        })
      
          
   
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
          const enu = uiStack.find(ui => ui instanceof CollectionMenu);
    if (enu) enu.done();
        this.createElement();
        container.appendChild(this.element)
         pushUI(this);
    }
}


  

  