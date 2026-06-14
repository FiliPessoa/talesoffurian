class QuestMenu{
     constructor(config) {
    this.text = config.text;
    this.onComplete = config.onComplete;
    this.cutsceneMode = config.cutsceneMode || false;
     this.element = null;
  }
       
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("QuestMenu");
      
      


const questlista1  = [`
   <div class="questWrapper"><button class="questList" id ="quest1"> Aprendendo a Pescar</button><button class="questTest1" id ="questTest1"></button></div>
   <div class="questWrapper"> <button class="questList" id ="quest3"> Introdução a Alquimia</button><button class="questTest1" id ="questTest3"></button></div>
   <div class="questWrapper"> <button class="questList" id ="quest2"> Criando Pifes</button><button class="questTest1" id ="questTest2"></button></div>
   <div class="questWrapper"> <button class="questList" id ="quest4"> Completar coleção das Plantas</button><button class="questTest1" id ="questTest4"></button></div>
   <div class="questWrapper"> <button class="questList" id ="quest5"> Comprar Violão</button><button class="questTest1" id ="questTest5"></button></div>
   <div class="questWrapper"> <button class="questList"> Criar Harmonia</button><button class="questTest"></button></div>
   <div class="questWrapper"> <button class="questList"> Criar Ritmo</button><button class="questTest"></button></div>
   <div class="questWrapper"> <button class="questList"> Criar Musica</button><button class="questTest"></button></div>
   <div class="questWrapper"> <button class="questList" id ="quest9"> Completar coleção de Pifes</button><button class="questTest1" id ="questTest9"></button></div>
   <div class="questWrapper"> <button class="questList" id ="quest10"> Completar coleção de Instrumentos</button><button class="questTest1" id ="questTest10"></button></div>
   <div class="questWrapper"> <button class="questList" id ="quest11"> Completar coleção de Peixes</button><button class="questTest1" id ="questTest11"></button></div>
   <div class="questWrapper"> <button class="questList" id ="quest12"> Completar coleção de Poções</button><button class="questTest1" id ="questTest12"></button></div>
   <div class="questWrapper"> <button class="questList"> Completar coleção de Cifras</button><button class="questTest"></button></div>
   <div class="questWrapper"> <button class="questList"> Completar coleção de Discos</button><button class="questTest"></button></div>
   <div class="questWrapper"> <button class="questList"> Encontrar todos os Tesouros</button><button class="questTest"></button></div>
   <div class="questWrapper"> <button class="questList" id ="quest16"> Atingir level 50 de Pesca</button><button class="questTest1" id ="questTest16"></button></div>
   <div class="questWrapper"> <button class="questList" id ="quest17"> Atingir level 50 de Alquimia</button><button class="questTest1" id ="questTest17"></button></div>
   <div class="questWrapper"> <button class="questList" id ="quest18"> Atingir level 50 de Musica</button><button class="questTest1" id ="questTest18"></button></div>
   <div class="questWrapper"> <button class="questList" id ="quest19"> Juntar 1 Milhão de Moedas</button><button class="questTest1" id ="questTest19"></button></div>
   <div class="questWrapper"> <button class="questList"> Fazer Uma Doação para Furian</button><button class="questTest"></button></div>

`
]


 //mission10Complete=false
  //      localStorage.setItem('mission10Complete', mission10Complete);


 this.element.innerHTML = questlista1;

  const button1 = this.element.querySelector("#questTest1");
  const button2 = this.element.querySelector("#questTest2");
  const button3 = this.element.querySelector("#questTest3");
  const button4 = this.element.querySelector("#questTest4");
  const button5 = this.element.querySelector("#questTest5");

  const button9 = this.element.querySelector("#questTest9");
  const button10 = this.element.querySelector("#questTest10");
  const button11 = this.element.querySelector("#questTest11");
  const button12 = this.element.querySelector("#questTest12");

  const button16 = this.element.querySelector("#questTest16");
  const button17 = this.element.querySelector("#questTest17");
  const button18 = this.element.querySelector("#questTest18");
  const button19 = this.element.querySelector("#questTest19");


if (mission1Complete==true) {
  button1.classList.add("active");
} else {
  button1.classList.remove("active");
}
if (mission2Complete==true) {
  button2.classList.add("active");
} else {
  button2.classList.remove("active");
}
if (mission3Complete==true) {
  button3.classList.add("active");
} else {
  button3.classList.remove("active");
}
if (mission4Complete==true) {
  button4.classList.add("active");
} else {
  button4.classList.remove("active");
}
if (mission5Complete==true) {
  button5.classList.add("active");
} else {
  button5.classList.remove("active");
}
if (mission9Complete==true) {
  button9.classList.add("active");
} else {
  button9.classList.remove("active");
}
if (mission10Complete==true) {
  button10.classList.add("active");
} else {
  button10.classList.remove("active");
}
if (mission11Complete==true) {
  button11.classList.add("active");
} else {
  button11.classList.remove("active");
}
if (mission12Complete==true) {
  button12.classList.add("active");
} else {
  button12.classList.remove("active");
}
if (mission16Complete==true) {
  button16.classList.add("active");
} else {
  button16.classList.remove("active");
}
if (mission17Complete==true) {
  button17.classList.add("active");
} else {
  button17.classList.remove("active");
}
if (mission18Complete==true) {
  button18.classList.add("active");
} else {
  button18.classList.remove("active");
}
if (mission19Complete==true) {
  button19.classList.add("active");
} else {
  button19.classList.remove("active");
}

 this.element.querySelector("#quest1").addEventListener("click", () => {
   if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
   const quest1 = new QuestAprendendoAPescar({})
       quest1.init( document.querySelector(".game-container"));
  })

  this.element.querySelector("#quest2").addEventListener("click", () => {
   if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
   const quest1 = new QuestFazerPife({})
       quest1.init( document.querySelector(".game-container"));
  })

 this.element.querySelector("#quest3").addEventListener("click", () => {
   if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
   const quest1 = new QuestIntroduçãoAlquimia({
   

            
      })
       quest1.init( document.querySelector(".game-container"));
  })

   this.element.querySelector("#quest4").addEventListener("click", () => {
   if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
   const quest1 = new QuestCompletarColeçãoDePlantas({
   

            
      })
       quest1.init( document.querySelector(".game-container"));
  })

   this.element.querySelector("#quest5").addEventListener("click", () => {
   if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
   const quest1 = new QuestComprarViolao({
   

            
      })
       quest1.init( document.querySelector(".game-container"));
  })

     this.element.querySelector("#quest9").addEventListener("click", () => {
   if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
   const quest1 = new QuestCompletarColeçãoDePifes({
   

            
      })
       quest1.init( document.querySelector(".game-container"));
  })
       this.element.querySelector("#quest10").addEventListener("click", () => {
   if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
   const quest1 = new QuestCompletarColeçãoDeInstrumentos({
   

            
      })
       quest1.init( document.querySelector(".game-container"));
  })
   this.element.querySelector("#quest11").addEventListener("click", () => {
   if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
   const quest1 = new QuestCompletarColeçãoDePeixes({
   

            
      })
       quest1.init( document.querySelector(".game-container"));
  })

     this.element.querySelector("#quest12").addEventListener("click", () => {
   if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
   const quest1 = new QuestCompletarColeçãoDePoçoes({
   

            
      })
       quest1.init( document.querySelector(".game-container"));
  })
     this.element.querySelector("#quest16").addEventListener("click", () => {
   if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
   const quest1 = new QuestLevel50Fishing({
   

            
      })
       quest1.init( document.querySelector(".game-container"));
  })
      this.element.querySelector("#quest17").addEventListener("click", () => {
   if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
   const quest1 = new QuestLevel50Alchemy({
   

            
      })
       quest1.init( document.querySelector(".game-container"));
  })
   this.element.querySelector("#quest18").addEventListener("click", () => {
   if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
   const quest1 = new QuestLevel50Music({
   

            
      })
       quest1.init( document.querySelector(".game-container"));
  })
    this.element.querySelector("#quest19").addEventListener("click", () => {
   if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
   const quest1 = new QuestJuntarMilhao({
   

            
      })
       quest1.init( document.querySelector(".game-container"));
  })

   this.element.querySelector("#questTest1").addEventListener("click", () => {
   if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
   const quest1 = new QuestAprendendoAPescar({})
       quest1.init( document.querySelector(".game-container"));
  })

  this.element.querySelector("#questTest2").addEventListener("click", () => {
   if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
   const quest1 = new QuestFazerPife({})
       quest1.init( document.querySelector(".game-container"));
  })

 this.element.querySelector("#questTest3").addEventListener("click", () => {
   if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
   const quest1 = new QuestIntroduçãoAlquimia({
   

            
      })
       quest1.init( document.querySelector(".game-container"));
  })

   this.element.querySelector("#questTest4").addEventListener("click", () => {
   if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
   const quest1 = new QuestCompletarColeçãoDePlantas({
            
      })
       quest1.init( document.querySelector(".game-container"));
  })

   this.element.querySelector("#questTest5").addEventListener("click", () => {
   if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
   const quest1 = new QuestComprarViolao({
   

            
      })
       quest1.init( document.querySelector(".game-container"));
  })
       
         this.actionListener = new KeyPressListener("Enter", () => {

  // modo normal → precisa ser topo da stack
  if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
});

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
    }
}





class QuestAprendendoAPescar{
     constructor(config) {
    this.text = config.text;
    this.onComplete = config.onComplete;
    this.cutsceneMode = config.cutsceneMode || false;
     this.element = null;
  }
       
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("QuestMenu");
const questMenu = document.querySelector('.QuestMenu');

 





const quest1DoPescador  = [`
        <h1><span class="span6">Aprendendo a Pescar</span></h1>
        
  <p> <span class="span1">Uma das fontes principais de comida aqui da ilha é o peixe, então vamos aprender a pescar</span></p>
  <p> <span class="span1">para pescar é preciso ter uma vara e isca, então vá pegar uma vara e 13 minhocas</span></p>


     <button class="quest_button" id="quest_button1"><span>- Vara (Ver Local)</span></button>
     <button class="quest_button" id="quest_button2"><span>- 13 Minhocas (Ver Local)</span></button>

`
]
const quest1DoPescador2  = [`
  <p> <span class="span2">Agora, com os itens no inventário, vá até um dos pontos de pesca e comece a pescaria.</span></p>
  <p> <span class="span2">para aprender de verdade vamos pescar até que acabem as iscas ou até que você gaste toda sua energia</span></p>
     <button class="quest_button" id="quest_button3"><span>Locais de Pesca</span></button>
     <p> <span class="span2">Para pescar use o botão de pesca ou a tecla "P" do teclado quando o menu de pesca aparecer.</span></p>
     

`
]

const quest1DoPescador3  = [`
  <p><span class="span3"> Com os peixes pescados, é hora de cozinhá-los</span></p>
  <p><span class="span3"> Para cozinhar o peixe chegue perto da fogueira</span></p>
  <p><span class="span3"> Quando o menu da fogueira abrir clique no quadrado em cima do fogo para selecionar o item e clique no fogo para cozinhar</span></p>
     <button class="quest_button" id="quest_button4"><span>Fogueiras no Mapa</span></button>

`
]

const quest1DoPescador4  = [`
  <p> <span class="span4">Agora coma os peixes cozidos para recuperar a energia gasta na pescaria</span></p>
  <p> <span class="span4">Para comer um peixe abra o Inventário apertando a tecla I, selecione o peixe e clique no botão use, ou na tecla U</span></p>
`
]
const quest1DoPescador5  = [`
  <p> <span class="span5">Parece que esses peixinhos não foram suficientes para recuperar toda a sua energia, vá até o arbusto das frutas vermelhas e coma as frutas até ficar de barriga cheia</span></p>
  <button class="quest_button" id="quest_button5"><span>Arbusto das Frutas Vermelhas</span></button>
`
]
  const quest1DoPescador6  = [`
  <h1>Missão Completa</h1>
  <p>      Parabéns!! como recompensa voce receberá 200 moedas</p>
       <div class="quadroWrapper"> <div class="quadro"> <div class="imagem">
     <img width="120" height="120" id="source" src='/image/peixe/moeda.png' alt="">
     </div></div>
   <div class="quadroWrapper2">
            <p class="TextMessage_p">200 Moedas</p> <button class="TextMessage1_button" id="take_button">Pegar</button> </div>
</div>
`
]



 this.element.innerHTML = quest1DoPescador;
  requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});

         window.temItem1 = false; // seu bool
           window.temItem2 = false; // seu bool

         

window.temItem1 = inv.some(object => object.id === "vara");

      const quantidadeDeMinhoca = inv.filter(object => object.id === "minhoca").length;
inv.filter(object => {
     if (quantidadeDeMinhoca ==13) { window.temItem2 = true; }
})
const button1 = this.element.querySelector("#quest_button1");



if (window.temItem1) {
  button1.classList.add("active");
} else {
  button1.classList.remove("active");
}

const button2 = this.element.querySelector("#quest_button2");



if (window.temItem2) {
  button2.classList.add("active");
} else {
  button2.classList.remove("active");
}

  

if(window.temItem1==true && window.temItem2==true){



  this.element.innerHTML = quest1DoPescador+quest1DoPescador2;
  requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
  

  const button1 = this.element.querySelector("#quest_button1");
  const button2 = this.element.querySelector("#quest_button2");
  button1.classList.add("active");
  button2.classList.add("active");
  
 const allSpans = [
  ...this.element.querySelectorAll('.span1'),
  
];

allSpans.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
});


   this.element.querySelector("#quest_button3").addEventListener("click", () => {
       const map = new Map({
        markers: [[120, 120],[120, 105],[150, 130],[189, 159]],  // pontos de pesca
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });
      
}


        this.element.querySelector("#quest_button1").addEventListener("click", () => {
       const map = new Map({
       // markers: [[120, 120],[120, 105],[150, 130],[189, 159]],  // pontos de pesca
       //  markers: [[90, 104]], // minhoca
       //  markers: [[65, 104]], // fruto vermelho
         markers: [[90, 120]], // vara
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });

          this.element.querySelector("#quest_button2").addEventListener("click", () => {
       const map = new Map({
       // markers: [[120, 120],[120, 105],[150, 130],[189, 159]],  // pontos de pesca
         markers: [[90, 104]], // minhoca
       //  markers: [[65, 104]], // fruto vermelho
       //  markers: [[90, 120]], // vara
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });

         
        




        
        if (quest1Progress1==true){
            this.element.innerHTML = quest1DoPescador+quest1DoPescador2+quest1DoPescador3;
             requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
 const button1 = this.element.querySelector("#quest_button1");
  const button2 = this.element.querySelector("#quest_button2");
   const button3 = this.element.querySelector("#quest_button3");
  button1.classList.add("active");
  button2.classList.add("active");
  button3.classList.add("active");

           const allSpans = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2')
  
];

allSpans.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
});
this.element.querySelector("#quest_button1").addEventListener("click", () => {
       const map = new Map({
       // markers: [[120, 120],[120, 105],[150, 130],[189, 159]],  // pontos de pesca
       //  markers: [[90, 104]], // minhoca
       //  markers: [[65, 104]], // fruto vermelho
         markers: [[90, 120]], // vara
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });
          this.element.querySelector("#quest_button2").addEventListener("click", () => {
       const map = new Map({
       // markers: [[120, 120],[120, 105],[150, 130],[189, 159]],  // pontos de pesca
         markers: [[90, 104]], // minhoca
       //  markers: [[65, 104]], // fruto vermelho
       //  markers: [[90, 120]], // vara
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });
          this.element.querySelector("#quest_button3").addEventListener("click", () => {
       const map = new Map({
        markers: [[120, 120],[120, 105],[150, 130],[189, 159]],  // pontos de pesca
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });
           this.element.querySelector("#quest_button4").addEventListener("click", () => {
       const map = new Map({
        markers: [[121, 135],[100, 250]],  // pontos de pesca
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });
      }
            if (quest1Progress2==true){
          this.element.innerHTML = quest1DoPescador+quest1DoPescador2+quest1DoPescador3+quest1DoPescador4;
           requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
 const button1 = this.element.querySelector("#quest_button1");
  const button2 = this.element.querySelector("#quest_button2");
   const button3 = this.element.querySelector("#quest_button3");
   const button4 = this.element.querySelector("#quest_button4");
  button1.classList.add("active");
  button2.classList.add("active");
  button3.classList.add("active");
  button4.classList.add("active");
    const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
  ...this.element.querySelectorAll('.span3')
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
});

          this.element.querySelector("#quest_button1").addEventListener("click", () => {
       const map = new Map({
       // markers: [[120, 120],[120, 105],[150, 130],[189, 159]],  // pontos de pesca
       //  markers: [[90, 104]], // minhoca
       //  markers: [[65, 104]], // fruto vermelho
         markers: [[90, 120]], // vara
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });
          this.element.querySelector("#quest_button2").addEventListener("click", () => {
       const map = new Map({
       // markers: [[120, 120],[120, 105],[150, 130],[189, 159]],  // pontos de pesca
         markers: [[90, 104]], // minhoca
       //  markers: [[65, 104]], // fruto vermelho
       //  markers: [[90, 120]], // vara
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });
          this.element.querySelector("#quest_button3").addEventListener("click", () => {
       const map = new Map({
        markers: [[120, 120],[120, 105],[150, 130],[189, 159]],  // pontos de pesca
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });
           this.element.querySelector("#quest_button4").addEventListener("click", () => {
       const map = new Map({
        markers: [[121, 135],[100, 250]],  // pontos de pesca
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });
        
        }

                if (quest1Progress3==true){
          this.element.innerHTML = quest1DoPescador+quest1DoPescador2+quest1DoPescador3+quest1DoPescador4+quest1DoPescador5;
 requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
 const button1 = this.element.querySelector("#quest_button1");
  const button2 = this.element.querySelector("#quest_button2");
   const button3 = this.element.querySelector("#quest_button3");
   const button4 = this.element.querySelector("#quest_button4");
  button1.classList.add("active");
  button2.classList.add("active");
  button3.classList.add("active");
  button4.classList.add("active");
          const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
  ...this.element.querySelectorAll('.span3'),
  ...this.element.querySelectorAll('.span4')
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
});
           this.element.querySelector("#quest_button1").addEventListener("click", () => {
       const map = new Map({
       // markers: [[120, 120],[120, 105],[150, 130],[189, 159]],  // pontos de pesca
       //  markers: [[90, 104]], // minhoca
       //  markers: [[65, 104]], // fruto vermelho
         markers: [[90, 120]], // vara
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });
          this.element.querySelector("#quest_button2").addEventListener("click", () => {
       const map = new Map({
       // markers: [[120, 120],[120, 105],[150, 130],[189, 159]],  // pontos de pesca
         markers: [[90, 104]], // minhoca
       //  markers: [[65, 104]], // fruto vermelho
       //  markers: [[90, 120]], // vara
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });
          this.element.querySelector("#quest_button3").addEventListener("click", () => {
       const map = new Map({
        markers: [[120, 120],[120, 105],[150, 130],[189, 159]],  // pontos de pesca
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });
           this.element.querySelector("#quest_button4").addEventListener("click", () => {
       const map = new Map({
        markers: [[121, 135],[100, 250]],  // pontos de pesca
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });
        this.element.querySelector("#quest_button5").addEventListener("click", () => {
       const map = new Map({
          markers: [[65, 104]], // fruto vermelho
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });
        }
            if (quest1Progress4==true){
              mission1Complete=true
              localStorage.setItem('mission1Complete', mission1Complete);
            
 this.element.innerHTML = quest1DoPescador6;
    addMoney(200)
    this.element.querySelector("#take_button").addEventListener("click", () => {
        if (!this.cutsceneMode && getTopUI() !== this) return;

  this.done();

     const invLoc = new Inventory({
            text: "",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));
        saveInventory()
    })
            }
quest1Progress4 = false
localStorage.setItem('quest1Progress4', quest1Progress4);
         if (quest1Progress1==true && quest1Progress2==true && quest1Progress3==true && quest1Progress4==false && mission1Complete==true){
          requestAnimationFrame(() => {
  this.element.scrollTop = 0;
});
        const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
  ...this.element.querySelectorAll('.span3'),
  ...this.element.querySelectorAll('.span5'),
  ...this.element.querySelectorAll('.span4'),
   ...this.element.querySelectorAll('.span6')
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
});}
         this.actionListener = new KeyPressListener("Enter", () => {

  // modo normal → precisa ser topo da stack
  if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
});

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


    if(window.progressFlag1==false && mission1Complete==true){
       window.progressFlag = false,
    window.progressFlag1 =  true
    runStory();
     localStorage.setItem('progressFlag1', window.progressFlag1);
     console.log(window.progressFlag1)
      }
   // console.log("STACK:", uiStack.map(ui => ui.constructor.name));


   stopFloatHelp("questPesca")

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

    }
}


class QuestCompletarColeçãoDePlantas{
     constructor(config) {
    this.text = config.text;
    this.onComplete = config.onComplete;
    this.cutsceneMode = config.cutsceneMode || false;
     this.element = null;
  }
       
    createElement() {
      
        quest4Progress1 = true
    
        this.element = document.createElement("div");
        this.element.classList.add("QuestMenu");
const questMenu = document.querySelector('.QuestMenu');




const quest4DoColecionadorDePlantas1  = [`
        <h1><span class="span6">Completar Coleção de Plantas</span></h1>
        
  <p> <span class="span1">Vamos Completar uma coleção e receber uma boa recompensa?</span></p>
  <p> <span class="span1">Aperte a tecla "C" para abrir as coleções e escolha a Coleção de Plantas.</span></p>

`
]
const quest4DoColecionadorDePlantas2  = [`
     <button class="quest_button" id="quest_button1"><span>- Fruta Vermelha</span></button>
     <button class="quest_button" id="quest_button2"><span>- Fruta Roxa </span></button>
     <button class="quest_button" id="quest_button3"><span>- Folha </span></button>
     <button class="quest_button" id="quest_button4"><span>- Casca </span></button>
     <button class="quest_button" id="quest_button5"><span>- Fruta Amarela </span></button>
     <button class="quest_button" id="quest_button6"><span>- Flor </span></button>

     <p> <span class="span1">Para completar a coleção de plantas é fácil, o que você precisa fazer é coletar cada planta e adicioná-las na Coleção</span></p>
     <p> <span class="span1">Para adicionar um item na coleção, primeiro tenha o item no inventário, com o item no inventário abra a coleção de plantas e clique na silhueta do item que você coletou</span></p>

`
]

 const quest4DoPescador3  = [`
  <h1>Missão Completa</h1>
  <p>      Parabéns!! como recompensa voce receberá 700 moedas</p>
       <div class="quadroWrapper"> <div class="quadro"> <div class="imagem">
     <img width="120" height="120" id="source" src='/image/peixe/moeda.png' alt="">
     </div></div>
   <div class="quadroWrapper2">
            <p class="TextMessage_p">700 Moedas</p> <button class="TextMessage1_button" id="take_button">Pegar</button> </div>
</div>
`
]


 this.element.innerHTML = quest4DoColecionadorDePlantas1;

 requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});



 if(quest4Progress1 == true){

   this.element.innerHTML = quest4DoColecionadorDePlantas1 + quest4DoColecionadorDePlantas2;
   requestAnimationFrame(() => {
  this.element.scrollTop = 220;
});
const button1 = this.element.querySelector("#quest_button1");
const button2 = this.element.querySelector("#quest_button2");
const button3 = this.element.querySelector("#quest_button3");
const button4 = this.element.querySelector("#quest_button4");
const button5 = this.element.querySelector("#quest_button5");
const button6 = this.element.querySelector("#quest_button6");



if (hasi1c1) {
  button1.classList.add("active");
} else {
  button1.classList.remove("active");
}
if (hasi2c1) {
  button2.classList.add("active");
} else {
  button2.classList.remove("active");
}
if (hasi3c1) {
  button3.classList.add("active");
} else {
  button3.classList.remove("active");
}
if (hasi4c1) {
  button4.classList.add("active");
} else {
  button4.classList.remove("active");
}
if (hasi5c1) {
  button5.classList.add("active");
} else {
  button5.classList.remove("active");
}
if (hasi6c1) {
  button6.classList.add("active");
} else {
  button6.classList.remove("active");
}



        this.element.querySelector("#quest_button1").addEventListener("click", () => {
       const map = new Map({
         markers: [[65, 104]],
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });

          this.element.querySelector("#quest_button2").addEventListener("click", () => {
       const map = new Map({
         markers: [[241, 93]],
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });

          this.element.querySelector("#quest_button3").addEventListener("click", () => {
       const map = new Map({
        markers: [[97, 154]], 
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });
         this.element.querySelector("#quest_button4").addEventListener("click", () => {
       const map = new Map({
        markers: [[162, 63]], 
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });
           this.element.querySelector("#quest_button5").addEventListener("click", () => {
       const map = new Map({
        markers: [[57, 171]],  
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });
        this.element.querySelector("#quest_button6").addEventListener("click", () => {
       const map = new Map({
        markers: [[122, 191]], 
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });
     
      }
      if (quest4Progress2==true){
        mission4Complete=true
        localStorage.setItem('mission4Complete', mission4Complete);
 this.element.innerHTML = quest4DoPescador3;
   addMoney(700)
     this.element.querySelector("#take_button").addEventListener("click", () => {
        if (!this.cutsceneMode && getTopUI() !== this) return;
  this.done();
   quest4Progress2 = false
    localStorage.setItem('quest4Progress2', quest4Progress2);
     const invLoc = new Inventory({
            text: "",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));
        saveInventory()
    })
    }
   
   
         if (quest4Progress1==true && quest4Progress2==false && mission4Complete==true){
 quest4Progress2 = false
    localStorage.setItem('quest4Progress2', quest4Progress2);
        const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
  ...this.element.querySelectorAll('.span3'),
  ...this.element.querySelectorAll('.span5'),
  ...this.element.querySelectorAll('.span4'),
   ...this.element.querySelectorAll('.span6')
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
});}
         this.actionListener = new KeyPressListener("Enter", () => {

  // modo normal → precisa ser topo da stack
  if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
});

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

    

   stopFloatHelp("questPlanta")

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

    }
}

class QuestIntroduçãoAlquimia{
     constructor(config) {
    this.text = config.text;
    this.onComplete = config.onComplete;
    this.cutsceneMode = config.cutsceneMode || false;
     this.element = null;
  }
       
    createElement() {
      
      
       
    
        this.element = document.createElement("div");
        this.element.classList.add("QuestMenu");
const questMenu = document.querySelector('.QuestMenu');



 //progressFlag2=false
 //localStorage.setItem('progressFlag2', progressFlag2);  



const quest3Alquimista  = [`
        <h1><span class="span7">Introdução a Alquimia</span></h1>
        
  <p> <span class="span1">Agora é hora de iniciar os estudos alquímicos</span></p>
  <p> <span class="span1">Para iniciar vamos aprender a fazer um suco de frutas vermelhas</span></p>
  <p> <span class="span1">Você precisa de uma fruta vermelha para fazer o suco</span></p>
  <button class="quest_button" id="quest_button"><span>Você já tem a fruta no inventário</span></button>
`
]

const quest3Alquimista1  = [`
  <p> <span class="span2">Precisaremos também de uma garrafa para preparar o suco. Tem uma garrafa dentro do galpão</span></p>
    <button class="quest_button" id="quest_button1"><span>Entrada do Galpão</span></button>
  <p> <span class="span2">Com a fruta em mãos vamos entrar no Galpão para pegar uma garrafa</span></p>
`
]

const quest3Alquimista2  = [`
     <p> <span class="span3">Ao entrar no Galpão vire a direita que você encontrará o um armario onde pode guardar suas coisas </span></p>
     <p> <span class="span3">ao abrir o armario vá clicando nos itens até que todos os itens tenham sido transferidos para o armário</span></p>
`
]

const quest3Alquimista3  = [`
     <p> <span class="span3">Ao entrar no Galpão você verá, à esquerda da sala, uma garrafa, em cima do gaveteiro</span></p>
      <button class="quest_button" id="quest_button2"><span>Pegue a Garrafa</span></button>
`
]

const quest3Alquimista4  = [`
     <p> <span class="span5">Agora você tem uma bebida mais energética do que a fruta em si</span></p>
     <p> <span class="span5">A medida que você for subindo de nivel alquimico você aprenderá a fazer poções que podem:</span></p>
     <p> <span class="span5">-Aumentar sua energia maxima</span></p>
     <p> <span class="span5">-Aumentar sua força para carregar mais itens no inventário</span></p>
     <p> <span class="span5">-Aumentar sua habilidade de evoluir mais rapido ganhando mais xp em suas ações</span></p>
     <p> <span class="span5">-Aumentar sua habilidade de negociar fazendo com que você consiga preços melhores nas suas compras e vendas</span></p>
     <p> <span class="span5">Para Finalizar essa missão beba a bebida para recuperar parte de sua energia</span></p>
`
]

const quest3Alquimista5  = [`
     <p> <span class="span4">Com os itens em mãos aperte a tecla "J" para abrir o menu de misturas </span></p>
     <p> <span class="span4">Depois clique em cada frame para selecionar uma garrafa e uma fruta e faça a mistura</span></p>
`
]

const quest3Alquimista6  = [`
     <p> <span class="span5">Agora você tem uma bebida um pouco mais energética do que a fruta em si</span></p>
     <p> <span class="span5">Para Finalizar essa missão beba a bebida para recuperar parte de sua energia</span></p>
`
]

 const quest3Alquimista7  = [`
  <h1>Missão Completa</h1>
  <p>      Parabéns!! como recompensa voce receberá 300 moedas</p>
       <div class="quadroWrapper"> <div class="quadro"> <div class="imagem">
     <img width="120" height="120" id="source" src='/image/peixe/moeda.png' alt="">
     </div></div>
   <div class="quadroWrapper2">
            <p class="TextMessage_p">300 Moedas</p> <button class="TextMessage1_button" id="take_button">Pegar</button> </div>
</div>
`
]
requestAnimationFrame(() => {
  this.element.scrollTop = 0;
});

 this.element.innerHTML = quest3Alquimista;


  //this.element.querySelector("#quest_button1").addEventListener("click", () => {
  //     const map = new Map({
     //    markers: [[76, 97]],
    //      onComplete: () => console.log('closed'),

            
  //    })
     //  map.init( document.querySelector(".game-container"));
     //   });
     const button0 = this.element.querySelector("#quest_button");

            let seteFrutas = inv.some(object => object.id === "fruto1");


 if (seteFrutas) {
  button0.classList.add("active");
   } else {
  button0.classList.remove("active");
   }

   if(seteFrutas==true && quest3Progress1==false){
    quest3Progress1=true
     localStorage.setItem('quest3Progress1', quest3Progress1);
    }


 if(quest3Progress1 == true){

   this.element.innerHTML = quest3Alquimista + quest3Alquimista1;
 requestAnimationFrame(() => {
  this.element.scrollTop = 0;
});
    

const button = this.element.querySelector("#quest_button");
button.classList.add("active");

this.element.querySelector("#quest_button1").addEventListener("click", () => {
       const map = new Map({
         markers: [[76, 97]],
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });

 }
      if (quest3Progress2==true){
   requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
 this.element.innerHTML = quest3Alquimista + quest3Alquimista1 + quest3Alquimista3;
 const button0 = this.element.querySelector("#quest_button");
  button0.classList.add("active"); 
 const button1 = this.element.querySelector("#quest_button1");
  button1.classList.add("active");

   const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
});
  
    }

    
    if (quest3Progress3==true){
  
 this.element.innerHTML = quest3Alquimista + quest3Alquimista1 + quest3Alquimista2 + quest3Alquimista3 + quest3Alquimista5;
  requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});   

const button0 = this.element.querySelector("#quest_button");
  button0.classList.add("active"); 
 const button1 = this.element.querySelector("#quest_button1");
  button1.classList.add("active");
   const button2 = this.element.querySelector("#quest_button2");
  button2.classList.add("active");


     const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
  ...this.element.querySelectorAll('.span3'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

    }

    if (quest3Progress4==true){
  
this.element.innerHTML = quest3Alquimista + quest3Alquimista1 + quest3Alquimista2 + quest3Alquimista3 + quest3Alquimista5 + quest3Alquimista6;
 requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
const button0 = this.element.querySelector("#quest_button");
  button0.classList.add("active"); 
 const button1 = this.element.querySelector("#quest_button1");
  button1.classList.add("active");
   const button2 = this.element.querySelector("#quest_button2");
  button2.classList.add("active");
   const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
  ...this.element.querySelectorAll('.span3'),
  ...this.element.querySelectorAll('.span4'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
}
console.log(quest3Progress5)

if (quest3Progress5==true){

              mission3Complete=true
                console.log(mission3Complete)
              localStorage.setItem('mission3Complete', mission3Complete);
 this.element.innerHTML = quest3Alquimista7;
   addMoney(300)
    this.element.querySelector("#take_button").addEventListener("click", () => {
        if (!this.cutsceneMode && getTopUI() !== this) return;

  this.done();

     const invLoc = new Inventory({
            text: "",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));
        saveInventory()
         quest3Progress5 = false
    localStorage.setItem('quest3Progress5', quest3Progress5);
    })

  

            }
      
            if(quest3Progress5 == false && mission3Complete == true){
              this.element.innerHTML = quest3Alquimista + quest3Alquimista1 + quest3Alquimista2 + quest3Alquimista3 + quest3Alquimista5 + quest3Alquimista6;
              const button0 = this.element.querySelector("#quest_button");
  button0.classList.add("active"); 
 const button1 = this.element.querySelector("#quest_button1");
  button1.classList.add("active");
   const button2 = this.element.querySelector("#quest_button2");
  button2.classList.add("active");
requestAnimationFrame(() => {
  this.element.scrollTop = 0;
});
              const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
  ...this.element.querySelectorAll('.span3'),
  ...this.element.querySelectorAll('.span4'),
  ...this.element.querySelectorAll('.span5'),
  ...this.element.querySelectorAll('.span6'),
  ...this.element.querySelectorAll('.span7'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
            }
   
 
         this.actionListener = new KeyPressListener("Enter", () => {

  // modo normal → precisa ser topo da stack
  if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
});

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

    console.log(window.progressFlag2)
    console.log(mission3Complete)
     



   stopFloatHelp("questAlquimia")
   // console.log("STACK:", uiStack.map(ui => ui.constructor.name));


   if(window.progressFlag2==false && mission3Complete==true){
    console.log("só pra ver se entrou")
       window.progressFlag = false,
        window.progressFlag1 = false,
    window.progressFlag2 =  true,
       localStorage.setItem('progressFlag2', window.progressFlag2);
    runStory();
  
  
      }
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

    }
}


class QuestComprarViolao{
     constructor(config) {
    this.text = config.text;
    this.onComplete = config.onComplete;
    this.cutsceneMode = config.cutsceneMode || false;
     this.element = null;
  }
       
    createElement() {
      
       
    
        this.element = document.createElement("div");
        this.element.classList.add("QuestMenu");
const questMenu = document.querySelector('.QuestMenu');

         
    //   quest5Progress2 = false
    //   localStorage.setItem('quest5Progress2', quest5Progress2);
    //   mission5Complete = false
    //   localStorage.setItem('mission5Complete', mission5Complete);
  

       
   let hasMoney = inv.some(object => object.id === "moeda");
    let hasStorageMoney = storage.some(object => object.id === "moeda");



    let storageMoney = hasStorageMoney ? storage.findIndex((storageObject) => storageObject.id === "moeda"):"";
    let invMoney = hasMoney ? inv.findIndex((invObject) => invObject.id === "moeda"): "";

    let moneyBank = storage[storageMoney]?.price || 0
    let moneyInv = inv[invMoney]?.price || 0

    //console.log(moneyBank)
     console.log(moneyBank)
    console.log(moneyInv)
    
    let totalMoney = moneyBank +moneyInv
    let oQFalta = 2000-totalMoney
    if(oQFalta<=0){
      oQFalta=0
    }

    let seraseRola = null
    if(totalMoney>2000){
      seraseRola=true
      if(mission5Complete==false){
      quest5Progress1 = true
      localStorage.setItem('quest5Progress1', quest5Progress1);
    }
    }
    if(totalMoney<2000){
      seraseRola=false
    }



const quest5Textprogress1  = [`
        <h1><span class="span6">Comprar Violão</span></h1>
        
  <p> <span class="span1">Que tal juntar um dinheiro para comprar o Violão?</span></p>
  <p> <span class="span1">Atualmente você tem ${totalMoney} Moedas</span></p>
  <p> <span class="span1">O preço do Violão é 2000 Moedas</span></p>
   <p> <span class="span1">Faltam ${oQFalta} Moedas</span></p>
   <p> <span class="span2">${seraseRola ? 'Você tem dinheiro para comprar o violão' : 'Você não tem dinheiro para comprar o violão'}</span></p>

`
]
const quest5Textprogress2  = [`
  <p> <span class="span3">Agora que vc tem dinheiro para comprar o vioão é só seguir o ponto no mapa</span></p>
     <button class="quest_button" id="quest_button1"><span>Loja do Violão</span></button>

`
]

 const quest5Textprogress3  = [`
  <h1>Missão Completa</h1>
  <p>      Parabéns!! como recompensa voce receberá 1000 moedas</p>
       <div class="quadroWrapper"> <div class="quadro"> <div class="imagem">
     <img width="120" height="120" id="source" src='/image/peixe/moeda.png' alt="">
     </div></div>
   <div class="quadroWrapper2">
            <p class="TextMessage_p">1000 Moedas</p> <button class="TextMessage1_button" id="take_button">Pegar</button> </div>
</div>
`
]



 requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
 if(totalMoney>2000){
      
        const allSpans1 = [
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
    }
    if(totalMoney<2000){
    
        const allSpans1 = [
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(255, 100, 100)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
    }

      this.element.innerHTML = quest5Textprogress1;

    if(quest5Progress1==true){
this.element.innerHTML = quest5Textprogress1 + quest5Textprogress2;
 requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
const button1 = this.element.querySelector("#quest_button1");


 if(totalMoney>2000){
      
        const allSpans1 = [
             ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
    }
    if(totalMoney<2000){
    
        const allSpans1 = [
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(255, 100, 100)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

quest5Progress1 = false
     localStorage.setItem('quest5Progress1', quest5Progress1);
    }
  this.element.querySelector("#quest_button1").addEventListener("click", () => {
       const map = new Map({
        markers: [[202, 111]],  // pontos de pesca
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });

    }

    if(quest5Progress2==true){
          mission5Complete=true
                console.log(mission5Complete)
              localStorage.setItem('mission5Complete', mission5Complete);
 this.element.innerHTML = quest5Textprogress3;
    addMoney(1000)
    this.element.querySelector("#take_button").addEventListener("click", () => {
        if (!this.cutsceneMode && getTopUI() !== this) return;

  this.done();

     const invLoc = new Inventory({
            text: "",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));
        saveInventory()
         quest5Progress2 = false
   localStorage.setItem('quest5Progress2', quest5Progress2);
    })


    }

     if(quest5Progress2 == false && mission5Complete == true){

       let hasMoney = inv.some(object => object.id === "moeda");
    let hasStorageMoney = storage.some(object => object.id === "moeda");



    let storageMoney = hasStorageMoney ? storage.findIndex((storageObject) => storageObject.id === "moeda"):"";
    let invMoney = hasMoney ? inv.findIndex((invObject) => invObject.id === "moeda"): "";

    let moneyBank = storage[storageMoney]?.price || 0
    let moneyInv = inv[invMoney]?.price || 0

    //console.log(moneyBank)
     console.log(moneyBank)
    console.log(moneyInv)
    
    let totalMoney = moneyBank +moneyInv

      this.element.innerHTML = quest5Textprogress1 + quest5Textprogress2;
requestAnimationFrame(() => {
  this.element.scrollTop = 0;
});
      const button2 = this.element.querySelector("#quest_button1");
button2.classList.add("active");

              const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
  ...this.element.querySelectorAll('.span3'),
  ...this.element.querySelectorAll('.span4'),
  ...this.element.querySelectorAll('.span5'),
  ...this.element.querySelectorAll('.span6'),
  ...this.element.querySelectorAll('.span7'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
            }

         this.actionListener = new KeyPressListener("Enter", () => {

  // modo normal → precisa ser topo da stack
  if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
});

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
   
    

   stopFloatHelp("questViolao")
     if(window.progressFlag4==false && mission5Complete==true){

       window.progressFlag = false,
        window.progressFlag1 = false,
         window.progressFlag2 = false,
          window.progressFlag3 = false,
           window.progressFlag4 = true,
       localStorage.setItem('progressFlag4', window.progressFlag4);
    runStory();
  
  
      }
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

    }
}


 var tomLetterQuest = 
        [
        "C",
        "C#",
        "D",
        "D#",
      "E",
        "F",
        "F#",
        "G",
        "G#",
        "A",
        "A#",
        "B",];
         var tomNameQuest = 
        [
        "Dó",
        "Dó#",
        "Ré",
        "Ré#",
      "Mi",
        "Fá",
        "Fá#",
        "Sol",
        "Sol#",
        "Lá",
        "Lá#",
        "Si",];
        let currentIndexQuest = 0;
         const length = tomNameQuest.length;
     const loopIndex = (i) => ((i % length) + length) % length;

class QuestFazerPife{
     constructor(config) {
    this.text = config.text;
    this.onComplete = config.onComplete;
    this.cutsceneMode = config.cutsceneMode || false;
     this.element = null;
  }
       
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("QuestMenu");
const questMenu = document.querySelector('.QuestMenu');

  
   
 //quest2Progress6=false
 //localStorage.setItem('quest2Progress6', quest2Progress6);
 //mission2Complete=false
 //localStorage.setItem('mission2Complete', mission2Complete);
// progressFlag3=false
 //localStorage.setItem('progressFlag3', progressFlag3);  



const quest1DoPifeiro  = [`
        <h1><span class="span6">Fazer Pifes</span></h1>
        
  <p> <span class="span1">Vamos aprender a fazer pifes</span></p>
  <p> <span class="span1">Antes se alimente para recuperar toda a energia e guarde as suas coisas no Armario para liberar espaço no inventário</span></p>


     <button class="quest_button" id="quest_button1"><span>Energia 100%</span></button>
     <button class="quest_button" id="quest_button2"><span>Esvaziar Inventário</span></button>
     <p> <span class="span1">Para guardar os itens do seu inventário você pode entrar no galpão e ir até o armario na direita da sala de entrada</span></p>
     <p> <span class="span1">Ao abrir o armário clique em cada item até que todos os itens estejam guardados no armário</span></p>

`
]
const quest1DoPifeiro2  = [`
  <p> <span class="span2">Devidamente alimentado e preparado vamos começar essa missão</span></p>
  <p> <span class="span2">Vá até a praia da fogueira, pegue um vergalhão de ferro e se aproxime da fogueira para aquecer o vergalhão</span></p>
  <button class="quest_button" id="quest_button3"><span>Praia da Fogueira</span></button>
  <button class="quest_button" id="quest_button4"><span>Aqueça o Vergalhão</span></button>
  <p> <span class="span2">Depois de aquecido o vergalhão consegue ser usado para fazer um inventário completo de pifes antes de precisar ser aquecido novamente</span></p>
     
`
]
const quest1DoPifeiro3  = [`
  <p> <span class="span3">Com o vergalhão aquecido vá até o bambuzal para colher os bambus</span></p>
  <button class="quest_button" id="quest_button5"><span>Bambuzal (Ver Local)</span></button>
  <p> <span class="span3">e pegue 13 bambus para completar o inventário</span></p>
  <button class="quest_button" id="quest_button6"><span>Pegar 13 Bambus</span></button>
  <p> <span class="span3">É importante ter muitos bambus no inventário pois alguns vão rachar ao ser furados, mas com o tempo, conforme vc for pegando o jeito eles vão rachar cada vez menos</span></p>
     
`
]

const quest1DoPifeiro4  = [`
  <p> <span class="span4">Para fazer o pife aperte a tecla "J" para abrir o menu de Misturas, selecione o vergalhão quente e o bambu e clique em misturar</span></p>
  <p> <span class="span4">Faça pifes até o vergalhão esfriar</span></p>
     
`
]

const quest1DoPifeiro5  = [`
  <p> <span class="span5">Você conseguiu fazer alguns pifes</span></p>
  <p> <span class="span5">Cada pife tem seu Tom, o tom é o parametro do som que define quais notas o pife tem, quais notas encaixam em uma música</span></p>
  <p> <span class="span5">as cores representam a posição das notas na escala maior</span></p>
  <button class="quest_button" id="less_button"><spanColor1><</span></button>
  <button class="quest_button" id="tom_button"><span> Tom ${tomLetterQuest[currentIndexQuest]} (${tomNameQuest[currentIndexQuest]})</span></button>
  <button class="quest_button" id="plus_button"><spanColor1>></span></button>
  <button class="quest_button" id="color_button1"><span class="spanColor1">Posição 1 - ${tomNameQuest[currentIndexQuest]}</span></button>
  <button class="quest_button" id="color_button2"><span class="spanColor2">Posição 2 - ${tomNameQuest[currentIndexQuest+2]}</span></button>
  <button class="quest_button" id="color_button3"><span class="spanColor3">Posição 3 - ${tomNameQuest[currentIndexQuest+4]}</span></button>
  <button class="quest_button" id="color_button4"><span class="spanColor4">Posição 4 - ${tomNameQuest[currentIndexQuest+5]}</span></button>
  <button class="quest_button" id="color_button5"><span class="spanColor5">Posição 5 - ${tomNameQuest[currentIndexQuest+7]}</span></button>
  <button class="quest_button" id="color_button6"><span class="spanColor6">Posição 6 - ${tomNameQuest[currentIndexQuest+9]}</span></button>
  <button class="quest_button" id="color_button7"><span class="spanColor7">Posição 7 - ${tomNameQuest[currentIndexQuest+11]}</span></button>
  <button class="quest_button" id="color_button8"><span class="spanColor1">Posição 8 - ${tomNameQuest[currentIndexQuest]}</span></button>
  <p> <span class="span5">Você não precisa saber de nada disso agora, o importante é sentir as cores</span></p>
  <p> <span class="span5">Se quiser saber mais, isso será explicado em mais detalhes na apostila da metodologia das cores</span></p>
  <p> <span class="span5">Vamos ver isso na prática tocando um pife. Para tocar o pife selecione ele no inventario e clique no botão "tocar"</span></p>
     
`
]
const quest1DoPifeiro6  = [`
  <p> <span class="span6">Para finalizar a missão vá até o barco que te trouxe para vender um pife.</span></p>
  <p> <span class="span6">O Marinheiro que te trouxe para a ilha é um comerciante que está sempre a procura de itens para comprar e vender em outros oceanos.</span></p>
     
`
]
  const quest1DoPifeiro7  = [`
  <h1>Missão Completa</h1>
  <p>      Parabéns!! como recompensa voce receberá 1000 moedas</p>
       <div class="quadroWrapper"> <div class="quadro"> <div class="imagem">
     <img width="120" height="120" id="source" src='/image/peixe/moeda.png' alt="">
     </div></div>
   <div class="quadroWrapper2">
            <p class="TextMessage_p">500 Moedas</p> <button class="TextMessage1_button" id="take_button">Pegar</button> </div>
</div>
`
]



 this.element.innerHTML = quest1DoPifeiro;
requestAnimationFrame(() => {
  this.element.scrollTop = 0;
});
           let staminaFull = false; // seu bool
           let emptyInv = false; // seu bool

           let invAmount = inv.length

   if(stamina>=1000){
    staminaFull = true;
   }
    if(invAmount==0){
    emptyInv = true;
   }

const button1 = this.element.querySelector("#quest_button1");



if (staminaFull) {
  button1.classList.add("active");
} else {
  button1.classList.remove("active");
}

const button2 = this.element.querySelector("#quest_button2");



if (emptyInv) {
  button2.classList.add("active");
} else {
  button2.classList.remove("active");
}




if(quest2Progress1==true){
   this.element.innerHTML = this.element.innerHTML = quest1DoPifeiro+quest1DoPifeiro2;
    requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
   

const button1 = this.element.querySelector("#quest_button1");

  button1.classList.add("active");


const button2 = this.element.querySelector("#quest_button2");

  button2.classList.add("active");

        const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})


  this.element.querySelector("#quest_button3").addEventListener("click", () => {
       const map = new Map({
          markers: [[121, 135]], // vara
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });


}


if(quest2Progress2 == true){
  this.element.innerHTML = this.element.innerHTML = quest1DoPifeiro+quest1DoPifeiro2+quest1DoPifeiro3;
 requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
  const button1 = this.element.querySelector("#quest_button1");
  const button2 = this.element.querySelector("#quest_button2");
  const button3 = this.element.querySelector("#quest_button3");
  const button4 = this.element.querySelector("#quest_button4");

  button1.classList.add("active");
  button2.classList.add("active");
  button3.classList.add("active");
  button4.classList.add("active");

        const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})


  this.element.querySelector("#quest_button5").addEventListener("click", () => {
       const map = new Map({
          markers: [[228, 120]], // vara
          onComplete: () => console.log('closed'),

            
      })
       map.init( document.querySelector(".game-container"));
        });

        const button6 = this.element.querySelector("#quest_button6");
        let temBambus = false

 const quantidadeDeBambu = inv.filter(object => object.id === "bambu").length;

     if (quantidadeDeBambu ==13) { temBambus = true; }


     console.log(temBambus)
if (temBambus) {
  button6.classList.add("active");
} else {
  button6.classList.remove("active");
}

}



if(quest2Progress3==true){
  this.element.innerHTML = this.element.innerHTML = quest1DoPifeiro+quest1DoPifeiro2+quest1DoPifeiro3+quest1DoPifeiro4;
 requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
    const button1 = this.element.querySelector("#quest_button1");
  const button2 = this.element.querySelector("#quest_button2");
  const button3 = this.element.querySelector("#quest_button3");
  const button4 = this.element.querySelector("#quest_button4");
  const button5 = this.element.querySelector("#quest_button5");
  const button6 = this.element.querySelector("#quest_button6");

  button1.classList.add("active");
  button2.classList.add("active");
  button3.classList.add("active");
  button4.classList.add("active");
  button5.classList.add("active");
  button6.classList.add("active");

        const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
  ...this.element.querySelectorAll('.span3'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})


}

if(quest2Progress4==true){
  this.element.innerHTML = this.element.innerHTML = quest1DoPifeiro+quest1DoPifeiro2+quest1DoPifeiro3+quest1DoPifeiro4+quest1DoPifeiro5;
 requestAnimationFrame(() => {
  this.element.scrollTop = 920;
});
  

    const button1 = this.element.querySelector("#quest_button1");
  const button2 = this.element.querySelector("#quest_button2");
  const button3 = this.element.querySelector("#quest_button3");
  const button4 = this.element.querySelector("#quest_button4");
  const button5 = this.element.querySelector("#quest_button5");
  const button6 = this.element.querySelector("#quest_button6");
  const tomButton = this.element.querySelector("#tom_button");
  const color1Button = this.element.querySelector("#color_button1");
  const color2Button = this.element.querySelector("#color_button2");
  const color3Button = this.element.querySelector("#color_button3");
  const color4Button = this.element.querySelector("#color_button4");
  const color5Button = this.element.querySelector("#color_button5");
  const color6Button = this.element.querySelector("#color_button6");
  const color7Button = this.element.querySelector("#color_button7");
  const color8Button = this.element.querySelector("#color_button8");

  button1.classList.add("active");
  button2.classList.add("active");
  button3.classList.add("active");
  button4.classList.add("active");
  button5.classList.add("active");
  button6.classList.add("active");

        const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
  ...this.element.querySelectorAll('.span3'),
  ...this.element.querySelectorAll('.span4'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

 const allSpansColor1 = [
  ...this.element.querySelectorAll('.spanColor1'),
];

allSpansColor1.forEach(span => {
  span.style.backgroundColor = "rgb(236, 216, 40)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

const allSpansColor2 = [
  ...this.element.querySelectorAll('.spanColor2'),
];

allSpansColor2.forEach(span => {
  span.style.backgroundColor = "rgb(246, 144, 19)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

const allSpansColor3 = [
  ...this.element.querySelectorAll('.spanColor3'),
];

allSpansColor3.forEach(span => {
  span.style.backgroundColor = "rgb(143, 85, 219)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

const allSpansColor4 = [
  ...this.element.querySelectorAll('.spanColor4'),
];

allSpansColor4.forEach(span => {
  span.style.backgroundColor = "rgb(44, 188, 75)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

const allSpansColor5 = [
  ...this.element.querySelectorAll('.spanColor5'),
];

allSpansColor5.forEach(span => {
  span.style.backgroundColor = "rgb(229, 63, 63)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

const allSpansColor6 = [
  ...this.element.querySelectorAll('.spanColor6'),
];

allSpansColor6.forEach(span => {
  span.style.backgroundColor = "rgb(34, 113, 216)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

const allSpansColor7 = [
  ...this.element.querySelectorAll('.spanColor7'),
];

allSpansColor7.forEach(span => {
  span.style.backgroundColor = "rgb(98, 217, 244)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

  this.element.querySelector("#less_button").addEventListener("click", () => {
    currentIndexQuest = (currentIndexQuest - 1 + tomLetterQuest.length) % tomLetterQuest.length;
         tomButton.textContent = `Tom ${tomLetterQuest[currentIndexQuest]} (${tomNameQuest[currentIndexQuest]})`;
         tomButton.style.backgroundColor = "rgba(255, 235, 59, 0.8)";
         color1Button.textContent = `Posição 1 - ${tomNameQuest[loopIndex(currentIndexQuest)]}`;
         color1Button.style.backgroundColor = "rgb(236, 216, 40)";
         color2Button.textContent = `Posição 2 - ${tomNameQuest[loopIndex(currentIndexQuest+2)]}`;
         color2Button.style.backgroundColor = "rgb(246, 144, 19)";
         color3Button.textContent = `Posição 3 - ${tomNameQuest[loopIndex(currentIndexQuest+4)]}`;
         color3Button.style.backgroundColor = "rgb(143, 85, 219)";
         color4Button.textContent = `Posição 4 - ${tomNameQuest[loopIndex(currentIndexQuest+5)]}`;
         color4Button.style.backgroundColor = "rgb(44, 188, 75)";
         color5Button.textContent = `Posição 5 - ${tomNameQuest[loopIndex(currentIndexQuest+7)]}`;
         color5Button.style.backgroundColor = "rgb(229, 63, 63)";
         color6Button.textContent = `Posição 6 - ${tomNameQuest[loopIndex(currentIndexQuest+9)]}`;
         color6Button.style.backgroundColor = "rgb(34, 113, 216)";
         color7Button.textContent = `Posição 7 - ${tomNameQuest[loopIndex(currentIndexQuest+11)]}`;
         color7Button.style.backgroundColor = "rgb(98, 217, 244)";
         color8Button.textContent = `Posição 8 - ${tomNameQuest[loopIndex(currentIndexQuest)]}`;
         color8Button.style.backgroundColor = "rgb(236, 216, 40)";
  })
  this.element.querySelector("#plus_button").addEventListener("click", () => {
    currentIndexQuest = (currentIndexQuest + 1 + tomLetterQuest.length) % tomLetterQuest.length;
         tomButton.textContent = `Tom ${tomLetterQuest[currentIndexQuest]} (${tomNameQuest[currentIndexQuest]})`;
         tomButton.style.backgroundColor = "rgba(255, 235, 59, 0.8)";
         color1Button.textContent = `Posição 1 - ${tomNameQuest[loopIndex(currentIndexQuest)]}`;
         color1Button.style.backgroundColor = "rgb(236, 216, 40)";
         color2Button.textContent = `Posição 2 - ${tomNameQuest[loopIndex(currentIndexQuest+2)]}`;
         color2Button.style.backgroundColor = "rgb(246, 144, 19)";
         color3Button.textContent = `Posição 3 - ${tomNameQuest[loopIndex(currentIndexQuest+4)]}`;
         color3Button.style.backgroundColor = "rgb(143, 85, 219)";
         color4Button.textContent = `Posição 4 - ${tomNameQuest[loopIndex(currentIndexQuest+5)]}`;
         color4Button.style.backgroundColor = "rgb(44, 188, 75)";
         color5Button.textContent = `Posição 5 - ${tomNameQuest[loopIndex(currentIndexQuest+7)]}`;
         color5Button.style.backgroundColor = "rgb(229, 63, 63)";
         color6Button.textContent = `Posição 6 - ${tomNameQuest[loopIndex(currentIndexQuest+9)]}`;
         color6Button.style.backgroundColor = "rgb(34, 113, 216)";
         color7Button.textContent = `Posição 7 - ${tomNameQuest[loopIndex(currentIndexQuest+11)]}`;
         color7Button.style.backgroundColor = "rgb(98, 217, 244)";
         color8Button.textContent = `Posição 8 - ${tomNameQuest[loopIndex(currentIndexQuest)]}`;
         color8Button.style.backgroundColor = "rgb(236, 216, 40)";
  })


}


if(quest2Progress5==true && mission2Complete ==false){
  this.element.innerHTML = this.element.innerHTML = quest1DoPifeiro+quest1DoPifeiro2+quest1DoPifeiro3+quest1DoPifeiro4+quest1DoPifeiro5+quest1DoPifeiro6;
 requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
  

    const button1 = this.element.querySelector("#quest_button1");
  const button2 = this.element.querySelector("#quest_button2");
  const button3 = this.element.querySelector("#quest_button3");
  const button4 = this.element.querySelector("#quest_button4");
  const button5 = this.element.querySelector("#quest_button5");
  const button6 = this.element.querySelector("#quest_button6");
  const tomButton = this.element.querySelector("#tom_button");
  const color1Button = this.element.querySelector("#color_button1");
  const color2Button = this.element.querySelector("#color_button2");
  const color3Button = this.element.querySelector("#color_button3");
  const color4Button = this.element.querySelector("#color_button4");
  const color5Button = this.element.querySelector("#color_button5");
  const color6Button = this.element.querySelector("#color_button6");
  const color7Button = this.element.querySelector("#color_button7");
  const color8Button = this.element.querySelector("#color_button8");

  button1.classList.add("active");
  button2.classList.add("active");
  button3.classList.add("active");
  button4.classList.add("active");
  button5.classList.add("active");
  button6.classList.add("active");

        const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
  ...this.element.querySelectorAll('.span3'),
  ...this.element.querySelectorAll('.span4'),
  ...this.element.querySelectorAll('.span5'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

 const allSpansColor1 = [
  ...this.element.querySelectorAll('.spanColor1'),
];

allSpansColor1.forEach(span => {
  span.style.backgroundColor = "rgb(236, 216, 40)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

const allSpansColor2 = [
  ...this.element.querySelectorAll('.spanColor2'),
];

allSpansColor2.forEach(span => {
  span.style.backgroundColor = "rgb(246, 144, 19)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

const allSpansColor3 = [
  ...this.element.querySelectorAll('.spanColor3'),
];

allSpansColor3.forEach(span => {
  span.style.backgroundColor = "rgb(143, 85, 219)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

const allSpansColor4 = [
  ...this.element.querySelectorAll('.spanColor4'),
];

allSpansColor4.forEach(span => {
  span.style.backgroundColor = "rgb(44, 188, 75)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

const allSpansColor5 = [
  ...this.element.querySelectorAll('.spanColor5'),
];

allSpansColor5.forEach(span => {
  span.style.backgroundColor = "rgb(229, 63, 63)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

const allSpansColor6 = [
  ...this.element.querySelectorAll('.spanColor6'),
];

allSpansColor6.forEach(span => {
  span.style.backgroundColor = "rgb(34, 113, 216)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

const allSpansColor7 = [
  ...this.element.querySelectorAll('.spanColor7'),
];

allSpansColor7.forEach(span => {
  span.style.backgroundColor = "rgb(98, 217, 244)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

  this.element.querySelector("#less_button").addEventListener("click", () => {
    currentIndexQuest = (currentIndexQuest - 1 + tomLetterQuest.length) % tomLetterQuest.length;
         tomButton.textContent = `Tom ${tomLetterQuest[currentIndexQuest]} (${tomNameQuest[currentIndexQuest]})`;
         tomButton.style.backgroundColor = "rgba(255, 235, 59, 0.8)";
         color1Button.textContent = `Posição 1 - ${tomNameQuest[loopIndex(currentIndexQuest)]}`;
         color1Button.style.backgroundColor = "rgb(236, 216, 40)";
         color2Button.textContent = `Posição 2 - ${tomNameQuest[loopIndex(currentIndexQuest+2)]}`;
         color2Button.style.backgroundColor = "rgb(246, 144, 19)";
         color3Button.textContent = `Posição 3 - ${tomNameQuest[loopIndex(currentIndexQuest+4)]}`;
         color3Button.style.backgroundColor = "rgb(143, 85, 219)";
         color4Button.textContent = `Posição 4 - ${tomNameQuest[loopIndex(currentIndexQuest+5)]}`;
         color4Button.style.backgroundColor = "rgb(44, 188, 75)";
         color5Button.textContent = `Posição 5 - ${tomNameQuest[loopIndex(currentIndexQuest+7)]}`;
         color5Button.style.backgroundColor = "rgb(229, 63, 63)";
         color6Button.textContent = `Posição 6 - ${tomNameQuest[loopIndex(currentIndexQuest+9)]}`;
         color6Button.style.backgroundColor = "rgb(34, 113, 216)";
         color7Button.textContent = `Posição 7 - ${tomNameQuest[loopIndex(currentIndexQuest+11)]}`;
         color7Button.style.backgroundColor = "rgb(98, 217, 244)";
         color8Button.textContent = `Posição 8 - ${tomNameQuest[loopIndex(currentIndexQuest)]}`;
         color8Button.style.backgroundColor = "rgb(236, 216, 40)";
  })
  this.element.querySelector("#plus_button").addEventListener("click", () => {
    currentIndexQuest = (currentIndexQuest + 1 + tomLetterQuest.length) % tomLetterQuest.length;
         tomButton.textContent = `Tom ${tomLetterQuest[currentIndexQuest]} (${tomNameQuest[currentIndexQuest]})`;
         tomButton.style.backgroundColor = "rgba(255, 235, 59, 0.8)";
         color1Button.textContent = `Posição 1 - ${tomNameQuest[loopIndex(currentIndexQuest)]}`;
         color1Button.style.backgroundColor = "rgb(236, 216, 40)";
         color2Button.textContent = `Posição 2 - ${tomNameQuest[loopIndex(currentIndexQuest+2)]}`;
         color2Button.style.backgroundColor = "rgb(246, 144, 19)";
         color3Button.textContent = `Posição 3 - ${tomNameQuest[loopIndex(currentIndexQuest+4)]}`;
         color3Button.style.backgroundColor = "rgb(143, 85, 219)";
         color4Button.textContent = `Posição 4 - ${tomNameQuest[loopIndex(currentIndexQuest+5)]}`;
         color4Button.style.backgroundColor = "rgb(44, 188, 75)";
         color5Button.textContent = `Posição 5 - ${tomNameQuest[loopIndex(currentIndexQuest+7)]}`;
         color5Button.style.backgroundColor = "rgb(229, 63, 63)";
         color6Button.textContent = `Posição 6 - ${tomNameQuest[loopIndex(currentIndexQuest+9)]}`;
         color6Button.style.backgroundColor = "rgb(34, 113, 216)";
         color7Button.textContent = `Posição 7 - ${tomNameQuest[loopIndex(currentIndexQuest+11)]}`;
         color7Button.style.backgroundColor = "rgb(98, 217, 244)";
         color8Button.textContent = `Posição 8 - ${tomNameQuest[loopIndex(currentIndexQuest)]}`;
         color8Button.style.backgroundColor = "rgb(236, 216, 40)";
  })
} 
////////////////////////////////////////////////////////

if (quest2Progress6==true){
              mission2Complete=true
             localStorage.setItem('mission2Complete', mission2Complete);
 this.element.innerHTML = quest1DoPifeiro7;
    addMoney(500)
    this.element.querySelector("#take_button").addEventListener("click", () => {
        if (!this.cutsceneMode && getTopUI() !== this) return;

  this.done();

     const invLoc = new Inventory({
            text: "",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));
        saveInventory()
        quest2Progress6=false
    localStorage.setItem('quest2Progress6', quest2Progress6);
    })
            }

////////////////////////////////////////////////////////
if(quest2Progress6==false && mission2Complete ==true){
  this.element.innerHTML = this.element.innerHTML = quest1DoPifeiro+quest1DoPifeiro2+quest1DoPifeiro3+quest1DoPifeiro4+quest1DoPifeiro5+quest1DoPifeiro6;
requestAnimationFrame(() => {
  this.element.scrollTop = 0;
});
  

    const button1 = this.element.querySelector("#quest_button1");
  const button2 = this.element.querySelector("#quest_button2");
  const button3 = this.element.querySelector("#quest_button3");
  const button4 = this.element.querySelector("#quest_button4");
  const button5 = this.element.querySelector("#quest_button5");
  const button6 = this.element.querySelector("#quest_button6");
  const tomButton = this.element.querySelector("#tom_button");
  const color1Button = this.element.querySelector("#color_button1");
  const color2Button = this.element.querySelector("#color_button2");
  const color3Button = this.element.querySelector("#color_button3");
  const color4Button = this.element.querySelector("#color_button4");
  const color5Button = this.element.querySelector("#color_button5");
  const color6Button = this.element.querySelector("#color_button6");
  const color7Button = this.element.querySelector("#color_button7");
  const color8Button = this.element.querySelector("#color_button8");

  button1.classList.add("active");
  button2.classList.add("active");
  button3.classList.add("active");
  button4.classList.add("active");
  button5.classList.add("active");
  button6.classList.add("active");

        const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
  ...this.element.querySelectorAll('.span3'),
  ...this.element.querySelectorAll('.span4'),
  ...this.element.querySelectorAll('.span5'),
  ...this.element.querySelectorAll('.span6'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

 const allSpansColor1 = [
  ...this.element.querySelectorAll('.spanColor1'),
];

allSpansColor1.forEach(span => {
  span.style.backgroundColor = "rgb(236, 216, 40)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

const allSpansColor2 = [
  ...this.element.querySelectorAll('.spanColor2'),
];

allSpansColor2.forEach(span => {
  span.style.backgroundColor = "rgb(246, 144, 19)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

const allSpansColor3 = [
  ...this.element.querySelectorAll('.spanColor3'),
];

allSpansColor3.forEach(span => {
  span.style.backgroundColor = "rgb(143, 85, 219)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

const allSpansColor4 = [
  ...this.element.querySelectorAll('.spanColor4'),
];

allSpansColor4.forEach(span => {
  span.style.backgroundColor = "rgb(44, 188, 75)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

const allSpansColor5 = [
  ...this.element.querySelectorAll('.spanColor5'),
];

allSpansColor5.forEach(span => {
  span.style.backgroundColor = "rgb(229, 63, 63)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

const allSpansColor6 = [
  ...this.element.querySelectorAll('.spanColor6'),
];

allSpansColor6.forEach(span => {
  span.style.backgroundColor = "rgb(34, 113, 216)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

const allSpansColor7 = [
  ...this.element.querySelectorAll('.spanColor7'),
];

allSpansColor7.forEach(span => {
  span.style.backgroundColor = "rgb(98, 217, 244)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

  this.element.querySelector("#less_button").addEventListener("click", () => {
      currentIndexQuest = (currentIndexQuest - 1 + tomLetterQuest.length) % tomLetterQuest.length;
         tomButton.textContent = `Tom ${tomLetterQuest[currentIndexQuest]} (${tomNameQuest[currentIndexQuest]})`;
         tomButton.style.backgroundColor = "rgba(255, 235, 59, 0.8)";
         color1Button.textContent = `Posição 1 - ${tomNameQuest[loopIndex(currentIndexQuest)]}`;
         color1Button.style.backgroundColor = "rgb(236, 216, 40)";
         color2Button.textContent = `Posição 2 - ${tomNameQuest[loopIndex(currentIndexQuest+2)]}`;
         color2Button.style.backgroundColor = "rgb(246, 144, 19)";
         color3Button.textContent = `Posição 3 - ${tomNameQuest[loopIndex(currentIndexQuest+4)]}`;
         color3Button.style.backgroundColor = "rgb(143, 85, 219)";
         color4Button.textContent = `Posição 4 - ${tomNameQuest[loopIndex(currentIndexQuest+5)]}`;
         color4Button.style.backgroundColor = "rgb(44, 188, 75)";
         color5Button.textContent = `Posição 5 - ${tomNameQuest[loopIndex(currentIndexQuest+7)]}`;
         color5Button.style.backgroundColor = "rgb(229, 63, 63)";
         color6Button.textContent = `Posição 6 - ${tomNameQuest[loopIndex(currentIndexQuest+9)]}`;
         color6Button.style.backgroundColor = "rgb(34, 113, 216)";
         color7Button.textContent = `Posição 7 - ${tomNameQuest[loopIndex(currentIndexQuest+11)]}`;
         color7Button.style.backgroundColor = "rgb(98, 217, 244)";
         color8Button.textContent = `Posição 8 - ${tomNameQuest[loopIndex(currentIndexQuest)]}`;
         color8Button.style.backgroundColor = "rgb(236, 216, 40)";
  })
  this.element.querySelector("#plus_button").addEventListener("click", () => {
    currentIndexQuest = (currentIndexQuest + 1 + tomLetterQuest.length) % tomLetterQuest.length;
         tomButton.textContent = `Tom ${tomLetterQuest[currentIndexQuest]} (${tomNameQuest[currentIndexQuest]})`;
         tomButton.style.backgroundColor = "rgba(255, 235, 59, 0.8)";
         color1Button.textContent = `Posição 1 - ${tomNameQuest[loopIndex(currentIndexQuest)]}`;
         color1Button.style.backgroundColor = "rgb(236, 216, 40)";
         color2Button.textContent = `Posição 2 - ${tomNameQuest[loopIndex(currentIndexQuest+2)]}`;
         color2Button.style.backgroundColor = "rgb(246, 144, 19)";
         color3Button.textContent = `Posição 3 - ${tomNameQuest[loopIndex(currentIndexQuest+4)]}`;
         color3Button.style.backgroundColor = "rgb(143, 85, 219)";
         color4Button.textContent = `Posição 4 - ${tomNameQuest[loopIndex(currentIndexQuest+5)]}`;
         color4Button.style.backgroundColor = "rgb(44, 188, 75)";
         color5Button.textContent = `Posição 5 - ${tomNameQuest[loopIndex(currentIndexQuest+7)]}`;
         color5Button.style.backgroundColor = "rgb(229, 63, 63)";
         color6Button.textContent = `Posição 6 - ${tomNameQuest[loopIndex(currentIndexQuest+9)]}`;
         color6Button.style.backgroundColor = "rgb(34, 113, 216)";
         color7Button.textContent = `Posição 7 - ${tomNameQuest[loopIndex(currentIndexQuest+11)]}`;
         color7Button.style.backgroundColor = "rgb(98, 217, 244)";
         color8Button.textContent = `Posição 8 - ${tomNameQuest[loopIndex(currentIndexQuest)]}`;
         color8Button.style.backgroundColor = "rgb(236, 216, 40)";
  })


} 

         this.actionListener = new KeyPressListener("Enter", () => {

  // modo normal → precisa ser topo da stack
  if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
});

    }

      done() {
    // 🔒 evita rodar duas vezes
    if (!this.element) return;

    // 🔥 desbind dos listeners
    if (this.actionListener) this.actionListener.unbind();

    // 🔥 remove do DOM
    this.element.remove();
    this.element = null;

     if(window.progressFlag3==false && mission2Complete==true){
       window.progressFlag = false,
        window.progressFlag1 = false,
    window.progressFlag2 =  false,
    window.progressFlag3 =  true,
    runStory();
    console.log("depois",window.progressFlag3)
     localStorage.setItem('progressFlag3', window.progressFlag3);
     console.log(window.progressFlag3)
      }

    // 🔥 remove ESTA instância da stack (não o topo)
    removeUI(this);

    if (this.onComplete) this.onComplete();

       
 

   stopFloatHelp("questPife")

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

}
}


class QuestCompletarColeçãoDePifes{
     constructor(config) {
    this.text = config.text;
    this.onComplete = config.onComplete;
    this.cutsceneMode = config.cutsceneMode || false;
     this.element = null;
  }
       
    createElement() {
      
        
    
        this.element = document.createElement("div");
        this.element.classList.add("QuestMenu");
const questMenu = document.querySelector('.QuestMenu');



const quest9DoColecionadorDePifes  = [`
  <h1><span class="span6">Completar Coleção de Pifes</span></h1>
        
  <p> <span class="span1">Vamos completar a Coleção de Pifes e receber uma boa recompensa?</span></p>
     <button class="quest_button" id="quest_button1"><span>- Pife em E</span></button>
     <button class="quest_button" id="quest_button2"><span>- Pife em F</span></button>
     <button class="quest_button" id="quest_button3"><span>- Pife em F#</span></button>
     <button class="quest_button" id="quest_button4"><span>- Pife em G</span></button>
     <button class="quest_button" id="quest_button5"><span>- Pife em G#</span></button>
     <button class="quest_button" id="quest_button6"><span>- Pife em A</span></button>
     <button class="quest_button" id="quest_button7"><span>- Pife em A#</span></button>
     <button class="quest_button" id="quest_button8"><span>- Pife em B</span></button>
     <button class="quest_button" id="quest_button9"><span>- Pife em C</span></button>
     <button class="quest_button" id="quest_button10"><span>- Pife em C#</span></button>
     <button class="quest_button" id="quest_button11"><span>- Pife em D</span></button>
     <button class="quest_button" id="quest_button12"><span>- Pife em D#</span></button>

     <p> <span class="span1">para completar a coleção de plantas é fácil, o que você precisa fazer é coletar cada planta e adicioná-las na coleção clicando na silhueta do item que vc armazenou no seu inventário</span></p>

`
]

 const quest9DoPescador3  = [`
  <h1>Missão Completa</h1>
  <p>      Parabéns!! como recompensa voce receberá um Pife Lendário</p>
       <div class="quadroWrapper"> <div class="quadro"> <div class="imagem">
     <img width="120" height="120" id="source" src='/image/itensLendarios/pifeLendario.png' alt="">
     </div></div>
   <div class="quadroWrapper2">
            <p class="TextMessage_p">Pife Lendário</p> <button class="TextMessage1_button" id="take_button">Pegar</button> </div>
</div>
`
]


   this.element.innerHTML = quest9DoColecionadorDePifes;
   requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
const button1 = this.element.querySelector("#quest_button1");
const button2 = this.element.querySelector("#quest_button2");
const button3 = this.element.querySelector("#quest_button3");
const button4 = this.element.querySelector("#quest_button4");
const button5 = this.element.querySelector("#quest_button5");
const button6 = this.element.querySelector("#quest_button6");
const button7 = this.element.querySelector("#quest_button7");
const button8 = this.element.querySelector("#quest_button8");
const button9 = this.element.querySelector("#quest_button9");
const button10 = this.element.querySelector("#quest_button10");
const button11 = this.element.querySelector("#quest_button11");
const button12 = this.element.querySelector("#quest_button12");


//mission9Complete=false
 //    localStorage.setItem('mission9Complete', mission9Complete);

if (hasi1c4) {
  button1.classList.add("active");
} else {
  button1.classList.remove("active");
}
if (hasi2c4) {
  button2.classList.add("active");
} else {
  button2.classList.remove("active");
}
if (hasi3c4) {
  button3.classList.add("active");
} else {
  button3.classList.remove("active");
}
if (hasi4c4) {
  button4.classList.add("active");
} else {
  button4.classList.remove("active");
}
if (hasi5c4) {
  button5.classList.add("active");
} else {
  button5.classList.remove("active");
}
if (hasi6c4) {
  button6.classList.add("active");
} else {
  button6.classList.remove("active");
}
if (hasi7c4) {
  button7.classList.add("active");
} else {
  button7.classList.remove("active");
}
if (hasi8c4) {
  button8.classList.add("active");
} else {
  button8.classList.remove("active");
}
if (hasi9c4) {
  button9.classList.add("active");
} else {
  button9.classList.remove("active");
}
if (hasi10c4) {
  button10.classList.add("active");
} else {
  button10.classList.remove("active");
}
if (hasi11c4) {
  button11.classList.add("active");
} else {
  button11.classList.remove("active");
}
if (hasi12c4) {
  button12.classList.add("active");
} else {
  button12.classList.remove("active");
}


      
      if (quest9Progress1==true){
        mission9Complete=true
        localStorage.setItem('mission9Complete', mission9Complete);
 this.element.innerHTML = quest9DoPescador3;
  inv.push (new PifeLendario())
     this.element.querySelector("#take_button").addEventListener("click", () => {
        if (!this.cutsceneMode && getTopUI() !== this) return;
  this.done();
   quest9Progress1 = false
    localStorage.setItem('quest9Progress1', quest9Progress1);
     const invLoc = new Inventory({
            text: "",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));
        saveInventory()
    })
    }
   
   
         if (quest9Progress1==false && mission9Complete==true){
          requestAnimationFrame(() => {
  this.element.scrollTop = 0;
});

    localStorage.setItem('quest9Progress1', quest9Progress1);
        const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
  ...this.element.querySelectorAll('.span3'),
  ...this.element.querySelectorAll('.span5'),
  ...this.element.querySelectorAll('.span4'),
   ...this.element.querySelectorAll('.span6')
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
});}
         this.actionListener = new KeyPressListener("Enter", () => {

  // modo normal → precisa ser topo da stack
  if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
});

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

    

   stopFloatHelp("questPlanta")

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

    }
}



class QuestCompletarColeçãoDeInstrumentos{
     constructor(config) {
    this.text = config.text;
    this.onComplete = config.onComplete;
    this.cutsceneMode = config.cutsceneMode || false;
     this.element = null;
  }
       
    createElement() {
      
        
    
        this.element = document.createElement("div");
        this.element.classList.add("QuestMenu");
const questMenu = document.querySelector('.QuestMenu');



const quest10DoColecionadorDeInstrumentos  = [`
  <h1><span class="span6">Completar Coleção de Instrumentos</span></h1>
        
  <p> <span class="span1">Vamos completar a Coleção de Instrumentos e receber uma boa recompensa?</span></p>
     <button class="quest_button" id="quest_button1"><span>- Pife</span></button>
     <button class="quest_button" id="quest_button2"><span>- Violao1</span></button>
     <button class="quest_button" id="quest_button3"><span>- Violao2</span></button>
     <button class="quest_button" id="quest_button4"><span>- Tambor</span></button>
     <button class="quest_button" id="quest_button5"><span>- Bateria</span></button>
     <button class="quest_button" id="quest_button6"><span>- Caixa Cantante</span></button>
     <button class="quest_button" id="quest_button7"><span>- Guitarra Solo</span></button>
     <button class="quest_button" id="quest_button8"><span>- Baixo</span></button>
     <button class="quest_button" id="quest_button9"><span>- Piano</span></button>
     <button class="quest_button" id="quest_button10"><span>- Guitarra 1</span></button>
     <button class="quest_button" id="quest_button11"><span>- Guitarra 2</span></button>


`
]

 const quest9DoPescador3  = [`
  <h1>Missão Completa</h1>
  <p>      Parabéns!! como recompensa voce receberá 1000 moedas</p>
       <div class="quadroWrapper"> <div class="quadro"> <div class="imagem">
     <img width="120" height="120" id="source" src='/image/peixe/moeda.png' alt="">
     </div></div>
   <div class="quadroWrapper2">
            <p class="TextMessage_p">1000 Moedas</p> <button class="TextMessage1_button" id="take_button">Pegar</button> </div>
</div>
`
]


   this.element.innerHTML = quest10DoColecionadorDeInstrumentos;
   requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
const button1 = this.element.querySelector("#quest_button1");
const button2 = this.element.querySelector("#quest_button2");
const button3 = this.element.querySelector("#quest_button3");
const button4 = this.element.querySelector("#quest_button4");
const button5 = this.element.querySelector("#quest_button5");
const button6 = this.element.querySelector("#quest_button6");
const button7 = this.element.querySelector("#quest_button7");
const button8 = this.element.querySelector("#quest_button8");
const button9 = this.element.querySelector("#quest_button9");
const button10 = this.element.querySelector("#quest_button10");
const button11 = this.element.querySelector("#quest_button11");


 //mission10Complete=false
  //      localStorage.setItem('mission10Complete', mission10Complete);

if (hasi1c5) {
  button1.classList.add("active");
} else {
  button1.classList.remove("active");
}
if (hasi2c5) {
  button2.classList.add("active");
} else {
  button2.classList.remove("active");
}
if (hasi3c5) {
  button3.classList.add("active");
} else {
  button3.classList.remove("active");
}
if (hasi4c5) {
  button4.classList.add("active");
} else {
  button4.classList.remove("active");
}
if (hasi5c5) {
  button5.classList.add("active");
} else {
  button5.classList.remove("active");
}
if (hasi6c5) {
  button6.classList.add("active");
} else {
  button6.classList.remove("active");
}
if (hasi7c5) {
  button7.classList.add("active");
} else {
  button7.classList.remove("active");
}
if (hasi8c5) {
  button8.classList.add("active");
} else {
  button8.classList.remove("active");
}
if (hasi9c5) {
  button9.classList.add("active");
} else {
  button9.classList.remove("active");
}
if (hasi10c5) {
  button10.classList.add("active");
} else {
  button10.classList.remove("active");
}
if (hasi11c5) {
  button11.classList.add("active");
} else {
  button11.classList.remove("active");
}


      
      if (quest10Progress1==true){
        mission10Complete=true
        localStorage.setItem('mission10Complete', mission10Complete);
 this.element.innerHTML = quest9DoPescador3;
   addMoney(700)
     this.element.querySelector("#take_button").addEventListener("click", () => {
        if (!this.cutsceneMode && getTopUI() !== this) return;
  this.done();
   quest10Progress1 = false
    localStorage.setItem('quest10Progress1', quest10Progress1);
     const invLoc = new Inventory({
            text: "",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));
        saveInventory()
    })
    }
   
   
         if (quest10Progress1==false && mission10Complete==true){
          requestAnimationFrame(() => {
  this.element.scrollTop = 0;
});

    localStorage.setItem('quest10Progress1', quest10Progress1);
        const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
  ...this.element.querySelectorAll('.span3'),
  ...this.element.querySelectorAll('.span5'),
  ...this.element.querySelectorAll('.span4'),
   ...this.element.querySelectorAll('.span6')
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
});}
         this.actionListener = new KeyPressListener("Enter", () => {

  // modo normal → precisa ser topo da stack
  if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
});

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

    }
}



class QuestCompletarColeçãoDePeixes{
     constructor(config) {
    this.text = config.text;
    this.onComplete = config.onComplete;
    this.cutsceneMode = config.cutsceneMode || false;
     this.element = null;
  }
       
    createElement() {
      
        
    
        this.element = document.createElement("div");
        this.element.classList.add("QuestMenu");
const questMenu = document.querySelector('.QuestMenu');



const quest10DoColecionadorDeInstrumentos  = [`
  <h1><span class="span6">Completar Coleção de Peixes</span></h1>
        
  <p> <span class="span1">Vamos completar a Coleção de Peixes e receber uma boa recompensa?</span></p>
     <button class="quest_button" id="quest_button1"><span>- Peixe1</span></button>
     <button class="quest_button" id="quest_button2"><span>- Peixe5</span></button>
     <button class="quest_button" id="quest_button3"><span>- Peixe10</span></button>
     <button class="quest_button" id="quest_button4"><span>- Peixe25</span></button>
     <button class="quest_button" id="quest_button5"><span>- Peixe50</span></button>
     <button class="quest_button" id="quest_button6"><span>- Peixe100</span></button>
     <button class="quest_button" id="quest_button7"><span>- Peixe200</span></button>
     <button class="quest_button" id="quest_button8"><span>- Peixe500</span></button>


`
]

 const quest9DoPescador3  = [`
  <h1>Missão Completa</h1>
  <p>      Parabéns!! como recompensa voce receberá 1000 moedas</p>
       <div class="quadroWrapper"> <div class="quadro"> <div class="imagem">
     <img width="120" height="120" id="source" src='/image/peixe/moeda.png' alt="">
     </div></div>
   <div class="quadroWrapper2">
            <p class="TextMessage_p">1000 Moedas</p> <button class="TextMessage1_button" id="take_button">Pegar</button> </div>
</div>
`
]


   this.element.innerHTML = quest10DoColecionadorDeInstrumentos;
   requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
const button1 = this.element.querySelector("#quest_button1");
const button2 = this.element.querySelector("#quest_button2");
const button3 = this.element.querySelector("#quest_button3");
const button4 = this.element.querySelector("#quest_button4");
const button5 = this.element.querySelector("#quest_button5");
const button6 = this.element.querySelector("#quest_button6");
const button7 = this.element.querySelector("#quest_button7");
const button8 = this.element.querySelector("#quest_button8");


 //mission11Complete=false
  //      localStorage.setItem('mission11Complete', mission11Complete);

if (hasi1c2) {
  button1.classList.add("active");
} else {
  button1.classList.remove("active");
}
if (hasi2c2) {
  button2.classList.add("active");
} else {
  button2.classList.remove("active");
}
if (hasi3c2) {
  button3.classList.add("active");
} else {
  button3.classList.remove("active");
}
if (hasi4c2) {
  button4.classList.add("active");
} else {
  button4.classList.remove("active");
}
if (hasi5c2) {
  button5.classList.add("active");
} else {
  button5.classList.remove("active");
}
if (hasi6c2) {
  button6.classList.add("active");
} else {
  button6.classList.remove("active");
}
if (hasi7c2) {
  button7.classList.add("active");
} else {
  button7.classList.remove("active");
}
if (hasi8c2) {
  button8.classList.add("active");
} else {
  button8.classList.remove("active");
}


      
      if (quest11Progress1==true){
        mission11Complete=true
        localStorage.setItem('mission11Complete', mission11Complete);
 this.element.innerHTML = quest9DoPescador3;
   addMoney(700)
     this.element.querySelector("#take_button").addEventListener("click", () => {
        if (!this.cutsceneMode && getTopUI() !== this) return;
  this.done();
   quest11Progress1 = false
    localStorage.setItem('quest11Progress1', quest11Progress1);
     const invLoc = new Inventory({
            text: "",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));
        saveInventory()
    })
    }
   
   
         if (quest11Progress1==false && mission11Complete==true){
          requestAnimationFrame(() => {
  this.element.scrollTop = 0;
});

    localStorage.setItem('quest11Progress1', quest11Progress1);
        const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
  ...this.element.querySelectorAll('.span3'),
  ...this.element.querySelectorAll('.span5'),
  ...this.element.querySelectorAll('.span4'),
   ...this.element.querySelectorAll('.span6')
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
});}
         this.actionListener = new KeyPressListener("Enter", () => {

  // modo normal → precisa ser topo da stack
  if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
});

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

    }
}



class QuestCompletarColeçãoDePoçoes{
     constructor(config) {
    this.text = config.text;
    this.onComplete = config.onComplete;
    this.cutsceneMode = config.cutsceneMode || false;
     this.element = null;
  }
       
    createElement() {
      
        
    
        this.element = document.createElement("div");
        this.element.classList.add("QuestMenu");
const questMenu = document.querySelector('.QuestMenu');



const quest10DoColecionadorDeInstrumentos  = [`
  <h1><span class="span6">Completar Coleção de Poções</span></h1>
        
  <p> <span class="span1">Vamos completar a Coleção de Poções e receber uma boa recompensa?</span></p>
     <button class="quest_button" id="quest_button1"><span>- Suco 1</span></button>
     <button class="quest_button" id="quest_button2"><span>- Suco 2</span></button>
     <button class="quest_button" id="quest_button3"><span>- Chá das Tranquilidade</span></button>
     <button class="quest_button" id="quest_button4"><span>- Poção de Sabedoria</span></button>
     <button class="quest_button" id="quest_button5"><span>- Poção de Força</span></button>
     <button class="quest_button" id="quest_button6"><span>- Poção de Riqueza</span></button>


`
]

 const quest9DoPescador3  = [`
  <h1>Missão Completa</h1>
  <p>      Parabéns!! como recompensa voce receberá 1000 moedas</p>
       <div class="quadroWrapper"> <div class="quadro"> <div class="imagem">
     <img width="120" height="120" id="source" src='/image/peixe/moeda.png' alt="">
     </div></div>
   <div class="quadroWrapper2">
            <p class="TextMessage_p">1000 Moedas</p> <button class="TextMessage1_button" id="take_button">Pegar</button> </div>
</div>
`
]


   this.element.innerHTML = quest10DoColecionadorDeInstrumentos;
   requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
const button1 = this.element.querySelector("#quest_button1");
const button2 = this.element.querySelector("#quest_button2");
const button3 = this.element.querySelector("#quest_button3");
const button4 = this.element.querySelector("#quest_button4");
const button5 = this.element.querySelector("#quest_button5");
const button6 = this.element.querySelector("#quest_button6");


 mission12Complete=false
        localStorage.setItem('mission12Complete', mission12Complete);

if (hasi1c3) {
  button1.classList.add("active");
} else {
  button1.classList.remove("active");
}
if (hasi2c3) {
  button2.classList.add("active");
} else {
  button2.classList.remove("active");
}
if (hasi3c3) {
  button3.classList.add("active");
} else {
  button3.classList.remove("active");
}
if (hasi4c3) {
  button4.classList.add("active");
} else {
  button4.classList.remove("active");
}
if (hasi5c3) {
  button5.classList.add("active");
} else {
  button5.classList.remove("active");
}
if (hasi6c3) {
  button6.classList.add("active");
} else {
  button6.classList.remove("active");
}


      
      if (quest12Progress1==true){
        mission11Complete=true
        localStorage.setItem('mission11Complete', mission11Complete);
 this.element.innerHTML = quest9DoPescador3;
   addMoney(700)
     this.element.querySelector("#take_button").addEventListener("click", () => {
        if (!this.cutsceneMode && getTopUI() !== this) return;
  this.done();
   quest12Progress1 = false
    localStorage.setItem('quest12Progress1', quest12Progress1);
     const invLoc = new Inventory({
            text: "",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));
        saveInventory()
    })
    }
   
   
         if (quest12Progress1==false && mission11Complete==true){
          requestAnimationFrame(() => {
  this.element.scrollTop = 0;
});

    localStorage.setItem('quest12Progress1', quest12Progress1);
        const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
  ...this.element.querySelectorAll('.span3'),
  ...this.element.querySelectorAll('.span5'),
  ...this.element.querySelectorAll('.span4'),
   ...this.element.querySelectorAll('.span6')
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
});}
         this.actionListener = new KeyPressListener("Enter", () => {

  // modo normal → precisa ser topo da stack
  if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
});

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

    }
}


class QuestJuntarMilhao{
     constructor(config) {
    this.text = config.text;
    this.onComplete = config.onComplete;
    this.cutsceneMode = config.cutsceneMode || false;
     this.element = null;
  }
       
    createElement() {
      
       
    
        this.element = document.createElement("div");
        this.element.classList.add("QuestMenu");
const questMenu = document.querySelector('.QuestMenu');

         
    //   quest5Progress2 = false
    //   localStorage.setItem('quest5Progress2', quest5Progress2);
    //   mission5Complete = false
    //   localStorage.setItem('mission5Complete', mission5Complete);
  

       
   let hasMoney = inv.some(object => object.id === "moeda");
    let hasStorageMoney = storage.some(object => object.id === "moeda");



    let storageMoney = hasStorageMoney ? storage.findIndex((storageObject) => storageObject.id === "moeda"):"";
    let invMoney = hasMoney ? inv.findIndex((invObject) => invObject.id === "moeda"): "";

    let moneyBank = storage[storageMoney]?.price || 0
    let moneyInv = inv[invMoney]?.price || 0

    //console.log(moneyBank)
     console.log(moneyBank)
    console.log(moneyInv)
    
    let totalMoney = moneyBank +moneyInv
    let oQFalta = 1000000-totalMoney
    if(oQFalta<=0){
      oQFalta=0
    }

    let seraseRola = null
   
    if(totalMoney>1000000){
         console.log("primeiro teste",quest19Progress1)
      seraseRola=true
      if(mission19Complete==false){
      quest19Progress1 = true
      localStorage.setItem('quest19Progress1', quest19Progress1);
    }
    }
    if(totalMoney<1000000){

      seraseRola=false

         const allSpans1 = [
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(255, 100, 100)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
    }
console.log("seraserola",seraseRola)
    if (mission19Complete==false){
        showFloatHelp({
  id: "questViolao",
  text: "Pressione ENTER quando quiser fechar o menu da Missão",
  color:"rgba(255, 255, 255, 0.8)",
  x: 320,
  y: 70,
  repeat: 7000,
  width:200
});}
/*
quest19Progress1=false
  localStorage.setItem('quest19Progress1', quest19Progress1);
  mission19Complete=false
  localStorage.setItem('mission19Complete', mission19Complete);
*/
const quest5Textprogress1  = [`
        <h1><span class="span6">Juntar 1 Milhão de Moedas</span></h1>
<p> <span class="span1">Que Tal se tornar um Milionário?</span></p>
  <p> <span class="span1">Atualmente você tem ${totalMoney} Moedas</span></p>
   <p> <span class="span1">Para juntar 1 Milhão de moedas faltam ${oQFalta}</span></p>
   <p> <span class="span2">${seraseRola ?'Você conseguiu juntar 1 milhão de moedas'  : 'Você está no caminho para juntar 1 milhão de moedas'}</span></p>

`
]

 const quest5Textprogress3  = [`
  <h1>Missão Completa</h1>
  <p>      Parabéns!! como recompensa voce receberá 1000 moedas</p>
       <div class="quadroWrapper"> <div class="quadro"> <div class="imagem">
     <img width="120" height="120" id="source" src='/image/peixe/moeda.png' alt="">
     </div></div>
   <div class="quadroWrapper2">
            <p class="TextMessage_p">1000 Moedas</p> <button class="TextMessage1_button" id="take_button">Pegar</button> </div>
</div>
`
]


      this.element.innerHTML = quest5Textprogress1;

 requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
 if(totalMoney>1000000){
         console.log("terceiro teste",quest19Progress1)
        const allSpans1 = [
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
    }
    if(totalMoney<1000000){
       console.log("quarto teste",quest19Progress1)
        const allSpans1 = [
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(236, 236, 68)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
    }


    if(quest19Progress1==true){
this.element.innerHTML = quest5Textprogress1;
 requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
const button1 = this.element.querySelector("#quest_button1");


 if(totalMoney>1000000){
      
        const allSpans1 = [
             ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
    }
    if(totalMoney<1000000){
    
        const allSpans1 = [
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(255, 100, 100)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

quest19Progress1 = false
     localStorage.setItem('quest19Progress1', quest19Progress1);
    }


    }

    if(quest19Progress1==true){
          mission19Complete=true
                console.log(mission19Complete)
              localStorage.setItem('mission19Complete', mission19Complete);
 this.element.innerHTML = quest5Textprogress3;
    inv.push (new Moeda(1000))
    this.element.querySelector("#take_button").addEventListener("click", () => {
        if (!this.cutsceneMode && getTopUI() !== this) return;

  this.done();

     const invLoc = new Inventory({
            text: "",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));
        saveInventory()
         quest19Progress1 = false
   localStorage.setItem('quest19Progress2', quest19Progress2);
    })


    }

     if(quest19Progress1 == false && mission19Complete == true){

       let hasMoney = inv.some(object => object.id === "moeda");
    let hasStorageMoney = storage.some(object => object.id === "moeda");



    let storageMoney = hasStorageMoney ? storage.findIndex((storageObject) => storageObject.id === "moeda"):"";
    let invMoney = hasMoney ? inv.findIndex((invObject) => invObject.id === "moeda"): "";

    let moneyBank = storage[storageMoney]?.price || 0
    let moneyInv = inv[invMoney]?.price || 0

    //console.log(moneyBank)
     console.log(moneyBank)
    console.log(moneyInv)
    
    let totalMoney = moneyBank +moneyInv

      this.element.innerHTML = quest5Textprogress1;
requestAnimationFrame(() => {
  this.element.scrollTop = 0;
});


              const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
  ...this.element.querySelectorAll('.span3'),
  ...this.element.querySelectorAll('.span4'),
  ...this.element.querySelectorAll('.span5'),
  ...this.element.querySelectorAll('.span6'),
  ...this.element.querySelectorAll('.span7'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
            }

         this.actionListener = new KeyPressListener("Enter", () => {

  // modo normal → precisa ser topo da stack
  if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
});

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

    }
}


class QuestLevel50Fishing{
     constructor(config) {
    this.text = config.text;
    this.onComplete = config.onComplete;
    this.cutsceneMode = config.cutsceneMode || false;
     this.element = null;
  }
       
    createElement() {
      
       
    
        this.element = document.createElement("div");
        this.element.classList.add("QuestMenu");
const questMenu = document.querySelector('.QuestMenu');

         
    //   quest5Progress2 = false
    //   localStorage.setItem('quest5Progress2', quest5Progress2);
    //   mission5Complete = false
    //   localStorage.setItem('mission5Complete', mission5Complete);
  


    let seraseRola = null
   
  
  
console.log("seraserola",seraseRola)
  
/*
quest19Progress1=false
  localStorage.setItem('quest19Progress1', quest19Progress1);
  mission19Complete=false
  localStorage.setItem('mission19Complete', mission19Complete);
*/
const quest5Textprogress1  = [`
        <h1><span class="span6">Alcançar level 50 de Pesca</span></h1>
<p> <span class="span1">Que Tal se tornar um Mestre da Pesca?</span></p>
  <p> <span class="span1">Atualmente seu level de Pesca é ${fishinglvl}</span></p>
   <p> <span class="span1">Faltam ${50-fishinglvl} para o Level 50</span></p>
   <p> <span class="span1">Faltam ${101333-fishingxp} xp para alcançar o Level 50</span></p>
   <p> <span class="span2">${seraseRola ?'Você conseguiu se tornar um Mestre da Pesca'  : 'Você está no caminho para se tornar um Mestre da Pesca'}</span></p>

`
]

 const quest5Textprogress3  = [`
  <h1>Missão Completa</h1>
  <p>      Parabéns!! como recompensa voce receberá 1000 moedas</p>
       <div class="quadroWrapper"> <div class="quadro"> <div class="imagem">
     <img width="120" height="120" id="source" src='/image/peixe/moeda.png' alt="">
     </div></div>
   <div class="quadroWrapper2">
            <p class="TextMessage_p">1000 Moedas</p> <button class="TextMessage1_button" id="take_button">Pegar</button> </div>
</div>
`
]


      this.element.innerHTML = quest5Textprogress1;

 requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
 if(fishinglvl>=50){
     console.log("primeiro teste",quest16Progress1)
      seraseRola=true
      if(mission16Complete==false){
      quest16Progress1 = true
      localStorage.setItem('quest16Progress1', quest16Progress1);
    }   

        const allSpans1 = [
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
    }
    if(fishinglvl<50){
       console.log("quarto teste",quest16Progress1)
        const allSpans1 = [
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(236, 236, 68)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
    }


    if(quest16Progress1==true){
this.element.innerHTML = quest5Textprogress1;
 requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
const button1 = this.element.querySelector("#quest_button1");


 if(fishinglvl>=50){
      
        const allSpans1 = [
             ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
    }
    if(fishinglvl<50){
          seraseRola=false

    
        const allSpans1 = [
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(255, 100, 100)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

quest16Progress1 = false
     localStorage.setItem('quest16Progress1', quest16Progress1);
    }


    }

    if(quest16Progress1==true){
          mission16Complete=true
                console.log(mission16Complete)
              localStorage.setItem('mission16Complete', mission16Complete);
 this.element.innerHTML = quest5Textprogress3;
    inv.push (new Moeda(1000))
    this.element.querySelector("#take_button").addEventListener("click", () => {
        if (!this.cutsceneMode && getTopUI() !== this) return;

  this.done();

     const invLoc = new Inventory({
            text: "",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));
        saveInventory()
         quest16Progress1 = false
   localStorage.setItem('quest16Progress2', quest16Progress2);
    })


    }

     if(quest16Progress1 == false && mission16Complete == true){

    
      this.element.innerHTML = quest5Textprogress1;
requestAnimationFrame(() => {
  this.element.scrollTop = 0;
});


              const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
  ...this.element.querySelectorAll('.span3'),
  ...this.element.querySelectorAll('.span4'),
  ...this.element.querySelectorAll('.span5'),
  ...this.element.querySelectorAll('.span6'),
  ...this.element.querySelectorAll('.span7'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
            }

         this.actionListener = new KeyPressListener("Enter", () => {

  // modo normal → precisa ser topo da stack
  if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
});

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

    }
}



class QuestLevel50Alchemy{
     constructor(config) {
    this.text = config.text;
    this.onComplete = config.onComplete;
    this.cutsceneMode = config.cutsceneMode || false;
     this.element = null;
  }
       
    createElement() {
      
       
    
        this.element = document.createElement("div");
        this.element.classList.add("QuestMenu");
const questMenu = document.querySelector('.QuestMenu');

         
    //   quest5Progress2 = false
    //   localStorage.setItem('quest5Progress2', quest5Progress2);
    //   mission5Complete = false
    //   localStorage.setItem('mission5Complete', mission5Complete);
  


    let seraseRola = null
   
  
  
console.log("seraserola",seraseRola)
  
/*
quest19Progress1=false
  localStorage.setItem('quest19Progress1', quest19Progress1);
  mission19Complete=false
  localStorage.setItem('mission19Complete', mission19Complete);
*/
const quest5Textprogress1  = [`
        <h1><span class="span6">Alcançar level 50 de Alquimia</span></h1>
<p> <span class="span1">Que Tal se tornar um Mestre da Alquimia?</span></p>
  <p> <span class="span1">Atualmente seu level de Alquimia é ${alchemylvl}</span></p>
   <p> <span class="span1">Faltam ${50-alchemylvl} para o Level 50</span></p>
   <p> <span class="span1">Faltam ${101333-alchemyxp} xp para alcançar o Level 50</span></p>
   <p> <span class="span2">${seraseRola ?'Você conseguiu se tornar um mestre da Alquimia'  : 'Você está no caminho para se tornar um mestre da Alquimia'}</span></p>

`
]

 const quest5Textprogress3  = [`
  <h1>Missão Completa</h1>
  <p>      Parabéns!! como recompensa voce receberá 1000 moedas</p>
       <div class="quadroWrapper"> <div class="quadro"> <div class="imagem">
     <img width="120" height="120" id="source" src='/image/peixe/moeda.png' alt="">
     </div></div>
   <div class="quadroWrapper2">
            <p class="TextMessage_p">1000 Moedas</p> <button class="TextMessage1_button" id="take_button">Pegar</button> </div>
</div>
`
]


      this.element.innerHTML = quest5Textprogress1;

 requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
 if(alchemylvl>=50){
     console.log("primeiro teste",quest17Progress1)
      seraseRola=true
      if(mission17Complete==false){
      quest17Progress1 = true
      localStorage.setItem('quest17Progress1', quest17Progress1);
    }   

        const allSpans1 = [
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
    }
    if(alchemylvl<50){
       console.log("quarto teste",quest17Progress1)
        const allSpans1 = [
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(236, 236, 68)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
    }


    if(quest17Progress1==true){
this.element.innerHTML = quest5Textprogress1;
 requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
const button1 = this.element.querySelector("#quest_button1");


 if(alchemylvl>=50){
      
        const allSpans1 = [
             ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
    }
    if(alchemylvl<50){
          seraseRola=false

    
        const allSpans1 = [
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(255, 100, 100)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

quest17Progress1 = false
     localStorage.setItem('quest17Progress1', quest17Progress1);
    }


    }

    if(quest17Progress1==true){
          mission17Complete=true
                console.log(mission17Complete)
              localStorage.setItem('mission17Complete', mission17Complete);
 this.element.innerHTML = quest5Textprogress3;
    inv.push (new Moeda(1000))
    this.element.querySelector("#take_button").addEventListener("click", () => {
        if (!this.cutsceneMode && getTopUI() !== this) return;

  this.done();

     const invLoc = new Inventory({
            text: "",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));
        saveInventory()
         quest17Progress1 = false
   localStorage.setItem('quest17Progress2', quest17Progress2);
    })


    }

     if(quest17Progress1 == false && mission17Complete == true){

    
      this.element.innerHTML = quest5Textprogress1;
requestAnimationFrame(() => {
  this.element.scrollTop = 0;
});


              const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
  ...this.element.querySelectorAll('.span3'),
  ...this.element.querySelectorAll('.span4'),
  ...this.element.querySelectorAll('.span5'),
  ...this.element.querySelectorAll('.span6'),
  ...this.element.querySelectorAll('.span7'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
            }

         this.actionListener = new KeyPressListener("Enter", () => {

  // modo normal → precisa ser topo da stack
  if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
});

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

    }
}


class QuestLevel50Music{
     constructor(config) {
    this.text = config.text;
    this.onComplete = config.onComplete;
    this.cutsceneMode = config.cutsceneMode || false;
     this.element = null;
  }
       
    createElement() {
      
       
    
        this.element = document.createElement("div");
        this.element.classList.add("QuestMenu");
const questMenu = document.querySelector('.QuestMenu');

         
    //   quest5Progress2 = false
    //   localStorage.setItem('quest5Progress2', quest5Progress2);
    //   mission5Complete = false
    //   localStorage.setItem('mission5Complete', mission5Complete);
  


    let seraseRola = null
   
  
  
console.log("seraserola",seraseRola)
  
/*
quest19Progress1=false
  localStorage.setItem('quest19Progress1', quest19Progress1);
  mission19Complete=false
  localStorage.setItem('mission19Complete', mission19Complete);
*/
const quest5Textprogress1  = [`
        <h1><span class="span6">Alcançar level 50 de Musica</span></h1>
<p> <span class="span1">Que Tal se tornar um Mestre da Musica?</span></p>
  <p> <span class="span1">Atualmente seu level de Musica é ${musiclvl}</span></p>
   <p> <span class="span1">Faltam ${50-musiclvl} para o Level 50</span></p>
   <p> <span class="span1">Faltam ${101333-musicxp} xp para alcançar o Level 50</span></p>
   <p> <span class="span2">${seraseRola ?'Você conseguiu se tornar um mestre da Musica'  : 'Você está no caminho para se tornar um mestre da Musica'}</span></p>

`
]

 const quest5Textprogress3  = [`
  <h1>Missão Completa</h1>
  <p>      Parabéns!! como recompensa voce receberá 1000 moedas</p>
       <div class="quadroWrapper"> <div class="quadro"> <div class="imagem">
     <img width="120" height="120" id="source" src='/image/peixe/moeda.png' alt="">
     </div></div>
   <div class="quadroWrapper2">
            <p class="TextMessage_p">1000 Moedas</p> <button class="TextMessage1_button" id="take_button">Pegar</button> </div>
</div>
`
]


      this.element.innerHTML = quest5Textprogress1;

 requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
 if(alchemylvl>=50){
     console.log("primeiro teste",quest18Progress1)
      seraseRola=true
      if(mission18Complete==false){
      quest18Progress1 = true
      localStorage.setItem('quest18Progress1', quest18Progress1);
    }   

        const allSpans1 = [
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
    }
    if(musiclvl<50){
       console.log("quarto teste",quest18Progress1)
        const allSpans1 = [
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(236, 236, 68)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
    }


    if(quest18Progress1==true){
this.element.innerHTML = quest5Textprogress1;
 requestAnimationFrame(() => {
  this.element.scrollTop = this.element.scrollHeight;
});
const button1 = this.element.querySelector("#quest_button1");


 if(musiclvl>=50){
      
        const allSpans1 = [
             ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
    }
    if(musiclvl<50){
          seraseRola=false

    
        const allSpans1 = [
  ...this.element.querySelectorAll('.span2'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(255, 100, 100)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})

quest18Progress1 = false
     localStorage.setItem('quest18Progress1', quest18Progress1);
    }


    }

    if(quest18Progress1==true){
          mission18Complete=true
                console.log(mission18Complete)
              localStorage.setItem('mission18Complete', mission18Complete);
 this.element.innerHTML = quest5Textprogress3;
    inv.push (new Moeda(1000))
    this.element.querySelector("#take_button").addEventListener("click", () => {
        if (!this.cutsceneMode && getTopUI() !== this) return;

  this.done();

     const invLoc = new Inventory({
            text: "",
            onComplete: () => {}
        });

        invLoc.init(document.querySelector(".game-container"));
        saveInventory()
         quest18Progress1 = false
   localStorage.setItem('quest18Progress2', quest18Progress2);
    })


    }

     if(quest18Progress1 == false && mission18Complete == true){

    
      this.element.innerHTML = quest5Textprogress1;
requestAnimationFrame(() => {
  this.element.scrollTop = 0;
});


              const allSpans1 = [
  ...this.element.querySelectorAll('.span1'),
  ...this.element.querySelectorAll('.span2'),
  ...this.element.querySelectorAll('.span3'),
  ...this.element.querySelectorAll('.span4'),
  ...this.element.querySelectorAll('.span5'),
  ...this.element.querySelectorAll('.span6'),
  ...this.element.querySelectorAll('.span7'),
];

allSpans1.forEach(span => {
  span.style.backgroundColor = "rgb(63, 189, 101)";
  span.style.padding = '0 2px';
  span.style.borderRadius = '2px';
  span.style.display = 'inline';
  span.style.lineHeight = '1.2';
})
            }

         this.actionListener = new KeyPressListener("Enter", () => {

  // modo normal → precisa ser topo da stack
  if (!this.cutsceneMode && getTopUI() !== this) return;

  // cutscene → ignora stack
  this.done();
});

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

    }
}
