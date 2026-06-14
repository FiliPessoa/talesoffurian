class TextMessage{
     constructor(config) {
    this.text = config.text;
    this.onComplete = config.onComplete;
    this.cutsceneMode = config.cutsceneMode || false;
     this.element = null;
    
  }
       
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("TextMessage");

        this.element.innerHTML = `
  <div class="TextMessage">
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

    }
  getText() {
  console.log("userId dentro getText:", window.userId);
  return typeof this.text === "function"
    ? this.text()
    : this.text;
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

class TextMessagesMedium{
     constructor(config) {
    this.text = config.text;
    this.text2 = config.text2
    this.currentText = this.text;
    this.onComplete = config.onComplete;
    this.cutsceneMode = config.cutsceneMode || false;
     this.element = null;
    
  }
       
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("TextBox");

        this.element.innerHTML = `
  <div class="TextBox">
    <p class="TextMessage_p"></p>
  </div>
   <button class="TextMessage_button">译</button>
`;


    this.textElement = this.element.querySelector(".TextMessage_p");
this.textElement.innerText = this.getText();


        this.element.querySelector("button").addEventListener("click", () => {
            this.currentText =
    this.currentText === this.text
      ? this.text2
      : this.text;

  this.textElement.innerText = this.currentText;

  this.textElement.style.fontSize =
    this.currentText === this.text2
      ? "14px"
      : "25px";
        });


    
        

         this.actionListener = new KeyPressListener("Enter", () => {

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

class TextMessage2{
     constructor(config) {
    this.text = config.text;
    this.onComplete = config.onComplete;
    this.cutsceneMode = config.cutsceneMode || false;
     this.element = null;
    
  }
       
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("TextMessage");

        this.element.innerHTML = `
  <div class="TextMessage">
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

    }
  getText() {
  console.log("userId dentro getText:", window.userId);
  return typeof this.text === "function"
    ? this.text()
    : this.text;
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
           while (uiStack.length > 0) {
        const ui = uiStack.pop();
        if (ui && typeof ui.done === "function") {
            ui.done();
        }
    }


  
        this.createElement();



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