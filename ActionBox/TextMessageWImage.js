class TextMessageWImage{
     constructor(config) {
    this.text = config.text;
    this.src = config.src;
    this.onComplete = config.onComplete;
    this.cutsceneMode = config.cutsceneMode || false;
     this.element = null;
    this.hotkey = "Pular (P)";
  }
       
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("TextMessage2");

        this.element.innerHTML = `
  <div class="TextMessage2">
   <div class="TextMessageFrame">
   <div class="TextMessageFoto">
            <img width="122" height="122" id="randomImage" src='${this.src}'  alt=""></div></div>
    <p class="TextMessage_p"></p>
  </div>
   <button class="TextMessage_button">Next</button>
`;


    this.textElement = this.element.querySelector(".TextMessage_p");
this.textElement.innerText = this.getText();


        this.element.querySelector("button").addEventListener("click", () => {
          // modo normal → precisa ser topo da stack
  if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
        });


    
        

         this.actionListener = new KeyPressListener("Enter", () => {

  // modo normal → precisa ser topo da stack
  if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
});
  this.actionListener = new KeyPressListener("KeyP", () => {

  // modo normal → precisa ser topo da stack
  if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
});

    }
  getText() {
  console.log("userId dentro getText:", window.userId);
  return typeof this.text === "function"
    ? this.text()
    : this.text;
}

  confirm(){
         // modo normal → precisa ser topo da stack
  if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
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

    stopFloatHelp("skipText")

   // console.log("STACK:", uiStack.map(ui => ui.constructor.name));
      
}
 
 

    init(container) {
      


  
        this.createElement();

        acccct.textContent = `${this.hotkey}`;

        container.appendChild(this.element);
         if (!this.cutsceneMode) {
  pushUI(this);
}
const ozy = uiStack.find(ui => ui instanceof Inventory);
if (ozy) ozy.done();
const izy = uiStack.find(ui => ui instanceof BasicInfo);
if (izy) izy.done();
const ezy = uiStack.find(ui => ui instanceof MiniMap);
if (ezy) ezy.done();


    }
}