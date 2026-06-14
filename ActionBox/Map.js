class Map {
    constructor({ text, onComplete, markers, map}) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
        this.map = map
       
       
    this.markers = markers;
    }
    
    createElement() {
        let mapSource = "/image/maps/map.png"

        if(mapSource=="World"){
            mapSource = "/image/maps/map.png"
        }
        if (mapSource=="Galpao"){
            mapSource = "/image/maps/galpao.png"
        }
        
        
        
        this.element = document.createElement("div");
        this.element.classList.add("BigMap");
        this.element.innerHTML = `
             <img width="260" height="260" src=${mapSource}>
  <div class="markerLayer"></div>
        `;





        this.markerLayer = this.element.querySelector(".markerLayer");

         const eny = uiStack.find(ui => ui instanceof Map);
    if (eny) eny.done();
        
      
  this.markers.forEach(([x, y]) => {
console.log("creating marker at", x, y);
      const marker = document.createElement("div");
      marker.classList.add("mapMarker");

      marker.style.left = x + "px";
      marker.style.top  = y + "px";

     this.markerLayer.appendChild(marker);
    });
console.log("markerLayer children:", this.markerLayer.children.length);
 
    
        this.actionListener = new KeyPressListener("Enter", () => {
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
    this.createElement();
    container.appendChild(this.element);

    // remove foco atual (botão que abriu o mapa)
    document.activeElement?.blur();

    pushUI(this);
}
}

class TeletransporteMenu {
    constructor({ text, onComplete, markers, map}) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
        this.map = map
       
       
    this.markers = markers;
    }
    
    createElement() {
        let mapSource = "/image/maps/map.png"

        if(mapSource=="World"){
            mapSource = "/image/maps/map.png"
        }
        if (mapSource=="Galpao"){
            mapSource = "/image/maps/galpao.png"
        }
        if (mapSource=="Church"){
            mapSource = "/image/maps/church.png"
        }
        
        
        
        this.element = document.createElement("div");
        this.element.classList.add("CaixaCantante");
        this.element.innerHTML = `

<img width="120" height="120" class="mapBtn" data-map="Galpao" src="/image/maps/galpao.png">
<img width="120" height="120" class="mapBtn" data-map="World" src="/image/maps/map.png">
<img width="120" height="120" class="mapBtn" data-map="Church" src="/image/maps/church.png">
<img width="120" height="120" class="mapBtn" data-map="Tenda" src="/image/maps/tenda.png">
  
        `;

const SPAWNS = {
  World: { x: 29, y: 51 },
  Galpao: { x: 8, y: 25 },
  Church: { x: 8, y: 25 },
  Tenda: { x: 7, y: 17 }
};

const changeMap = (mapa) => {
  window.overworld.startMap(
    window.OverworldMaps[mapa],
    SPAWNS[mapa]
  );
};


this.element.querySelectorAll(".mapBtn").forEach(el => {
  el.addEventListener("click", () => {
    changeMap(el.dataset.map);
  });
   
});

         const eny = uiStack.find(ui => ui instanceof Map);
    if (eny) eny.done();
        
      
    
        this.actionListener = new KeyPressListener("Enter", () => {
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
    this.createElement();
    container.appendChild(this.element);

    // remove foco atual (botão que abriu o mapa)
    document.activeElement?.blur();

    pushUI(this);
}
}